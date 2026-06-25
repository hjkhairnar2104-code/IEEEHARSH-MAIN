/**
 * CTABanner
 * "Join IEEE Young Professionals Pune Section" call-to-action.
 *
 * Outer section: bg-white py-10 px-4 — gives visible page margin around the card.
 * Inner card: rounded-2xl with gradient, max-w-5xl, py-16 — contained, not edge-to-edge.
 */
const CTABanner = () => (
  <section
    className="py-10 px-4 bg-white"
    aria-labelledby="cta-heading"
  >
    {/* Contained gradient card — max-w-5xl gives visible margin on both sides */}
    <div className="max-w-5xl mx-auto rounded-2xl overflow-hidden bg-gradient-to-r from-ieee-dark to-ieee-blue py-16 px-8 text-center shadow-lg">

      <h2
        id="cta-heading"
        className="text-3xl font-bold text-white leading-tight"
      >
        Join IEEE Young Professionals Pune Section
      </h2>

      <p className="text-white/80 text-base mt-3 mb-8 max-w-lg mx-auto leading-relaxed">
        Connect with 500+ early-career engineers, access mentorship, attend technical events,
        and grow your career within the global IEEE ecosystem.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        {/* Primary button */}
        <a
          href="#"
          className="bg-white text-ieee-blue font-semibold px-7 py-3 rounded-md hover:bg-gray-100 transition-colors duration-200 w-full sm:w-auto text-center"
          aria-label="Join IEEE YP Pune now"
        >
          Join Now
        </a>

        {/* Secondary button */}
        <a
          href="#"
          className="border-2 border-white text-white font-semibold px-7 py-3 rounded-md hover:bg-white/10 transition-colors duration-200 w-full sm:w-auto text-center"
          aria-label="Learn more about IEEE YP Pune"
        >
          Learn More
        </a>
      </div>
    </div>
  </section>
);

export default CTABanner;
