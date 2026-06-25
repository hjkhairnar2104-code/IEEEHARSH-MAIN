import { useState } from 'react';

// TODO: Wire to POST /api/newsletter when backend is ready

/**
 * YPScoopStrip
 * Newsletter subscription strip — ieee-blue background, placed just above Footer.
 * Stores 'yp_scoop_subscribed' in localStorage so repeat visitors see a success message
 * immediately without having to re-enter their email.
 */
const YPScoopStrip = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(
    () => typeof window !== 'undefined' && localStorage.getItem('yp_scoop_subscribed') === 'true'
  );

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    // TODO: POST /api/newsletter with { email }
    localStorage.setItem('yp_scoop_subscribed', 'true');
    setSubscribed(true);
  };

  return (
    <section
      className="py-10 px-4 bg-ieee-blue text-white"
      aria-labelledby="ypscoop-heading"
    >
      <div className="max-w-2xl mx-auto text-center">
        {/* Label */}
        <p className="text-xs font-bold tracking-widest text-white/60 uppercase mb-2">
          YP SCOOP
        </p>

        {/* Heading */}
        <h2
          id="ypscoop-heading"
          className="text-2xl font-bold text-white"
        >
          Stay Connected with IEEE YP Pune
        </h2>

        {/* Subtext */}
        <p className="text-white/80 text-sm mt-2 mb-6 leading-relaxed">
          Subscribe to YP Scoop — our quarterly e-newsletter keeping members informed about
          activities, opportunities, and developments within the affinity group.
        </p>

        {subscribed ? (
          <p className="text-white font-medium text-base">
            ✓ You're subscribed!
          </p>
        ) : (
          <form
            onSubmit={handleSubscribe}
            className="flex flex-col sm:flex-row items-center justify-center gap-3"
            aria-label="Subscribe to YP Scoop newsletter"
          >
            <label htmlFor="ypscoop-email" className="sr-only">
              Enter your email address
            </label>
            <input
              id="ypscoop-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="px-4 py-2.5 rounded-md bg-white text-gray-900 text-sm w-64 border border-white/30 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
              aria-label="Email address for YP Scoop subscription"
            />
            <button
              type="submit"
              className="bg-white text-ieee-blue font-semibold px-5 py-2.5 rounded-md hover:bg-ieee-light transition-colors duration-200 text-sm whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        )}

        {/* Note */}
        <p className="text-white/50 text-xs mt-3">
          First edition released January 2026. Quarterly cadence.
        </p>
      </div>
    </section>
  );
};

export default YPScoopStrip;
