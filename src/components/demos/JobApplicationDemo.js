import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Minimize2, Maximize2, X, Wifi, Battery, ArrowLeft, ArrowRight, RotateCcw, Search, Briefcase, User, FileText, CheckCircle, Clock, Send } from 'lucide-react';

const JobApplicationDemo = () => {
    const [time, setTime] = useState('');
    const [currentStep, setCurrentStep] = useState(0);
    const [chatMessages, setChatMessages] = useState([]);
    const [isTyping, setIsTyping] = useState(false);
    const [cursorPosition, setCursorPosition] = useState({ x: 50, y: 50 });
    const [hoveredElement, setHoveredElement] = useState(null);
    const [clickedElement, setClickedElement] = useState(null);
    const [currentPage, setCurrentPage] = useState('linkedin');
    const [appliedJobs, setAppliedJobs] = useState([]);
    const [formData, setFormData] = useState({});
    const chatContainerRef = useRef(null);
    const jobsContainerRef = useRef(null);

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    // Auto-scroll chat to bottom when messages update
    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [chatMessages, isTyping]);

    // Auto-scroll jobs list to bottom when updated
    useEffect(() => {
        if (jobsContainerRef.current) {
            jobsContainerRef.current.scrollTop = jobsContainerRef.current.scrollHeight;
        }
    }, [appliedJobs]);

    const jobListings = [
        { id: 1, title: 'Senior Software Engineer', company: 'TechCorp', location: 'San Francisco, CA', type: 'Full-time', applied: false },
        { id: 2, title: 'Frontend Developer', company: 'StartupX', location: 'Remote', type: 'Contract', applied: false },
        { id: 3, title: 'Full Stack Engineer', company: 'InnovateCo', location: 'New York, NY', type: 'Full-time', applied: false },
    ];

    const demoScript = [
        {
            type: 'user_message',
            content: 'Apply to software engineering jobs that match my React and Python skills',
            delay: 500,
        },
        {
            type: 'ai_thinking',
            content: 'I\'ll search for relevant positions and automatically fill out applications using your profile information and customized cover letters.',
            delay: 800,
        },
        {
            type: 'cursor_move',
            target: { x: 60, y: 30 },
            delay: 300,
        },
        {
            type: 'hover_element',
            element: 'searchBox',
            delay: 200,
        },
        {
            type: 'click_element',
            element: 'searchBox',
            delay: 300,
        },
        {
            type: 'type_search',
            content: 'React Python Software Engineer',
            delay: 800,
        },
        {
            type: 'cursor_move',
            target: { x: 40, y: 45 },
            delay: 300,
        },
        {
            type: 'hover_element',
            element: 'job1',
            delay: 200,
        },
        {
            type: 'click_element',
            element: 'job1',
            delay: 300,
        },
        {
            type: 'fill_application',
            jobId: 1,
            delay: 1000,
        },
        {
            type: 'ai_message',
            content: 'Applied to TechCorp! Customized cover letter highlighting your React expertise and 5+ years experience.',
            delay: 800,
        },
        {
            type: 'cursor_move',
            target: { x: 40, y: 55 },
            delay: 300,
        },
        {
            type: 'hover_element',
            element: 'job2',
            delay: 200,
        },
        {
            type: 'click_element',
            element: 'job2',
            delay: 300,
        },
        {
            type: 'fill_application',
            jobId: 2,
            delay: 800,
        },
        {
            type: 'ai_message',
            content: 'Successfully applied to 2 positions! I\'ve also set up tracking for application status and follow-up reminders.',
            delay: 1000,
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
                setCurrentPage('linkedin');
                setAppliedJobs([]);
                setFormData({});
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
                        await new Promise(resolve => setTimeout(resolve, 300));
                        if (isMounted) {
                            setChatMessages(prev => [...prev, { type: 'ai', content: step.content, id: `ai-${i}-${Date.now()}` }]);
                            setIsTyping(false);
                        }
                        break;
                    case 'ai_message':
                        if (isMounted) setIsTyping(true);
                        await new Promise(resolve => setTimeout(resolve, 300));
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
                            setTimeout(() => isMounted && setClickedElement(null), 100);
                            setHoveredElement(null);
                        }
                        break;
                    case 'fill_application':
                        if (isMounted) {
                            setAppliedJobs(prev => [...prev, step.jobId]);
                        }
                        break;
                    default:
                        break;
                }

                if (isMounted) setCurrentStep(i);
            }

            await new Promise(resolve => setTimeout(resolve, 2000));
            isRunning = false;
        };

        const startTimeout = setTimeout(() => {
            if (isMounted) runDemo();
        }, 300);

        const demoInterval = setInterval(() => {
            if (!isRunning && isMounted) {
                runDemo();
            }
        }, 14000);

        return () => {
            isMounted = false;
            clearTimeout(startTimeout);
            clearInterval(demoInterval);
        };
    }, []);

    return (
        <motion.div
            className="bg-black/50 backdrop-blur-2xl border border-white/10 rounded-none md:rounded-2xl py-3 md:p-4 shadow-2xl w-full h-[600px] md:h-[600px] flex flex-col"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
        >
            {/* OS Header */}
            <div className="hidden md:flex items-center justify-between text-gray-400 text-xs px-2 mb-1 md:mb-2">
                <div className="flex items-center gap-2">
                    <span className="font-bold text-white">JobOS</span>
                    <span>File</span>
                    <span>Edit</span>
                    <span>View</span>
                    <span>Tools</span>
                </div>
                <div className="flex items-center gap-3">
                    <Battery size={16} className="text-green-400" />
                    <Wifi size={16} />
                    <span>{time}</span>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-grow bg-black/30 rounded-none md:rounded-lg p-0 md:p-2 border-0 md:border border-white/10">
                <div className="h-full flex flex-col md:flex-row gap-0 md:gap-2">

                    {/* Job Platform Interface */}
                    <div className="order-1 md:order-2 h-3/5 md:h-full w-full md:w-1/2 bg-[#0077b5] rounded-lg border border-white/5 flex flex-col relative">
                        <div className="hidden md:flex items-center justify-between px-3 py-2 bg-[#004182] border-b border-white/10">
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                                <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                            </div>
                            <span className="text-xs text-white">LinkedIn Jobs</span>
                            <div className="flex items-center gap-1 text-white/70">
                                <Minimize2 size={12} />
                                <Maximize2 size={12} />
                                <X size={12} />
                            </div>
                        </div>

                        {/* Browser Navigation */}
                        <div className="hidden md:flex items-center gap-2 px-3 py-2 bg-[#005885] border-b border-white/5">
                            <div className="flex items-center gap-1 text-white/70">
                                <ArrowLeft size={12} />
                                <ArrowRight size={12} />
                                <RotateCcw size={12} />
                            </div>
                            <div className="flex-1 bg-white/20 rounded-full px-3 py-1 flex items-center gap-2">
                                <Briefcase size={10} className="text-white" />
                                <span className="text-xs text-white">linkedin.com/jobs</span>
                            </div>
                        </div>

                        {/* LinkedIn Jobs Content */}
                        <div className="flex-1 bg-white relative overflow-hidden min-h-0">
                            <div
                                ref={jobsContainerRef}
                                className="h-full flex flex-col pt-2 md:pt-4 px-2 md:px-4 max-h-[300px] md:max-h-[400px] overflow-y-auto scrollbar-hide"
                                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                            >

                                {/* Search Bar */}
                                <div className="flex gap-1 md:gap-2 mb-2 md:mb-4">
                                    <motion.div
                                        className={`flex-1 px-2 md:px-3 py-1.5 md:py-2 border-2 rounded-lg text-xs md:text-sm ${hoveredElement === 'searchBox' || clickedElement === 'searchBox'
                                            ? 'border-[#0077b5] shadow-lg shadow-blue-500/20'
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
                                                width: currentStep >= 4 ? '100%' : '0%'
                                            }}
                                            transition={{ duration: 1 }}
                                        >
                                            {currentStep >= 4 ? 'React Python Software Engineer' : 'Search jobs...'}
                                        </motion.span>
                                    </motion.div>
                                    <button className="px-2 md:px-4 py-1.5 md:py-2 bg-[#0077b5] text-white rounded-lg text-xs md:text-sm">
                                        <Search className="w-3 h-3 md:w-4 md:h-4" />
                                    </button>
                                </div>

                                {/* Job Listings */}
                                {currentStep >= 5 && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="space-y-1 md:space-y-3"
                                    >
                                        {jobListings.map((job) => (
                                            <motion.div
                                                key={job.id}
                                                className={`p-1.5 md:p-4 border rounded-lg cursor-pointer transition-all ${hoveredElement === `job${job.id}` || clickedElement === `job${job.id}`
                                                    ? 'border-[#0077b5] bg-blue-50 shadow-lg'
                                                    : 'border-gray-200 bg-white hover:bg-gray-50'
                                                    } ${appliedJobs.includes(job.id) ? 'bg-green-50 border-green-400' : ''}`}
                                                animate={{
                                                    scale: clickedElement === `job${job.id}` ? 0.98 : 1,
                                                }}
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: (job.id - 1) * 0.1 }}
                                            >
                                                <div className="flex items-start justify-between mb-1 md:mb-2">
                                                    <div className="flex-1">
                                                        <h3 className="text-xs md:text-base font-semibold text-gray-900 mb-0.5 md:mb-1">{job.title}</h3>
                                                        <p className="text-xs md:text-sm text-gray-600 mb-0.5 md:mb-1">{job.company} • {job.location}</p>
                                                        <div className="flex items-center gap-1 md:gap-2">
                                                            <span className="text-xs px-1.5 md:px-2 py-0.5 bg-gray-100 text-gray-600 rounded">{job.type}</span>
                                                            <Clock className="w-3 h-3 text-gray-400" />
                                                            <span className="text-xs text-gray-500">2 days ago</span>
                                                        </div>
                                                    </div>
                                                    <div className="flex flex-col items-end gap-1 md:gap-2">
                                                        {appliedJobs.includes(job.id) ? (
                                                            <motion.div
                                                                initial={{ scale: 0 }}
                                                                animate={{ scale: 1 }}
                                                                className="flex items-center gap-1 px-1.5 md:px-2 py-0.5 md:py-1 bg-green-100 text-green-700 rounded-full text-xs"
                                                            >
                                                                <CheckCircle size={8} className="md:hidden" />
                                                                <CheckCircle size={10} className="hidden md:block" />
                                                                <span>Applied</span>
                                                            </motion.div>
                                                        ) : (
                                                            <button className="flex items-center gap-1 px-1.5 md:px-2 py-0.5 md:py-1 bg-[#0077b5] text-white rounded-full text-xs hover:bg-[#005885]">
                                                                <Send size={8} className="md:hidden" />
                                                                <Send size={10} className="hidden md:block" />
                                                                <span>Easy Apply</span>
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>

                                                {appliedJobs.includes(job.id) && (
                                                    <motion.div
                                                        initial={{ opacity: 0, height: 0 }}
                                                        animate={{ opacity: 1, height: 'auto' }}
                                                        className="mt-1 md:mt-2 p-1.5 md:p-2 bg-green-50 rounded text-xs text-gray-700 border-l-2 md:border-l-4 border-green-500"
                                                    >
                                                        <div className="flex items-center gap-1">
                                                            <FileText size={10} className="text-green-600 md:hidden" />
                                                            <FileText size={12} className="hidden md:inline text-green-600" />
                                                            <span>Auto-filled application with tailored cover letter and resume</span>
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </motion.div>
                                        ))}
                                    </motion.div>
                                )}
                            </div>

                            {/* Animated Cursor */}
                            <motion.div
                                className="absolute w-4 h-4 pointer-events-none z-10"
                                style={{
                                    left: `${cursorPosition.x}%`,
                                    top: `${cursorPosition.y}%`,
                                }}
                                animate={{
                                    x: [0, -1, 1, 0],
                                    y: [0, -0.5, 0.5, 0],
                                }}
                                transition={{
                                    duration: 1.5,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                            >
                                <div className="relative">
                                    <div className="w-0 h-0 border-l-[8px] border-l-black border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent"></div>
                                    {(clickedElement || hoveredElement) && (
                                        <motion.div
                                            className="absolute -top-2 -left-2 w-8 h-8 border-2 border-[#0077b5] rounded-full"
                                            initial={{ scale: 0, opacity: 0 }}
                                            animate={{
                                                scale: clickedElement ? [1, 1.2, 1] : 1,
                                                opacity: 1
                                            }}
                                            transition={{ duration: 0.2 }}
                                        />
                                    )}
                                </div>
                            </motion.div>
                        </div>
                    </div>

                    {/* Chat Interface */}
                    <div className="order-2 md:order-1 h-2/5 md:h-full w-full md:w-1/2 bg-[#1a1a1a] rounded-lg border border-white/5 flex flex-col">
                        <div className="hidden md:flex items-center justify-between px-3 py-2 border-b border-white/10">
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                                <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                            </div>
                            <span className="text-xs text-gray-300">Job Application Assistant</span>
                            <div className="flex items-center gap-1 text-gray-400">
                                <Minimize2 size={12} />
                                <X size={12} />
                            </div>
                        </div>

                        <div className="flex-1 p-2 md:p-3 overflow-hidden relative min-h-0">
                            <div
                                ref={chatContainerRef}
                                className="h-full overflow-y-auto space-y-1 md:space-y-2 max-h-[150px] md:max-h-[400px] scrollbar-hide"
                                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                            >
                                <AnimatePresence>
                                    {chatMessages.map((message) => (
                                        <motion.div
                                            key={message.id}
                                            initial={{ opacity: 0, y: 10, scale: 0.9 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: -5 }}
                                            transition={{ duration: 0.2, type: "spring" }}
                                            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                                        >
                                            <div className={`max-w-[85%] p-1 md:p-3 rounded-2xl text-xs md:text-sm ${message.type === 'user'
                                                ? 'bg-blue-600 text-white'
                                                : 'bg-white/10 text-gray-200'
                                                }`}>
                                                {message.type === 'ai' && (
                                                    <div className="flex items-center gap-1 md:gap-2 mb-0.5 md:mb-1">
                                                        <div className="w-4 h-4 md:w-6 md:h-6 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center">
                                                            <span className="text-xs text-white">💼</span>
                                                        </div>
                                                        <span className="text-xs text-gray-400">Job Assistant</span>
                                                    </div>
                                                )}
                                                {message.content}
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>

                                {isTyping && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="flex justify-start"
                                    >
                                        <div className="bg-white/10 text-gray-200 p-1.5 md:p-3 rounded-2xl text-xs md:text-sm">
                                            <div className="flex items-center gap-1 md:gap-2 mb-0.5 md:mb-1">
                                                <div className="w-4 h-4 md:w-6 md:h-6 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center">
                                                    <span className="text-xs text-white">💼</span>
                                                </div>
                                                <span className="text-xs text-gray-400">Job Assistant</span>
                                            </div>
                                            <div className="flex gap-1">
                                                {[0, 1, 2].map((i) => (
                                                    <motion.div
                                                        key={i}
                                                        className="w-1 h-1 md:w-1.5 md:h-1.5 bg-gray-400 rounded-full"
                                                        animate={{ opacity: [0.3, 1, 0.3] }}
                                                        transition={{
                                                            duration: 1,
                                                            repeat: Infinity,
                                                            delay: i * 0.15,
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

export default JobApplicationDemo; 