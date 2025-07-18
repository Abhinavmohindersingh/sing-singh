import React from 'react';
import PageLayout from '../components/PageLayout';
import { motion } from 'framer-motion';
import { Users, Server, Wrench } from 'lucide-react';

const AboutUsPage = () => {
  const features = [
    {
      icon: Users,
      title: 'Self-Improving Agents',
      description: 'Our agents continuously learn and adapt from their interactions, becoming more efficient and effective over time without any manual intervention.',
    },
    {
      icon: Server,
      title: 'Flexible Deployment',
      description: 'Deploy on your own infrastructure or use our managed cloud on AWS, Azure, or Digital Ocean. You choose what works best for your security and operational needs.',
    },
    {
      icon: Wrench,
      title: 'Custom-Built Solutions',
      description: 'We partner with you to build bespoke AI agents tailored to your unique business challenges, ensuring a perfect fit for your workflows.',
    },
  ];

  return (
    <PageLayout>
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
            Pioneering the Future of Work
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto">
            At Oven AI, we build intelligent agents to automate your business, so you can focus on what matters most.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 text-center"
            >
              <div className="mb-6 flex justify-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-12 shadow-2xl text-center"
        >
          <h2 className="text-4xl font-bold text-white mb-4">Our Mission</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            To empower businesses of all sizes with self-evolving AI that automates workflows, unlocks new efficiencies, and drives unprecedented growth. We believe in a future where human ingenuity is amplified by intelligent automation.
          </p>
        </motion.div>
      </div>
    </PageLayout>
  );
};

export default AboutUsPage; 