import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Minimize2, Maximize2, X, Wifi, Battery, FileText, Code, Play, CheckCircle, Terminal, File, Folder, GitBranch } from 'lucide-react';

const AssignmentCompleterDemo = () => {
    const [time, setTime] = useState('');
    const [currentStep, setCurrentStep] = useState(0);
    const [chatMessages, setChatMessages] = useState([]);
    const [isTyping, setIsTyping] = useState(false);
    const [codeLines, setCodeLines] = useState([]);
    const [currentLine, setCurrentLine] = useState('');
    const [isTypingCode, setIsTypingCode] = useState(false);
    const [testResults, setTestResults] = useState([]);
    const chatContainerRef = useRef(null);
    const codeContainerRef = useRef(null);
    const documentContainerRef = useRef(null);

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

    // Auto-scroll code editor to bottom when code is added
    useEffect(() => {
        if (codeContainerRef.current) {
            codeContainerRef.current.scrollTop = codeContainerRef.current.scrollHeight;
        }
    }, [codeLines, currentLine]);

    // Auto-scroll document when test results are added
    useEffect(() => {
        if (documentContainerRef.current) {
            documentContainerRef.current.scrollTop = documentContainerRef.current.scrollHeight;
        }
    }, [testResults]);

    const codeToType = [
        'def binary_search(arr, target):',
        '    """',
        '    Perform binary search on a sorted array',
        '    Returns index if found, -1 otherwise',
        '    """',
        '    left, right = 0, len(arr) - 1',
        '    ',
        '    while left <= right:',
        '        mid = (left + right) // 2',
        '        ',
        '        if arr[mid] == target:',
        '            return mid',
        '        elif arr[mid] < target:',
        '            left = mid + 1',
        '        else:',
        '            right = mid - 1',
        '    ',
        '    return -1',
        '',
        '# Test cases',
        'test_array = [1, 3, 5, 7, 9, 11, 13]',
        'print(f"Index of 7: {binary_search(test_array, 7)}")',
        'print(f"Index of 4: {binary_search(test_array, 4)}")',
    ];

    const assignmentDoc = `
CODING OBJECTIVE
Binary Search Implementation

REQUIREMENTS:
1. Implement binary search algorithm in Python
2. Function should take sorted array and target value
3. Return index if found, -1 if not found
4. Include proper documentation and comments
5. Add test cases to verify correctness

TIME COMPLEXITY: O(log n)
SPACE COMPLEXITY: O(1)

COMPLETION TARGET: Optimized solution
    `;

    const demoScript = [
        {
            type: 'user_message',
            content: 'Help me code a binary search algorithm based on the objective document requirements',
            delay: 500,
        },
        {
            type: 'ai_thinking',
            content: 'I\'ll analyze the coding objective and implement a complete binary search solution with documentation and test cases.',
            delay: 800,
        },
        {
            type: 'start_coding',
            delay: 600,
        },
        {
            type: 'ai_message',
            content: 'Implementing binary search algorithm with O(log n) complexity...',
            delay: 1000,
        },
        {
            type: 'continue_coding',
            delay: 3000,
        },
        {
            type: 'run_tests',
            delay: 1000,
        },
        {
            type: 'ai_message',
            content: 'Code at the speed of thought. Binary search implementation complete with documentation, test cases, and verification.',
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
                setCodeLines([]);
                setCurrentLine('');
                setIsTypingCode(false);
                setTestResults([]);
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
                    case 'start_coding':
                        if (isMounted) {
                            setIsTypingCode(true);
                            await typeCode(codeToType.slice(0, 12)); // Type first part
                        }
                        break;
                    case 'continue_coding':
                        if (isMounted) {
                            await typeCode(codeToType.slice(12)); // Type rest
                            setIsTypingCode(false);
                        }
                        break;
                    case 'run_tests':
                        if (isMounted) {
                            setTestResults([
                                { test: 'binary_search([1,3,5,7,9], 7)', result: '3', passed: true },
                                { test: 'binary_search([1,3,5,7,9], 4)', result: '-1', passed: true },
                                { test: 'Time Complexity Check', result: 'O(log n) ✓', passed: true },
                            ]);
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

        const typeCode = async (lines) => {
            for (let lineIndex = 0; lineIndex < lines.length; lineIndex++) {
                if (!isMounted) break;

                const line = lines[lineIndex];
                setCurrentLine('');

                for (let charIndex = 0; charIndex <= line.length; charIndex++) {
                    if (!isMounted) break;
                    setCurrentLine(line.slice(0, charIndex));
                    await new Promise(resolve => setTimeout(resolve, 30)); // Fast typing
                }

                if (isMounted) {
                    setCodeLines(prev => [...prev, line]);
                    setCurrentLine('');
                    await new Promise(resolve => setTimeout(resolve, 100));
                }
            }
        };

        const startTimeout = setTimeout(() => {
            if (isMounted) runDemo();
        }, 300);

        const demoInterval = setInterval(() => {
            if (!isRunning && isMounted) {
                runDemo();
            }
        }, 16000);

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
                    <span className="font-bold text-white">CodeOS</span>
                    <span>File</span>
                    <span>Edit</span>
                    <span>View</span>
                    <span>Run</span>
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

                    {/* Chat Interface - Left */}
                    <div className="w-full md:w-1/3 h-1/3 md:h-full bg-[#1a1a1a] rounded-lg border border-white/5 flex flex-col">
                        <div className="hidden md:flex items-center justify-between px-3 py-2 border-b border-white/10">
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                                <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                            </div>
                            <span className="text-xs text-gray-300">Code Assistant</span>
                            <div className="flex items-center gap-1 text-gray-400">
                                <Minimize2 size={12} />
                                <X size={12} />
                            </div>
                        </div>

                        <div className="flex-1 p-2 md:p-3 overflow-hidden relative min-h-0">
                            <div
                                ref={chatContainerRef}
                                className="h-full overflow-y-auto space-y-1 md:space-y-2 max-h-[180px] md:max-h-[400px] scrollbar-hide"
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
                                            <div className={`max-w-[90%] p-1 md:p-3 rounded-2xl text-xs md:text-sm ${message.type === 'user'
                                                ? 'bg-blue-600 text-white'
                                                : 'bg-white/10 text-gray-200'
                                                }`}>
                                                {message.type === 'ai' && (
                                                    <div className="flex items-center gap-1 md:gap-2 mb-0.5 md:mb-1">
                                                        <div className="w-4 h-4 md:w-6 md:h-6 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center">
                                                            <span className="text-xs text-white">🎓</span>
                                                        </div>
                                                        <span className="text-xs text-gray-400">Code Assistant</span>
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
                                                <div className="w-4 h-4 md:w-6 md:h-6 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center">
                                                    <span className="text-xs text-white">🎓</span>
                                                </div>
                                                <span className="text-xs text-gray-400">Code Assistant</span>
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

                    {/* Code Editor - Middle */}
                    <div className="w-full md:w-1/3 h-1/3 md:h-full bg-[#1e1e1e] rounded-lg border border-white/5 flex flex-col relative">
                        <div className="flex items-center justify-between px-3 py-2 bg-[#2d2d2d] border-b border-white/10">
                            <div className="flex items-center gap-2">
                                <Code className="w-4 h-4 text-blue-400" />
                                <span className="text-white text-xs font-bold">binary_search.py</span>
                                {isTypingCode && (
                                    <motion.div
                                        className="w-2 h-2 bg-green-400 rounded-full"
                                        animate={{ opacity: [1, 0.5, 1] }}
                                        transition={{ duration: 1, repeat: Infinity }}
                                    />
                                )}
                            </div>
                            <div className="flex items-center gap-2">
                                {testResults.length > 0 && (
                                    <motion.button
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="flex items-center gap-1 px-2 py-1 bg-green-600 text-white rounded text-xs"
                                    >
                                        <Play size={10} />
                                        Run
                                    </motion.button>
                                )}
                            </div>
                        </div>

                        <div className="flex-1 p-2 md:p-3 overflow-hidden relative">
                            <div
                                ref={codeContainerRef}
                                className="h-full font-mono text-xs text-green-400 bg-black/50 rounded p-2 overflow-y-auto max-h-[180px] md:max-h-full scrollbar-hide"
                                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                            >
                                <div className="space-y-0.5">
                                    {codeLines.map((line, index) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className="flex"
                                        >
                                            <span className="text-gray-500 w-8 text-right mr-2">{index + 1}</span>
                                            <span className="text-gray-200">{line}</span>
                                        </motion.div>
                                    ))}
                                    {currentLine && (
                                        <div className="flex">
                                            <span className="text-gray-500 w-8 text-right mr-2">{codeLines.length + 1}</span>
                                            <span className="text-gray-200">
                                                {currentLine}
                                                <motion.span
                                                    className="inline-block w-2 h-4 bg-green-400 ml-0.5"
                                                    animate={{ opacity: [1, 0, 1] }}
                                                    transition={{ duration: 1, repeat: Infinity }}
                                                />
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Test Results */}
                            {testResults.length > 0 && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="absolute bottom-3 right-3 left-3 bg-black/80 border border-green-400/50 rounded p-2"
                                >
                                    <div className="flex items-center gap-2 mb-2">
                                        <Terminal className="w-3 h-3 text-green-400" />
                                        <span className="text-xs text-green-400 font-semibold">Test Results</span>
                                    </div>
                                    {testResults.map((test, index) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                            className="flex items-center justify-between text-xs mb-1"
                                        >
                                            <span className="text-gray-300 font-mono">{test.test}</span>
                                            <div className="flex items-center gap-1">
                                                <span className="text-green-400">{test.result}</span>
                                                <CheckCircle className="w-3 h-3 text-green-400" />
                                            </div>
                                        </motion.div>
                                    ))}
                                </motion.div>
                            )}
                        </div>
                    </div>

                    {/* Assignment Document - Right */}
                    <div className="w-full md:w-1/3 h-1/3 md:h-full bg-white rounded-lg border border-white/5 flex flex-col relative">
                        <div className="flex items-center justify-between px-3 py-2 bg-gray-100 border-b border-gray-200">
                            <div className="flex items-center gap-2">
                                <FileText className="w-4 h-4 text-gray-600" />
                                <span className="text-gray-800 text-xs font-bold">objective.pdf</span>
                            </div>
                            <div className="flex items-center gap-1 text-gray-500">
                                <Minimize2 size={12} />
                                <Maximize2 size={12} />
                                <X size={12} />
                            </div>
                        </div>

                        <div
                            ref={documentContainerRef}
                            className="flex-1 p-2 md:p-3 overflow-y-auto max-h-[180px] md:max-h-[400px] scrollbar-hide"
                            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                        >
                            <pre className="text-xs text-gray-800 whitespace-pre-wrap font-mono leading-relaxed">
                                {assignmentDoc}
                            </pre>

                            {currentStep >= 3 && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="mt-4 p-2 bg-blue-50 border-l-4 border-blue-400 rounded"
                                >
                                    <div className="flex items-center gap-2 mb-1">
                                        <GitBranch className="w-3 h-3 text-blue-600" />
                                        <span className="text-xs font-semibold text-blue-800">AI Analysis</span>
                                    </div>
                                    <ul className="text-xs text-blue-700 space-y-0.5">
                                        <li>✓ Binary search algorithm identified</li>
                                        <li>✓ Coding objective extracted</li>
                                        <li>✓ Test cases planned</li>
                                        <li>✓ Documentation structure defined</li>
                                    </ul>
                                </motion.div>
                            )}

                            {testResults.length > 0 && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="mt-4 p-2 bg-green-50 border-l-4 border-green-400 rounded"
                                >
                                    <div className="flex items-center gap-2 mb-1">
                                        <CheckCircle className="w-3 h-3 text-green-600" />
                                        <span className="text-xs font-semibold text-green-800">Code Complete</span>
                                    </div>
                                    <div className="text-xs text-green-700">
                                        All objectives satisfied ✅<br />
                                        Ready for implementation 🚀
                                    </div>
                                </motion.div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default AssignmentCompleterDemo; 