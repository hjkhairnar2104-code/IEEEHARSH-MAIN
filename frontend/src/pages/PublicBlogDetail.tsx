import React, { useState, useEffect } from 'react';
import { Typography, Spin, Button, Card, Tag, message } from 'antd';
import { ArrowLeftOutlined, CalendarOutlined, UserOutlined, BookOutlined } from '@ant-design/icons';
import { useNavigate, useParams } from 'react-router-dom';
import { blogService, BlogItem } from '../services/blogService';
import dayjs from 'dayjs';

const { Title, Text, Paragraph } = Typography;

export const PublicBlogDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [blog, setBlog] = useState<BlogItem | null>(null);

  useEffect(() => {
    if (id) {
      const fetchBlogDetails = async () => {
        try {
          setLoading(true);
          const res = await blogService.getBlogById(id);
          if (res.success && res.blog) {
            setBlog(res.blog);
          } else {
            message.error('Blog post not found.');
            navigate('/public-blogs');
          }
        } catch (err) {
          console.error(err);
          message.error('Failed to load blog post details.');
          navigate('/public-blogs');
        } finally {
          setLoading(false);
        }
      };
      fetchBlogDetails();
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
    html = html.replace(/\!\[(.*?)\]\((.*?)\)/gim, "<img src='$2' alt='$1' style='max-width:100%; border-radius:10px; margin: 20px 0; display:block;' />");
    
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
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', background: '#0B1120', gap: '16px' }}>
        <Spin size="large" />
        <div style={{ color: '#64748B' }}>Loading article details...</div>
      </div>
    );
  }

  if (!blog) return null;

  return (
    <div style={{ position: 'relative', color: '#F8FAFC', paddingBottom: '80px', minHeight: '100vh' }}>
      {/* Glow Nodes */}
      <div style={{ position: 'absolute', top: '15%', left: '5%', width: 280, height: 280, background: '#00629B', opacity: 0.1, borderRadius: '50%', filter: 'blur(100px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '15%', right: '5%', width: 300, height: 300, background: '#00B5E2', opacity: 0.08, borderRadius: '50%', filter: 'blur(120px)', pointerEvents: 'none' }} />

      {/* Navigation Toolbar */}
      <div style={{ maxWidth: 850, margin: '30px auto 0 auto', padding: '0 20px' }}>
        <Button
          type="text"
          icon={<ArrowLeftOutlined style={{ color: '#00B5E2' }} />}
          onClick={() => navigate('/public-blogs')}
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
          Back to Blogs
        </Button>
      </div>

      {/* ARTICLE COVER */}
      <div style={{ maxWidth: 850, margin: '24px auto 0 auto', padding: '0 20px' }}>
        <div
          style={{
            height: '320px',
            position: 'relative',
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: '0 20px 45px rgba(0,0,0,0.4)',
            border: '1px solid rgba(255, 255, 255, 0.08)'
          }}
        >
          <img
            src={blog.thumbnailUrl || 'https://via.placeholder.com/1200x600?text=IEEE+Blog+Banner'}
            alt={blog.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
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
          
          <div style={{ position: 'absolute', bottom: '24px', left: '24px', right: '24px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '10px' }}>
              {blog.tags && blog.tags.map((t, i) => (
                <Tag key={i} color="blue" style={{ border: 'none', borderRadius: '4px', fontWeight: 700, padding: '2px 8px' }}>
                  {t}
                </Tag>
              ))}
            </div>
            
            <Title level={1} style={{ color: '#F8FAFC', fontSize: '28px', fontWeight: 800, margin: 0, letterSpacing: '-0.5px', textShadow: '0 2px 10px rgba(0,0,0,0.4)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {blog.title}
            </Title>
          </div>
        </div>
      </div>

      {/* BLOG CONTENT */}
      <main style={{ maxWidth: 850, margin: '32px auto 0 auto', padding: '0 20px' }}>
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
          {/* Meta header */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', alignItems: 'center', borderBottom: '1px solid rgba(255, 255, 255, 0.05)', paddingBottom: '20px', marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#94A3B8', fontSize: '13px' }}>
              <UserOutlined style={{ color: '#00B5E2' }} />
              <span>Written by <strong>{blog.author_name || 'IEEE Pune Section'}</strong> ({blog.author_email || 'info@ieeepune.org'})</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#94A3B8', fontSize: '13px' }}>
              <CalendarOutlined style={{ color: '#00B5E2' }} />
              <span>Published on {dayjs(blog.createdAt).format('MMMM DD, YYYY')}</span>
            </div>
          </div>

          {/* Article HTML body */}
          <div
            style={{
              fontSize: '15px',
              lineHeight: '1.75',
              color: '#CBD5E1'
            }}
            dangerouslySetInnerHTML={{ __html: parseMarkdown(blog.content) }}
          />
        </Card>
      </main>
    </div>
  );
};
