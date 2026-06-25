import AnnouncementBanner from '../components/AnnouncementBanner';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import StatsBar from '../components/StatsBar';
import UpcomingEvents from '../components/UpcomingEvents';
import HighlightsSection from '../components/HighlightsSection';
import ExploreSection from '../components/ExploreSection';
import CTABanner from '../components/CTABanner';
import YPScoopStrip from '../components/YPScoopStrip';
import Footer from '../components/Footer';

/**
 * HomePage
 * Root page component for the IEEE YP Pune public homepage.
 *
 * Section order (per PRD §2.1 and design spec):
 *   AnnouncementBanner → Navbar → HeroSection → AboutSection → StatsBar →
 *   UpcomingEvents → HighlightsSection → ExploreSection → CTABanner →
 *   YPScoopStrip → Footer
 *
 * ⚠️  Future agents: READ docs/IMPLEMENTED.md before editing this file.
 */
const HomePage = () => (
  <div className="min-h-screen flex flex-col font-sans">
    {/* Announcement sits above the sticky navbar */}
    <AnnouncementBanner />

    {/* Sticky top navigation */}
    <Navbar />

    {/* Page content */}
    <main id="main-content" tabIndex={-1}>
      <HeroSection />
      <AboutSection />
      <StatsBar />
      <UpcomingEvents />
      <HighlightsSection />
      <ExploreSection />
      <CTABanner />
    </main>

    {/* Newsletter strip — just above footer */}
    <YPScoopStrip />

    <Footer />
  </div>
);

export default HomePage;
