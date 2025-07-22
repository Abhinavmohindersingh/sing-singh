import React from 'react';
import PageLayout from '../components/PageLayout';
import { motion } from 'framer-motion';
import { Heart, Lightbulb, Globe } from 'lucide-react';

const AboutUsPage = () => {
  const features = [
    {
      icon: Heart,
      title: 'Built for humans.',
      description: 'Technology should work for you, not the other way around. We create AI that understands, adapts, and gets better every day.',
    },
    {
      icon: Lightbulb,
      title: 'Simply intelligent.',
      description: 'Complexity hidden behind simplicity. Our agents handle the intricate details so you can focus on what truly matters.',
    },
    {
      icon: Globe,
      title: 'Everywhere you are.',
      description: 'Your infrastructure. Your cloud. Your way. We believe choice and control should always be yours.',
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
            Think different about work.
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto">
            We believe in a world where intelligent automation amplifies human potential. Where tedious tasks disappear. Where you focus on what you love.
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
          <h2 className="text-4xl font-bold text-white mb-4">We're just getting started.</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            The future of work isn't about replacing humans. It's about freeing them. Giving everyone the power to do their best work. And making the impossible, possible.
          </p>
        </motion.div>
      </div>
    </PageLayout>
  );
};

export default AboutUsPage; 