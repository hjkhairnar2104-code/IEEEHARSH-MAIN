import React from 'react';
import AnnouncementBanner from '../AnnouncementBanner';
import Navbar from '../Navbar';
import Footer from '../Footer';

interface PublicLayoutProps {
  children: React.ReactNode;
}

export const PublicLayout: React.FC<PublicLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-gray-50 text-gray-800">
      <AnnouncementBanner />
      <Navbar />
      <main id="main-content" className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};
