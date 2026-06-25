import { Calendar, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * EventCard
 * Reusable card for displaying a single event.
 *
 * @param {Object}  props
 * @param {string}  props.type           - Event category badge text (e.g. "WORKSHOP")
 * @param {string}  props.date           - Human-readable date (e.g. "Mar 14, 2026")
 * @param {string}  props.title          - Event title
 * @param {string}  props.description    - Short description; clipped to 3 lines via line-clamp
 * @param {string}  props.location       - Venue / city string
 * @param {string}  props.imageUrl       - Hero image src URL
 * @param {number}  [props.animationDelay=0] - Stagger delay for whileInView entrance (seconds)
 */
const EventCard = ({
  type,
  date,
  title,
  description,
  location,
  imageUrl,
  animationDelay = 0,
}) => {
  const reduced = prefersReducedMotion();

  return (
    <motion.article
      className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow duration-200"
      initial={reduced ? {} : { opacity: 0, y: 20 }}
      whileInView={reduced ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: animationDelay }}
      aria-label={`Event: ${title}`}
    >
      {/* Hero image */}
      <img
        src={imageUrl}
        alt={`${title} — event cover`}
        className="w-full h-52 object-cover"
        loading="lazy"
      />

      {/* Body */}
      <div className="p-5">
        {/* Category badge + Date */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold px-2 py-1 rounded bg-ieee-light text-ieee-blue uppercase tracking-wide">
            {type}
          </span>
          <span className="text-xs text-gray-400 flex items-center gap-1">
            <Calendar size={12} aria-hidden="true" />
            {date}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-gray-900 mt-2 mb-2 leading-snug">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
          {description}
        </p>

        {/* Location */}
        <div className="flex items-center gap-1 mt-4 text-gray-400">
          <MapPin size={12} aria-hidden="true" />
          <span className="text-xs">{location}</span>
        </div>
      </div>
    </motion.article>
  );
};

export default EventCard;
