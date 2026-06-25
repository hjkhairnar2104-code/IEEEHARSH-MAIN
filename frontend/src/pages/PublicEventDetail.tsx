import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Typography, Tag, Button, Spin, message, Image, Modal, Form, Input } from 'antd';
import { CalendarOutlined, EnvironmentOutlined, ArrowLeftOutlined, LinkOutlined, PlayCircleOutlined, TrophyOutlined } from '@ant-design/icons';
import { useNavigate, useParams } from 'react-router-dom';
import { eventService, EventItem } from '../services/eventService';
import dayjs from 'dayjs';

const { Title, Text } = Typography;


export const PublicEventDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [event, setEvent] = useState<EventItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submittingReg, setSubmittingReg] = useState(false);
  const [regForm] = Form.useForm();

  const handleRegister = async (values: { name: string; email: string; contact?: string }) => {
    if (!event) return;
    try {
      setSubmittingReg(true);
      const res = await eventService.registerForEvent(event.id, values);
      if (res.success) {
        message.success(res.message || 'Registered successfully!');
        setIsModalOpen(false);
        regForm.resetFields();
      }
    } catch (err: any) {
      console.error(err);
      const msg = err.response?.data?.message || 'Failed to submit registration.';
      message.error(msg);
    } finally {
      setSubmittingReg(false);
    }
  };

  useEffect(() => {
    if (id) {
      const fetchEventDetails = async () => {
        try {
          setLoading(true);
          const res = await eventService.getEventById(id);
          if (res.success && res.event) {
            setEvent(res.event);
          } else {
            message.error('Event not found.');
            navigate('/');
          }
        } catch (err) {
          console.error(err);
          message.error('Failed to load event details.');
          navigate('/');
        } finally {
          setLoading(false);
        }
      };
      fetchEventDetails();
    }
  }, [id, navigate]);

  // Safe markdown to HTML parsing helper
  const parseMarkdown = (markdown: string) => {
    if (!markdown) return '';
    let html = markdown;
    
    // Escape standard tags
    html = html
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    // Headings
    html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
    html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
    html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>');
    
    // Bold & Italic
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
    
    // Images
    html = html.replace(/\!\[(.*?)\]\((.*?)\)/gim, "<img src='$2' alt='$1' style='max-width:100%; border-radius:10px; margin: 16px 0; display:block;' />");
    
    // Links
    html = html.replace(/\[(.*?)\]\((.*?)\)/gim, "<a href='$2' target='_blank' style='color:#00B5E2; text-decoration:underline;'>$1</a>");
    
    // Preformatted Code
    html = html.replace(/```([\s\S]*?)```/g, '<pre style="background:#0F172A; padding:16px; border-radius:8px; font-family: monospace; overflow-x:auto; border:1px solid rgba(255,255,255,0.05);">$1</pre>');
    
    // Lists
    html = html.replace(/^\s*-\s+(.*$)/gim, '<li style="margin-left: 20px; color:#E2E8F0; list-style-type: disc;">$1</li>');
    html = html.replace(/^\s*\d+\.\s+(.*$)/gim, '<li style="margin-left: 20px; color:#E2E8F0; list-style-type: decimal;">$1</li>');

    // Line breaks
    html = html.replace(/\n/g, '<br />');

    return html;
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#0B1120', gap: '16px' }}>
        <Spin size="large" />
        <div style={{ color: '#64748B' }}>Loading event details...</div>
      </div>
    );
  }

  if (!event) return null;

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#0B1120',
        color: '#F8FAFC',
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        paddingBottom: '80px'
      }}
    >
      {/* Dynamic Background glows */}
      <div style={{ position: 'absolute', top: '15%', left: '5%', width: 300, height: 300, background: '#00629B', opacity: 0.1, borderRadius: '50%', filter: 'blur(100px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '15%', right: '5%', width: 320, height: 320, background: '#00B5E2', opacity: 0.08, borderRadius: '50%', filter: 'blur(120px)', pointerEvents: 'none' }} />

      {/* Navigation Toolbar */}
      <div style={{ maxWidth: 1100, margin: '24px auto 0 auto', padding: '0 20px' }}>
        <Button
          type="text"
          icon={<ArrowLeftOutlined style={{ color: '#00B5E2' }} />}
          onClick={() => navigate('/public-events')}
          style={{
            color: '#F8FAFC',
            fontWeight: 600,
            display: 'inline-flex',
            alignItems: 'center',
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '8px',
            padding: '6px 14px'
          }}
        >
          Back to Events
        </Button>
      </div>

      {/* EVENT BANNER HERO */}
      <div style={{ maxWidth: 1100, margin: '32px auto 0 auto', padding: '0 20px' }}>
        <div
          style={{
            height: '340px',
            position: 'relative',
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: '0 20px 45px rgba(0,0,0,0.4)',
            border: '1px solid rgba(255, 255, 255, 0.08)'
          }}
        >
          <img
            src={event.bannerUrl || 'https://via.placeholder.com/1200x600?text=IEEE+Event+Banner'}
            alt={event.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          {/* Overlay mask */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              background: 'linear-gradient(to top, rgba(11, 17, 32, 0.95) 0%, rgba(11, 17, 32, 0.4) 60%, rgba(0,0,0,0) 100%)'
            }}
          />
          
          {/* Overlay details */}
          <div style={{ position: 'absolute', bottom: '28px', left: '28px', right: '28px' }}>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
              <Tag color="cyan" style={{ border: 'none', borderRadius: '4px', fontWeight: 700, textTransform: 'uppercase', padding: '2px 8px' }}>{event.status}</Tag>
              <Tag color="blue" style={{ border: 'none', borderRadius: '4px', fontWeight: 700, padding: '2px 8px' }}>{event.category}</Tag>
            </div>
            
            <Title level={1} style={{ color: '#F8FAFC', fontSize: '32px', fontWeight: 800, margin: 0, letterSpacing: '-1px', textShadow: '0 2px 10px rgba(0,0,0,0.4)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {event.title}
            </Title>
          </div>
        </div>
      </div>

      {/* CORE INFO LAYOUT (SPLIT COLUMNS) */}
      <main style={{ maxWidth: 1100, margin: '40px auto 0 auto', padding: '0 20px' }}>
        <Row gutter={[32, 32]}>
          {/* Main Content Area */}
          <Col xs={24} lg={16}>
            {/* Description */}
            <Card
              bordered={false}
              style={{
                background: 'rgba(23, 34, 55, 0.35)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255, 255, 255, 0.04)',
                borderRadius: '16px',
                marginBottom: '32px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
              }}
              styles={{ body: { padding: '32px' } }}
            >
              <Title level={3} style={{ color: '#F8FAFC', fontSize: '20px', fontWeight: 700, marginBottom: '20px', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Event Description
              </Title>
              
              {/* Rich text container */}
              <div
                style={{
                  fontSize: '15px',
                  lineHeight: '1.7',
                  color: '#CBD5E1'
                }}
                dangerouslySetInnerHTML={{ __html: parseMarkdown(event.fullDescription) }}
              />
            </Card>

            {/* Gallery Section */}
            {event.galleryUrls && event.galleryUrls.length > 0 && (
              <Card
                bordered={false}
                style={{
                  background: 'rgba(23, 34, 55, 0.35)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255, 255, 255, 0.04)',
                  borderRadius: '16px',
                  marginBottom: '32px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                }}
                styles={{ body: { padding: '32px' } }}
              >
                <Title level={3} style={{ color: '#F8FAFC', fontSize: '20px', fontWeight: 700, marginBottom: '20px', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Event Gallery
                </Title>
                
                <Image.PreviewGroup>
                  <Row gutter={[12, 12]}>
                    {event.galleryUrls.map((url, index) => (
                      <Col xs={12} sm={8} md={6} key={index}>
                        <div
                          style={{
                            borderRadius: '8px',
                            overflow: 'hidden',
                            border: '1px solid rgba(255, 255, 255, 0.05)',
                            height: '110px',
                            cursor: 'zoom-in'
                          }}
                        >
                          <Image
                            src={url}
                            alt={`Gallery image ${index + 1}`}
                            style={{ width: '100%', height: '100px', objectFit: 'cover' }}
                            wrapperStyle={{ width: '100%', height: '100%' }}
                          />
                        </div>
                      </Col>
                    ))}
                  </Row>
                </Image.PreviewGroup>
              </Card>
            )}

            {/* Embedded Video Highlights */}
            {event.videoUrl && (
              <Card
                bordered={false}
                style={{
                  background: 'rgba(23, 34, 55, 0.35)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255, 255, 255, 0.04)',
                  borderRadius: '16px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                }}
                styles={{ body: { padding: '32px' } }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
                  <PlayCircleOutlined style={{ color: '#00B5E2', fontSize: '20px' }} />
                  <Title level={3} style={{ color: '#F8FAFC', fontSize: '20px', fontWeight: 700, margin: 0, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    Video Highlights
                  </Title>
                </div>
                
                <div
                  style={{
                    borderRadius: '12px',
                    overflow: 'hidden',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    boxShadow: '0 8px 25px rgba(0,0,0,0.3)'
                  }}
                >
                  <video
                    src={event.videoUrl}
                    controls
                    style={{ width: '100%', display: 'block', maxHeight: '420px', background: '#000000' }}
                  />
                </div>
              </Card>
            )}
          </Col>

          {/* Sidebar Area */}
          <Col xs={24} lg={8}>
            {/* Logistics & Registration */}
            <Card
              bordered={false}
              style={{
                background: 'rgba(23, 34, 55, 0.35)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255, 255, 255, 0.04)',
                borderRadius: '16px',
                marginBottom: '24px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
              }}
              styles={{ body: { padding: '24px' } }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', marginBottom: '24px' }}>
                {/* Date */}
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <CalendarOutlined style={{ color: '#00B5E2', fontSize: '18px', marginTop: '2px' }} />
                  <div>
                    <Text style={{ color: '#64748B', display: 'block', fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Date & Time</Text>
                    <Text style={{ color: '#F8FAFC', fontSize: '14px', fontWeight: 600 }}>{dayjs(event.eventDate).format('MMMM DD, YYYY h:mm A')}</Text>
                  </div>
                </div>
                {/* Venue */}
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <EnvironmentOutlined style={{ color: '#00B5E2', fontSize: '18px', marginTop: '2px' }} />
                  <div>
                    <Text style={{ color: '#64748B', display: 'block', fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Venue Location</Text>
                    <Text style={{ color: '#F8FAFC', fontSize: '14px', fontWeight: 600 }}>{event.venue}</Text>
                  </div>
                </div>
              </div>

              {/* Action Registration Button */}
              {event.status === 'Upcoming' ? (
                event.registrationLink ? (
                  <Button
                    type="primary"
                    block
                    icon={<LinkOutlined />}
                    onClick={() => window.open(event.registrationLink, '_blank')}
                    style={{
                      height: '46px',
                      background: 'linear-gradient(90deg, #00629B 0%, #00B5E2 100%)',
                      border: 'none',
                      fontWeight: 700,
                      fontSize: '14px',
                      borderRadius: '10px',
                      boxShadow: '0 4px 15px rgba(0, 181, 226, 0.2)'
                    }}
                  >
                    Register For Event
                  </Button>
                ) : (
                  <Button
                    type="primary"
                    block
                    icon={<LinkOutlined />}
                    onClick={() => setIsModalOpen(true)}
                    style={{
                      height: '46px',
                      background: 'linear-gradient(90deg, #00629B 0%, #00B5E2 100%)',
                      border: 'none',
                      fontWeight: 700,
                      fontSize: '14px',
                      borderRadius: '10px',
                      boxShadow: '0 4px 15px rgba(0, 181, 226, 0.2)'
                    }}
                  >
                    Register For Event
                  </Button>
                )
              ) : (
                <Button
                  block
                  disabled
                  style={{
                    height: '46px',
                    background: 'rgba(255,255,255,0.03)',
                    color: '#64748B',
                    border: '1px solid rgba(255,255,255,0.05)',
                    fontWeight: 600,
                    borderRadius: '10px'
                  }}
                >
                  Registration Closed
                </Button>
              )}
            </Card>

            {/* SDG Alignment */}
            {event.sdgAlignment && event.sdgAlignment.length > 0 && (
              <Card
                bordered={false}
                title={
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#F8FAFC' }}>
                    <TrophyOutlined style={{ color: '#00B5E2' }} />
                    <span style={{ fontSize: '15px', fontWeight: 700, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>SDG Alignments</span>
                  </div>
                }
                style={{
                  background: 'rgba(23, 34, 55, 0.35)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255, 255, 255, 0.04)',
                  borderRadius: '16px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                }}
                styles={{ header: { borderBottom: '1px solid rgba(255,255,255,0.05)', padding: '16px 20px' }, body: { padding: '20px' } }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {event.sdgAlignment.map((sdg, idx) => (
                    <Tag
                      key={idx}
                      color="blue"
                      style={{
                        margin: 0,
                        padding: '6px 12px',
                        borderRadius: '6px',
                        border: '1px solid rgba(0, 181, 226, 0.15)',
                        background: 'rgba(0, 181, 226, 0.05)',
                        color: '#00B5E2',
                        fontWeight: 600,
                        fontSize: '12px',
                        whiteSpace: 'normal',
                        height: 'auto',
                        lineHeight: 1.4
                      }}
                    >
                      {sdg}
                    </Tag>
                  ))}
                </div>
              </Card>
            )}
          </Col>
        </Row>
      </main>

      {/* Registration Modal */}
      <Modal
        title={<span style={{ color: '#F8FAFC', fontWeight: 800 }}>Register for Event: {event.title}</span>}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
        styles={{ content: { background: '#0F172A', border: '1px solid rgba(255, 255, 255, 0.08)' } }}
      >
        <Form
          form={regForm}
          layout="vertical"
          onFinish={handleRegister}
          size="large"
          style={{ marginTop: '20px' }}
        >
          <Form.Item
            name="name"
            label={<span style={{ color: '#94A3B8', fontWeight: 600 }}>Your Name</span>}
            rules={[{ required: true, message: 'Please enter your name!' }]}
          >
            <Input placeholder="Enter your full name" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', color: '#F8FAFC' }} />
          </Form.Item>

          <Form.Item
            name="email"
            label={<span style={{ color: '#94A3B8', fontWeight: 600 }}>Email Address</span>}
            rules={[
              { required: true, message: 'Please enter your email!' },
              { type: 'email', message: 'Please enter a valid email address!' }
            ]}
          >
            <Input placeholder="Enter your email" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', color: '#F8FAFC' }} />
          </Form.Item>

          <Form.Item
            name="contact"
            label={<span style={{ color: '#94A3B8', fontWeight: 600 }}>Contact Number (Optional)</span>}
          >
            <Input placeholder="Enter your mobile/phone number" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', color: '#F8FAFC' }} />
          </Form.Item>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '24px' }}>
            <Button onClick={() => setIsModalOpen(false)} style={{ background: 'transparent', color: '#94A3B8', border: '1px solid rgba(255,255,255,0.08)' }}>
              Cancel
            </Button>
            <Button type="primary" htmlType="submit" loading={submittingReg} style={{ background: '#00629B', border: 'none', fontWeight: 600 }}>
              Submit Registration
            </Button>
          </div>
        </Form>
      </Modal>
    </div>
  );
};
