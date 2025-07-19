import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Globe, Brain, Monitor, Zap, Send, Command } from 'lucide-react';

const InteractiveChatbox = () => {
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [selectedExample, setSelectedExample] = useState(null);
  const inputRef = useRef(null);
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.8, 1, 1, 0.8]);

  const examples = [
    {
      icon: Globe,
      text: 'Use @playwright tool to automate web testing across all browsers',
      color: 'from-purple-500 to-pink-500',
      tool: '@playwright',
      shimmer: true,
    },
    {
      icon: Brain,
      text: 'Use @sequential-thinking to solve complex multi-step problems',
      color: 'from-blue-500 to-cyan-500',
      tool: '@sequential-thinking',
      pulse: true,
    },
    {
      icon: Monitor,
      text: 'Use @computer-use tool to control any desktop application',
      color: 'from-green-500 to-emerald-500',
      tool: '@computer-use',
      glow: true,
    },
    {
      icon: Zap,
      text: 'Use @api-integration to connect and sync data between services',
      color: 'from-orange-500 to-red-500',
      tool: '@api-integration',
      spark: true,
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      window.location.href = 'https://calendly.com/pranav-dhoolia/30min';
    }
  };

  const handleExampleClick = (example) => {
    if (isTyping) return;

    setSelectedExample(example);
    setInputValue('');
    setIsTyping(true);

    if (inputRef.current) {
      inputRef.current.value = '';
    }

    let currentIndex = 0;
    const typeChar = () => {
      if (currentIndex <= example.text.length) {
        setInputValue(example.text.substring(0, currentIndex));
        currentIndex++;

        const nextDelay = example.text[currentIndex - 1] === ' ' ? 50 : 20 + Math.random() * 30;
        setTimeout(typeChar, nextDelay);
      } else {
        setIsTyping(false);
        inputRef.current?.focus();
      }
    };

    setTimeout(typeChar, 100);
  };

  return (
    <section ref={sectionRef} className="py-24 relative overflow-hidden chat-section">
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-600/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      </div>

      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-6"
        style={{ opacity, scale }}
      >
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Try It Now
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-xl text-gray-400"
          >
            Describe any task and see the magic happen
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="relative group"
        >
          <motion.div
            className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-blue-600 to-purple-600 rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-500"
            animate={{
              background: [
                'linear-gradient(to right, #9333ea, #3b82f6, #9333ea)',
                'linear-gradient(to right, #3b82f6, #9333ea, #3b82f6)',
                'linear-gradient(to right, #9333ea, #3b82f6, #9333ea)',
              ],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'linear',
            }}
          />

          <div className="relative bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl overflow-hidden">
            <motion.div
              className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/5 to-transparent"
              animate={{ translateX: ['-100%', '100%'] }}
              transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
            />
            <form onSubmit={handleSubmit} className="relative">
              <div className="relative">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="What would you like to automate?"
                  className="glass-input w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-white/30 transition-all duration-300 pr-16"
                  disabled={isTyping}
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg text-white hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300 disabled:opacity-50 hover:brightness-110"
                  disabled={!inputValue.trim() || isTyping}
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>

            <div className="mt-6 space-y-3">
              <p className="text-sm text-gray-400 mb-4 flex items-center gap-2">
                <Command className="w-4 h-4" />
                Try these examples:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {examples.map((example, index) => {
                  const Icon = example.icon;
                  return (
                    <motion.button
                      key={index}
                      onClick={() => handleExampleClick(example)}
                      className={`tool-example group relative p-4 bg-white/5 border border-white/10 rounded-lg text-left hover:border-white/20 transition-all duration-300 overflow-hidden ${
                        selectedExample === example ? 'border-white/30 bg-white/10' : ''
                      }`}
                      initial={{ opacity: 0, x: -20, rotateX: -15 }}
                      whileInView={{ opacity: 1, x: 0, rotateX: 0 }}
                      transition={{
                        duration: 0.6,
                        delay: 0.3 + index * 0.1,
                        type: 'spring',
                        stiffness: 100,
                      }}
                      viewport={{ once: true }}
                      whileHover={{
                        scale: 1.02,
                        y: -2,
                        transition: { duration: 0.2 },
                      }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <motion.div
                        className={`absolute inset-0 bg-gradient-to-r ${example.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}
                        whileHover={{
                          opacity: [0.1, 0.2, 0.1],
                          transition: { duration: 2, repeat: Infinity },
                        }}
                      />

                      {selectedExample === example && (
                        <motion.div
                          className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent"
                          animate={{ translateX: ['-100%', '100%'] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        />
                      )}

                      {example.glow && (
                        <motion.div
                          className="absolute inset-0 bg-green-500/20 rounded-lg blur-xl"
                          animate={{ opacity: [0, 0.3, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      )}

                      {example.pulse && (
                        <motion.div
                          className="absolute inset-0 border-2 border-blue-500/30 rounded-lg"
                          animate={{ scale: [1, 1.05, 1], opacity: [0.5, 0, 0.5] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      )}

                      <div className="relative flex items-start gap-3">
                        <motion.div
                          className={`relative p-2 bg-gradient-to-r ${example.color} rounded-lg`}
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.5 }}
                        >
                          {example.spark && (
                            <motion.div
                              className="absolute inset-0 bg-orange-400/30 rounded-lg blur"
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{ duration: 1, repeat: Infinity }}
                            />
                          )}
                          <Icon className="w-4 h-4 text-white relative z-10" />
                        </motion.div>
                        <div className="flex-1">
                          <motion.span
                            className="text-sm text-gray-300 group-hover:text-white transition-colors duration-300 block"
                            initial={{ opacity: 0.8 }}
                            whileHover={{ opacity: 1 }}
                          >
                            Use{' '}
                            <span
                              className={`font-mono font-semibold bg-gradient-to-r ${example.color} bg-clip-text text-transparent`}
                            >
                              {example.tool}
                            </span>{' '}
                            {example.text.split(example.tool)[1]}
                          </motion.span>

                          {selectedExample === example && isTyping && (
                            <motion.div className="flex gap-1 mt-1">
                              {[0, 1, 2].map((i) => (
                                <motion.div
                                  key={i}
                                  className="w-1 h-1 bg-white/50 rounded-full"
                                  animate={{ opacity: [0.3, 1, 0.3] }}
                                  transition={{
                                    duration: 1.4,
                                    repeat: Infinity,
                                    delay: i * 0.2,
                                  }}
                                />
                              ))}
                            </motion.div>
                          )}
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <motion.div
              className="mt-6 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
            >
              <p className="text-sm text-gray-400">
                Press{' '}
                <kbd className="px-2 py-1 bg-white/10 border border-white/20 rounded text-xs text-white">
                  Enter
                </kbd>{' '}
                to launch Oven AI
              </p>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          className="absolute -top-10 -left-10 w-20 h-20 bg-purple-600/20 rounded-full blur-2xl"
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute -bottom-10 -right-10 w-24 h-24 bg-blue-600/20 rounded-full blur-2xl"
          animate={{
            y: [0, 20, 0],
            x: [0, -10, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 2,
          }}
        />
      </motion.div>
    </section>
  );
};

export default InteractiveChatbox; 