import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Minimize2, Maximize2, X, Wifi, Battery, Play, Pause, Database, Mail, FileText, CheckCircle, AlertCircle, GitBranch, Workflow, ArrowRight } from 'lucide-react';

const InternalToolDemo = () => {
    const [time, setTime] = useState('');
    const [currentStep, setCurrentStep] = useState(0);
    const [chatMessages, setChatMessages] = useState([]);
    const [isTyping, setIsTyping] = useState(false);
    const [activeNodes, setActiveNodes] = useState([]);
    const [completedNodes, setCompletedNodes] = useState([]);
    const [runningWorkflow, setRunningWorkflow] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const workflowNodes = [
        { id: 'trigger', name: 'New Email', icon: Mail, x: 10, y: 30, type: 'trigger' },
        { id: 'filter', name: 'Filter Priority', icon: AlertCircle, x: 30, y: 20, type: 'logic' },
        { id: 'classify', name: 'AI Classify', icon: GitBranch, x: 50, y: 30, type: 'ai' },
        { id: 'route1', name: 'High Priority', icon: ArrowRight, x: 70, y: 15, type: 'action' },
        { id: 'route2', name: 'Normal Priority', icon: ArrowRight, x: 70, y: 45, type: 'action' },
        { id: 'slack', name: 'Slack Alert', icon: CheckCircle, x: 90, y: 15, type: 'output' },
        { id: 'database', name: 'Store in DB', icon: Database, x: 90, y: 30, type: 'output' },
        { id: 'file', name: 'Create Ticket', icon: FileText, x: 90, y: 45, type: 'output' },
    ];

    const connections = [
        { from: 'trigger', to: 'filter' },
        { from: 'filter', to: 'classify' },
        { from: 'classify', to: 'route1' },
        { from: 'classify', to: 'route2' },
        { from: 'route1', to: 'slack' },
        { from: 'route1', to: 'database' },
        { from: 'route2', to: 'database' },
        { from: 'route2', to: 'file' },
    ];

    const demoScript = [
        {
            type: 'user_message',
            content: 'Create an automated workflow for processing incoming support emails',
            delay: 1000,
        },
        {
            type: 'ai_thinking',
            content: 'I\'ll create a comprehensive email processing workflow that filters, classifies, and routes emails based on priority. Let me set up the automation flow.',
            delay: 2000,
        },
        {
            type: 'start_workflow',
            delay: 1000,
        },
        {
            type: 'activate_node',
            nodeId: 'trigger',
            delay: 1000,
        },
        {
            type: 'activate_node',
            nodeId: 'filter',
            delay: 1500,
        },
        {
            type: 'activate_node',
            nodeId: 'classify',
            delay: 1500,
        },
        {
            type: 'ai_message',
            content: 'Email classified as HIGH priority. Routing through priority escalation path...',
            delay: 2000,
        },
        {
            type: 'activate_node',
            nodeId: 'route1',
            delay: 1000,
        },
        {
            type: 'activate_node',
            nodeId: 'slack',
            delay: 1200,
        },
        {
            type: 'activate_node',
            nodeId: 'database',
            delay: 800,
        },
        {
            type: 'ai_message',
            content: 'Workflow completed successfully! High priority email alert sent to Slack and stored in database. Response time: 2.3 seconds.',
            delay: 2000,
        },
        {
            type: 'reset_workflow',
            delay: 2000,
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
                setActiveNodes([]);
                setCompletedNodes([]);
                setRunningWorkflow(false);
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
                    case 'start_workflow':
                        if (isMounted) setRunningWorkflow(true);
                        break;
                    case 'activate_node':
                        if (isMounted) {
                            setActiveNodes(prev => [...prev, step.nodeId]);
                            // Complete the previous node after a delay
                            setTimeout(() => {
                                if (isMounted) {
                                    setCompletedNodes(prev => [...prev, step.nodeId]);
                                    setActiveNodes(prev => prev.filter(id => id !== step.nodeId));
                                }
                            }, 1000);
                        }
                        break;
                    case 'reset_workflow':
                        if (isMounted) {
                            setActiveNodes([]);
                            setCompletedNodes([]);
                            setRunningWorkflow(false);
                        }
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
        }, 22000);

        return () => {
            isMounted = false;
            clearTimeout(startTimeout);
            clearInterval(demoInterval);
        };
    }, []);

    const getNodeColor = (node) => {
        if (activeNodes.includes(node.id)) return 'border-yellow-400 bg-yellow-400/20 shadow-lg shadow-yellow-400/50';
        if (completedNodes.includes(node.id)) return 'border-green-400 bg-green-400/20 shadow-lg shadow-green-400/50';

        switch (node.type) {
            case 'trigger': return 'border-blue-400 bg-blue-400/10';
            case 'logic': return 'border-purple-400 bg-purple-400/10';
            case 'ai': return 'border-pink-400 bg-pink-400/10';
            case 'action': return 'border-orange-400 bg-orange-400/10';
            case 'output': return 'border-green-400 bg-green-400/10';
            default: return 'border-gray-400 bg-gray-400/10';
        }
    };

    const getIconColor = (node) => {
        if (activeNodes.includes(node.id)) return 'text-yellow-400';
        if (completedNodes.includes(node.id)) return 'text-green-400';

        switch (node.type) {
            case 'trigger': return 'text-blue-400';
            case 'logic': return 'text-purple-400';
            case 'ai': return 'text-pink-400';
            case 'action': return 'text-orange-400';
            case 'output': return 'text-green-400';
            default: return 'text-gray-400';
        }
    };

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
                    <span className="font-bold text-white">AutomateOS</span>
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
            <div className="flex-grow bg-black/30 rounded-lg p-2 border border-white/10">
                <div className="h-full flex flex-col md:flex-row gap-2">

                    {/* Workflow Canvas */}
                    <div className="order-1 md:order-2 h-2/3 md:h-full w-full md:w-1/2 bg-[#0f0f0f] rounded-lg border border-white/5 flex flex-col relative">
                        <div className="hidden md:flex items-center justify-between px-3 py-2 bg-[#1a1a1a] border-b border-white/10">
                            <div className="flex items-center gap-2">
                                <Workflow className="w-4 h-4 text-purple-400" />
                                <span className="text-white text-xs font-bold">Email Processing Workflow</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <motion.div
                                    className={`w-2 h-2 rounded-full ${runningWorkflow ? 'bg-green-400' : 'bg-gray-400'}`}
                                    animate={runningWorkflow ? { opacity: [1, 0.5, 1] } : {}}
                                    transition={{ duration: 1, repeat: Infinity }}
                                />
                                <span className="text-xs text-gray-400">{runningWorkflow ? 'Running' : 'Idle'}</span>
                            </div>
                        </div>

                        {/* Workflow Canvas */}
                        <div className="flex-1 relative overflow-hidden min-h-0 bg-[#0a0a0a]">
                            <svg className="absolute inset-0 w-full h-full">
                                {/* Grid Pattern */}
                                <defs>
                                    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#333" strokeWidth="0.5" opacity="0.3" />
                                    </pattern>
                                </defs>
                                <rect width="100%" height="100%" fill="url(#grid)" />

                                {/* Connection Lines */}
                                {connections.map((connection, index) => {
                                    const fromNode = workflowNodes.find(n => n.id === connection.from);
                                    const toNode = workflowNodes.find(n => n.id === connection.to);

                                    const isActive = (activeNodes.includes(connection.from) && activeNodes.includes(connection.to)) ||
                                        (completedNodes.includes(connection.from) && (activeNodes.includes(connection.to) || completedNodes.includes(connection.to)));

                                    return (
                                        <motion.line
                                            key={index}
                                            x1={`${fromNode.x + 4}%`}
                                            y1={`${fromNode.y}%`}
                                            x2={`${toNode.x - 4}%`}
                                            y2={`${toNode.y}%`}
                                            stroke={isActive ? '#fbbf24' : '#374151'}
                                            strokeWidth={isActive ? 3 : 1}
                                            strokeDasharray={isActive ? "none" : "5,5"}
                                            initial={{ pathLength: 0 }}
                                            animate={{
                                                pathLength: 1,
                                                stroke: isActive ? '#fbbf24' : '#374151'
                                            }}
                                            transition={{
                                                duration: 2,
                                                stroke: { duration: 0.3 }
                                            }}
                                        />
                                    );
                                })}

                                {/* Data Flow Animation */}
                                {runningWorkflow && connections.map((connection, index) => {
                                    const fromNode = workflowNodes.find(n => n.id === connection.from);
                                    const toNode = workflowNodes.find(n => n.id === connection.to);
                                    const isFlowing = completedNodes.includes(connection.from) &&
                                        (activeNodes.includes(connection.to) || completedNodes.includes(connection.to));

                                    if (!isFlowing) return null;

                                    return (
                                        <motion.circle
                                            key={`flow-${index}`}
                                            r="3"
                                            fill="#fbbf24"
                                            initial={{
                                                cx: `${fromNode.x + 4}%`,
                                                cy: `${fromNode.y}%`,
                                                opacity: 0
                                            }}
                                            animate={{
                                                cx: `${toNode.x - 4}%`,
                                                cy: `${toNode.y}%`,
                                                opacity: [0, 1, 0]
                                            }}
                                            transition={{
                                                duration: 1.5,
                                                repeat: runningWorkflow ? Infinity : 0,
                                                repeatDelay: 2
                                            }}
                                        />
                                    );
                                })}
                            </svg>

                            {/* Workflow Nodes */}
                            {workflowNodes.map((node, index) => (
                                <motion.div
                                    key={node.id}
                                    className={`absolute transform -translate-x-1/2 -translate-y-1/2 ${getNodeColor(node)} border-2 rounded-xl p-1.5 md:p-3 min-w-[60px] md:min-w-[100px]`}
                                    style={{
                                        left: `${node.x}%`,
                                        top: `${node.y}%`,
                                    }}
                                    animate={{
                                        scale: activeNodes.includes(node.id) ? [1, 1.1, 1] : 1,
                                        rotate: activeNodes.includes(node.id) ? [0, 5, -5, 0] : 0,
                                    }}
                                    transition={{
                                        scale: { duration: 1, repeat: activeNodes.includes(node.id) ? Infinity : 0 },
                                        rotate: { duration: 0.5, repeat: activeNodes.includes(node.id) ? Infinity : 0 }
                                    }}
                                >
                                    <div className="flex flex-col items-center text-center">
                                        <node.icon className={`w-3 h-3 md:w-6 md:h-6 mb-0.5 md:mb-1 ${getIconColor(node)}`} />
                                        <span className="text-xs text-white font-medium leading-tight">{node.name}</span>
                                    </div>

                                    {activeNodes.includes(node.id) && (
                                        <motion.div
                                            className="absolute -top-0.5 md:-top-1 -right-0.5 md:-right-1 w-2 h-2 md:w-3 md:h-3 bg-yellow-400 rounded-full"
                                            animate={{ scale: [1, 1.5, 1], opacity: [1, 0.7, 1] }}
                                            transition={{ duration: 1, repeat: Infinity }}
                                        />
                                    )}

                                    {completedNodes.includes(node.id) && (
                                        <motion.div
                                            className="absolute -top-0.5 md:-top-1 -right-0.5 md:-right-1 w-2 h-2 md:w-3 md:h-3 bg-green-400 rounded-full flex items-center justify-center"
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                        >
                                            <CheckCircle className="w-1.5 h-1.5 md:w-2 md:h-2 text-white" />
                                        </motion.div>
                                    )}
                                </motion.div>
                            ))}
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
                            <span className="text-xs text-gray-300">Automation Assistant</span>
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
                                                        <div className="w-4 h-4 md:w-6 md:h-6 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                                                            <span className="text-xs text-white">⚙️</span>
                                                        </div>
                                                        <span className="text-xs text-gray-400">Automation Assistant</span>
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
                                                <div className="w-4 h-4 md:w-6 md:h-6 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                                                    <span className="text-xs text-white">⚙️</span>
                                                </div>
                                                <span className="text-xs text-gray-400">Automation Assistant</span>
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

export default InternalToolDemo; 