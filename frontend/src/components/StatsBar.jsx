import { useRef, useState, useEffect, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';
import { stats } from '../data/homePageData';

// TODO: Replace static `stats` with GET /api/stats

/**
 * useCounter — counts from 0 to `target` over `duration` ms.
 * Only starts when `started` is true. Respects prefers-reduced-motion.
 *
 * @param {number} target   - Final numeric value
 * @param {number} duration - Animation duration in ms (default 2000)
 * @param {boolean} started - Trigger flag (e.g. inView)
 * @returns {number} Current count value
 */
const useCounter = (target, duration = 2000, started) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!started) return;
    let raf;
    let startTime = null;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        raf = requestAnimationFrame(step);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, started]);

  return count;
};

/**
 * Formats a raw counter value into the display string for each stat.
 * @param {Object} stat  - Stat object from homePageData
 * @param {number} count - Current animated count
 * @returns {string}
 */
const formatCount = (stat, count) => {
  return `${count}${stat.suffix}`;
};

/**
 * Single stat item with entrance animation and count-up.
 */
const StatItem = ({ stat, index, started }) => {
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const count = useCounter(stat.value, 2000, started && !reduced);
  const display = reduced ? stat.display : formatCount(stat, count);

  return (
    <motion.div
      className={`flex-1 text-center py-14 px-6 ${
        index > 0 ? 'border-l-0 sm:border-l border-white/20' : ''
      }`}
      initial={reduced ? {} : { opacity: 0, y: 20 }}
      whileInView={reduced ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <div
        className="text-5xl font-bold text-white leading-none mb-3"
        aria-label={stat.display}
      >
        {display}
      </div>
      <div className="text-xs text-gray-300 uppercase tracking-widest font-medium">
        {stat.label}
      </div>
    </motion.div>
  );
};

/**
 * StatsBar
 * Full-width dark navy bar with 4 animated stats.
 * Mobile: 2×2 grid. Desktop: single horizontal row with vertical dividers.
 */
const StatsBar = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      ref={ref}
      className="w-full bg-ieee-dark"
      aria-label="IEEE YP Pune key statistics"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-2 sm:flex sm:flex-row">
        {stats.map((stat, i) => (
          <StatItem key={stat.id} stat={stat} index={i} started={inView} />
        ))}
      </div>
    </section>
  );
};

export default StatsBar;
