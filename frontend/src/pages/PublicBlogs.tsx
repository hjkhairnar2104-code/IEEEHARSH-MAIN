import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Typography, Input, Spin, Pagination, Tag, Empty, Button } from 'antd';
import { SearchOutlined, BookOutlined, CalendarOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { blogService, BlogItem } from '../services/blogService';
import { motion } from 'framer-motion';
import dayjs from 'dayjs';

const { Title, Paragraph, Text } = Typography;

export const PublicBlogs: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [blogs, setBlogs] = useState<BlogItem[]>([]);
  const [search, setSearch] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 6,
    total: 0
  });

  const fetchBlogs = async (page = 1, searchQuery = search, tagFilter = selectedTag) => {
    try {
      setLoading(true);
      const res = await blogService.getBlogs({
        page,
        limit: pagination.pageSize,
        status: 'Published',
        search: searchQuery || undefined,
        tag: tagFilter || undefined
      });
      if (res.success && res.blogs) {
        setBlogs(res.blogs);
        setPagination(prev => ({
          ...prev,
          current: res.pagination.currentPage,
          total: res.pagination.totalItems
        }));
      }
    } catch (error) {
      console.error('Failed to load blogs', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs(1);
  }, [selectedTag]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  const handleSearchSubmit = () => {
    fetchBlogs(1);
  };

  const handlePageChange = (page: number) => {
    fetchBlogs(page);
  };

  // Collect unique tags from current page blogs (or predefined general list)
  const commonTags = ['Technology', 'Professional Development', 'IEEE', 'Career', 'Mentorship', 'Seminar', 'Workshop'];

  return (
    <div style={{ position: 'relative', color: '#F8FAFC', paddingBottom: '80px', minHeight: '100vh' }}>
      {/* Background glow nodes */}
      <motion.div
        animate={{
          x: [0, 20, -15, 0],
          y: [0, -30, 20, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{ position: 'absolute', top: '15%', left: '15%', width: 280, height: 280, background: '#00629B', opacity: 0.12, borderRadius: '50%', filter: 'blur(100px)', pointerEvents: 'none' }}
      />
      <motion.div
        animate={{
          x: [0, -30, 20, 0],
          y: [0, 20, -20, 0],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{ position: 'absolute', bottom: '15%', right: '10%', width: 300, height: 300, background: '#00B5E2', opacity: 0.1, borderRadius: '50%', filter: 'blur(110px)', pointerEvents: 'none' }}
      />

      {/* HEADER HERO */}
      <section style={{ padding: '60px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', padding: '6px 14px', background: 'rgba(0, 181, 226, 0.08)', border: '1px solid rgba(0, 181, 226, 0.2)', borderRadius: '30px', color: '#00B5E2', fontSize: '11px', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '20px' }}>
            <BookOutlined style={{ marginRight: '6px' }} /> Publications
          </div>
          <Title level={1} style={{ color: '#F8FAFC', fontSize: '38px', fontWeight: 800, letterSpacing: '-1px', marginBottom: '16px', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            The IEEE Pune YP{' '}
            <span style={{ background: 'linear-gradient(90deg, #00B5E2 0%, #00629B 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Blog Portal
            </span>
          </Title>
          <Paragraph style={{ color: '#94A3B8', fontSize: '15px', lineHeight: 1.6, maxWidth: 600, margin: '0 auto' }}>
            Read high-quality articles, industry summaries, and community updates written by our leaders and section members.
          </Paragraph>
        </div>
      </section>

      {/* FILTERS & SEARCH ROW */}
      <section style={{ maxWidth: 1200, margin: '0 auto 40px auto', padding: '0 24px' }}>
        <div style={{ background: 'rgba(23, 34, 55, 0.4)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '16px', padding: '20px 24px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
          {/* Tags cloud */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
            <span style={{ fontSize: '13px', color: '#64748B', fontWeight: 600, marginRight: '4px' }}>Filter Tags:</span>
            <Tag 
              color={selectedTag === null ? 'blue' : 'default'} 
              style={{ cursor: 'pointer', borderRadius: '4px', border: 'none', padding: '3px 10px', fontSize: '12px', fontWeight: 600 }}
              onClick={() => setSelectedTag(null)}
            >
              All
            </Tag>
            {commonTags.map(tag => (
              <Tag 
                key={tag}
                color={selectedTag === tag ? 'blue' : 'default'}
                style={{ 
                  cursor: 'pointer', 
                  borderRadius: '4px', 
                  border: 'none', 
                  padding: '3px 10px', 
                  fontSize: '12px', 
                  fontWeight: 600,
                  background: selectedTag === tag ? '#00629B' : 'rgba(255,255,255,0.03)',
                  color: selectedTag === tag ? '#FFFFFF' : '#94A3B8'
                }}
                onClick={() => setSelectedTag(tag)}
              >
                {tag}
              </Tag>
            ))}
          </div>

          {/* Search bar */}
          <Input
            placeholder="Search blogs..."
            prefix={<SearchOutlined style={{ color: '#64748B' }} />}
            value={search}
            onChange={handleSearchChange}
            onPressEnter={handleSearchSubmit}
            style={{
              maxWidth: 300,
              height: '40px',
              background: 'rgba(15, 23, 42, 0.6)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '8px',
              color: '#F8FAFC'
            }}
          />
        </div>
      </section>

      {/* BLOG GRID */}
      <main style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '100px 0' }}>
            <Spin size="large" />
            <div style={{ color: '#64748B', marginTop: '16px' }}>Loading articles...</div>
          </div>
        ) : blogs.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0', border: '1px dashed rgba(255,255,255,0.08)', borderRadius: '16px' }}>
            <Empty description={<span style={{ color: '#64748B' }}>No blog posts found matching your criteria.</span>} />
          </div>
        ) : (
          <>
            <Row gutter={[24, 24]}>
              {blogs.map((blog, idx) => (
                <Col xs={24} md={12} lg={8} key={blog.id}>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -8, transition: { duration: 0.2 } }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                  >
                    <Card
                      hoverable
                      onClick={() => navigate(`/public-blogs/${blog.id}`)}
                      style={{
                        background: 'rgba(23, 34, 55, 0.4)',
                        backdropFilter: 'blur(12px)',
                        border: '1px solid rgba(255, 255, 255, 0.05)',
                        borderRadius: '16px',
                        overflow: 'hidden',
                        height: '100%',
                        boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
                      }}
                      styles={{ body: { padding: '20px', display: 'flex', flexDirection: 'column', height: '100%' } }}
                    >
                      <div style={{ margin: '-20px -20px 18px -20px', height: '180px', overflow: 'hidden' }}>
                        <img src={blog.thumbnailUrl || 'https://via.placeholder.com/600x400?text=IEEE+Blog'} alt={blog.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginBottom: '8px' }}>
                          {blog.tags && blog.tags.map((t, i) => (
                            <Tag key={i} color="blue" style={{ fontSize: '10px', fontWeight: 600, border: 'none', borderRadius: '4px' }}>
                              {t}
                            </Tag>
                          ))}
                        </div>

                        <Title level={4} style={{ color: '#F8FAFC', margin: '0 0 10px 0', fontSize: '18px', fontWeight: 700, lineHeight: 1.35, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                          {blog.title}
                        </Title>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', borderTop: '1px solid rgba(255, 255, 255, 0.05)', paddingTop: '14px' }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#64748B', fontSize: '11px', fontWeight: 500 }}>
                            <span>By {blog.author_name || 'IEEE Author'}</span>
                          </span>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#64748B', fontSize: '11px' }}>
                            <CalendarOutlined />
                            <span>{dayjs(blog.createdAt).format('MMM DD, YYYY')}</span>
                          </span>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                </Col>
              ))}
            </Row>

            {/* Pagination */}
            <div style={{ marginTop: '50px', display: 'flex', justifyContent: 'center' }}>
              <Pagination
                current={pagination.current}
                pageSize={pagination.pageSize}
                total={pagination.total}
                onChange={handlePageChange}
                showSizeChanger={false}
                style={{ background: 'rgba(23, 34, 55, 0.4)', padding: '12px 24px', borderRadius: '30px', border: '1px solid rgba(255, 255, 255, 0.05)' }}
              />
            </div>
          </>
        )}
      </main>
    </div>
  );
};
