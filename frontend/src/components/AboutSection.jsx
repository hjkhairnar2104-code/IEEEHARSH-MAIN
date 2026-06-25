import { motion } from 'framer-motion';

const reduced =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const highlights = [
  { value: '2016', label: 'Year Established' },
  { value: '500+', label: 'Active Members' },
  { value: '10',   label: 'Years of Excellence' },
  { value: '23+',  label: 'Activities in 2025' },
];

/**
 * AboutSection
 * Two-column section between HeroSection and StatsBar.
 * Left: text content with About copy from PDF.
 * Right: 2×2 grid of highlight cards.
 */
const AboutSection = () => (
  <section
    className="py-16 px-4 bg-white"
    aria-labelledby="about-heading"
  >
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

      {/* ── LEFT: Text column ───────────────────────────────────── */}
      <motion.div
        initial={reduced ? {} : { opacity: 0, x: -24 }}
        whileInView={reduced ? {} : { opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {/* Small label */}
        <p className="text-xs font-semibold text-ieee-teal uppercase tracking-widest mb-2">
          ABOUT US
        </p>

        {/* Heading */}
        <h2
          id="about-heading"
          className="text-3xl font-bold text-ieee-dark mt-2 mb-4 leading-snug"
        >
          A Decade of Connecting Engineers
        </h2>

        {/* Body paragraph 1 — exact text from PDF */}
        <p className="text-gray-600 text-sm leading-relaxed mb-4">
          The IEEE Pune Section Young Professionals Affinity Group (YP AG) is a dynamic community
          that connects students, early-career professionals, and experienced technologists to foster
          professional growth and collaboration. Established in 2016, the affinity group completes
          10 years of continuous activity in 2026.
        </p>

        {/* Body paragraph 2 */}
        <p className="text-gray-600 text-sm leading-relaxed mb-8">
          With 500+ members spanning industry, academia, and government, IEEE YP Pune serves as a
          bridge between education and profession — through technical workshops, career sessions,
          research initiatives, and industry collaborations.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href="#"
            className="bg-ieee-blue text-white px-6 py-2.5 rounded-md font-semibold hover:bg-ieee-dark transition-colors duration-200 text-sm text-center"
            aria-label="Explore IEEE YP Pune activities"
          >
            Our Activities
          </a>
          <a
            href="#"
            className="border border-ieee-blue text-ieee-blue px-6 py-2.5 rounded-md font-semibold hover:bg-ieee-light transition-colors duration-200 text-sm text-center"
            aria-label="Join IEEE YP Pune"
          >
            Join IEEE YP
          </a>
        </div>
      </motion.div>

      {/* ── RIGHT: Stats highlight grid ─────────────────────────── */}
      <div className="grid grid-cols-2 gap-4">
        {highlights.map((item, i) => (
          <motion.div
            key={item.label}
            className="bg-ieee-light rounded-xl p-5"
            initial={reduced ? {} : { opacity: 0, y: 20 }}
            whileInView={reduced ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            <div className="text-3xl font-bold text-ieee-blue leading-none">
              {item.value}
            </div>
            <div className="text-sm text-gray-500 mt-1">{item.label}</div>
          </motion.div>
        ))}
      </div>

    </div>
  </section>
);

export default AboutSection;
