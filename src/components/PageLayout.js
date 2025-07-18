import React from 'react';
import PremiumNavbar from './PremiumNavbar';
import PremiumFooter from './PremiumFooter';

const PageLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-black text-white">
      <PremiumNavbar />
      <main className="pt-24 pb-20">
        {children}
      </main>
      <PremiumFooter />
    </div>
  );
};

export default PageLayout; 