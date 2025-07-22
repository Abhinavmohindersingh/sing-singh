import React from 'react';
// import LenisProvider from './LenisProvider';
import ScrollProgress from './ScrollProgress';
import PremiumNavbar from './PremiumNavbar';
import PremiumHero from './PremiumHero';
import InteractiveChatbox from './InteractiveChatbox';
import PremiumFeatures from './PremiumFeatures';
import ResearchAssistantDemo from './demos/ResearchAssistantDemo';
import JobApplicationDemo from './demos/JobApplicationDemo';
import AssignmentCompleterDemo from './demos/AssignmentCompleterDemo';
import PremiumCTA from './PremiumCTA';
import PremiumFooter from './PremiumFooter';
import { motion } from 'framer-motion';

const PremiumLandingPage = () => {
  return (
    // <LenisProvider>
    <div className="min-h-screen bg-black text-white">
      <ScrollProgress />
      <PremiumNavbar />
      <PremiumHero />

      {/* Job Application Demo Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 to-purple-900/10"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Boring tasks.<br />Gone forever.
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
              Control your computer like a human. Automate the mundane.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <JobApplicationDemo />
          </motion.div>
        </div>
      </section>

      {/* Research Assistant Demo Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-green-900/10 to-blue-900/10"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Every source.<br />Every insight.
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
              From arXiv to Reddit. Comprehensive research in seconds.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <ResearchAssistantDemo />
          </motion.div>
        </div>
      </section>

      {/* Assignment Completer Demo Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 to-pink-900/10"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Think it.<br />Code it. Done.
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
              Requirements become solutions. Instantly.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <AssignmentCompleterDemo />
          </motion.div>
        </div>
      </section>

      <InteractiveChatbox />
      <PremiumFeatures />
      <PremiumCTA />
      <PremiumFooter />
    </div>
    // </LenisProvider>
  );
};

export default PremiumLandingPage; 