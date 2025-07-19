import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import { ArrowRight } from 'lucide-react';
import MagneticButton from './MagneticButton';

const PremiumCTA = () => {
  const ctaRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ctaRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  useEffect(() => {
    const element = ctaRef.current;
    if (!element) return;

    gsap.fromTo(
      element.querySelectorAll('.cta-content'),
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

  return (
    <section ref={ctaRef} className="py-24 relative cta-section">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-blue-900/20"></div>
      <motion.div className="relative z-10 max-w-4xl mx-auto px-6 text-center" style={{ y }}>
        <motion.h2 className="cta-content text-4xl md:text-5xl font-bold text-white mb-6">
          Ready to Transform Your Business?
        </motion.h2>
        <motion.p className="cta-content text-xl text-gray-400 mb-12">
          Join thousands of teams already using Oven AI to scale their operations
        </motion.p>
        <motion.div className="cta-content flex flex-col sm:flex-row items-center justify-center gap-4">
          <MagneticButton className="group px-8 py-4 bg-white text-gray-900 font-medium rounded-xl hover:shadow-2xl hover:shadow-white/20 transition-all duration-300 flex items-center space-x-2">
            <a
              href="https://calendly.com/pranav-dhoolia/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2"
            >
              <span>Get Started Free</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </MagneticButton>
          <a href="https://calendly.com/pranav-dhoolia/30min" target="_blank" rel="noopener noreferrer">
            <MagneticButton className="px-8 py-4 bg-white/5 backdrop-blur-sm border border-white/10 text-white font-medium rounded-xl hover:bg-white/10 transition-all duration-300">
              Schedule Demo
            </MagneticButton>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default PremiumCTA; 