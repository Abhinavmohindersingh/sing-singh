import React from 'react';
// import LenisProvider from './LenisProvider';
import ScrollProgress from './ScrollProgress';
import PremiumNavbar from './PremiumNavbar';
import PremiumHero from './PremiumHero';
import InteractiveChatbox from './InteractiveChatbox';
import PremiumFeatures from './PremiumFeatures';
import ComputerUseDemo from './demos/ComputerUseDemo';
import SalesOutreachDemo from './demos/SalesOutreachDemo';
import InternalToolDemo from './demos/InternalToolDemo';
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

      {/* Computer Use Demo Section */}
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
              Computer Use AI in Action
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
              Watch our AI agent navigate web interfaces, perform searches, and interact with applications just like a human would.
              From research tasks to data collection, see how computer vision and intelligent automation work together seamlessly.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <ComputerUseDemo />
          </motion.div>
        </div>
      </section>

      {/* Sales Outreach Demo Section */}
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
              Automated Sales Outreach
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
              Transform your sales process with AI-powered prospect identification and personalized outreach.
              Watch as our agents find qualified leads, craft tailored messages, and manage connection requests
              across LinkedIn and other platforms automatically.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <SalesOutreachDemo />
          </motion.div>
        </div>
      </section>

      {/* Internal Tool Demo Section */}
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
              Smart Workflow Automation
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
              Streamline your internal processes with intelligent workflow automation.
              See how our AI agents handle complex multi-step processes, from email triage and classification
              to automatic routing and response generation, reducing manual work by up to 90%.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <InternalToolDemo />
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