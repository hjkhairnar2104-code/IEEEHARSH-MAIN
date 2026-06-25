import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Calendar, Users, Building2, MapPin, Clock, ChevronRight,
  ChevronDown, ArrowRight, Sparkles,
} from 'lucide-react';

import AnnouncementBanner from '../components/AnnouncementBanner';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

import { eventService } from '../services/eventService';
import { mediaService } from '../services/mediaService';

import {
  activitiesPageStats,
  pastMoments,
} from '../data/homePageData';

/* ── Icon map ─────────────────────────────────────────────────── */
const ICON_MAP = { Calendar, Users, Building2 };

const reduced =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── Category pill colour ────────────────────────────────────── */
const CATEGORY_COLORS = {
  Networking:         'bg-emerald-100 text-emerald-700',
  'Tech Talk':        'bg-blue-100 text-blue-700',
  Workshop:           'bg-amber-100 text-amber-700',
  'Industry Connect': 'bg-purple-100 text-purple-700',
  Flagship:           'bg-ieee-light text-ieee-blue',
  Leadership:         'bg-rose-100 text-rose-700',
  Technical:          'bg-sky-100 text-sky-700',
};

/* ══════════════════════════════════════════════════════════════════
   ACTIVITY CARD (used in the events grid)
   ══════════════════════════════════════════════════════════════════ */
const ActivityCard = ({ event, index, onClick }) => {
  const pillColor = CATEGORY_COLORS[event.category] || 'bg-gray-100 text-gray-700';

  return (
    <motion.article
      onClick={onClick}
      className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 group cursor-pointer"
      initial={reduced ? {} : { opacity: 0, y: 24 }}
      whileInView={reduced ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: index * 0.08 }}
      aria-label={`Event: ${event.title}`}
    >
      {/* Cover image */}
      <div className="relative h-40 overflow-hidden">
        <img
          src={event.imageUrl}
          alt={event.imageAlt}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        {/* Category pill on image */}
        <span className={`absolute top-3 left-3 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${pillColor}`}>
          {event.category}
        </span>
      </div>

      {/* Body */}
      <div className="p-4">
        {/* Date block */}
        <div className="flex items-start gap-3">
          <div className="flex flex-col items-center bg-ieee-light rounded-lg px-3 py-1.5 shrink-0">
            <span className="text-xl font-bold text-ieee-blue leading-none">{event.day}</span>
            <span className="text-[10px] font-bold text-ieee-blue uppercase tracking-wider">{event.month}</span>
            <span className="text-[10px] text-ieee-gray">{event.year}</span>
          </div>
          <div className="min-w-0">
            <h3 className="text-[15px] font-bold text-ieee-dark leading-snug line-clamp-2">{event.title}</h3>
            <p className="text-xs text-ieee-gray mt-0.5 line-clamp-1">{event.subtitle}</p>
          </div>
        </div>

        {/* Venue + time */}
        <div className="mt-3 space-y-1.5">
          <div className="flex items-center gap-1.5 text-ieee-gray">
            <MapPin size={12} className="shrink-0" aria-hidden="true" />
            <span className="text-xs truncate">{event.venue}</span>
          </div>
          <div className="flex items-center gap-1.5 text-ieee-gray">
            <Clock size={12} className="shrink-0" aria-hidden="true" />
            <span className="text-xs">{event.time}</span>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

/* ══════════════════════════════════════════════════════════════════
   ACTIVITIES PAGE
   ══════════════════════════════════════════════════════════════════ */
const ActivitiesPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [dbEvents, setDbEvents] = useState([]);
  const [moments, setMoments] = useState([]);
  const [activeTab, setActiveTab] = useState('upcoming');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Fetch events and media gallery on load
  useEffect(() => {
    const loadPageData = async () => {
      try {
        setLoading(true);
        const [eventsRes, mediaRes] = await Promise.all([
          eventService.getEvents(),
          mediaService.getMedia({ file_type: 'image', limit: 5 })
        ]);

        if (eventsRes.success && eventsRes.events) {
          setDbEvents(eventsRes.events.filter(e => !e.isDeleted));
        }

        if (mediaRes.success && mediaRes.media && mediaRes.media.length > 0) {
          setMoments(mediaRes.media.map(m => ({
            id: m.id,
            label: m.event_title || m.fileName.split('.')[0],
            imageUrl: m.fileUrl,
            imageAlt: m.fileName
          })));
        } else {
          setMoments(pastMoments);
        }
      } catch (err) {
        console.error('Failed to load activities page data:', err);
        setMoments(pastMoments);
      } finally {
        setLoading(false);
      }
    };
    loadPageData();
  }, []);

  // Format events to UI-friendly structure
  const activitiesList = useMemo(() => {
    return dbEvents.map(event => {
      const dateObj = new Date(event.eventDate);
      const day = String(dateObj.getDate()).padStart(2, '0');
      const month = dateObj.toLocaleString('en-US', { month: 'short' }).toUpperCase();
      const year = String(dateObj.getFullYear());
      
      let formattedTime = 'All Day';
      if (event.eventDate.includes('T')) {
        const timePart = dateObj.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        if (timePart !== '12:00 AM') {
          formattedTime = timePart;
        }
      }

      return {
        id: event.id,
        category: event.category || 'Technical',
        status: event.status === 'Upcoming' ? 'upcoming' : 'past',
        day,
        month,
        year,
        title: event.title,
        subtitle: event.shortDescription,
        venue: event.venue,
        time: formattedTime,
        imageUrl: event.bannerUrl || 'https://via.placeholder.com/600x400?text=IEEE+Event',
        imageAlt: `${event.title} cover`,
      };
    });
  }, [dbEvents]);

  // Compute category sidebar options dynamically with real counts
  const activitiesCategories = useMemo(() => {
    const counts = {};
    activitiesList.forEach(e => {
      counts[e.category] = (counts[e.category] || 0) + 1;
    });

    const categoryColors = {
      Networking:         'bg-emerald-500',
      'Tech Talk':        'bg-blue-500',
      Workshop:           'bg-amber-500',
      'Industry Connect': 'bg-purple-500',
      Flagship:           'bg-ieee-teal',
      Leadership:         'bg-rose-500',
      Technical:          'bg-sky-500',
    };

    const sidebarCategories = [
      { id: "cat-all", label: "All Events", count: activitiesList.length, color: "bg-ieee-blue" }
    ];

    Object.keys(counts).forEach((cat, index) => {
      sidebarCategories.push({
        id: `cat-${index}`,
        label: cat,
        count: counts[cat],
        color: categoryColors[cat] || 'bg-gray-500'
      });
    });

    return sidebarCategories;
  }, [activitiesList]);

  // Determine featured activity
  const featured = useMemo(() => {
    // Try to find an upcoming Flagship event first
    let feat = activitiesList.find(e => e.status === 'upcoming' && e.category.toLowerCase() === 'flagship');
    // If not found, look for any upcoming event
    if (!feat) feat = activitiesList.find(e => e.status === 'upcoming');
    // If still not found, show the most recent past event
    if (!feat) feat = activitiesList[0];

    if (feat) {
      return {
        id: feat.id,
        badge: feat.status === 'upcoming' ? 'UPCOMING EVENT' : 'FEATURED EVENT',
        category: feat.category.toUpperCase(),
        day: feat.day,
        month: feat.month,
        year: feat.year,
        title: feat.title,
        description: feat.subtitle,
        venue: feat.venue,
        time: feat.time,
        ctaText: feat.status === 'upcoming' ? 'Register Now →' : 'View Details →',
        ctaHref: `/public-events/${feat.id}`,
        imageUrl: feat.imageUrl,
        imageAlt: feat.imageAlt,
      };
    }

    return null;
  }, [activitiesList]);

  /* Filtered events */
  const filteredEvents = useMemo(() => {
    let list = activitiesList.filter((e) => e.status === activeTab);
    if (selectedCategory !== 'All') {
      list = list.filter((e) => e.category === selectedCategory);
    }
    return list;
  }, [activitiesList, activeTab, selectedCategory]);

  /* Unique categories for dropdown */
  const categoryOptions = useMemo(() => {
    return ['All', ...new Set(activitiesList.map((e) => e.category))];
  }, [activitiesList]);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <AnnouncementBanner />
      <Navbar />

      <main id="main-content" tabIndex={-1} className="flex-1">

        {/* ────────────────────────────────────────────────────────────
            1. PAGE HEADER STRIP
            ──────────────────────────────────────────────────────────── */}
        <section className="relative bg-white border-b border-gray-100 overflow-hidden">
          {/* Subtle mesh background */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <pattern id="activities-dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" fill="#006699" fillOpacity="0.06" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#activities-dots)" />
          </svg>

          <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            {/* Left: title */}
            <div>
              <h1 className="text-3xl font-bold text-ieee-dark">Events &amp; Activities</h1>
              <p className="text-[15px] text-ieee-gray mt-2 max-w-xl leading-relaxed">
                Discover opportunities to learn, connect and grow with fellow young professionals across Pune and beyond.
              </p>
            </div>

            {/* Right: stat chips */}
            <div className="flex items-center gap-6 flex-wrap">
              {activitiesPageStats.map((stat) => {
                const Icon = ICON_MAP[stat.icon] || Calendar;
                return (
                  <div key={stat.id} className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-ieee-light flex items-center justify-center">
                      <Icon size={18} className="text-ieee-blue" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="text-lg font-bold text-ieee-dark leading-none">{stat.value}</span>
                      <span className="block text-[11px] text-ieee-gray font-medium">{stat.label}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ────────────────────────────────────────────────────────────
            2. FILTER BAR
            ──────────────────────────────────────────────────────────── */}
        <section className="bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            {/* Tab pills */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab('upcoming')}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-150 ${
                  activeTab === 'upcoming'
                    ? 'bg-ieee-dark text-white'
                    : 'border border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
                aria-pressed={activeTab === 'upcoming'}
              >
                <Calendar size={14} aria-hidden="true" />
                Upcoming Events
              </button>
              <button
                onClick={() => setActiveTab('past')}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-150 ${
                  activeTab === 'past'
                    ? 'bg-ieee-dark text-white'
                    : 'border border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
                aria-pressed={activeTab === 'past'}
              >
                <Clock size={14} aria-hidden="true" />
                Past Activities
              </button>
            </div>

            {/* Category dropdown */}
            <div className="relative">
              <button
                onClick={() => setDropdownOpen((o) => !o)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 text-sm text-gray-700 bg-white hover:bg-gray-50 transition-colors duration-150 min-w-[180px] justify-between"
                aria-haspopup="listbox"
                aria-expanded={dropdownOpen}
                aria-label="Filter events by category"
              >
                <span>{selectedCategory === 'All' ? 'All Categories' : selectedCategory}</span>
                <ChevronDown size={16} className={`transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
              {dropdownOpen && (
                <ul
                  role="listbox"
                  className="absolute right-0 top-full mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-30 py-1 max-h-60 overflow-y-auto"
                >
                  {categoryOptions.map((cat) => (
                    <li key={cat}>
                      <button
                        role="option"
                        aria-selected={selectedCategory === cat}
                        onClick={() => { setSelectedCategory(cat); setDropdownOpen(false); }}
                        className={`w-full text-left px-4 py-2 text-sm hover:bg-ieee-light transition-colors duration-100 ${
                          selectedCategory === cat ? 'text-ieee-blue font-semibold bg-ieee-light' : 'text-gray-700'
                        }`}
                      >
                        {cat === 'All' ? 'All Categories' : cat}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>

        {/* ────────────────────────────────────────────────────────────
            3. MAIN CONTENT — 3+1 grid
            ──────────────────────────────────────────────────────────── */}
        <section className="bg-gray-50 min-h-[400px]">
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
            {loading ? (
              <div className="flex justify-center items-center py-24">
                <div className="spinner spinner-lg"></div>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

                {/* ─── Left: main content (col-span-3) ──────────────── */}
                <div className="lg:col-span-3 space-y-8">

                  {/* A. FEATURED EVENT BANNER */}
                  {featured && (
                    <motion.div
                      className="relative rounded-2xl overflow-hidden min-h-[320px] md:min-h-[380px]"
                      initial={reduced ? {} : { opacity: 0, y: 20 }}
                      whileInView={reduced ? {} : { opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5 }}
                    >
                      <img
                        src={featured.imageUrl}
                        alt={featured.imageAlt}
                        className="absolute inset-0 w-full h-full object-cover"
                        loading="eager"
                      />
                      {/* Gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-r from-ieee-dark/90 via-ieee-dark/70 to-transparent" />

                      {/* Content */}
                      <div className="relative z-10 p-6 md:p-10 flex flex-col justify-center h-full max-w-lg">
                        <span className="inline-block w-fit text-[11px] font-bold uppercase tracking-wider bg-ieee-teal text-white px-2.5 py-1 rounded-full mb-3">
                          {featured.badge}
                        </span>

                        <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-ieee-teal mb-1">
                          {featured.category}
                        </span>

                        {/* Big date */}
                        <div className="flex items-baseline gap-2 mb-2">
                          <span className="text-5xl font-extrabold text-white leading-none">{featured.day}</span>
                          <div className="flex flex-col leading-tight">
                            <span className="text-lg font-bold text-white/90">{featured.month}</span>
                            <span className="text-sm text-white/60">{featured.year}</span>
                          </div>
                        </div>

                        <h2 className="text-2xl md:text-3xl font-bold text-white mt-1 leading-tight">
                          {featured.title}
                        </h2>
                        <p className="text-white/80 text-sm mt-2 leading-relaxed">
                          {featured.description}
                        </p>

                        {/* Venue + time */}
                        <div className="flex items-center gap-4 mt-3 text-white/70 text-xs">
                          <span className="flex items-center gap-1"><MapPin size={12} />{featured.venue}</span>
                          <span className="flex items-center gap-1"><Clock size={12} />{featured.time}</span>
                        </div>

                        <button
                          onClick={() => navigate(featured.ctaHref)}
                          className="mt-5 inline-flex items-center gap-2 bg-white text-ieee-blue font-semibold text-sm px-5 py-2.5 rounded-lg hover:bg-ieee-light transition-colors duration-150 w-fit text-left"
                        >
                          {featured.ctaText}
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* B. EVENTS GRID */}
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <h2 className="text-xl font-bold text-ieee-dark">
                        {activeTab === 'upcoming' ? 'Upcoming Events' : 'Past Activities'}
                      </h2>
                    </div>

                    {filteredEvents.length > 0 ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                        {filteredEvents.map((event, i) => (
                          <ActivityCard 
                            key={event.id} 
                            event={event} 
                            index={i} 
                            onClick={() => navigate(`/public-events/${event.id}`)}
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-16 text-ieee-gray bg-white rounded-xl border border-gray-100 shadow-sm">
                        <Calendar size={40} className="mx-auto mb-3 text-gray-300" />
                        <p className="text-sm">No events found for this filter. Try selecting a different category.</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* ─── Right: sidebar (col-span-1) ──────────────────── */}
                <aside className="space-y-6">

                  {/* C. EXPLORE BY CATEGORY */}
                  <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="px-5 pt-5 pb-3">
                      <h3 className="text-base font-semibold text-ieee-dark">Explore by Category</h3>
                    </div>
                    <ul className="divide-y divide-gray-50">
                      {activitiesCategories.map((cat) => (
                        <li key={cat.id}>
                          <button
                            onClick={() => {
                              setSelectedCategory(cat.label === 'All Events' ? 'All' : cat.label);
                            }}
                            className="w-full flex items-center justify-between px-5 py-3 text-sm text-gray-700 hover:bg-ieee-light/50 transition-colors duration-100 group"
                            aria-label={`Filter by ${cat.label}`}
                          >
                            <div className="flex items-center gap-2.5">
                              <span className={`w-2 h-2 rounded-full ${cat.color} shrink-0`} aria-hidden="true" />
                              <span className="group-hover:text-ieee-blue transition-colors">{cat.label}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs font-semibold text-ieee-gray bg-gray-100 rounded-full px-2 py-0.5">{cat.count}</span>
                              <ChevronRight size={14} className="text-gray-300 group-hover:text-ieee-blue transition-colors" aria-hidden="true" />
                            </div>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* D. HOST AN EVENT CTA */}
                  <div className="bg-gradient-to-br from-ieee-dark to-ieee-blue rounded-xl p-6 text-white">
                    <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center mb-4">
                      <Users size={24} className="text-white" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-bold text-white leading-snug">Want to host an event?</h3>
                    <p className="text-white/75 text-sm mt-2 leading-relaxed">
                      Collaborate with like-minded professionals and create impact together.
                    </p>
                    <button
                      onClick={() => navigate('/contact')}
                      className="mt-4 inline-flex items-center gap-2 bg-white text-ieee-blue font-semibold text-sm px-4 py-2 rounded-lg hover:bg-ieee-light transition-colors duration-150"
                      aria-label="Partner with IEEE YP Pune to host an event"
                    >
                      Partner With Us <ArrowRight size={14} />
                    </button>
                  </div>

                  {/* E. QUICK NEWSLETTER CTA */}
                  <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles size={16} className="text-ieee-teal" aria-hidden="true" />
                      <h3 className="text-sm font-semibold text-ieee-dark">Stay Updated</h3>
                    </div>
                    <p className="text-xs text-ieee-gray leading-relaxed">
                      Get notified about new events and opportunities. Subscribe to the YP Scoop newsletter.
                    </p>
                    <a
                      href="/"
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-ieee-blue hover:text-ieee-dark transition-colors"
                    >
                      Subscribe now <ArrowRight size={12} />
                    </a>
                  </div>
                </aside>
              </div>
            )}
          </div>
        </section>

        {/* ────────────────────────────────────────────────────────────
            4. MOMENTS FROM PAST ACTIVITIES (gallery strip)
            ──────────────────────────────────────────────────────────── */}
        <section className="bg-white py-12 px-4">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-ieee-dark">Moments from Past Activities</h2>
              <button
                onClick={() => navigate('/public-gallery')}
                className="text-sm font-semibold text-ieee-blue hover:text-ieee-dark transition-colors duration-150 flex items-center gap-1"
                aria-label="View all event photos"
              >
                View all photos <ArrowRight size={14} />
              </button>
            </div>

            {/* Gallery grid — 5 columns desktop, scroll on smaller */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {moments.map((moment, i) => (
                <motion.div
                  key={moment.id}
                  className="group cursor-pointer"
                  onClick={() => navigate('/public-gallery')}
                  initial={reduced ? {} : { opacity: 0, scale: 0.95 }}
                  whileInView={reduced ? {} : { opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.06 }}
                >
                  <div className="relative rounded-xl overflow-hidden aspect-[4/3]">
                    <img
                      src={moment.imageUrl}
                      alt={moment.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    {/* Dark overlay on hover */}
                    <div className="absolute inset-0 bg-ieee-dark/0 group-hover:bg-ieee-dark/30 transition-colors duration-300" />
                  </div>
                  <p className="text-xs font-medium text-ieee-dark mt-2 text-center truncate">{moment.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
};

export default ActivitiesPage;

