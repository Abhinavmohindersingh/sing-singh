import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Bot, Annoyed, Zap, Clock, ChevronRight, Briefcase, Target } from 'lucide-react';
import PremiumNavbar from '../components/PremiumNavbar';
import PremiumFooter from '../components/PremiumFooter';
import LenisProvider from '../components/LenisProvider';
import MagneticButton from '../components/MagneticButton';
import CronJobScheduler from '../components/CronJobScheduler';

const FeaturesPage = () => {
  const [activeTab, setActiveTab] = useState('computer-use');
  const [activeIntegration, setActiveIntegration] = useState(null);

  const agents = {
    'computer-use': {
      icon: Annoyed,
      title: 'Computer-Use Agent',
      description: 'A powerful agent that can see, understand, and interact with any application on your desktop, just like a human.',
      demo: '/demos/computer-use-demo.mp4',
    },
    'coding': {
      icon: Code,
      title: 'Coding Agent',
      description: 'Your personal AI software engineer that can write, debug, and refactor code in any language.',
      demo: '/demos/coding-agent-demo.mp4',
    },
    'marketing': {
      icon: Bot,
      title: 'Marketing Agent',
      description: 'An autonomous marketing assistant that can manage campaigns, analyze data, and generate content.',
      demo: '/demos/marketing-agent-demo.mp4',
    },
  };

  const integrations = {
    software: {
      title: 'Software',
      icon: Code,
      apps: ['github', 'gitlab', 'docker', 'kubernetes', 'jenkins', 'bitbucket'],
      color: 'purple',
    },
    productivity: {
      title: 'Productivity',
      icon: Briefcase,
      apps: ['notion', 'slack', 'trello', 'asana', 'monday', 'clickup'],
      color: 'blue',
    },
    marketing: {
      title: 'Research',
      icon: Target,
      apps: ['hubspot', 'mailchimp', 'ga', 'semrush', 'ahrefs', 'buffer'],
      color: 'green',
    },
    workflows: {
      title: 'Automation',
      icon: Zap,
      apps: ['zapier', 'ifttt', 'make', 'n8n', 'integromat', 'tray'],
      color: 'yellow',
    }
  };

  const colorVariants = {
    purple: 'shadow-[0_0_20px_theme(colors.purple.500)] border-purple-500',
    blue: 'shadow-[0_0_20px_theme(colors.blue.500)] border-blue-500',
    green: 'shadow-[0_0_20px_theme(colors.green.500)] border-green-500',
    yellow: 'shadow-[0_0_20px_theme(colors.yellow.500)] border-yellow-500',
  }
  const iconColorVariants = {
    purple: 'text-purple-400',
    blue: 'text-blue-400',
    green: 'text-green-400',
    yellow: 'text-yellow-400',
  }

  return (
    <LenisProvider>
      <div className="min-h-screen bg-black text-white">
        <PremiumNavbar />
        <main className="pt-24 pb-20">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-20"
            >
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
                One Platform, Infinite Possibilities
              </h1>
              <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto">
                Discover how Oven AI's specialized agents and powerful features can revolutionize your workflow.
              </p>
            </motion.div>

            <div className="mb-20">
              <div className="flex justify-center space-x-4 mb-8">
                {Object.keys(agents).map((key) => (
                  <MagneticButton
                    key={key}
                    onClick={() => setActiveTab(key)}
                    className={`px-6 py-3 rounded-lg text-lg font-semibold transition-all duration-300 ${
                      activeTab === key ? 'bg-purple-600 text-white' : 'bg-white/10 text-gray-300 hover:bg-white/20'
                    }`}
                  >
                    {agents[key].title}
                  </MagneticButton>
                ))}
              </div>

              <div className="relative">
                {Object.keys(agents).map((key) => (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: activeTab === key ? 1 : 0, y: activeTab === key ? 0 : 30 }}
                    transition={{ duration: 0.5 }}
                    className={`${activeTab === key ? 'relative' : 'absolute'} w-full inset-0`}
                  >
                    <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">
                      <video
                        src={agents[key].demo}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-auto rounded-lg"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="text-center mb-20">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-4xl md:text-5xl font-bold text-white mb-6"
              >
                Seamless Integrations
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-12"
              >
                Connect to all your favorite tools and services with a single click.
              </motion.p>
              <div className="relative" onMouseLeave={() => setActiveIntegration(null)}>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                  {Object.entries(integrations).map(([key, { title, icon: Icon, color }]) => (
                    <div
                      key={key}
                      onMouseEnter={() => setActiveIntegration(key)}
                      className={`group relative aspect-square bg-white/5 backdrop-blur-md border rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300
                        ${activeIntegration === key 
                          ? colorVariants[color]
                          : 'border-white/10'
                        }
                      `}
                    >
                      <div className="absolute inset-0 bg-white/5 rounded-2xl -z-10"></div>
                      <Icon className={`w-12 h-12 mb-4 transition-colors ${activeIntegration === key ? iconColorVariants[color] : 'text-gray-300'}`} />
                      <h3 className="text-xl font-bold text-white">{title}</h3>
                    </div>
                  ))}
                </div>

                <div className="mt-8">
                  <AnimatePresence>
                    {activeIntegration && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <div
                          className={`w-full bg-black/70 backdrop-blur-xl border rounded-2xl p-8 shadow-2xl transition-all duration-300 ${colorVariants[integrations[activeIntegration].color]}`}
                        >
                          <h4 className="text-xl font-bold mb-6 text-center text-white">{integrations[activeIntegration].title} Integrations</h4>
                          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-6">
                            {integrations[activeIntegration].apps.map((name) => (
                              <div key={name} className="flex flex-col items-center gap-2">
                                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center">
                                  <div className="w-10 h-10 bg-purple-500/20 rounded-lg animate-pulse"></div>
                                </div>
                                <span className="text-sm text-gray-300 capitalize">{name}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            <div className="mb-20">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl flex flex-col md:flex-row items-center gap-8"
              >
                <div className="flex-1">
                  <h3 className="text-3xl font-bold text-white mb-4">Schedule Your Life</h3>
                  <p className="text-gray-400 mb-6">
                    Automate your daily tasks with our powerful cron job scheduler. Set it up once and let Oven AI handle the rest.
                  </p>
                  <MagneticButton className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium rounded-lg">
                    Learn More
                  </MagneticButton>
                </div>
                <div className="flex-1 w-full">
                  <CronJobScheduler />
                </div>
              </motion.div>
            </div>
          </div>
        </main>
        <PremiumFooter />
      </div>
    </LenisProvider>
  );
};

export default FeaturesPage; 