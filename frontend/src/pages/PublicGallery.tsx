import React, { useState, useEffect } from 'react';
import { mediaService, MediaItem } from '../services/mediaService';
import { motion, AnimatePresence } from 'framer-motion';
import { Image, PlayCircle, Search, FileText, X, ExternalLink } from 'lucide-react';

const reduced =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const PublicGallery: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
  const [fileType, setFileType] = useState<string>('');
  const [search, setSearch] = useState('');
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);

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

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchGallery(fileType, search);
  };

  return (
    <div className="relative bg-gray-50 text-gray-800 pb-20 min-h-screen">
      {/* ────────────────────────────────────────────────────────────
          1. HERO HEADER
          ──────────────────────────────────────────────────────────── */}
      <section className="relative bg-white border-b border-gray-100 overflow-hidden">
        {/* Dot pattern */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <pattern id="gallery-dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="#006699" fillOpacity="0.06" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#gallery-dots)" />
        </svg>

        <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-16 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ieee-light text-ieee-blue text-xs font-bold uppercase tracking-wider mb-4">
            <Image size={12} />
            Multimedia Library
          </div>
          <h1 className="text-4xl font-bold text-ieee-dark leading-tight tracking-tight">
            The IEEE YP{' '}
            <span className="bg-gradient-to-r from-ieee-blue to-ieee-teal bg-clip-text text-transparent">
              Media Gallery
            </span>
          </h1>
          <p className="text-gray-500 text-[15px] mt-4 max-w-2xl mx-auto leading-relaxed">
            View snapshots, slides, and highlight reels from our workshops, technical symposiums, and committee meetings.
          </p>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────
          2. FILTERS TOOLBAR
          ──────────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-6">
        <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
          {/* File Type Selector */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider whitespace-nowrap">Filter By Type:</span>
            <select
              value={fileType}
              onChange={(e) => setFileType(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:border-ieee-blue bg-white"
            >
              <option value="">All Formats</option>
              <option value="image">Photos Only</option>
              <option value="video">Videos Only</option>
            </select>
          </div>

          {/* Search bar */}
          <form onSubmit={handleSearchSubmit} className="relative w-full md:max-w-xs shrink-0">
            <input
              type="text"
              placeholder="Search filenames..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm text-gray-700 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-ieee-blue focus:bg-white transition-all duration-150"
            />
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          </form>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────
          3. GALLERY GRID
          ──────────────────────────────────────────────────────────── */}
      <main className="max-w-7xl mx-auto px-4 md:px-8">
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="spinner spinner-lg"></div>
          </div>
        ) : mediaItems.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border border-gray-100 shadow-sm text-gray-500">
            <Image size={40} className="mx-auto mb-3 text-gray-300" />
            <p className="text-sm">No photos or videos added to the gallery.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {mediaItems.map((item, idx) => (
              <motion.div
                key={item.id}
                className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm p-3 flex flex-col h-full hover:shadow-md transition-shadow duration-200"
                initial={reduced ? {} : { opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: idx * 0.03 }}
              >
                {/* Media Container */}
                <div className="relative h-44 rounded-lg overflow-hidden shrink-0 bg-gray-100">
                  {item.fileType === 'image' ? (
                    <div
                      onClick={() => setLightboxUrl(item.fileUrl)}
                      className="w-full h-full cursor-zoom-in group"
                    >
                      <img
                        src={item.fileUrl}
                        alt={item.fileName}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                    </div>
                  ) : item.fileType === 'video' ? (
                    <div className="w-full h-full relative bg-black">
                      <video
                        src={item.fileUrl}
                        className="w-full h-full object-cover"
                        controls
                      />
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold tracking-wider bg-red-600 text-white flex items-center gap-1 select-none">
                        <PlayCircle size={10} />
                        VIDEO
                      </span>
                    </div>
                  ) : (
                    <div className="w-full h-full flex flex-col justify-center items-center p-4 text-center">
                      <FileText size={32} className="text-ieee-blue mb-2" />
                      <span className="text-xs font-semibold text-gray-700 block truncate w-full">
                        {item.fileName}
                      </span>
                      <a
                        href={item.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-ieee-blue hover:underline"
                      >
                        Open Document
                        <ExternalLink size={10} />
                      </a>
                    </div>
                  )}
                </div>

                {/* Footer Info */}
                <div className="mt-3 flex items-center justify-between text-xs text-gray-400 gap-2 shrink-0">
                  <span className="truncate max-w-[130px] font-medium" title={item.fileName}>
                    {item.fileName}
                  </span>
                  {item.event_title && (
                    <span className="px-2 py-0.5 rounded bg-ieee-light text-ieee-blue text-[10px] font-bold truncate max-w-[110px]" title={item.event_title}>
                      {item.event_title}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>

      {/* ────────────────────────────────────────────────────────────
          4. LIGHTBOX MODAL OVERLAY
          ──────────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {lightboxUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxUrl(null)}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 cursor-zoom-out"
          >
            <button
              onClick={() => setLightboxUrl(null)}
              className="absolute top-4 right-4 text-white hover:text-gray-300 p-2 bg-white/10 rounded-full transition-colors"
            >
              <X size={24} />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={lightboxUrl}
              alt="Enlarged gallery view"
              className="max-w-full max-h-[90vh] rounded-lg shadow-2xl object-contain pointer-events-auto"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
