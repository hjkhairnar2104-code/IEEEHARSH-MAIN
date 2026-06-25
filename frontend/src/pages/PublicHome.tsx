import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Typography, Tag, Button, Spin, Alert, Empty, Space } from 'antd';
import { CalendarOutlined, EnvironmentOutlined, ArrowRightOutlined, AlertOutlined, ProjectOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { eventService, EventItem } from '../services/eventService';
import { blogService, BlogItem } from '../services/blogService';
import { announcementService, AnnouncementItem } from '../services/announcementService';
import { motion } from 'framer-motion';
import dayjs from 'dayjs';

const { Title, Paragraph, Text } = Typography;

export const PublicHome: React.FC = () => {
  const navigate = useNavigate();
  const [loadingEvents, setLoadingEvents] = useState(true);
  const [loadingBlogs, setLoadingBlogs] = useState(true);
  const [featuredEvents, setFeaturedEvents] = useState<EventItem[]>([]);
  const [latestBlogs, setLatestBlogs] = useState<BlogItem[]>([]);
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);

  useEffect(() => {
    // 1. Fetch announcements
    const fetchAnnouncements = async () => {
      try {
        const res = await announcementService.getAnnouncements();
        if (res.success && res.announcements) {
          setAnnouncements(res.announcements.filter(a => a.isActive));
        }
      } catch (err) {
        console.error('Failed to load announcements', err);
      }
    };

    // 2. Fetch events (upcoming)
    const fetchFeaturedEvents = async () => {
      try {
        setLoadingEvents(true);
        const res = await eventService.getEvents({ limit: 10, status: 'Upcoming' });
        if (res.success && res.events) {
          const sorted = res.events
            .filter(e => !e.isDeleted)
            .sort((a, b) => new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime())
            .slice(0, 3);
          setFeaturedEvents(sorted);
        }
      } catch (err) {
        console.error('Failed to load events', err);
      } finally {
        setLoadingEvents(false);
      }
    };

    // 3. Fetch latest blogs
    const fetchLatestBlogs = async () => {
      try {
        setLoadingBlogs(true);
        const res = await blogService.getBlogs({ limit: 3, status: 'Published' });
        if (res.success && res.blogs) {
          setLatestBlogs(res.blogs.slice(0, 3));
        }
      } catch (err) {
        console.error('Failed to load blogs', err);
      } finally {
        setLoadingBlogs(false);
      }
    };

    fetchAnnouncements();
    fetchFeaturedEvents();
    fetchLatestBlogs();
  }, []);

  return (
    <div style={{ position: 'relative', color: '#F8FAFC', paddingBottom: '60px' }}>
      {/* Dynamic Glowing background nodes */}
      <motion.div
        animate={{
          x: [0, 30, -20, 0],
          y: [0, -40, 20, 0],
          scale: [1, 1.05, 0.95, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{ position: 'absolute', top: '5%', left: '10%', width: 320, height: 320, background: '#00629B', opacity: 0.15, borderRadius: '50%', filter: 'blur(110px)', pointerEvents: 'none' }}
      />
      <motion.div
        animate={{
          x: [0, -40, 30, 0],
          y: [0, 30, -30, 0],
          scale: [1, 0.95, 1.05, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{ position: 'absolute', top: '35%', right: '5%', width: 350, height: 350, background: '#00B5E2', opacity: 0.1, borderRadius: '50%', filter: 'blur(130px)', pointerEvents: 'none' }}
      />
      <motion.div
        animate={{
          x: [0, 25, -15, 0],
          y: [0, -30, 25, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{ position: 'absolute', bottom: '10%', left: '20%', width: 280, height: 280, background: '#00B5E2', opacity: 0.08, borderRadius: '50%', filter: 'blur(100px)', pointerEvents: 'none' }}
      />

      {/* ANNOUNCEMENTS BAR */}
      {announcements.length > 0 && (
        <div style={{ background: 'linear-gradient(90deg, rgba(0,98,155,0.2) 0%, rgba(0,181,226,0.2) 100%)', borderBottom: '1px solid rgba(0,181,226,0.3)', padding: '10px 24px' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <AlertOutlined style={{ color: '#00B5E2', fontSize: '16px' }} />
            <span style={{ fontWeight: 700, fontSize: '11px', textTransform: 'uppercase', color: '#00B5E2', letterSpacing: '1px' }}>Announcements:</span>
            <div style={{ flexGrow: 1, overflow: 'hidden', whiteSpace: 'nowrap', position: 'relative' }}>
              <div className="marquee" style={{ display: 'inline-block', paddingLeft: '100%', animation: 'marquee 25s linear infinite', color: '#E2E8F0', fontSize: '14px' }}>
                {announcements.map((ann, i) => (
                  <span key={ann.id} style={{ marginRight: '60px' }}>
                    <strong>{ann.title}</strong>: {ann.content}
                    {ann.link && (
                      <a href={ann.link} target="_blank" rel="noreferrer" style={{ marginLeft: '6px', color: '#00B5E2', textDecoration: 'underline' }}>
                        Learn More &rarr;
                      </a>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* HERO SECTION */}
      <section style={{ padding: '80px 24px', textAlign: 'center', position: 'relative' }}>
        <div style={{ maxWidth: 850, margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '6px 16px',
                background: 'rgba(0, 181, 226, 0.08)',
                border: '1px solid rgba(0, 181, 226, 0.2)',
                borderRadius: '30px',
                color: '#00B5E2',
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                marginBottom: '24px'
              }}
            >
              <ProjectOutlined style={{ marginRight: '8px' }} /> IEEE Young Professionals
            </div>
            
            <Title level={1} style={{ color: '#F8FAFC', fontSize: '48px', fontWeight: 800, letterSpacing: '-1.5px', marginBottom: '20px', fontFamily: "'Plus Jakarta Sans', sans-serif", lineHeight: 1.15 }}>
              Empowering the Next Generation of{' '}
              <span
                style={{
                  background: 'linear-gradient(90deg, #00B5E2 0%, #00629B 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Technology Leaders
              </span>
            </Title>
            
            <Paragraph style={{ color: '#94A3B8', fontSize: '18px', lineHeight: 1.65, maxWidth: 660, margin: '0 auto 40px auto' }}>
              Welcome to the IEEE Pune Section Young Professionals. We host events, workshops, networking meetups, and publish blogs to help early career engineers develop professionally.
            </Paragraph>

            <Space size={16}>
              <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.98 }} style={{ display: 'inline-block' }}>
                <Button
                  type="primary"
                  onClick={() => navigate('/public-events')}
                  style={{
                    height: '48px',
                    padding: '0 28px',
                    background: 'linear-gradient(90deg, #00629B 0%, #00B5E2 100%)',
                    border: 'none',
                    fontWeight: 700,
                    fontSize: '15px',
                    borderRadius: '8px',
                    boxShadow: '0 4px 15px rgba(0, 181, 226, 0.25)'
                  }}
                >
                  Explore Events
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.98 }} style={{ display: 'inline-block' }}>
                <Button
                  onClick={() => navigate('/about')}
                  style={{
                    height: '48px',
                    padding: '0 28px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    color: '#F8FAFC',
                    fontWeight: 600,
                    fontSize: '15px',
                    borderRadius: '8px'
                  }}
                >
                  About Section
                </Button>
              </motion.div>
            </Space>
          </motion.div>
        </div>
      </section>

      {/* FEATURED UPCOMING EVENTS */}
      <section style={{ maxWidth: 1200, margin: '40px auto 60px auto', padding: '0 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px' }}>
          <div>
            <div style={{ color: '#00B5E2', textTransform: 'uppercase', fontSize: '11px', fontWeight: 700, letterSpacing: '1.5px', marginBottom: '8px' }}>Upcoming Highlights</div>
            <Title level={2} style={{ color: '#F8FAFC', margin: 0, fontWeight: 800, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Featured Events</Title>
          </div>
          <Button type="link" onClick={() => navigate('/public-events')} style={{ color: '#00B5E2', fontWeight: 700, padding: 0 }}>
            View All Events <ArrowRightOutlined />
          </Button>
        </div>

        {loadingEvents ? (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <Spin size="large" />
          </div>
        ) : featuredEvents.length === 0 ? (
          <Card style={{ background: 'rgba(23, 34, 55, 0.25)', border: '1px dashed rgba(255,255,255,0.08)', borderRadius: '16px', textAlign: 'center', padding: '30px' }}>
            <Empty description={<span style={{ color: '#64748B' }}>No upcoming events scheduled right now. Check back soon!</span>} />
          </Card>
        ) : (
          <Row gutter={[24, 24]}>
            {featuredEvents.map((event, idx) => (
              <Col xs={24} md={8} key={event.id}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  whileHover={{ y: -8, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <Card
                    hoverable
                    onClick={() => navigate(`/public-events/${event.id}`)}
                    style={{
                      background: 'rgba(23, 34, 55, 0.4)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255, 255, 255, 0.05)',
                      borderRadius: '16px',
                      overflow: 'hidden',
                      height: '100%',
                      boxShadow: '0 8px 20px rgba(0,0,0,0.15)'
                    }}
                    styles={{ body: { padding: '20px', display: 'flex', flexDirection: 'column', height: '100%' } }}
                  >
                    <div style={{ margin: '-20px -20px 18px -20px', height: '160px', position: 'relative', overflow: 'hidden' }}>
                      <img src={event.bannerUrl || 'https://via.placeholder.com/600x400?text=IEEE+Event'} alt={event.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <div style={{ position: 'absolute', top: 10, right: 10 }}>
                        <Tag color="cyan" style={{ border: 'none', fontWeight: 700, fontSize: '9px', textTransform: 'uppercase' }}>Upcoming</Tag>
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#00B5E2', fontSize: '12px', fontWeight: 600, marginBottom: '8px' }}>
                        <CalendarOutlined />
                        <span>{dayjs(event.eventDate).format('MMMM DD, YYYY')}</span>
                      </div>
                      <Title level={4} style={{ color: '#F8FAFC', margin: '0 0 8px 0', fontSize: '17px', fontWeight: 700, lineHeight: 1.35, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                        {event.title}
                      </Title>
                      <Paragraph style={{ color: '#94A3B8', fontSize: '13px', lineHeight: 1.5, margin: '0 0 16px 0', flexGrow: 1 }} ellipsis={{ rows: 2 }}>
                        {event.shortDescription}
                      </Paragraph>
                      <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.05)', paddingTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#64748B', fontSize: '12px' }}>
                          <EnvironmentOutlined />
                          <span style={{ maxWidth: '140px' }} className="truncate">{event.venue}</span>
                        </span>
                        <span style={{ color: '#00B5E2', fontWeight: 700, fontSize: '12px' }}>Register &rarr;</span>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        )}
      </section>

      {/* MISSION BRIEF SECTION */}
      <section style={{ background: 'rgba(15, 23, 42, 0.4)', borderTop: '1px solid rgba(255,255,255,0.03)', borderBottom: '1px solid rgba(255,255,255,0.03)', padding: '70px 24px', overflow: 'hidden' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          style={{ maxWidth: 1000, margin: '0 auto', textAlign: 'center' }}
        >
          <div style={{ color: '#00B5E2', textTransform: 'uppercase', fontSize: '11px', fontWeight: 700, letterSpacing: '1.5px', marginBottom: '12px' }}>Who We Are</div>
          <Title level={2} style={{ color: '#F8FAFC', fontWeight: 800, fontSize: '28px', marginBottom: '24px', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Advancing Technology for Humanity in Pune
          </Title>
          <Paragraph style={{ color: '#94A3B8', fontSize: '15px', lineHeight: 1.7, maxWidth: 750, margin: '0 auto 30px auto' }}>
            The IEEE Pune Section Young Professionals Affinity Group is dedicated to helping graduates and early-career members make a smooth transition from college to a successful professional career. We provide tools, resources, events, and mentorship to nurture engineering capabilities.
          </Paragraph>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }} style={{ display: 'inline-block' }}>
            <Button onClick={() => navigate('/about')} style={{ background: '#00629B', color: '#F8FAFC', border: 'none', fontWeight: 600, height: '42px', padding: '0 24px', borderRadius: '6px' }}>
              Learn More About Us
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* LATEST BLOGS */}
      <section style={{ maxWidth: 1200, margin: '60px auto 20px auto', padding: '0 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px' }}>
          <div>
            <div style={{ color: '#00B5E2', textTransform: 'uppercase', fontSize: '11px', fontWeight: 700, letterSpacing: '1.5px', marginBottom: '8px' }}>Insightful Articles</div>
            <Title level={2} style={{ color: '#F8FAFC', margin: 0, fontWeight: 800, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Latest Blogs & News</Title>
          </div>
          <Button type="link" onClick={() => navigate('/public-blogs')} style={{ color: '#00B5E2', fontWeight: 700, padding: 0 }}>
            Read All Blogs <ArrowRightOutlined />
          </Button>
        </div>

        {loadingBlogs ? (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <Spin size="large" />
          </div>
        ) : latestBlogs.length === 0 ? (
          <Card style={{ background: 'rgba(23, 34, 55, 0.25)', border: '1px dashed rgba(255,255,255,0.08)', borderRadius: '16px', textAlign: 'center', padding: '30px' }}>
            <Empty description={<span style={{ color: '#64748B' }}>No blog posts published yet.</span>} />
          </Card>
        ) : (
          <Row gutter={[24, 24]}>
            {latestBlogs.map((blog, idx) => (
              <Col xs={24} md={8} key={blog.id}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  whileHover={{ y: -8, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <Card
                    hoverable
                    onClick={() => navigate(`/public-blogs/${blog.id}`)}
                    style={{
                      background: 'rgba(23, 34, 55, 0.4)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255, 255, 255, 0.05)',
                      borderRadius: '16px',
                      overflow: 'hidden',
                      height: '100%',
                      boxShadow: '0 8px 20px rgba(0,0,0,0.15)'
                    }}
                    styles={{ body: { padding: '20px', display: 'flex', flexDirection: 'column', height: '100%' } }}
                  >
                    <div style={{ margin: '-20px -20px 18px -20px', height: '160px', overflow: 'hidden' }}>
                      <img src={blog.thumbnailUrl || 'https://via.placeholder.com/600x400?text=IEEE+Blog'} alt={blog.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                      <div style={{ color: '#00B5E2', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', marginBottom: '8px' }}>
                        {blog.tags && blog.tags.length > 0 ? blog.tags[0] : 'Technology'}
                      </div>
                      <Title level={4} style={{ color: '#F8FAFC', margin: '0 0 12px 0', fontSize: '17px', fontWeight: 700, lineHeight: 1.35, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                        {blog.title}
                      </Title>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', borderTop: '1px solid rgba(255, 255, 255, 0.05)', paddingTop: '12px' }}>
                        <span style={{ color: '#64748B', fontSize: '11px' }}>By {blog.author_name || 'IEEE Author'}</span>
                        <span style={{ color: '#64748B', fontSize: '11px' }}>{dayjs(blog.createdAt).format('MMM DD, YYYY')}</span>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        )}
      </section>

      {/* CSS For Marquee Animation */}
      <style>{`
        @keyframes marquee {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-100%, 0, 0); }
        }
      `}</style>
    </div>
  );
};
