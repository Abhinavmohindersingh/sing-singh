import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Minimize2, Maximize2, X, Wifi, Battery, ArrowLeft, ArrowRight, RotateCcw, Search, Star, Shield, Globe } from 'lucide-react';

const ComputerUseDemo = () => {
  const [time, setTime] = useState('');
  const [currentStep, setCurrentStep] = useState(0);
  const [chatMessages, setChatMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [cursorPosition, setCursorPosition] = useState({ x: 50, y: 50 });
  const [hoveredElement, setHoveredElement] = useState(null);
  const [clickedElement, setClickedElement] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const demoScript = [
    {
      type: 'user_message',
      content: 'Search for top 10 startups in brisbane',
      delay: 1000,
    },
    {
      type: 'ai_thinking',
      content: 'I\'ll help you search for information about the top startups in Brisbane. Let me navigate to Google and perform the search.',
      delay: 2000,
    },
    {
      type: 'cursor_move',
      target: { x: 60, y: 25 },
      delay: 1000,
    },
    {
      type: 'hover_element',
      element: 'searchBox',
      delay: 500,
    },
    {
      type: 'click_element',
      element: 'searchBox',
      delay: 800,
    },
    {
      type: 'type_in_browser',
      content: 'top 10 startups brisbane australia',
      delay: 2000,
    },
    {
      type: 'cursor_move',
      target: { x: 85, y: 25 },
      delay: 800,
    },
    {
      type: 'click_element',
      element: 'searchButton',
      delay: 500,
    },
    {
      type: 'ai_message',
      content: 'Perfect! I found comprehensive information about Brisbane\'s top startups. The search results show companies like Canva, SafetyCulture, and other innovative firms.',
      delay: 2000,
    },
    {
      type: 'cursor_move',
      target: { x: 40, y: 45 },
      delay: 1500,
    },
    {
      type: 'hover_element',
      element: 'result1',
      delay: 1000,
    },
    {
      type: 'click_element',
      element: 'result1',
      delay: 800,
    },
    {
      type: 'ai_message',
      content: 'I\'ve gathered detailed information about Brisbane\'s startup ecosystem. Would you like me to compile a summary or search for specific information about any particular startup?',
      delay: 2500,
    },
  ];

  useEffect(() => {
    let isRunning = false;
    let isMounted = true;

    const runDemo = async () => {
      if (isRunning || !isMounted) return;
      isRunning = true;

      // Reset state before starting
      if (isMounted) {
        setChatMessages([]);
        setCurrentStep(0);
        setCursorPosition({ x: 50, y: 50 });
        setHoveredElement(null);
        setClickedElement(null);
        setIsTyping(false);
      }

      for (let i = 0; i < demoScript.length; i++) {
        if (!isMounted) break;

        const step = demoScript[i];

        await new Promise(resolve => setTimeout(resolve, step.delay));

        if (!isMounted) break;

        switch (step.type) {
          case 'user_message':
            if (isMounted) setChatMessages(prev => [...prev, { type: 'user', content: step.content, id: `user-${i}-${Date.now()}` }]);
            break;
          case 'ai_thinking':
            if (isMounted) setIsTyping(true);
            await new Promise(resolve => setTimeout(resolve, 1000));
            if (isMounted) {
              setChatMessages(prev => [...prev, { type: 'ai', content: step.content, id: `ai-${i}-${Date.now()}` }]);
              setIsTyping(false);
            }
            break;
          case 'ai_message':
            if (isMounted) setIsTyping(true);
            await new Promise(resolve => setTimeout(resolve, 800));
            if (isMounted) {
              setChatMessages(prev => [...prev, { type: 'ai', content: step.content, id: `ai-${i}-${Date.now()}` }]);
              setIsTyping(false);
            }
            break;
          case 'cursor_move':
            if (isMounted) setCursorPosition(step.target);
            break;
          case 'hover_element':
            if (isMounted) setHoveredElement(step.element);
            break;
          case 'click_element':
            if (isMounted) {
              setClickedElement(step.element);
              setTimeout(() => isMounted && setClickedElement(null), 200);
              setHoveredElement(null);
            }
            break;
          default:
            break;
        }

        if (isMounted) setCurrentStep(i);
      }

      // Wait before allowing next run
      await new Promise(resolve => setTimeout(resolve, 3000));
      isRunning = false;
    };

    // Start the demo after a small delay
    const startTimeout = setTimeout(() => {
      if (isMounted) runDemo();
    }, 500);

    // Set up interval for repeating demo
    const demoInterval = setInterval(() => {
      if (!isRunning && isMounted) {
        runDemo();
      }
    }, 18000);

    return () => {
      isMounted = false;
      clearTimeout(startTimeout);
      clearInterval(demoInterval);
    };
  }, []);

  return (
    <motion.div
      className="bg-black/50 backdrop-blur-2xl border border-white/10 rounded-2xl p-4 shadow-2xl w-full h-[500px] md:h-[600px] flex flex-col"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* OS Header */}
      <div className="hidden md:flex items-center justify-between text-gray-400 text-xs px-2 mb-2">
        <div className="flex items-center gap-2">
          <span className="font-bold text-white">OvenOS</span>
          <span>File</span>
          <span>Edit</span>
          <span>View</span>
          <span>Go</span>
        </div>
        <div className="flex items-center gap-3">
          <Battery size={16} className="text-green-400" />
          <Wifi size={16} />
          <span>{time}</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow bg-black/30 rounded-lg p-2 border border-white/10">
        <div className="h-full flex flex-col md:flex-row gap-2">

          {/* Browser Interface - Top on Mobile, Right on Desktop */}
          <div className="order-1 md:order-2 h-2/3 md:h-full w-full md:w-1/2 bg-[#1e1e1e] rounded-lg border border-white/5 flex flex-col relative">
            <div className="hidden md:flex items-center justify-between px-3 py-2 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              </div>
              <span className="text-xs text-gray-300">Google Chrome</span>
              <div className="flex items-center gap-1 text-gray-400">
                <Minimize2 size={12} />
                <Maximize2 size={12} />
                <X size={12} />
              </div>
            </div>

            {/* Browser Navigation */}
            <div className="hidden md:flex items-center gap-2 px-3 py-2 bg-[#2a2a2a] border-b border-white/5">
              <div className="flex items-center gap-1 text-gray-400">
                <ArrowLeft size={12} />
                <ArrowRight size={12} />
                <RotateCcw size={12} />
              </div>
              <div className="flex-1 bg-[#3a3a3a] rounded-full px-3 py-1 flex items-center gap-2">
                <Shield size={10} className="text-green-400" />
                <span className="text-xs text-gray-300">www.google.com</span>
              </div>
            </div>

            {/* Browser Content */}
            <div className="flex-1 bg-white relative overflow-hidden min-h-0">
              {/* Google Search Interface */}
              <div className="h-full flex flex-col items-center pt-2 md:pt-4 px-2 md:px-4 max-h-[300px] md:max-h-[450px] overflow-y-auto">
                <div className="text-xl md:text-3xl font-bold text-blue-600 mb-2 md:mb-4">Google</div>

                <div className="relative w-full max-w-md mb-2 md:mb-4">
                  <motion.div
                    className={`w-full px-2 md:px-4 py-1.5 md:py-2 border-2 rounded-full text-xs md:text-sm ${hoveredElement === 'searchBox' || clickedElement === 'searchBox'
                      ? 'border-blue-500 shadow-lg shadow-blue-500/20'
                      : 'border-gray-300'
                      }`}
                    animate={{
                      scale: clickedElement === 'searchBox' ? 0.98 : 1,
                    }}
                  >
                    <motion.span
                      className="text-gray-800"
                      initial={{ width: 0 }}
                      animate={{
                        width: currentStep >= 5 ? '100%' : '0%'
                      }}
                      transition={{ duration: 2 }}
                    >
                      {currentStep >= 5 ? 'top 10 startups brisbane australia' : ''}
                    </motion.span>
                  </motion.div>

                  <motion.button
                    className={`absolute right-2 md:right-3 top-1/2 -translate-y-1/2 p-1.5 md:p-2 ${hoveredElement === 'searchButton' || clickedElement === 'searchButton'
                      ? 'bg-blue-600 text-white rounded-full'
                      : 'text-gray-500'
                      }`}
                    animate={{
                      scale: clickedElement === 'searchButton' ? 0.9 : 1,
                    }}
                  >
                    <Search size={12} className="md:hidden" />
                    <Search size={14} className="hidden md:block" />
                  </motion.button>
                </div>

                {/* Search Results */}
                {currentStep >= 8 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-sm md:max-w-xl space-y-1 md:space-y-2"
                  >
                    <motion.div
                      className={`p-1.5 md:p-3 border-l-2 md:border-l-4 ${hoveredElement === 'result1' || clickedElement === 'result1'
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 bg-white'
                        } cursor-pointer`}
                      animate={{
                        scale: clickedElement === 'result1' ? 0.98 : 1,
                      }}
                    >
                      <h3 className="text-blue-600 text-xs md:text-base font-semibold mb-0.5 md:mb-1">Top 10 Startups in Brisbane - Complete Guide</h3>
                      <p className="text-green-600 text-xs mb-0.5 md:mb-1">www.startupsbrisbane.com</p>
                      <p className="text-gray-700 text-xs">Discover the most innovative startups in Brisbane including Canva, SafetyCulture...</p>
                    </motion.div>

                    <div className="p-1.5 md:p-3 border-l-2 md:border-l-4 border-gray-200 bg-white">
                      <h3 className="text-blue-600 text-xs md:text-base font-semibold mb-0.5 md:mb-1">Brisbane Startup Ecosystem 2024</h3>
                      <p className="text-green-600 text-xs mb-0.5 md:mb-1">www.techbrisbane.org</p>
                      <p className="text-gray-700 text-xs">A comprehensive overview of Brisbane's thriving startup scene...</p>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Animated Cursor */}
              <motion.div
                className="absolute w-3 h-3 md:w-4 md:h-4 pointer-events-none z-10"
                style={{
                  left: `${cursorPosition.x}%`,
                  top: `${cursorPosition.y}%`,
                }}
                animate={{
                  x: [0, -2, 2, 0],
                  y: [0, -1, 1, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <div className="relative">
                  <div className="w-0 h-0 border-l-[6px] md:border-l-[8px] border-l-black border-t-[6px] md:border-t-[8px] border-t-transparent border-b-[6px] md:border-b-[8px] border-b-transparent"></div>
                  {(clickedElement || hoveredElement) && (
                    <motion.div
                      className="absolute -top-1 md:-top-2 -left-1 md:-left-2 w-6 h-6 md:w-8 md:h-8 border-2 border-blue-500 rounded-full"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{
                        scale: clickedElement ? [1, 1.5, 1] : 1,
                        opacity: 1
                      }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Chat Interface - Bottom on Mobile, Left on Desktop */}
          <div className="order-2 md:order-1 h-1/3 md:h-full w-full md:w-1/2 bg-[#1a1a1a] rounded-lg border border-white/5 flex flex-col">
            <div className="hidden md:flex items-center justify-between px-3 py-2 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              </div>
              <span className="text-xs text-gray-300">Chat with Computer Use Bro</span>
              <div className="flex items-center gap-1 text-gray-400">
                <Minimize2 size={12} />
                <X size={12} />
              </div>
            </div>

            <div className="flex-1 p-2 md:p-3 overflow-hidden relative min-h-0">
              <div className="h-full overflow-y-auto space-y-1 md:space-y-2 max-h-[120px] md:max-h-[400px]">
                <AnimatePresence>
                  {chatMessages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 20, scale: 0.8 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3, type: "spring" }}
                      className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-[85%] p-1.5 md:p-3 rounded-2xl text-xs md:text-sm ${message.type === 'user'
                        ? 'bg-blue-600 text-white'
                        : 'bg-white/10 text-gray-200'
                        }`}>
                        {message.type === 'ai' && (
                          <div className="flex items-center gap-1 md:gap-2 mb-0.5 md:mb-1">
                            <div className="w-4 h-4 md:w-6 md:h-6 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                              <span className="text-xs text-white">🤖</span>
                            </div>
                            <span className="text-xs text-gray-400">Computer Use Assistant</span>
                          </div>
                        )}
                        {message.content}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-start"
                  >
                    <div className="bg-white/10 text-gray-200 p-1.5 md:p-3 rounded-2xl text-xs md:text-sm">
                      <div className="flex items-center gap-1 md:gap-2 mb-0.5 md:mb-1">
                        <div className="w-4 h-4 md:w-6 md:h-6 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                          <span className="text-xs text-white">🤖</span>
                        </div>
                        <span className="text-xs text-gray-400">Computer Use Assistant</span>
                      </div>
                      <div className="flex gap-1">
                        {[0, 1, 2].map((i) => (
                          <motion.div
                            key={i}
                            className="w-1 h-1 md:w-1.5 md:h-1.5 bg-gray-400 rounded-full"
                            animate={{ opacity: [0.3, 1, 0.3] }}
                            transition={{
                              duration: 1.4,
                              repeat: Infinity,
                              delay: i * 0.2,
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ComputerUseDemo; 