import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Typography, Avatar, Spin, Space, Button, Empty } from 'antd';
import { LinkedinOutlined, ContactsOutlined, SolutionOutlined } from '@ant-design/icons';
import { teamService, TeamMemberItem } from '../services/teamService';
import { motion } from 'framer-motion';

const { Title, Paragraph, Text } = Typography;

export const PublicAbout: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [teamMembers, setTeamMembers] = useState<TeamMemberItem[]>([]);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        setLoading(true);
        const res = await teamService.getTeam();
        if (res.success && res.teamMembers) {
          // Sort members by orderIndex ascending
          const sorted = res.teamMembers.sort((a, b) => a.orderIndex - b.orderIndex);
          setTeamMembers(sorted);
        }
      } catch (err) {
        console.error('Failed to load team members', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTeam();
  }, []);

  return (
    <div style={{ position: 'relative', color: '#F8FAFC', paddingBottom: '80px', minHeight: '100vh' }}>
      {/* Dynamic Glows */}
      <div style={{ position: 'absolute', top: '10%', left: '5%', width: 280, height: 280, background: '#00629B', opacity: 0.12, borderRadius: '50%', filter: 'blur(100px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '10%', right: '5%', width: 300, height: 300, background: '#00B5E2', opacity: 0.08, borderRadius: '50%', filter: 'blur(120px)', pointerEvents: 'none' }} />

      {/* HEADER HERO */}
      <section style={{ padding: '60px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', padding: '6px 14px', background: 'rgba(0, 181, 226, 0.08)', border: '1px solid rgba(0, 181, 226, 0.2)', borderRadius: '30px', color: '#00B5E2', fontSize: '11px', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '20px' }}>
            <SolutionOutlined style={{ marginRight: '6px' }} /> About Us
          </div>
          <Title level={1} style={{ color: '#F8FAFC', fontSize: '38px', fontWeight: 800, letterSpacing: '-1px', marginBottom: '16px', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Meet the{' '}
            <span style={{ background: 'linear-gradient(90deg, #00B5E2 0%, #00629B 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              IEEE Pune YP Committee
            </span>
          </Title>
          <Paragraph style={{ color: '#94A3B8', fontSize: '15px', lineHeight: 1.6, maxWidth: 620, margin: '0 auto' }}>
            Learn about our core focus, the values we stand for, and the committee members driving these initiatives in the Pune Section.
          </Paragraph>
        </div>
      </section>

      {/* CORE DETAILS */}
      <section style={{ maxWidth: 1000, margin: '0 auto 60px auto', padding: '0 24px' }}>
        <Row gutter={[32, 32]} align="middle">
          <Col xs={24} md={12}>
            <Title level={3} style={{ color: '#F8FAFC', fontWeight: 700, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Our Mission & Values</Title>
            <Paragraph style={{ color: '#94A3B8', fontSize: '14px', lineHeight: 1.65 }}>
              IEEE Pune Section Young Professionals Affinity Group is dedicated to the professional development and networking of IEEE members who have graduated within the last decade. 
            </Paragraph>
            <Paragraph style={{ color: '#94A3B8', fontSize: '14px', lineHeight: 1.65 }}>
              We facilitate collaborative projects, educational forums, and industrial seminars. Our primary focus areas are:
            </Paragraph>
            <ul style={{ color: '#94A3B8', paddingLeft: '20px', lineHeight: 1.8, fontSize: '14px' }}>
              <li><strong>Professional Mentoring:</strong> Bridging the gap between corporate leaders and early career graduates.</li>
              <li><strong>Continuous Learning:</strong> High-impact technical events on modern technology concepts.</li>
              <li><strong>Networking Ecosystem:</strong> Building cross-border networks with global tech practitioners.</li>
            </ul>
          </Col>
          <Col xs={24} md={12}>
            <Card style={{ background: 'rgba(23, 34, 55, 0.35)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '10px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <div style={{ fontSize: '20px', color: '#00B5E2' }}>🏆</div>
                  <div>
                    <Text style={{ display: 'block', color: '#F8FAFC', fontWeight: 700 }}>Industry Impact</Text>
                    <Text style={{ color: '#64748B', fontSize: '12px' }}>Connecting local chapters directly to core technology platforms and firms.</Text>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <div style={{ fontSize: '20px', color: '#00B5E2' }}>⚡</div>
                  <div>
                    <Text style={{ display: 'block', color: '#F8FAFC', fontWeight: 700 }}>Empowered Careers</Text>
                    <Text style={{ color: '#64748B', fontSize: '12px' }}>Leveraging resources to support career advancement and technical mastery.</Text>
                  </div>
                </div>
              </div>
            </Card>
          </Col>
        </Row>
      </section>

      {/* EXECUTIVE TEAM MEMBERS */}
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{ color: '#00B5E2', textTransform: 'uppercase', fontSize: '11px', fontWeight: 700, letterSpacing: '1.5px', marginBottom: '8px' }}>Active Leaders</div>
          <Title level={2} style={{ color: '#F8FAFC', fontWeight: 800, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Executive Committee</Title>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '50px 0' }}>
            <Spin size="large" />
          </div>
        ) : teamMembers.length === 0 ? (
          <Card style={{ background: 'rgba(23, 34, 55, 0.25)', border: '1px dashed rgba(255,255,255,0.08)', borderRadius: '16px', textAlign: 'center', padding: '40px' }}>
            <Empty description={<span style={{ color: '#64748B' }}>No team members added to the list yet.</span>} />
          </Card>
        ) : (
          <Row gutter={[24, 24]}>
            {teamMembers.map((member, idx) => (
              <Col xs={24} sm={12} md={8} lg={6} key={member.id}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 15 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                >
                  <Card
                    style={{
                      background: 'rgba(23, 34, 55, 0.4)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255, 255, 255, 0.05)',
                      borderRadius: '16px',
                      overflow: 'hidden',
                      textAlign: 'center',
                      height: '100%'
                    }}
                    styles={{ body: { padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center' } }}
                  >
                    <Avatar
                      src={member.profileImageUrl}
                      size={100}
                      style={{
                        border: '3px solid #00B5E2',
                        boxShadow: '0 4px 15px rgba(0, 181, 226, 0.2)',
                        marginBottom: '16px',
                        background: 'rgba(255,255,255,0.05)'
                      }}
                    />
                    
                    <Title level={4} style={{ color: '#F8FAFC', fontSize: '16px', fontWeight: 700, margin: '0 0 4px 0', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      {member.name}
                    </Title>
                    
                    <Text style={{ color: '#00B5E2', fontSize: '13px', fontWeight: 600, display: 'block', marginBottom: '8px' }}>
                      {member.position}
                    </Text>

                    {member.affiliation && (
                      <Text style={{ color: '#64748B', fontSize: '12px', display: 'block', minHeight: '36px', marginBottom: '14px', fontStyle: 'italic' }}>
                        {member.affiliation}
                      </Text>
                    )}

                    {member.contact && (
                      <div style={{ fontSize: '12px', color: '#94A3B8', marginBottom: '12px', wordBreak: 'break-all' }}>
                        <ContactsOutlined style={{ marginRight: '4px' }} /> {member.contact}
                      </div>
                    )}

                    {member.linkedinUrl && (
                      <Button
                        type="primary"
                        icon={<LinkedinOutlined />}
                        onClick={() => window.open(member.linkedinUrl, '_blank')}
                        style={{
                          background: '#00629B',
                          border: 'none',
                          borderRadius: '6px',
                          fontWeight: 600,
                          fontSize: '12px',
                          marginTop: 'auto'
                        }}
                      >
                        LinkedIn Profile
                      </Button>
                    )}
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        )}
      </section>
    </div>
  );
};
