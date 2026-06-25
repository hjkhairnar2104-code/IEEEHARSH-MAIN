import { motion } from 'framer-motion';
import { GraduationCap, Network, Briefcase, Zap, BookOpen, Users, Award } from 'lucide-react';
import { exploreCards } from '../data/homePageData';

// Icon registry — maps string name from data to lucide component
const ICON_MAP = {
  GraduationCap,
  Network,
  Briefcase,
  Zap,
  BookOpen,
  Users,
  Award,
};

const reduced =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * ExploreSection
 * Gray-50 section with a centred heading and a 4-column grid of feature cards.
 * Each card lifts on hover and has a staggered entrance animation.
 */
const ExploreSection = () => (
  <section
    className="py-12 px-4 bg-blue-50"
    aria-labelledby="explore-heading"
  >
    <div className="max-w-7xl mx-auto">
      {/* ── Centred header ──────────────────────────────────────── */}
      <div className="text-center mb-12">
        <h2
          id="explore-heading"
          className="text-3xl font-bold text-ieee-blue"
        >
          Explore YP Programmes
        </h2>
        <p className="text-gray-500 text-sm mt-2 leading-relaxed">
          Discover the flagship initiatives that drive IEEE YP Pune's mission of connecting and empowering early-career engineers.
        </p>
      </div>

      {/* ── 4-column feature card grid ──────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {exploreCards.map((card, i) => {
          const Icon = ICON_MAP[card.icon];
          return (
            <motion.a
              key={card.id}
              href={card.href}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:-translate-y-1 hover:shadow-lg transition-all duration-200 cursor-pointer block"
              initial={reduced ? {} : { opacity: 0, y: 20 }}
              whileInView={reduced ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              aria-label={card.title}
            >
              {/* Teal icon box */}
              <div className="w-12 h-12 rounded-lg bg-ieee-teal flex items-center justify-center mb-4">
                <Icon size={24} color="white" aria-hidden="true" />
              </div>

              {/* Card text */}
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {card.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {card.description}
              </p>
            </motion.a>
          );
        })}
      </div>
    </div>
  </section>
);

export default ExploreSection;
