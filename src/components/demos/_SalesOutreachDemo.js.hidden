import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Minimize2, Maximize2, X, Wifi, Battery, MessageCircle, UserPlus, Send, Linkedin, Users, Target } from 'lucide-react';

const SalesOutreachDemo = () => {
    const [time, setTime] = useState('');
    const [currentStep, setCurrentStep] = useState(0);
    const [chatMessages, setChatMessages] = useState([]);
    const [isTyping, setIsTyping] = useState(false);
    const [cursorPosition, setCursorPosition] = useState({ x: 50, y: 50 });
    const [hoveredElement, setHoveredElement] = useState(null);
    const [clickedElement, setClickedElement] = useState(null);
    const [connections, setConnections] = useState([]);

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const prospects = [
        { name: 'Sarah Chen', role: 'VP of Engineering', company: 'TechCorp', status: 'pending' },
        { name: 'Michael Rodriguez', role: 'Head of Product', company: 'InnovateCo', status: 'pending' },
        { name: 'Emma Thompson', role: 'CTO', company: 'StartupXYZ', status: 'pending' },
        { name: 'David Kim', role: 'Engineering Manager', company: 'ScaleUp Inc', status: 'pending' },
    ];

    const demoScript = [
        {
            type: 'user_message',
            content: 'Find and connect with 5 VP level prospects in the AI/ML space',
            delay: 1000,
        },
        {
            type: 'ai_thinking',
            content: 'I\'ll help you find and connect with VP level prospects in AI/ML. Let me search LinkedIn for relevant profiles and craft personalized connection requests.',
            delay: 2000,
        },
        {
            type: 'cursor_move',
            target: { x: 30, y: 35 },
            delay: 1000,
        },
        {
            type: 'hover_element',
            element: 'prospect1',
            delay: 500,
        },
        {
            type: 'click_element',
            element: 'prospect1',
            delay: 800,
        },
        {
            type: 'connect_prospect',
            prospectIndex: 0,
            delay: 1500,
        },
        {
            type: 'cursor_move',
            target: { x: 30, y: 45 },
            delay: 800,
        },
        {
            type: 'hover_element',
            element: 'prospect2',
            delay: 500,
        },
        {
            type: 'click_element',
            element: 'prospect2',
            delay: 800,
        },
        {
            type: 'connect_prospect',
            prospectIndex: 1,
            delay: 1500,
        },
        {
            type: 'ai_message',
            content: 'Successfully sent 2 personalized connection requests! I\'ve crafted tailored messages highlighting our AI automation solutions that would benefit their engineering teams.',
            delay: 2000,
        },
        {
            type: 'cursor_move',
            target: { x: 30, y: 55 },
            delay: 1000,
        },
        {
            type: 'hover_element',
            element: 'prospect3',
            delay: 500,
        },
        {
            type: 'click_element',
            element: 'prospect3',
            delay: 800,
        },
        {
            type: 'connect_prospect',
            prospectIndex: 2,
            delay: 1500,
        },
        {
            type: 'ai_message',
            content: 'Great! I\'ve now connected with 3 high-value prospects. Each message was personalized based on their company challenges and role. I\'ll continue monitoring for responses and follow up accordingly.',
            delay: 2500,
        },
    ];

    useEffect(() => {
        let isRunning = false;
        let isMounted = true;

        const runDemo = async () => {
            if (isRunning || !isMounted) return;
            isRunning = true;

            // Reset state
            if (isMounted) {
                setChatMessages([]);
                setCurrentStep(0);
                setCursorPosition({ x: 50, y: 50 });
                setHoveredElement(null);
                setClickedElement(null);
                setIsTyping(false);
                setConnections([]);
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
                    case 'connect_prospect':
                        if (isMounted) setConnections(prev => [...prev, step.prospectIndex]);
                        break;
                    default:
                        break;
                }

                if (isMounted) setCurrentStep(i);
            }

            await new Promise(resolve => setTimeout(resolve, 3000));
            isRunning = false;
        };

        // Start the demo after a small delay
        const startTimeout = setTimeout(() => {
            if (isMounted) runDemo();
        }, 500);

        const demoInterval = setInterval(() => {
            if (!isRunning && isMounted) {
                runDemo();
            }
        }, 20000);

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
                    <span className="font-bold text-white">SalesOS</span>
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

                    {/* LinkedIn Interface */}
                    <div className="order-1 md:order-2 h-2/3 md:h-full w-full md:w-1/2 bg-[#0a66c2] rounded-lg border border-white/5 flex flex-col relative">
                        <div className="hidden md:flex items-center justify-between px-3 py-2 bg-[#004182] border-b border-white/10">
                            <div className="flex items-center gap-2">
                                <Linkedin className="w-4 h-4 text-white" />
                                <span className="text-white text-xs font-bold">LinkedIn Sales Navigator</span>
                            </div>
                            <div className="flex items-center gap-1 text-white/70">
                                <Minimize2 size={12} />
                                <Maximize2 size={12} />
                                <X size={12} />
                            </div>
                        </div>

                        {/* LinkedIn Content */}
                        <div className="flex-1 bg-white relative overflow-hidden min-h-0">
                            <div className="h-full flex flex-col pt-2 md:pt-4 px-2 md:px-4 max-h-[300px] md:max-h-[450px] overflow-y-auto">

                                {/* Search Header */}
                                <div className="flex items-center justify-between mb-2 md:mb-4 p-1 md:p-2 bg-gray-50 rounded-lg">
                                    <div className="flex items-center gap-1 md:gap-2">
                                        <Target className="w-3 h-3 md:w-4 md:h-4 text-[#0a66c2]" />
                                        <span className="text-xs md:text-sm font-semibold text-gray-700">VP Level Prospects - AI/ML</span>
                                    </div>
                                    <div className="flex items-center gap-1 text-xs text-gray-500">
                                        <Users size={10} className="md:hidden" />
                                        <Users size={12} className="hidden md:block" />
                                        <span>247 results</span>
                                    </div>
                                </div>

                                {/* Prospect List */}
                                <div className="space-y-1 md:space-y-3">
                                    {prospects.map((prospect, index) => (
                                        <motion.div
                                            key={index}
                                            className={`p-1.5 md:p-3 border rounded-lg cursor-pointer transition-all ${hoveredElement === `prospect${index + 1}` || clickedElement === `prospect${index + 1}`
                                                ? 'border-[#0a66c2] bg-blue-50 shadow-lg'
                                                : 'border-gray-200 bg-white hover:bg-gray-50'
                                                } ${connections.includes(index) ? 'bg-green-50 border-green-400' : ''}`}
                                            animate={{
                                                scale: clickedElement === `prospect${index + 1}` ? 0.98 : 1,
                                            }}
                                        >
                                            <div className="flex items-center justify-between">
                                                <div className="flex-1">
                                                    <h3 className="text-xs md:text-base font-semibold text-gray-900 mb-0.5 md:mb-1">{prospect.name}</h3>
                                                    <p className="text-xs md:text-sm text-gray-600 mb-0.5 md:mb-1">{prospect.role}</p>
                                                    <p className="text-xs text-gray-500">{prospect.company}</p>
                                                </div>
                                                <div className="flex flex-col items-end gap-1 md:gap-2">
                                                    {connections.includes(index) ? (
                                                        <motion.div
                                                            initial={{ scale: 0 }}
                                                            animate={{ scale: 1 }}
                                                            className="flex items-center gap-1 px-1.5 md:px-2 py-0.5 md:py-1 bg-green-100 text-green-700 rounded-full text-xs"
                                                        >
                                                            <UserPlus size={8} className="md:hidden" />
                                                            <UserPlus size={10} className="hidden md:block" />
                                                            <span>Connected</span>
                                                        </motion.div>
                                                    ) : (
                                                        <button className="flex items-center gap-1 px-1.5 md:px-2 py-0.5 md:py-1 bg-[#0a66c2] text-white rounded-full text-xs hover:bg-[#004182]">
                                                            <UserPlus size={8} className="md:hidden" />
                                                            <UserPlus size={10} className="hidden md:block" />
                                                            <span>Connect</span>
                                                        </button>
                                                    )}
                                                </div>
                                            </div>

                                            {connections.includes(index) && currentStep > 5 + index * 3 && (
                                                <motion.div
                                                    initial={{ opacity: 0, height: 0 }}
                                                    animate={{ opacity: 1, height: 'auto' }}
                                                    className="mt-1 md:mt-2 p-1.5 md:p-2 bg-blue-50 rounded text-xs text-gray-700 border-l-2 md:border-l-4 border-[#0a66c2]"
                                                >
                                                    <MessageCircle size={10} className="inline mr-1 text-[#0a66c2] md:hidden" />
                                                    <MessageCircle size={12} className="hidden md:inline mr-1 text-[#0a66c2]" />
                                                    "Hi {prospect.name}, I noticed your work in AI/ML at {prospect.company}. Our automation platform could help streamline your engineering workflows. Would love to connect!"
                                                </motion.div>
                                            )}
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            {/* Animated Cursor */}
                            <motion.div
                                className="absolute w-4 h-4 pointer-events-none z-10"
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
                                    <div className="w-0 h-0 border-l-[8px] border-l-black border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent"></div>
                                    {(clickedElement || hoveredElement) && (
                                        <motion.div
                                            className="absolute -top-2 -left-2 w-8 h-8 border-2 border-[#0a66c2] rounded-full"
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

                    {/* Chat Interface */}
                    <div className="order-2 md:order-1 h-1/3 md:h-full w-full md:w-1/2 bg-[#1a1a1a] rounded-lg border border-white/5 flex flex-col">
                        <div className="hidden md:flex items-center justify-between px-3 py-2 border-b border-white/10">
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                                <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                            </div>
                            <span className="text-xs text-gray-300">Sales Outreach Assistant</span>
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
                                                        <div className="w-4 h-4 md:w-6 md:h-6 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center">
                                                            <span className="text-xs text-white">💼</span>
                                                        </div>
                                                        <span className="text-xs text-gray-400">Sales Assistant</span>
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
                                                <div className="w-4 h-4 md:w-6 md:h-6 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center">
                                                    <span className="text-xs text-white">💼</span>
                                                </div>
                                                <span className="text-xs text-gray-400">Sales Assistant</span>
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

export default SalesOutreachDemo; 