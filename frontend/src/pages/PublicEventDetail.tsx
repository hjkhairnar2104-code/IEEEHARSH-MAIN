import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { eventService, EventItem } from '../services/eventService';
import dayjs from 'dayjs';
import { ArrowLeft, Calendar, MapPin, Award, PlayCircle, ExternalLink, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const reduced =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const PublicEventDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated, admin } = useAuth();
  const [loading, setLoading] = useState(true);
  const [event, setEvent] = useState<EventItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submittingReg, setSubmittingReg] = useState(false);
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);

  const [regFormValues, setRegFormValues] = useState({
    name: '',
    email: '',
    contact: ''
  });
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Autofill name and email when logged-in user changes
  useEffect(() => {
    if (isAuthenticated && admin) {
      setRegFormValues({
        name: admin.name || '',
        email: admin.email || '',
        contact: ''
      });
    }
  }, [isAuthenticated, admin]);

  const handleRegisterFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!event) return;
    setSuccessMsg(null);
    setErrorMsg(null);

    try {
      setSubmittingReg(true);
      const res = await eventService.registerForEvent(event.id, regFormValues);
      if (res.success) {
        setSuccessMsg(res.message || 'Registered successfully!');
        setRegFormValues({ name: '', email: '', contact: '' });
        // Close modal after 2 seconds
        setTimeout(() => {
          setIsModalOpen(false);
          setSuccessMsg(null);
        }, 2000);
      }
    } catch (err: any) {
      console.error(err);
      const msg = err.response?.data?.message || 'Failed to submit registration.';
      setErrorMsg(msg);
    } finally {
      setSubmittingReg(false);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSuccessMsg(null);
    setErrorMsg(null);
    setRegFormValues({ name: '', email: '', contact: '' });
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
            navigate('/activities');
          }
        } catch (err) {
          console.error(err);
          navigate('/activities');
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
    html = html.replace(/^### (.*$)/gim, '<h3 class="text-lg font-bold text-ieee-dark mt-4 mb-2">$1</h3>');
    html = html.replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold text-ieee-dark mt-6 mb-3">$1</h2>');
    html = html.replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold text-ieee-dark mt-8 mb-4">$1</h1>');
    
    // Bold & Italic
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
    
    // Images
    html = html.replace(/\!\[(.*?)\]\((.*?)\)/gim, "<img src='$2' alt='$1' style='max-width:100%; border-radius:10px; margin: 16px 0; display:block;' />");
    
    // Links
    html = html.replace(/\[(.*?)\]\((.*?)\)/gim, "<a href='$2' target='_blank' style='color:#006699; text-decoration:underline;'>$1</a>");
    
    // Preformatted Code
    html = html.replace(/```([\s\S]*?)```/g, '<pre style="background:#F3F4F6; color:#1F2937; padding:16px; border-radius:8px; font-family: monospace; overflow-x:auto; border:1px solid rgba(0,0,0,0.05);">$1</pre>');
    
    // Lists
    html = html.replace(/^\s*-\s+(.*$)/gim, '<li style="margin-left: 20px; color:#374151; list-style-type: disc;">$1</li>');
    html = html.replace(/^\s*\d+\.\s+(.*$)/gim, '<li style="margin-left: 20px; color:#374151; list-style-type: decimal;">$1</li>');

    // Line breaks
    html = html.replace(/\n/g, '<br />');

    return html;
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[70vh] bg-gray-50 gap-4">
        <div className="spinner spinner-lg"></div>
        <div className="text-gray-500 text-sm font-semibold">Loading event details...</div>
      </div>
    );
  }

  if (!event) return null;

  return (
    <div className="relative bg-gray-50 text-gray-800 pb-20 min-h-screen">
      {/* ────────────────────────────────────────────────────────────
          1. BREADCRUMBS
          ──────────────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-6">
        <button
          onClick={() => navigate('/activities')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-ieee-blue hover:text-ieee-dark transition-colors bg-white border border-gray-200 px-4 py-2 rounded-lg shadow-sm cursor-pointer"
        >
          <ArrowLeft size={16} />
          Back to Events
        </button>
      </div>

      {/* ────────────────────────────────────────────────────────────
          2. EVENT BANNER HERO
          ──────────────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-6">
        <div className="h-80 md:h-[400px] relative rounded-2xl overflow-hidden shadow-sm border border-gray-150 bg-gray-100">
          <img
            src={event.bannerUrl || 'https://via.placeholder.com/1200x600?text=IEEE+Event+Banner'}
            alt={event.title}
            className="w-full h-full object-cover"
          />
          {/* Overlay mask */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
          
          {/* Overlay details */}
          <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8 md:right-8">
            <div className="flex gap-2 mb-3">
              <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md text-white ${
                event.status === 'Upcoming' ? 'bg-green-600' :
                event.status === 'Ongoing' ? 'bg-amber-500' : 'bg-gray-500'
              }`}>
                {event.status}
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-ieee-blue text-white">
                {event.category}
              </span>
            </div>
            
            <h1 className="text-2xl md:text-4xl font-extrabold text-white leading-tight tracking-tight drop-shadow-md">
              {event.title}
            </h1>
          </div>
        </div>
      </div>

      {/* ────────────────────────────────────────────────────────────
          3. CORE INFO LAYOUT (SPLIT COLUMNS)
          ──────────────────────────────────────────────────────────── */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area (col-span-2) */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description Card */}
            <motion.div
              initial={reduced ? {} : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8 shadow-sm"
            >
              <h2 className="text-xl font-bold text-ieee-dark mb-4 pb-2 border-b border-gray-100">
                Event Description
              </h2>
              {/* Rich text container */}
              <div
                className="text-[15px] leading-relaxed text-gray-600 space-y-4"
                dangerouslySetInnerHTML={{ __html: parseMarkdown(event.fullDescription) }}
              />
            </motion.div>

            {/* Gallery Section */}
            {event.galleryUrls && event.galleryUrls.length > 0 && (
              <motion.div
                initial={reduced ? {} : { opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8 shadow-sm"
              >
                <h2 className="text-xl font-bold text-ieee-dark mb-4 pb-2 border-b border-gray-100">
                  Event Gallery
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {event.galleryUrls.map((url, index) => (
                    <div
                      key={index}
                      onClick={() => setLightboxUrl(url)}
                      className="aspect-square rounded-xl overflow-hidden border border-gray-100 cursor-zoom-in group shadow-sm bg-gray-50"
                    >
                      <img
                        src={url}
                        alt={`Gallery image ${index + 1}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Embedded Video Highlights */}
            {event.videoUrl && (
              <motion.div
                initial={reduced ? {} : { opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8 shadow-sm"
              >
                <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-100">
                  <PlayCircle className="text-ieee-blue" size={22} />
                  <h2 className="text-xl font-bold text-ieee-dark">
                    Video Highlights
                  </h2>
                </div>
                <div className="rounded-xl overflow-hidden border border-gray-200 bg-black aspect-video">
                  <video
                    src={event.videoUrl}
                    controls
                    className="w-full h-full object-contain"
                  />
                </div>
              </motion.div>
            )}
          </div>

          {/* Sidebar Area (col-span-1) */}
          <div className="space-y-6">
            {/* Logistics & Registration */}
            <motion.div
              initial={reduced ? {} : { opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm"
            >
              <div className="space-y-6 mb-6">
                {/* Date */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-lg bg-ieee-light flex items-center justify-center text-ieee-blue shrink-0">
                    <Calendar size={18} />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider">Date &amp; Time</span>
                    <span className="text-gray-800 font-semibold text-[14px]">
                      {dayjs(event.eventDate).format('MMMM DD, YYYY h:mm A')}
                    </span>
                  </div>
                </div>
                {/* Venue */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-lg bg-ieee-light flex items-center justify-center text-ieee-blue shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider">Venue Location</span>
                    <span className="text-gray-800 font-semibold text-[14px]">
                      {event.venue}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Registration Button */}
              {event.status === 'Upcoming' ? (
                event.registrationLink ? (
                  <button
                    onClick={() => {
                      if (!isAuthenticated) {
                        alert('Please sign in to register for events.');
                        navigate('/login');
                      } else {
                        window.open(event.registrationLink, '_blank');
                      }
                    }}
                    className="w-full py-3 bg-gradient-to-r from-ieee-blue to-ieee-teal hover:from-ieee-dark hover:to-ieee-blue text-white font-bold rounded-xl shadow-md transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer text-sm"
                  >
                    <ExternalLink size={16} />
                    Register For Event
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      if (!isAuthenticated) {
                        alert('Please sign in to register for events.');
                        navigate('/login');
                      } else {
                        setIsModalOpen(true);
                      }
                    }}
                    className="w-full py-3 bg-gradient-to-r from-ieee-blue to-ieee-teal hover:from-ieee-dark hover:to-ieee-blue text-white font-bold rounded-xl shadow-md transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer text-sm"
                  >
                    Register For Event
                  </button>
                )
              ) : (
                <button
                  disabled
                  className="w-full py-3 bg-gray-100 text-gray-400 font-semibold rounded-xl border border-gray-200 cursor-not-allowed text-sm"
                >
                  Registration Closed
                </button>
              )}
            </motion.div>

            {/* SDG Alignment */}
            {event.sdgAlignment && event.sdgAlignment.length > 0 && (
              <motion.div
                initial={reduced ? {} : { opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm"
              >
                <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-100">
                  <Award className="text-ieee-blue" size={20} />
                  <h3 className="text-base font-bold text-ieee-dark">SDG Alignments</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {event.sdgAlignment.map((sdg, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-lg border border-ieee-light bg-ieee-light/35 text-ieee-blue font-semibold text-xs leading-tight"
                    >
                      {sdg}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </main>

      {/* ────────────────────────────────────────────────────────────
          4. REGISTRATION MODAL
          ──────────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md bg-white border border-gray-100 rounded-2xl p-6 shadow-xl relative"
            >
              {/* Close Button */}
              <button
                onClick={handleCloseModal}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-full hover:bg-gray-100 cursor-pointer"
              >
                <X size={20} />
              </button>

              {/* Modal Header */}
              <h2 className="text-xl font-bold text-ieee-dark pr-8">
                Register for Event
              </h2>
              <p className="text-xs text-gray-500 mt-1 font-medium truncate" title={event.title}>
                Event: {event.title}
              </p>

              {/* Alert Messages */}
              {successMsg && (
                <div className="mt-4 p-3 rounded-lg bg-green-50 border border-green-200 text-green-700 text-xs font-semibold">
                  {successMsg}
                </div>
              )}
              {errorMsg && (
                <div className="mt-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                  {errorMsg}
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleRegisterFormSubmit} className="mt-6 space-y-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="reg-name" className="text-sm font-semibold text-gray-700">
                    Your Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="reg-name"
                    required
                    placeholder="E.g. Ramesh Kumar"
                    value={regFormValues.name}
                    onChange={(e) => setRegFormValues(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-ieee-blue bg-white"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="reg-email" className="text-sm font-semibold text-gray-700">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="reg-email"
                    required
                    placeholder="E.g. ramesh@example.com"
                    value={regFormValues.email}
                    onChange={(e) => setRegFormValues(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-ieee-blue bg-white"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="reg-contact" className="text-sm font-semibold text-gray-700">
                    Contact Number (Optional)
                  </label>
                  <input
                    type="text"
                    id="reg-contact"
                    placeholder="E.g. +91 9876543210"
                    value={regFormValues.contact}
                    onChange={(e) => setRegFormValues(prev => ({ ...prev, contact: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-ieee-blue bg-white"
                  />
                </div>

                {/* Action buttons */}
                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="px-4 py-2 text-sm font-semibold text-gray-500 hover:text-gray-700 border border-gray-250 rounded-lg transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submittingReg}
                    className="px-4 py-2 text-sm font-bold text-white bg-ieee-blue hover:bg-ieee-dark rounded-lg transition-colors disabled:opacity-50 flex items-center gap-1.5 cursor-pointer"
                  >
                    {submittingReg ? 'Registering...' : 'Submit Registration'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ────────────────────────────────────────────────────────────
          5. LIGHTBOX MODAL OVERLAY (FOR GALLERY)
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
              className="absolute top-4 right-4 text-white hover:text-gray-300 p-2 bg-white/10 rounded-full transition-colors cursor-pointer"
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
