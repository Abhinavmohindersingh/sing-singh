import React from 'react';
import PageLayout from '../components/PageLayout';
import { motion } from 'framer-motion';
import { Code, Brain, Zap } from 'lucide-react';

const CareersPage = () => {
    const principles = [
        {
            icon: Brain,
            title: 'Think from first principles.',
            description: 'We value those who build from the ground up. Deep understanding matters more than surface knowledge.',
        },
        {
            icon: Code,
            title: 'Code at the metal.',
            description: 'Low-level mastery. Understanding how things really work. Making the impossible, possible.',
        },
        {
            icon: Zap,
            title: 'Excellence is standard.',
            description: 'We seek the exceptional. High achievers who push boundaries and redefine what\'s possible.',
        },
    ];

    return (
        <PageLayout>
            <div className="max-w-5xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-20"
                >
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
                        Join the future.
                    </h1>
                    <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-8">
                        We're building something extraordinary. Looking for the rare few who see beyond the surface.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8 mb-20">
                    {principles.map((principle, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 text-center"
                        >
                            <div className="mb-6 flex justify-center">
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                                    <principle.icon className="w-8 h-8 text-white" />
                                </div>
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4">{principle.title}</h3>
                            <p className="text-gray-400">{principle.description}</p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-12 shadow-2xl text-center mb-16"
                >
                    <h2 className="text-4xl font-bold text-white mb-6">We choose carefully.</h2>
                    <p className="text-xl text-gray-300 max-w-4xl mx-auto mb-8">
                        Your GPA matters. Your fundamentals matter more. We're not interested in where you worked or what your CV says. We care about how you think. How you solve problems. How you push the boundaries of what's possible.
                    </p>
                    <p className="text-lg text-gray-400 max-w-3xl mx-auto">
                        Strong academic performance (6-7 GPA preferred) reflects the discipline we value. But show us your code. Show us your understanding. Show us you can build from nothing.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                    className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-12 text-center"
                >
                    <h2 className="text-3xl font-bold text-white mb-4">Ready to build the future?</h2>
                    <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
                        Send us your best work. Not your resume. Show us what you've built. What you understand. What makes you exceptional.
                    </p>
                    <div className="inline-flex items-center justify-center">
                        <a
                            href="mailto:hello@heuris.co"
                            className="inline-flex items-center justify-center px-8 py-4 bg-white text-black font-semibold rounded-xl hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
                        >
                            hello@heuris.co
                        </a>
                    </div>
                </motion.div>
            </div>
        </PageLayout>
    );
};

export default CareersPage; 