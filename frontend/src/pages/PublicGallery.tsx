import React, { useState, useEffect } from 'react';
import { Row, Col, Typography, Card, Spin, Image, Select, Button, Empty, Input } from 'antd';
import { PictureOutlined, PlayCircleOutlined, SearchOutlined } from '@ant-design/icons';
import { mediaService, MediaItem } from '../services/mediaService';
import { motion } from 'framer-motion';

const { Title, Paragraph, Text } = Typography;

export const PublicGallery: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
  const [fileType, setFileType] = useState<string | undefined>(undefined);
  const [search, setSearch] = useState('');

  const fetchGallery = async (type = fileType, query = search) => {
    try {
      setLoading(true);
      const res = await mediaService.getMedia({
        limit: 100, // get up to 100 gallery items
        file_type: type || undefined,
        search: query || undefined
      });
      if (res.success && res.media) {
        setMediaItems(res.media);
      }
    } catch (error) {
      console.error('Failed to load gallery', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, [fileType]);

  const handleSearchSubmit = () => {
    fetchGallery(fileType, search);
  };

  return (
    <div style={{ position: 'relative', color: '#F8FAFC', paddingBottom: '80px', minHeight: '100vh' }}>
      {/* Background glowing bulbs */}
      <div style={{ position: 'absolute', top: '12%', left: '10%', width: 280, height: 280, background: '#00629B', opacity: 0.1, borderRadius: '50%', filter: 'blur(100px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '15%', right: '10%', width: 300, height: 300, background: '#00B5E2', opacity: 0.08, borderRadius: '50%', filter: 'blur(110px)', pointerEvents: 'none' }} />

      {/* HEADER HERO */}
      <section style={{ padding: '60px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', padding: '6px 14px', background: 'rgba(0, 181, 226, 0.08)', border: '1px solid rgba(0, 181, 226, 0.2)', borderRadius: '30px', color: '#00B5E2', fontSize: '11px', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '20px' }}>
            <PictureOutlined style={{ marginRight: '6px' }} /> Multimedia Library
          </div>
          <Title level={1} style={{ color: '#F8FAFC', fontSize: '38px', fontWeight: 800, letterSpacing: '-1px', marginBottom: '16px', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            The IEEE YP{' '}
            <span style={{ background: 'linear-gradient(90deg, #00B5E2 0%, #00629B 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Media Gallery
            </span>
          </Title>
          <Paragraph style={{ color: '#94A3B8', fontSize: '15px', lineHeight: 1.6, maxWidth: 620, margin: '0 auto' }}>
            View snapshots, slides, and highlight reels from our workshops, technical symposiums, and committee meetings.
          </Paragraph>
        </div>
      </section>

      {/* FILTERS TOOLBAR */}
      <section style={{ maxWidth: 1200, margin: '0 auto 40px auto', padding: '0 24px' }}>
        <div style={{ background: 'rgba(23, 34, 55, 0.4)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '16px', padding: '16px 20px', display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <Text style={{ color: '#64748B', fontWeight: 600 }}>Filter By Type:</Text>
            <Select
              placeholder="All Formats"
              value={fileType}
              onChange={setFileType}
              allowClear
              style={{ width: 140 }}
            >
              <Select.Option value="image">Photos Only</Select.Option>
              <Select.Option value="video">Videos Only</Select.Option>
            </Select>
          </div>

          <Input
            placeholder="Search filenames..."
            prefix={<SearchOutlined style={{ color: '#64748B' }} />}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onPressEnter={handleSearchSubmit}
            style={{
              maxWidth: 260,
              height: '38px',
              background: 'rgba(15, 23, 42, 0.6)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '8px',
              color: '#F8FAFC'
            }}
          />
        </div>
      </section>

      {/* GALLERY GRID */}
      <main style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <Spin size="large" />
            <div style={{ color: '#64748B', marginTop: '16px' }}>Loading media items...</div>
          </div>
        ) : mediaItems.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0', border: '1px dashed rgba(255,255,255,0.08)', borderRadius: '16px' }}>
            <Empty description={<span style={{ color: '#64748B' }}>No photos or videos added to the gallery.</span>} />
          </div>
        ) : (
          <Image.PreviewGroup>
            <Row gutter={[20, 20]}>
              {mediaItems.map((item, idx) => (
                <Col xs={24} sm={12} md={8} lg={6} key={item.id}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: idx * 0.03 }}
                  >
                    <Card
                      style={{
                        background: 'rgba(23, 34, 55, 0.4)',
                        border: '1px solid rgba(255, 255, 255, 0.05)',
                        borderRadius: '12px',
                        overflow: 'hidden',
                        boxShadow: '0 6px 15px rgba(0,0,0,0.15)'
                      }}
                      styles={{ body: { padding: '12px' } }}
                    >
                      {item.fileType === 'image' ? (
                        <div style={{ height: '180px', borderRadius: '8px', overflow: 'hidden', cursor: 'zoom-in', position: 'relative' }}>
                          <Image
                            src={item.fileUrl}
                            alt={item.fileName}
                            style={{ width: '100%', height: '180px', objectFit: 'cover' }}
                            wrapperStyle={{ width: '100%', height: '100%' }}
                          />
                        </div>
                      ) : item.fileType === 'video' ? (
                        <div style={{ height: '180px', borderRadius: '8px', overflow: 'hidden', background: '#000000', position: 'relative' }}>
                          <video
                            src={item.fileUrl}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            controls
                          />
                          <div style={{ position: 'absolute', top: 10, left: 10, pointerEvents: 'none' }}>
                            <Tag color="red" icon={<PlayCircleOutlined />}>VIDEO</Tag>
                          </div>
                        </div>
                      ) : (
                        <div style={{ height: '180px', borderRadius: '8px', background: 'rgba(15,23,42,0.6)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '12px', textAlign: 'center' }}>
                          <div style={{ fontSize: '28px', color: '#00B5E2', marginBottom: '8px' }}>📄</div>
                          <Text style={{ color: '#F8FAFC', fontSize: '13px', fontWeight: 600, display: 'block' }} className="truncate w-full">
                            {item.fileName}
                          </Text>
                          <Button 
                            type="link" 
                            onClick={() => window.open(item.fileUrl, '_blank')} 
                            style={{ color: '#00B5E2', fontSize: '12px', padding: 0 }}
                          >
                            Open Document &rarr;
                          </Button>
                        </div>
                      )}

                      {/* Info footer */}
                      <div style={{ marginTop: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ color: '#64748B', fontSize: '11px', maxWidth: '140px' }} className="truncate" title={item.fileName}>
                          {item.fileName}
                        </span>
                        {item.event_title && (
                          <Tag color="blue" style={{ fontSize: '9px', margin: 0, maxWidth: '100px' }} className="truncate" title={item.event_title}>
                            {item.event_title}
                          </Tag>
                        )}
                      </div>
                    </Card>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </Image.PreviewGroup>
        )}
      </main>
    </div>
  );
};
