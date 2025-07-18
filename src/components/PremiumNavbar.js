import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLenis } from 'lenis/react';
import { gsap } from 'gsap';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import MagneticButton from './MagneticButton';
import OvenAILogo from '../assets/OvenAI.jpeg';

const PremiumNavbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const headerRef = useRef(null);

  // Use Lenis scroll event
  useLenis(({ scroll }) => {
    setIsScrolled(scroll > 100);
  });

  useEffect(() => {
    // GSAP animation for header
    gsap.fromTo(
      headerRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power2.out' }
    );
  }, []);

  const navLinks = [
    { name: 'Features', href: '/features' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'Blog', href: '/blog' },
    { name: 'About Us', href: '/about' },
  ];

  return (
    <>
      {/* Premium Gradient Line */}
      <div className="fixed top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent z-50"></div>

      <motion.header
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-700 ease-out ${
          isScrolled ? 'pt-4' : 'pt-0'
        }`}
      >
        <motion.nav
          className={`transition-all duration-700 ease-out ${
            isScrolled
              ? 'max-w-4xl mx-auto px-6 py-3 bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl shadow-purple-500/10'
              : 'max-w-7xl mx-auto px-6 py-4 bg-black/90 backdrop-blur-lg border border-transparent rounded-2xl'
          }`}
          animate={{
            scale: isScrolled ? 0.95 : 1,
          }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/">
              <MagneticButton className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-8 h-8 bg-gradient-to-br from-gray-900 to-black rounded-lg flex items-center justify-center">
                    <img src={OvenAILogo} alt="Oven AI Logo" className="w-6 h-6" />
                  </div>
                  <div className="absolute -inset-1 bg-gradient-to-br from-gray-900 to-black rounded-lg blur opacity-30"></div>
                </div>
                <span className="text-white font-semibold text-lg">Oven AI</span>
              </MagneticButton>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white rounded-lg hover:bg-white/10 transition-all duration-200 relative overflow-hidden group"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="relative z-10">{link.name}</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </motion.a>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center space-x-3">
              <a href="https://app.useoven.com/sign-up" target="_blank" rel="noopener noreferrer">
                <MagneticButton className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors relative group">
                  <span className="relative z-10">Sign in</span>
                  <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
                </MagneticButton>
              </a>
              <MagneticButton className="relative px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-medium rounded-lg overflow-hidden group">
                <span className="relative z-10">
                  <a href="https://app.useoven.com" target="_blank" rel="noopener noreferrer">
                    Try for free
                  </a>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </MagneticButton>
            </div>

            <MagneticButton
              className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </MagneticButton>
          </div>
        </motion.nav>
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -20 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -20 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className={`md:hidden mt-4 ${
                isScrolled ? 'max-w-4xl mx-auto px-6' : 'max-w-7xl mx-auto px-6'
              }`}
            >
              <div className="bg-black/90 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl">
                <div className="space-y-4">
                  {navLinks.map((link, index) => (
                    <motion.a
                      key={link.name}
                      href={link.href}
                      className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
                      onClick={() => setIsMobileMenuOpen(false)}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      {link.name}
                    </motion.a>
                  ))}
                  <div className="pt-4 space-y-3 border-t border-white/10">
                    <a href="https://app.useoven.com/sign-up" target="_blank" rel="noopener noreferrer" className="block">
                      <button className="w-full px-4 py-3 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200">
                        Sign in
                      </button>
                    </a>
                    <a href="https://app.useoven.com" target="_blank" rel="noopener noreferrer" className="block">
                      <button className="w-full px-4 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300">
                        Try for free
                      </button>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
};

export default PremiumNavbar; 