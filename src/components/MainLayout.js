import React from 'react';
// import LenisProvider from './LenisProvider';
import ScrollProgress from './ScrollProgress';
import PremiumNavbar from './PremiumNavbar';
import PremiumHero from './PremiumHero';
import InteractiveChatbox from './InteractiveChatbox';
import PremiumFeatures from './PremiumFeatures';
import PremiumCTA from './PremiumCTA';
import PremiumFooter from './PremiumFooter';

const PremiumLandingPage = () => {
  return (
    // <LenisProvider>
      <div className="min-h-screen bg-black text-white">
        <ScrollProgress />
        <PremiumNavbar />
        <PremiumHero />
        <InteractiveChatbox />
        <PremiumFeatures />
        <PremiumCTA />
        <PremiumFooter />
      </div>
    // </LenisProvider>
  );
};

export default PremiumLandingPage; 