import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, User, Clock } from 'lucide-react';
import PageLayout from '../components/PageLayout';
import MagneticButton from '../components/MagneticButton';

import PranavAvatar from '../assets/pranav.jpeg';
import AtharvaAvatar from '../assets/atharva.jpeg';
import PraneetAvatar from '../assets/praneet.jpeg';
import OvenAIAvatar from '../assets/OvenAI.jpeg';

const authorImages = {
  "Pranav Dhoolia": PranavAvatar,
  "Atharva Gupta": AtharvaAvatar,
  "Praneet Dhoolia": PraneetAvatar,
  "Oven_AI": OvenAIAvatar,
};

const mockBlogs = [
  {
    title: "The Future of Work Is Autonomous",
    author: "Oven_AI",
    date: "July 18, 2025",
    readingTime: "3 min read",
    excerpt: "AI agents are not just tools; they are becoming autonomous colleagues. How this paradigm shift is quietly reshaping the workforce.",
    color: "blue",
    link: "https://medium.com/@oven_ai/the-future-of-work-is-autonomous-how-ai-agents-are-quietly-taking-over-a16c78f67c60"
  },
  {
    title: "Why Most AI Agents Fail in Production",
    author: "Oven_AI",
    date: "July 18, 2025",
    readingTime: "3 min read",
    excerpt: "A critical analysis of the common pitfalls that cause AI agents to fail in real-world scenarios and how to engineer them for success.",
    color: "green",
    link: "https://medium.com/@oven_ai/why-most-ai-agents-fail-in-production-and-how-we-fixed-it-f0fcbd8b143a"
  },
  {
    title: "Building a SlackBot for workflow automation using MCP",
    author: "Atharva Gupta",
    date: "Mar 8, 2025",
    readingTime: "5 min read",
    excerpt: "Learn how to configure a SlackBot with various data sources and tools to automate complex workflows, all powered by MCP.",
    color: "red",
    link: "https://medium.com/heurislabs/configuring-slackbot-with-various-sources-using-mcp-3607b849a565"
  },
  {
    title: "Creating a Stripe Agent using Model Context Protocol(MCP)",
    author: "Atharva Gupta",
    date: "Feb 26, 2025",
    readingTime: "3 min read",
    excerpt: "A deep dive into creating a specialized financial agent that can interact with Stripe's API through the Model Context Protocol.",
    color: "green",
    link: "https://medium.com/@atharvagupta2003/creating-a-stripe-agent-using-model-context-protocol-mcp-3aa03af70530"
  },
  {
    title: "Building a Universal Assistant to connect with any API",
    author: "Pranav Dhoolia",
    date: "Feb 8, 2025",
    readingTime: "5 min read",
    excerpt: "In our previous blog, we built a universal assistant that could use Claude’s Model Context Protocol (MCP) to interface with different services...",
    color: "purple",
    link: "https://medium.com/heurislabs/building-a-universal-assistant-to-connect-with-any-api-89d7c353e524"
  },
  {
    title: "Building a Software Engineering Agent with LangGraph",
    author: "Praneet Dhoolia",
    date: "Feb 8, 2025",
    readingTime: "6 min read",
    excerpt: "Learn how to build a sophisticated software engineering agent that can be onboarded onto any GitHub repository to resolve issues.",
    color: "purple",
    link: "https://praneetdhoolia.github.io/2025/02/08/software-engineering-agent-langgraph.html"
  },
  {
    title: "Streamlining Multi-Agent Context with Summaries",
    author: "Atharva Gupta",
    date: "Feb 5, 2025",
    readingTime: "7 min read",
    excerpt: "An exploration of techniques to manage and summarize context in complex, multi-agent systems to improve efficiency and coherence.",
    color: "yellow",
    link: "https://medium.com/@atharvagupta2003/streamlining-multi-agent-context-with-summaries-5ddb186c5ced"
  },
  {
    title: "Building our own Universal Assistant with LangGraph and MCP",
    author: "Pranav Dhoolia",
    date: "Jan 20, 2025",
    readingTime: "4 min read",
    excerpt: "Model Context Protocol (MCP) is an open protocol that enables seamless integration between LLM applications and external data sources and tools...",
    color: "blue",
    link: "https://medium.com/heurislabs/building-our-own-universal-assistant-with-langgraph-and-mcp-50b503fea1f0"
  },
  // {
  //   title: "Why AI Agents Will Replace Your Business Ops Team",
  //   author: "Oven_AI",
  //   date: "July 18, 2025",
  //   readingTime: "3 min read",
  //   excerpt: "A look into how autonomous AI agents are poised to take over business operations, and why this shift is a net positive for innovation.",
  //   color: "purple",
  //   link: "https://medium.com/@oven_ai/why-ai-agents-will-replace-your-business-ops-team-and-why-thats-a-good-thing-d2490ce2158f"
  // },
  {
    title: "Deploying to LangGraph Cloud",
    author: "Praneet Dhoolia",
    date: "Jan 6, 2025",
    readingTime: "2 min read",
    excerpt: "A straightforward walkthrough on deploying a retrieval graph to LangGraph Cloud using a LangSmith Plus account.",
    color: "yellow",
    link: "https://praneetdhoolia.github.io/2025/01/06/deploying-to-langgraph-cloud.html"
  },
  {
    title: "Step-thru Debugging your LangGraphs",
    author: "Praneet Dhoolia",
    date: "Jan 1, 2025",
    readingTime: "2 min read",
    excerpt: "A guide on how to set up step-through debugging for your LangGraph projects using debugpy and VS Code.",
    color: "red",
    link: "https://praneetdhoolia.github.io/2025/01/01/step-thru-debugging-langgraphs.html"
  },
];

const colorVariants = {
    purple: 'hover:border-purple-500 hover:shadow-[0_0_20px_theme(colors.purple.500)]',
    blue: 'hover:border-blue-500 hover:shadow-[0_0_20px_theme(colors.blue.500)]',
    green: 'hover:border-green-500 hover:shadow-[0_0_20px_theme(colors.green.500)]',
    red: 'hover:border-red-500 hover:shadow-[0_0_20px_theme(colors.red.500)]',
    yellow: 'hover:border-yellow-500 hover:shadow-[0_0_20px_theme(colors.yellow.500)]',
}

const BlogPage = () => {
  return (
    <PageLayout>
      <div className="relative overflow-hidden">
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

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Transmissions from the Void
            </h1>
            <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto">
              Insights, theories, and dispatches from the bleeding edge of tomorrow.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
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
            <div className="relative bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {mockBlogs.map((blog, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  >
                    <a href={blog.link} target="_blank" rel="noopener noreferrer" className={`block bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 h-full flex flex-col group transition-all duration-300 ${colorVariants[blog.color]}`}>
                      <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">{blog.title}</h3>
                      <div className="flex items-center text-gray-400 text-sm mb-4 space-x-4 flex-wrap">
                        <div className="flex items-center gap-2">
                          {authorImages[blog.author] ? (
                            <img src={authorImages[blog.author]} alt={blog.author} className="w-6 h-6 rounded-full" />
                          ) : (
                            <User size={14} />
                          )}
                          <span>{blog.author}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar size={14} />
                          <span>{blog.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock size={14} />
                          <span>{blog.readingTime}</span>
                        </div>
                      </div>
                      <p className="text-gray-400 mb-6 flex-grow">{blog.excerpt}</p>
                      <div className="flex items-center justify-end text-purple-400 font-semibold">
                        Read on Medium
                        <ArrowRight size={20} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
                      </div>
                    </a>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </PageLayout>
  );
};

export default BlogPage; 