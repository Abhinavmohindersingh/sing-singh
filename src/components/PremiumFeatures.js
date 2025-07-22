import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { Eye, MousePointer, Brain, Layers, Shield, Zap } from 'lucide-react';
import FeatureCard from './FeatureCard';

const PremiumFeatures = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    gsap.fromTo(
      element.querySelectorAll('.feature-header'),
      {
        opacity: 0,
        y: 50,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, []);

  const features = [
    {
      icon: Eye,
      title: 'Computer Vision',
      description: 'AI that sees and understands any interface, just like a human would.',
    },
    {
      icon: MousePointer,
      title: 'Precise Control',
      description: 'Click, drag, type, and navigate with pixel-perfect accuracy.',
    },
    {
      icon: Brain,
      title: 'Intelligent Agents',
      description: 'Self-learning AI that improves with every interaction.',
    },
    {
      icon: Layers,
      title: 'Multi-App Workflows',
      description: 'Orchestrate complex tasks across multiple applications seamlessly.',
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Bank-level encryption and compliance for your peace of mind.',
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Execute tasks 10x faster than manual processes.',
    },
  ];

  return (
    <section id="features" ref={sectionRef} className="py-24 relative features-section">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 className="feature-header text-4xl md:text-5xl font-bold text-white mb-4">
            Beyond Human Limits
          </motion.h2>
          <motion.p className="feature-header text-xl text-gray-400 max-w-3xl mx-auto">
            AI agents that don't just assist—they execute. While you focus on what matters.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} {...feature} delay={index * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PremiumFeatures; 