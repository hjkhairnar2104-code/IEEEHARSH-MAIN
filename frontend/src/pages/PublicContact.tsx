import React, { useState } from 'react';
import { Row, Col, Card, Typography, Input, Form, Button, message, Space } from 'antd';
import { MailOutlined, EnvironmentOutlined, InfoCircleOutlined, SendOutlined } from '@ant-design/icons';
import { contactService } from '../services/contactService';
import { motion } from 'framer-motion';

const { Title, Paragraph, Text } = Typography;

export const PublicContact: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const onFinish = async (values: any) => {
    try {
      setLoading(true);
      const res = await contactService.submitContact({
        name: values.name,
        email: values.email,
        subject: values.subject,
        message: values.message
      });
      if (res.success) {
        message.success(res.message || 'Thank you! Your message was submitted successfully.');
        form.resetFields();
      }
    } catch (err: any) {
      console.error(err);
      const msg = err.response?.data?.message || 'Failed to send message. Please try again.';
      message.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ position: 'relative', color: '#F8FAFC', paddingBottom: '80px', minHeight: '100vh' }}>
      {/* Glow background bulbs */}
      <div style={{ position: 'absolute', top: '15%', left: '10%', width: 280, height: 280, background: '#00629B', opacity: 0.12, borderRadius: '50%', filter: 'blur(100px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '15%', right: '10%', width: 300, height: 300, background: '#00B5E2', opacity: 0.08, borderRadius: '50%', filter: 'blur(110px)', pointerEvents: 'none' }} />

      {/* HEADER HERO */}
      <section style={{ padding: '60px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', padding: '6px 14px', background: 'rgba(0, 181, 226, 0.08)', border: '1px solid rgba(0, 181, 226, 0.2)', borderRadius: '30px', color: '#00B5E2', fontSize: '11px', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '20px' }}>
            <MailOutlined style={{ marginRight: '6px' }} /> Support & Inquiry
          </div>
          <Title level={1} style={{ color: '#F8FAFC', fontSize: '38px', fontWeight: 800, letterSpacing: '-1px', marginBottom: '16px', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Get In{' '}
            <span style={{ background: 'linear-gradient(90deg, #00B5E2 0%, #00629B 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Touch With Us
            </span>
          </Title>
          <Paragraph style={{ color: '#94A3B8', fontSize: '15px', lineHeight: 1.6, maxWidth: 620, margin: '0 auto' }}>
            Have questions about upcoming events, blogs, memberships, or partnerships? Send us a message below.
          </Paragraph>
        </div>
      </section>

      {/* MAIN TWO COLUMN CONTENT */}
      <main style={{ maxWidth: 1050, margin: '0 auto', padding: '0 24px' }}>
        <Row gutter={[32, 32]}>
          {/* Left Column: Details */}
          <Col xs={24} md={10}>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Title level={3} style={{ color: '#F8FAFC', fontWeight: 700, marginBottom: '24px', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Contact Information
              </Title>
              <Paragraph style={{ color: '#94A3B8', fontSize: '14px', lineHeight: 1.6, marginBottom: '30px' }}>
                Fill out the form and our committee members will reach out to you within 2 business days.
              </Paragraph>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'rgba(0,181,226,0.1)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#00B5E2', fontSize: '18px' }}>
                    <MailOutlined />
                  </div>
                  <div>
                    <Text style={{ display: 'block', color: '#64748B', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase' }}>Email Inquiry</Text>
                    <Text style={{ color: '#F8FAFC', fontSize: '14px', fontWeight: 600 }}>info@ieeepune.org</Text>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'rgba(0,181,226,0.1)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#00B5E2', fontSize: '18px' }}>
                    <EnvironmentOutlined />
                  </div>
                  <div>
                    <Text style={{ display: 'block', color: '#64748B', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase' }}>Affiliation Hub</Text>
                    <Text style={{ color: '#F8FAFC', fontSize: '14px', fontWeight: 600 }}>IEEE Pune Section, Pune, MH, India</Text>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'rgba(0,181,226,0.1)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#00B5E2', fontSize: '18px' }}>
                    <InfoCircleOutlined />
                  </div>
                  <div>
                    <Text style={{ display: 'block', color: '#64748B', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase' }}>Office Hours</Text>
                    <Text style={{ color: '#F8FAFC', fontSize: '14px', fontWeight: 600 }}>Monday - Friday, 10:00 AM - 6:00 PM IST</Text>
                  </div>
                </div>
              </div>
            </motion.div>
          </Col>

          {/* Right Column: Form */}
          <Col xs={24} md={14}>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card
                style={{
                  background: 'rgba(23, 34, 55, 0.4)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  borderRadius: '16px',
                  boxShadow: '0 15px 35px rgba(0,0,0,0.2)'
                }}
                styles={{ body: { padding: '32px' } }}
              >
                <Form
                  form={form}
                  layout="vertical"
                  onFinish={onFinish}
                  size="large"
                >
                  <Form.Item
                    name="name"
                    label={<span style={{ color: '#E2E8F0', fontWeight: 600 }}>Your Name</span>}
                    rules={[{ required: true, message: 'Please enter your name!' }]}
                  >
                    <Input 
                      placeholder="E.g. Dr. Ramesh Kumar" 
                      style={{ background: 'rgba(15, 23, 42, 0.6)', border: '1px solid rgba(255,255,255,0.08)', color: '#F8FAFC' }} 
                    />
                  </Form.Item>

                  <Form.Item
                    name="email"
                    label={<span style={{ color: '#E2E8F0', fontWeight: 600 }}>Email Address</span>}
                    rules={[
                      { required: true, message: 'Please enter your email!' },
                      { type: 'email', message: 'Please enter a valid email address!' }
                    ]}
                  >
                    <Input 
                      placeholder="E.g. ramesh@example.com" 
                      style={{ background: 'rgba(15, 23, 42, 0.6)', border: '1px solid rgba(255,255,255,0.08)', color: '#F8FAFC' }} 
                    />
                  </Form.Item>

                  <Form.Item
                    name="subject"
                    label={<span style={{ color: '#E2E8F0', fontWeight: 600 }}>Subject (Optional)</span>}
                  >
                    <Input 
                      placeholder="E.g. Inquiring about membership benefits" 
                      style={{ background: 'rgba(15, 23, 42, 0.6)', border: '1px solid rgba(255,255,255,0.08)', color: '#F8FAFC' }} 
                    />
                  </Form.Item>

                  <Form.Item
                    name="message"
                    label={<span style={{ color: '#E2E8F0', fontWeight: 600 }}>Your Message</span>}
                    rules={[{ required: true, message: 'Please write your message!' }]}
                  >
                    <Input.TextArea 
                      placeholder="Write details of your inquiry..." 
                      rows={5} 
                      style={{ background: 'rgba(15, 23, 42, 0.6)', border: '1px solid rgba(255,255,255,0.08)', color: '#F8FAFC' }} 
                    />
                  </Form.Item>

                  <Button
                    type="primary"
                    htmlType="submit"
                    loading={loading}
                    icon={<SendOutlined />}
                    block
                    style={{
                      height: '46px',
                      background: 'linear-gradient(90deg, #00629B 0%, #00B5E2 100%)',
                      border: 'none',
                      fontWeight: 700,
                      fontSize: '15px',
                      borderRadius: '8px',
                      marginTop: '8px',
                      boxShadow: '0 4px 15px rgba(0, 181, 226, 0.2)'
                    }}
                  >
                    Send Message
                  </Button>
                </Form>
              </Card>
            </motion.div>
          </Col>
        </Row>
      </main>
    </div>
  );
};
