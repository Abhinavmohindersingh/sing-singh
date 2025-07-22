import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Minimize2, Maximize2, X, Wifi, Battery, Search, BookOpen, MessageCircle, ExternalLink, FileText, Globe, ChevronRight } from 'lucide-react';

const ResearchAssistantDemo = () => {
    const [time, setTime] = useState('');
    const [currentStep, setCurrentStep] = useState(0);
    const [chatMessages, setChatMessages] = useState([]);
    const [isTyping, setIsTyping] = useState(false);
    const [cursorPosition, setCursorPosition] = useState({ x: 50, y: 50 });
    const [hoveredElement, setHoveredElement] = useState(null);
    const [clickedElement, setClickedElement] = useState(null);
    const [searchResults, setSearchResults] = useState([]);
    const [activeTab, setActiveTab] = useState('arxiv');
    const chatContainerRef = useRef(null);
    const researchContainerRef = useRef(null);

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

    // Auto-scroll research results to bottom when updated
    useEffect(() => {
        if (researchContainerRef.current) {
            researchContainerRef.current.scrollTop = researchContainerRef.current.scrollHeight;
        }
    }, [searchResults, activeTab]);

    const researchSources = [
        { name: 'arXiv', icon: FileText, url: 'arxiv.org', papers: 3, active: false },
        { name: 'Reddit', icon: MessageCircle, url: 'reddit.com', threads: 5, active: false },
        { name: 'PubMed', icon: BookOpen, url: 'pubmed.ncbi.nlm.nih.gov', articles: 4, active: false },
        { name: 'Stack Overflow', icon: Globe, url: 'stackoverflow.com', questions: 7, active: false },
    ];

    const papers = [
        { title: 'Attention Is All You Need', authors: 'Vaswani et al.', year: '2017', relevance: 95 },
        { title: 'BERT: Pre-training Transformers', authors: 'Devlin et al.', year: '2018', relevance: 92 },
        { title: 'GPT-3: Language Models are Few-Shot Learners', authors: 'Brown et al.', year: '2020', relevance: 98 },
    ];

    const demoScript = [
        {
            type: 'user_message',
            content: 'Research the latest developments in transformer architecture for NLP',
            delay: 500,
        },
        {
            type: 'ai_thinking',
            content: 'I\'ll search across multiple research databases including arXiv, PubMed, and academic forums to find the latest transformer developments.',
            delay: 800,
        },
        {
            type: 'cursor_move',
            target: { x: 25, y: 35 },
            delay: 400,
        },
        {
            type: 'hover_element',
            element: 'arxiv',
            delay: 200,
        },
        {
            type: 'click_element',
            element: 'arxiv',
            delay: 300,
        },
        {
            type: 'search_arxiv',
            delay: 600,
        },
        {
            type: 'cursor_move',
            target: { x: 25, y: 45 },
            delay: 300,
        },
        {
            type: 'hover_element',
            element: 'reddit',
            delay: 200,
        },
        {
            type: 'click_element',
            element: 'reddit',
            delay: 300,
        },
        {
            type: 'search_reddit',
            delay: 600,
        },
        {
            type: 'ai_message',
            content: 'Found 12 relevant papers and 8 forum discussions. Key findings: New attention mechanisms show 15% improvement in efficiency.',
            delay: 1000,
        },
        {
            type: 'cursor_move',
            target: { x: 70, y: 40 },
            delay: 400,
        },
        {
            type: 'hover_element',
            element: 'paper1',
            delay: 200,
        },
        {
            type: 'click_element',
            element: 'paper1',
            delay: 300,
        },
        {
            type: 'ai_message',
            content: 'Research complete! I\'ve analyzed 12 papers and compiled a comprehensive summary of transformer developments in 2024.',
            delay: 1200,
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
                setSearchResults([]);
                setActiveTab('arxiv');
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
                        await new Promise(resolve => setTimeout(resolve, 400));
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
                    case 'search_arxiv':
                        if (isMounted) {
                            setActiveTab('arxiv');
                            setSearchResults(papers);
                        }
                        break;
                    case 'search_reddit':
                        if (isMounted) {
                            setActiveTab('reddit');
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
        }, 12000);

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
                    <span className="font-bold text-white">ResearchOS</span>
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

                    {/* Research Interface */}
                    <div className="order-1 md:order-2 h-3/5 md:h-full w-full md:w-1/2 bg-[#0f1419] rounded-lg border border-white/5 flex flex-col relative">
                        <div className="hidden md:flex items-center justify-between px-3 py-2 bg-[#1a2332] border-b border-white/10">
                            <div className="flex items-center gap-2">
                                <Search className="w-4 h-4 text-blue-400" />
                                <span className="text-white text-xs font-bold">Research Assistant</span>
                            </div>
                            <div className="flex items-center gap-1 text-white/70">
                                <Minimize2 size={12} />
                                <Maximize2 size={12} />
                                <X size={12} />
                            </div>
                        </div>

                        {/* Research Sources */}
                        <div className="p-2 md:p-3 border-b border-white/10">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-1 md:gap-2">
                                {researchSources.map((source, index) => (
                                    <motion.div
                                        key={source.name}
                                        className={`p-1 md:p-2 rounded-lg border cursor-pointer transition-all ${hoveredElement === source.name.toLowerCase() || clickedElement === source.name.toLowerCase()
                                            ? 'border-blue-400 bg-blue-400/20 shadow-lg'
                                            : 'border-white/20 bg-white/5'
                                            }`}
                                        animate={{
                                            scale: clickedElement === source.name.toLowerCase() ? 0.95 : 1,
                                        }}
                                        transition={{ duration: 0.1 }}
                                    >
                                        <div className="flex items-center gap-1 md:gap-2">
                                            <source.icon className="w-3 h-3 md:w-4 md:h-4 text-blue-400" />
                                            <span className="text-xs text-white font-medium">{source.name}</span>
                                        </div>
                                        {currentStep > 3 && (
                                            <motion.div
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                className="text-xs text-gray-400 mt-0.5"
                                            >
                                                {source.papers && `${source.papers} papers`}
                                                {source.threads && `${source.threads} threads`}
                                                {source.articles && `${source.articles} articles`}
                                                {source.questions && `${source.questions} questions`}
                                            </motion.div>
                                        )}
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Research Results */}
                        <div className="flex-1 p-2 md:p-3 overflow-hidden min-h-0">
                            <div
                                ref={researchContainerRef}
                                className="h-full overflow-y-auto space-y-1 md:space-y-2 max-h-[200px] md:max-h-[350px] scrollbar-hide"
                                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                            >
                                {activeTab === 'arxiv' && searchResults.length > 0 && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="space-y-1 md:space-y-2"
                                    >
                                        <div className="flex items-center gap-2 text-blue-400 text-sm font-semibold mb-2">
                                            <FileText className="w-4 h-4" />
                                            <span>arXiv Papers</span>
                                        </div>
                                        {papers.map((paper, index) => (
                                            <motion.div
                                                key={index}
                                                className={`p-2 md:p-3 rounded-lg border cursor-pointer transition-all ${hoveredElement === `paper${index + 1}` || clickedElement === `paper${index + 1}`
                                                    ? 'border-green-400 bg-green-400/10'
                                                    : 'border-white/20 bg-white/5'
                                                    }`}
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: index * 0.1 }}
                                            >
                                                <h4 className="text-xs md:text-sm font-semibold text-white mb-1">{paper.title}</h4>
                                                <p className="text-xs text-gray-400 mb-1">{paper.authors} • {paper.year}</p>
                                                <div className="flex items-center justify-between">
                                                    <span className="text-xs text-green-400">Relevance: {paper.relevance}%</span>
                                                    <ExternalLink className="w-3 h-3 text-blue-400" />
                                                </div>
                                            </motion.div>
                                        ))}
                                    </motion.div>
                                )}

                                {activeTab === 'reddit' && currentStep > 8 && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="space-y-1 md:space-y-2"
                                    >
                                        <div className="flex items-center gap-2 text-orange-400 text-sm font-semibold mb-2">
                                            <MessageCircle className="w-4 h-4" />
                                            <span>Reddit Discussions</span>
                                        </div>
                                        <div className="p-2 md:p-3 rounded-lg border border-white/20 bg-white/5">
                                            <h4 className="text-xs md:text-sm font-semibold text-white mb-1">Latest Transformer Breakthroughs?</h4>
                                            <p className="text-xs text-gray-400 mb-1">r/MachineLearning • 234 upvotes</p>
                                            <p className="text-xs text-gray-300">Discussion about efficiency improvements...</p>
                                        </div>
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
                                            className="absolute -top-2 -left-2 w-8 h-8 border-2 border-blue-400 rounded-full"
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
                            <span className="text-xs text-gray-300">Research Assistant</span>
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
                                                        <div className="w-4 h-4 md:w-6 md:h-6 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                                                            <span className="text-xs text-white">🔬</span>
                                                        </div>
                                                        <span className="text-xs text-gray-400">Research Assistant</span>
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
                                                <div className="w-4 h-4 md:w-6 md:h-6 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                                                    <span className="text-xs text-white">🔬</span>
                                                </div>
                                                <span className="text-xs text-gray-400">Research Assistant</span>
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

export default ResearchAssistantDemo; 