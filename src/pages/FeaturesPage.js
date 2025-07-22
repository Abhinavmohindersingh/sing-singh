import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Bot, Annoyed, Zap, Clock, ChevronRight, Briefcase, Target, Users, Settings } from 'lucide-react';
import PremiumNavbar from '../components/PremiumNavbar';
import PremiumFooter from '../components/PremiumFooter';
// import LenisProvider from '../components/LenisProvider';
import MagneticButton from '../components/MagneticButton';
import CronJobScheduler from '../components/CronJobScheduler';
import ResearchAssistantDemo from '../components/demos/ResearchAssistantDemo';
import JobApplicationDemo from '../components/demos/JobApplicationDemo';
import AssignmentCompleterDemo from '../components/demos/AssignmentCompleterDemo';
import PageLayout from '../components/PageLayout';

import supabase from '../../src/assets/supabase.jpeg';
import aws from '../../src/assets/aws.png';
import github from '../../src/assets/github.png';
import postgresql from '../../src/assets/Postgresql.png';
import docker from '../../src/assets/docker.png';
import e2b from '../../src/assets/e2b.png';
import chroma from '../../src/assets/chroma.png';
import langchain from '../../src/assets/langchain.png';
import huggingface from '../../src/assets/huggingface.png';
import discord from '../../src/assets/discord.png';
import slack from '../../src/assets/slack.png';
import gmail from '../../src/assets/gmail.png';
import notion from '../../src/assets/notion.png';
import canva from '../../src/assets/canva.jpeg';
import hubspot from '../../src/assets/hubspot.jpeg';
import linear from '../../src/assets/linear.png';
import pipedream from '../../src/assets/pipedream.png';
import whatsapp from '../../src/assets/whatsapp.jpeg';
import brave from '../../src/assets/brave.png';
import tavily from '../../src/assets/tavily.jpeg';
import duckduckgo from '../../src/assets/duckduckgo.png';
import deepseek from '../../src/assets/deepseek.png';
import openserach from '../../src/assets/opensearch.png';
import perplexity from '../../src/assets/perplexity.png';
import arxiv from '../../src/assets/arxiv.png';
import pubmed from '../../src/assets/pubmed.png';
import playwright from '../../src/assets/playwright.png';
import n8n from '../../src/assets/n8n.png';
import zapier from '../../src/assets/zapier.png';
import relevance from '../../src/assets/relevance.jpeg';
import datadog from '../../src/assets/datadog.png';


const FeaturesPage = () => {
  const [activeTab, setActiveTab] = useState('computer-use');
  const [activeIntegration, setActiveIntegration] = useState(null);

  const agents = {
    'computer-use': {
      icon: Annoyed,
      title: 'Job Application Agent',
      description: 'Automatically find and apply to relevant job positions, filling out applications with your profile data and customized cover letters.',
      demo: <JobApplicationDemo />,
    },
    'sales-outreach': {
      icon: Users,
      title: 'Research Assistant Agent',
      description: 'Search across multiple research databases and academic sources to gather comprehensive information on any topic.',
      demo: <ResearchAssistantDemo />,
    },
    'internal-tool': {
      icon: Settings,
      title: 'Assignment Completer Agent',
      description: 'Analyze assignment documents and automatically generate complete code solutions with documentation and test cases.',
      demo: <AssignmentCompleterDemo />,
    },
  };

  const integrations = {
    software: {
      title: 'Software',
      icon: Code,
      apps: [
        { name: 'Supabase', imagePath: supabase },
        { name: 'AWS', imagePath: aws },
        { name: 'Github', imagePath: github },
        { name: 'PostgreSQL', imagePath: postgresql },
        { name: 'Docker', imagePath: docker },
        { name: 'E2B', imagePath: e2b },
        { name: 'Chroma', imagePath: chroma },
        { name: 'Langchain', imagePath: langchain },
        { name: 'Huggingface', imagePath: huggingface },
        { name: 'And more', imagePath: null }
      ],
      color: 'purple',
    },
    productivity: {
      title: 'Productivity',
      icon: Briefcase,
      apps: [
        { name: 'Discord', imagePath: discord },
        { name: 'Slack', imagePath: slack },
        { name: 'Gmail', imagePath: gmail },
        { name: 'Notion', imagePath: notion },
        { name: 'Canva', imagePath: canva },
        { name: 'Hubspot', imagePath: hubspot },
        { name: 'Linear', imagePath: linear },
        { name: 'Pipedream', imagePath: pipedream },
        { name: 'Whatsapp', imagePath: whatsapp },
        { name: 'And more', imagePath: null }
      ],
      color: 'blue',
    },
    marketing: {
      title: 'Research',
      icon: Target,
      apps: [
        { name: 'Brave', imagePath: brave },
        { name: 'Tavily', imagePath: tavily },
        { name: 'DuckduckGo', imagePath: duckduckgo },
        { name: 'Deepseek Thinker', imagePath: deepseek },
        { name: 'OpenSearch', imagePath: openserach },
        { name: 'Perplexity', imagePath: perplexity },
        { name: 'Arxiv', imagePath: arxiv },
        { name: 'Pubmed', imagePath: pubmed },
        { name: 'And more', imagePath: null }
      ],
      color: 'green',
    },
    workflows: {
      title: 'Automation',
      icon: Zap,
      apps: [
        { name: 'Playwright', imagePath: playwright },
        { name: 'n8n', imagePath: n8n },
        { name: 'Langchain', imagePath: langchain },
        { name: 'Zapier', imagePath: zapier },
        { name: 'Relevance', imagePath: relevance },
        { name: 'Datadog', imagePath: datadog },
        { name: 'And more', imagePath: null }
      ],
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

  const logoShadowVariants = {
    purple: 'shadow-[0_0_15px_theme(colors.purple.400)]',
    blue: 'shadow-[0_0_15px_theme(colors.blue.400)]',
    green: 'shadow-[0_0_15px_theme(colors.green.400)]',
    yellow: 'shadow-[0_0_15px_theme(colors.yellow.400)]',
  }

  return (
    <PageLayout>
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

        <div id="agent-demos" className="mb-20">
          <div className="flex justify-center space-x-4 mb-8">
            {Object.keys(agents).map((key) => (
              <MagneticButton
                key={key}
                onClick={() => setActiveTab(key)}
                className={`px-6 py-3 rounded-lg text-lg font-semibold transition-all duration-300 ${activeTab === key ? 'bg-purple-600 text-white' : 'bg-white/10 text-gray-300 hover:bg-white/20'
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
                <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl h-[600px] flex items-center justify-center">
                  {agents[key].demo}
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
                      className={`w-full bg-black/70 backdrop-blur-xl border rounded-2xl shadow-2xl transition-all duration-300 ${colorVariants[integrations[activeIntegration].color]}`}
                    >
                      <h4 className="text-xl font-bold mb-6 text-center text-white pt-8">{integrations[activeIntegration].title} Integrations</h4>
                      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-x-6 gap-y-8 px-8 pb-8">
                        {integrations[activeIntegration].apps.map(({ name, imagePath }) => (
                          <div key={name} className="flex flex-col items-center gap-2">
                            <div className={`w-16 h-16 bg-white/5 rounded-xl flex items-center justify-center border border-white/10 transition-all duration-300 ${logoShadowVariants[integrations[activeIntegration].color]}`}>
                              {name === 'And more' ? (
                                <div className="w-10 h-10 flex items-center justify-center text-gray-400 text-lg font-medium">...</div>
                              ) : (
                                <img src={imagePath} alt={name} className="w-10 h-10 object-contain" />
                              )}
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
              <a href="https://discord.gg/8rvT3Fhft6" target="_blank" rel="noopener noreferrer">
                <MagneticButton className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium rounded-lg">
                  Get Early Access
                </MagneticButton>
              </a>
            </div>
            <div className="flex-1 w-full">
              <CronJobScheduler />
            </div>
          </motion.div>
        </div>
      </div>
    </PageLayout>
  );
};

export default FeaturesPage; 