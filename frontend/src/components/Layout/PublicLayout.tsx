import React, { useState } from 'react';
import { Layout, Menu, Button, Input, Form, message, Typography, Space } from 'antd';
import { 
  LoginOutlined, 
  MailOutlined, 
  LinkedinOutlined, 
  TwitterOutlined, 
  InfoCircleOutlined, 
  DashboardOutlined 
} from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { newsletterService } from '../../services/newsletterService';
import { motion } from 'framer-motion';

const { Header, Content, Footer } = Layout;
const { Title, Text, Paragraph } = Typography;

interface PublicLayoutProps {
  children: React.ReactNode;
}

export const PublicLayout: React.FC<PublicLayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, admin, logout } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [form] = Form.useForm();

  const handleSubscribe = async (values: { email: string }) => {
    try {
      setSubmitting(true);
      const res = await newsletterService.subscribe(values.email);
      if (res.success) {
        message.success(res.message || 'Thank you for subscribing!');
        form.resetFields();
      }
    } catch (err: any) {
      console.error(err);
      const msg = err.response?.data?.message || 'Subscription failed. Please try again.';
      message.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const navItems = [
    { key: '/', label: 'Home' },
    { key: '/about', label: 'About' },
    { key: '/public-events', label: 'Events' },
    { key: '/public-blogs', label: 'Blogs' },
    { key: '/public-gallery', label: 'Gallery' },
    { key: '/contact', label: 'Contact' },
  ];

  const handleMenuClick = ({ key }: { key: string }) => {
    navigate(key);
  };

  const getActiveKey = () => {
    const path = location.pathname;
    if (path === '/' || path === '/about' || path === '/public-events' || path === '/public-blogs' || path === '/public-gallery' || path === '/contact') {
      return path;
    }
    if (path.startsWith('/public-events')) return '/public-events';
    if (path.startsWith('/public-blogs')) return '/public-blogs';
    return '/';
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    message.success('Logged out successfully.');
  };

  const isIEEEAdmin = isAuthenticated && admin && (
    admin.email.toLowerCase().endsWith('@ieee.org') || 
    admin.email.toLowerCase().endsWith('@ieeepune.org')
  );

  return (
    <Layout style={{ minHeight: '100vh', background: '#0B1120', display: 'flex', flexDirection: 'column' }}>
      {/* HEADER / NAVIGATION */}
      <Header
        style={{
          borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
          background: 'rgba(11, 17, 32, 0.75)',
          backdropFilter: 'blur(12px)',
          position: 'sticky',
          top: 0,
          zIndex: 100,
          padding: '0 24px',
          height: '72px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ maxWidth: 1200, width: '100%', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {/* Logo Brand */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }} onClick={() => navigate('/')}>
            <div style={{ width: '38px', height: '38px', borderRadius: '8px', background: 'linear-gradient(135deg, #00629B 0%, #00B5E2 100%)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 800, color: '#FFFFFF', fontSize: '20px' }}>I</div>
            <div style={{ lineHeight: 1.2 }}>
              <div style={{ color: '#F8FAFC', fontWeight: 800, fontSize: '15px', letterSpacing: '-0.5px' }}>IEEE Pune Section</div>
              <div style={{ color: '#00B5E2', fontWeight: 700, fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.8px' }}>Young Professionals</div>
            </div>
          </div>

          {/* Navigation Links */}
          <div style={{ flexGrow: 1, display: 'flex', justifyContent: 'center', margin: '0 24px' }}>
            <Menu
              theme="dark"
              mode="horizontal"
              selectedKeys={[getActiveKey()]}
              onClick={handleMenuClick}
              items={navItems}
              style={{
                background: 'transparent',
                borderBottom: 0,
                width: 'auto',
                fontSize: '15px',
                fontWeight: 600,
              }}
            />
          </div>

          {/* Call-to-action shortcut */}
          <Space size={12}>
            {isIEEEAdmin && (
              <Button
                type="primary"
                icon={<DashboardOutlined />}
                onClick={() => navigate('/dashboard')}
                style={{
                  color: '#F8FAFC',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  background: '#00629B',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '6px 18px',
                  height: '40px',
                }}
              >
                Admin Dashboard
              </Button>
            )}

            {isAuthenticated ? (
              <Button
                type="text"
                onClick={handleLogout}
                style={{
                  color: '#FF4D4F',
                  fontWeight: 600,
                  background: 'rgba(255, 77, 79, 0.05)',
                  border: '1px solid rgba(255, 77, 79, 0.15)',
                  borderRadius: '8px',
                  height: '40px',
                }}
              >
                Logout
              </Button>
            ) : (
              <Button
                type="text"
                icon={<LoginOutlined style={{ color: '#00B5E2' }} />}
                onClick={() => navigate('/login')}
                style={{
                  color: '#F8FAFC',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '8px',
                  padding: '6px 18px',
                  height: '40px',
                }}
              >
                Login
              </Button>
            )}
          </Space>
        </div>
      </Header>

      {/* CORE CONTENT */}
      <Content style={{ flexGrow: 1, position: 'relative', overflow: 'hidden' }}>
        {children}
      </Content>

      {/* FOOTER */}
      <Footer
        style={{
          background: 'rgba(9, 15, 29, 0.95)',
          borderTop: '1px solid rgba(255, 255, 255, 0.04)',
          padding: '60px 24px 30px 24px',
          color: '#94A3B8',
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          zIndex: 5,
        }}
      >
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', justifyContent: 'space-between', marginBottom: '50px' }}>
            {/* Column 1: Identity */}
            <div style={{ maxWidth: '360px', flex: '1 1 300px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '18px' }}>
                <div style={{ width: '30px', height: '30px', borderRadius: '6px', background: 'linear-gradient(135deg, #00629B 0%, #00B5E2 100%)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 800, color: '#FFFFFF', fontSize: '15px' }}>I</div>
                <span style={{ color: '#F8FAFC', fontWeight: 800, fontSize: '17px', letterSpacing: '-0.5px' }}>IEEE Pune YP</span>
              </div>
              <Paragraph style={{ color: '#64748B', fontSize: '13px', lineHeight: 1.6 }}>
                IEEE Pune Section Young Professionals connects graduates and early-career professionals to a worldwide community, encouraging local growth, development, and high-impact technology projects.
              </Paragraph>
              <Space size={12} style={{ marginTop: '10px' }}>
                <Button shape="circle" icon={<LinkedinOutlined />} onClick={() => window.open('https://linkedin.com', '_blank')} style={{ background: 'rgba(255,255,255,0.03)', color: '#94A3B8', border: '1px solid rgba(255,255,255,0.08)' }} />
                <Button shape="circle" icon={<TwitterOutlined />} onClick={() => window.open('https://twitter.com', '_blank')} style={{ background: 'rgba(255,255,255,0.03)', color: '#94A3B8', border: '1px solid rgba(255,255,255,0.08)' }} />
              </Space>
            </div>

            {/* Column 2: Navigation Links */}
            <div style={{ flex: '1 1 150px' }}>
              <Title level={5} style={{ color: '#F8FAFC', marginBottom: '20px', fontSize: '14px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Quick Navigation</Title>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {navItems.map(item => (
                  <span 
                    key={item.key} 
                    onClick={() => navigate(item.key)} 
                    style={{ cursor: 'pointer', transition: 'color 0.2s', fontSize: '13px' }}
                    className="hover-blue"
                  >
                    {item.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Column 3: Contact & Info */}
            <div style={{ flex: '1 1 200px' }}>
              <Title level={5} style={{ color: '#F8FAFC', marginBottom: '20px', fontSize: '14px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Contact Info</Title>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px' }}>
                <div>
                  <Text style={{ display: 'block', color: '#64748B', fontWeight: 600 }}>Email Address</Text>
                  <Text style={{ color: '#F8FAFC' }}>info@ieeepune.org</Text>
                </div>
                <div>
                  <Text style={{ display: 'block', color: '#64748B', fontWeight: 600 }}>Venue Office</Text>
                  <Text style={{ color: '#F8FAFC' }}>Pune, Maharashtra, India</Text>
                </div>
              </div>
            </div>

            {/* Column 4: Newsletter Subscription Form */}
            <div style={{ maxWidth: '320px', flex: '1 1 280px' }}>
              <Title level={5} style={{ color: '#F8FAFC', marginBottom: '14px', fontSize: '14px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Newsletter Subscription</Title>
              <Paragraph style={{ color: '#64748B', fontSize: '12px', marginBottom: '16px' }}>
                Subscribe to stay updated with our latest technology conferences, hackathons, and networking dinners.
              </Paragraph>
              <Form form={form} onFinish={handleSubscribe}>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <Form.Item
                    name="email"
                    rules={[
                      { required: true, message: 'Email is required' },
                      { type: 'email', message: 'Enter a valid email' }
                    ]}
                    style={{ flexGrow: 1, margin: 0 }}
                  >
                    <Input 
                      placeholder="Enter email address" 
                      prefix={<MailOutlined style={{ color: '#475569' }} />} 
                      style={{ background: 'rgba(15, 23, 42, 0.6)', border: '1px solid rgba(255, 255, 255, 0.08)', color: '#F8FAFC', height: '40px' }}
                    />
                  </Form.Item>
                  <Button 
                    type="primary" 
                    htmlType="submit" 
                    loading={submitting} 
                    style={{ height: '40px', background: '#00629B', border: 'none', fontWeight: 600 }}
                  >
                    Subscribe
                  </Button>
                </div>
              </Form>
            </div>
          </div>

          {/* Copyright Divider */}
          <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.05)', paddingTop: '24px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
            <span style={{ fontSize: '12px', color: '#64748B' }}>
              IEEE Pune Section Young Professionals © {new Date().getFullYear()}. All Rights Reserved.
            </span>
            <div style={{ display: 'flex', gap: '16px', fontSize: '12px' }}>
              <span onClick={() => navigate('/login')} style={{ cursor: 'pointer', color: '#64748B' }}>Admin Login</span>
              <span style={{ color: '#64748B' }}>Privacy Policy</span>
            </div>
          </div>
        </div>
      </Footer>
    </Layout>
  );
};
