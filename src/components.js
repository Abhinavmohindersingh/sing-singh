import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Calendar, 
  Mail, 
  Search, 
  MessageSquare, 
  FileText, 
  Settings,
  ChevronRight,
  Play,
  Share,
  X,
  Check,
  Globe,
  Zap,
  Users,
  Brain,
  Workflow,
  Target,
  TrendingUp,
  Clock,
  Shield,
  Sparkles,
  Home,
  PencilIcon,
  Monitor,
  MousePointer,
  Keyboard,
  Eye,
  Cpu,
  Network,
  Bot,
  Layers,
  Activity
} from "lucide-react";
import * as Tooltip from '@radix-ui/react-tooltip';
import * as Separator from '@radix-ui/react-separator';

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "easeOut" }
};

const staggerChildren = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const scaleOnHover = {
  hover: { scale: 1.05, transition: { duration: 0.2 } }
};

// Blur Text Component
const BlurText = ({ text, delay = 150, animateBy = "words", direction = "top", onAnimationComplete, className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const words = text.split(" ");
  
  const variants = {
    hidden: { 
      opacity: 0, 
      filter: "blur(10px)",
      y: direction === "top" ? -20 : direction === "bottom" ? 20 : 0
    },
    visible: { 
      opacity: 1, 
      filter: "blur(0px)",
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <motion.div className={className}>
      {words.map((word, index) => (
        <motion.span
          key={index}
          variants={variants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          transition={{ 
            delay: index * (delay / 1000),
            duration: 0.8,
            ease: "easeOut"
          }}
          className="inline-block mr-2"
          onAnimationComplete={index === words.length - 1 ? onAnimationComplete : undefined}
        >
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
};

// Animated Text Input Component
const AnimatedTextInput = () => {
  const [currentPrompt, setCurrentPrompt] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [inputValue, setInputValue] = useState("");
  
  const prompts = [
    "Use @sequential thinking tool to analyze market trends...",
    "Use @playwright tool to automate website testing...",
    "Use @data analysis tool to process customer feedback...",
    "Use @content creation tool to generate blog posts...",
    "Use @sales automation tool to qualify leads...",
    "Use @customer support tool to resolve tickets..."
  ];

  useEffect(() => {
    if (!isTyping) return;

    const currentText = prompts[currentPrompt];
    const typingInterval = setInterval(() => {
      setDisplayText(prev => {
        if (prev.length < currentText.length) {
          return currentText.slice(0, prev.length + 1);
        } else {
          clearInterval(typingInterval);
          setTimeout(() => {
            setDisplayText("");
            setCurrentPrompt((prev) => (prev + 1) % prompts.length);
          }, 2000);
          return prev;
        }
      });
    }, 50);

    return () => clearInterval(typingInterval);
  }, [currentPrompt, isTyping, prompts]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      window.open('https://app.useoven.com', '_blank');
    }
  };

  return (
    <motion.div
      className="relative w-full max-w-2xl mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1 }}
    >
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-4 hover:bg-white/15 transition-all duration-300">
          <div className="flex items-center space-x-3">
            <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1 relative">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onFocus={() => setIsTyping(false)}
                onBlur={() => setIsTyping(true)}
                placeholder={isTyping ? "" : "Ask anything..."}
                className="w-full bg-transparent text-white placeholder-gray-400 outline-none text-lg"
              />
              {isTyping && (
                <motion.div
                  className="absolute inset-y-0 left-0 flex items-center text-gray-300 text-lg pointer-events-none"
                  key={currentPrompt}
                >
                  <span>{displayText}</span>
                  <motion.span
                    className="ml-1 text-blue-400"
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    |
                  </motion.span>
                </motion.div>
              )}
            </div>
            <motion.button
              type="submit"
              className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-300 flex items-center justify-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={!inputValue.trim()}
            >
              <ChevronRight className="w-5 h-5 text-white" />
            </motion.button>
          </div>
        </div>
      </form>
      
      {/* Floating suggestion tags */}
      <motion.div
        className="absolute -bottom-16 left-0 right-0 flex flex-wrap justify-center gap-2 opacity-60"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 0.6, y: 0 }}
        transition={{ duration: 0.5, delay: 1.5 }}
      >
        {["@sequential", "@playwright", "@data-analysis", "@content"].map((tag, index) => (
          <motion.span
            key={tag}
            className="px-3 py-1 bg-white/10 rounded-full text-sm text-gray-300 border border-white/20"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 1.7 + index * 0.1 }}
          >
            {tag}
          </motion.span>
        ))}
      </motion.div>
    </motion.div>
  );
};

// Header Component with Premium Floating Navbar (Cursor-style)
const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { href: "#pricing", label: "Pricing" },
    { href: "#features", label: "Features" },
    { href: "#enterprise", label: "Enterprise" },
    { href: "#blog", label: "Blog" },
    { href: "#forum", label: "Forum" },
    { href: "#careers", label: "Careers" }
  ];

  return (
    <>
      {/* Top gradient bar like Cursor */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-600 via-pink-500 via-orange-500 to-green-400 z-50"></div>
      
      <motion.header 
        className={`fixed top-1 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled ? "bg-black/95 backdrop-blur-xl" : "bg-black/90 backdrop-blur-lg"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto px-6 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div 
              className="flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-7 h-7 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">OVEN AI</span>
            </motion.div>
            
            {/* Upgraded Floating Navigation with Radix UI */}
            <nav className="hidden md:flex space-x-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-gray-300 hover:text-white rounded-lg transition-colors duration-200"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            {/* Action Buttons */}
            <div className="flex items-center space-x-3">
              <button className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors duration-200">
                Sign in
              </button>
              <a
                href="https://app.useoven.com"
                className="px-5 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg text-white font-medium hover:from-purple-600 hover:to-blue-500 transition-all duration-200"
              >
                Download
              </a>
            </div>
          </div>
        </div>
      </motion.header>
    </>
  );
};

// Hero Section Component
const HeroSection = () => {
  return (
    <section className="min-h-screen relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900" />
      
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse" />
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000" />
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-2000" />
      </div>
      
      {/* Floating Computer Use Icons */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 left-1/4 text-blue-400 opacity-20"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Monitor className="w-16 h-16" />
        </motion.div>
        <motion.div
          className="absolute top-1/3 right-1/4 text-purple-400 opacity-20"
          animate={{
            y: [0, 20, 0],
            rotate: [0, -5, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        >
          <MousePointer className="w-12 h-12" />
        </motion.div>
        <motion.div
          className="absolute bottom-1/3 left-1/5 text-pink-400 opacity-20"
          animate={{
            y: [0, -15, 0],
            rotate: [0, 10, 0],
          }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        >
          <Keyboard className="w-14 h-14" />
        </motion.div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className="text-center">
          {/* Backed by Heuris Labs Badge */}
          <motion.div
            className="inline-flex items-center space-x-2 bg-slate-800/50 backdrop-blur-sm px-4 py-2 rounded-full mb-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">H</span>
            </div>
            <span className="text-gray-300 text-sm">Backed by</span>
            <span className="text-white text-sm font-medium">Heuris Labs</span>
          </motion.div>
          
          {/* Main Heading with Blur Effect */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            <BlurText
              text="Self-Evolving AI Agents"
              delay={150}
              animateBy="words"
              direction="top"
              className="text-6xl md:text-8xl font-bold text-white mb-6 leading-tight"
            />
          </motion.div>
          
          {/* Motto */}
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Your AI Workforce Awaits
          </motion.h2>
          
          {/* Subheading */}
          <motion.p
            className="text-xl md:text-2xl text-gray-300 mb-4 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            Stop just automating tasks. Start building your AI-powered team to run and scale your business operations 24/7.
          </motion.p>
          
          <motion.p
            className="text-lg text-gray-400 mb-12 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            For small businesses, growth is a constant battle against limited resources. Deploy a dedicated team of AI specialists without the cost and complexity of hiring.
          </motion.p>
          
          {/* Interactive Text Input */}
          <AnimatedTextInput />
          
          {/* Enhanced Tool Integration Pills */}
          <motion.div
            className="flex flex-wrap justify-center gap-4 mt-20"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            {[
              { icon: Users, label: "AI Workforce", active: true },
              { icon: Brain, label: "Sales Operations", active: false },
              { icon: Bot, label: "Customer Support", active: false },
              { icon: Cpu, label: "DevOps Engineer", active: false },
              { icon: FileText, label: "Content Creator", active: false },
              { icon: Activity, label: "Financial Analyst", active: false }
            ].map((tool, index) => (
              <motion.button
                key={tool.label}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-200 ${
                  tool.active 
                    ? "bg-white text-gray-900" 
                    : "bg-slate-800/50 text-gray-300 hover:bg-slate-700/50"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1.4 + index * 0.1 }}
              >
                <tool.icon className="w-4 h-4" />
                <span className="text-sm font-medium">{tool.label}</span>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Challenge Section - Streamlined
const ChallengeSection = () => {
  return (
    <section className="py-20 bg-gray-900/50 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Scale Beyond Human Limits
          </h2>
          <motion.p
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Small teams, big ambitions. Our AI agents handle complex workflows so your team can focus on what matters most.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

// Solution Section - Streamlined
const SolutionSection = () => {
  return (
    <section className="py-20 bg-slate-900/50 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            AI That Actually Works
          </h2>
          <motion.p
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Deploy specialized AI agents that see, understand, and interact with any interface just like your team would.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

// How It Works Section
const HowItWorksSection = () => {
  const steps = [
    {
      number: "1",
      title: "Choose Your Workers",
      description: "Select from a marketplace of pre-built AI workers with specializations like Sales Operations, Customer Support, DevOps, and more.",
      icon: Users
    },
    {
      number: "2", 
      title: "Assign Them to a Team",
      description: "Integrate your AI workers into your company structure. Assign them to departments and give them roles, just like you would with a human employee.",
      icon: Target
    },
    {
      number: "3",
      title: "Deploy Pre-Built Processes",
      description: "Use our library of process blueprints to get your AI team working on complex tasks immediately. From generating sales reports to managing customer onboarding.",
      icon: Zap
    }
  ];

  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Build Your AI Team in 3 Simple Steps
          </h2>
        </motion.div>
        
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={staggerChildren}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              className="text-center group"
              variants={fadeInUp}
              whileHover={{ y: -5 }}
            >
              <div className="relative mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:shadow-2xl group-hover:shadow-blue-500/25 transition-all duration-300">
                  <step.icon className="w-10 h-10 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center text-gray-900 font-bold text-sm">
                  {step.number}
                </div>
              </div>
              <h3 className="text-xl font-semibold text-white mb-4 group-hover:text-blue-400 transition-colors">
                {step.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// AI Employees Section - Premium Cards
const AIEmployeesSection = () => {
  const employees = [
    {
      title: "Sales Operations",
      description: "Qualify leads, update CRM, manage communications",
      icon: TrendingUp,
      color: "from-green-500 to-blue-600"
    },
    {
      title: "Customer Support", 
      description: "24/7 support, ticket resolution, satisfaction tracking",
      icon: Users,
      color: "from-blue-500 to-purple-600"
    },
    {
      title: "DevOps Engineer",
      description: "Code deployments, testing, infrastructure monitoring",
      icon: Settings,
      color: "from-purple-500 to-pink-600"
    },
    {
      title: "Content Creator",
      description: "Blog posts, social media, marketing materials",
      icon: PencilIcon,
      color: "from-pink-500 to-red-600"
    },
    {
      title: "Financial Analyst",
      description: "Invoice processing, expense management, reporting",
      icon: Activity,
      color: "from-orange-500 to-yellow-600"
    },
    {
      title: "Data Processor",
      description: "Data entry, validation, migration tasks",
      icon: FileText,
      color: "from-teal-500 to-green-600"
    }
  ];

  return (
    <section className="py-20 bg-black/50 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Specialized AI Workers
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Deploy experts across every department
          </p>
        </motion.div>
        
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerChildren}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {employees.map((employee, index) => (
            <motion.div
              key={employee.title}
              className="bg-slate-900/70 backdrop-blur-sm rounded-2xl p-6 border border-slate-800 hover:border-slate-700 transition-all duration-300 group relative overflow-hidden"
              variants={fadeInUp}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${employee.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
              
              <div className="relative z-10">
                <div className={`w-12 h-12 bg-gradient-to-br ${employee.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <employee.icon className="w-6 h-6 text-white" />
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {employee.title}
                </h3>
                
                <p className="text-gray-400 leading-relaxed text-sm">
                  {employee.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Why Oven AI Section
const WhyOvenAISection = () => {
  const benefits = [
    {
      title: "Reduce Costs",
      description: "Get access to specialized expertise without the overhead of hiring.",
      icon: TrendingUp
    },
    {
      title: "Increase Efficiency", 
      description: "Automate complex, multi-step processes and free up your human team for high-value work.",
      icon: Zap
    },
    {
      title: "Scale with Confidence",
      description: "Grow your business operations without a proportional increase in your team size.",
      icon: Target
    },
    {
      title: "Maintain Control",
      description: "Our human-in-the-loop system ensures you have the final say on critical decisions.",
      icon: Shield
    }
  ];

  return (
    <section className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Scale Your Operations, Not Your Headcount
          </h2>
        </motion.div>
        
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={staggerChildren}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              className="text-center group"
              variants={fadeInUp}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:shadow-2xl group-hover:shadow-blue-500/25 transition-all duration-300">
                <benefit.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-4 group-hover:text-blue-400 transition-colors">
                {benefit.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// App Integrations Section - Streamlined
const AppIntegrations = () => {
  const apps = [
    { name: "Gmail", icon: "📧", color: "bg-red-500" },
    { name: "Calendar", icon: "📅", color: "bg-blue-500" },
    { name: "Docs", icon: "📄", color: "bg-blue-600" },
    { name: "Zoom", icon: "💻", color: "bg-blue-500" },
    { name: "Notion", icon: "📝", color: "bg-gray-800" },
    { name: "Sheets", icon: "📊", color: "bg-green-500" },
    { name: "Linear", icon: "📐", color: "bg-purple-500" },
    { name: "Slack", icon: "💬", color: "bg-purple-600" },
    { name: "Figma", icon: "🎨", color: "bg-orange-500" },
    { name: "GitHub", icon: "💻", color: "bg-gray-700" },
    { name: "Trello", icon: "📋", color: "bg-blue-400" },
    { name: "Salesforce", icon: "☁️", color: "bg-blue-700" }
  ];

  return (
    <section className="py-20 bg-slate-900/50 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Works with Your Tools
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Seamlessly integrates with 200+ apps and services
          </p>
        </motion.div>
        
        {/* App Icons Grid */}
        <motion.div
          className="flex flex-wrap justify-center gap-6 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {apps.map((app, index) => (
            <motion.div
              key={app.name}
              className={`w-16 h-16 ${app.color} rounded-2xl flex items-center justify-center text-2xl hover:scale-110 transition-transform duration-200 cursor-pointer shadow-lg`}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.1 }}
            >
              {app.icon}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Enhanced Workflow Cards Component - Streamlined
const WorkflowCards = () => {
  const workflows = [
    {
      title: "E-commerce Automation",
      description: "Complete purchases, analyze products, process checkouts",
      apps: ["👁️", "🖱️", "⌨️"],
      category: "Computer Use",
      color: "from-blue-500 to-purple-600"
    },
    {
      title: "Data Entry & Forms",
      description: "Fill forms, process data, smart input automation",
      apps: ["📝", "🖥️", "📊"],
      category: "Automation",
      color: "from-green-500 to-blue-600"
    },
    {
      title: "Web Research",
      description: "Navigate sites, extract data, compile information",
      apps: ["🔍", "📄", "🗂️"],
      category: "Research",
      color: "from-purple-500 to-pink-600"
    },
    {
      title: "Social Media",
      description: "Post content, respond to messages, manage accounts",
      apps: ["📱", "💬", "📸"],
      category: "Social",
      color: "from-pink-500 to-red-600"
    },
    {
      title: "Email & Communication",
      description: "Read emails, compose responses, manage workflows",
      apps: ["📧", "🤖", "📋"],
      category: "Communication",
      color: "from-orange-500 to-yellow-600"
    },
    {
      title: "Document Processing",
      description: "Extract text, analyze documents, process files",
      apps: ["📄", "🔍", "⚡"],
      category: "Processing",
      color: "from-teal-500 to-green-600"
    }
  ];

  return (
    <section className="py-20 bg-black/50 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Computer Use Workflows
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Automate complex tasks across any digital interface
          </p>
        </motion.div>
        
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerChildren}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {workflows.map((workflow, index) => (
            <motion.div
              key={workflow.title}
              className="bg-slate-900/70 backdrop-blur-sm rounded-2xl p-6 border border-slate-800 hover:border-slate-700 transition-all duration-300 group relative overflow-hidden"
              variants={fadeInUp}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              {/* Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${workflow.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
              
              <div className="relative z-10">
                <div className="flex items-start space-x-2 mb-4">
                  {workflow.apps.map((app, appIndex) => (
                    <motion.div 
                      key={appIndex} 
                      className="w-8 h-8 text-xl flex items-center justify-center bg-slate-800 rounded-lg group-hover:scale-110 transition-transform"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.3 }}
                    >
                      {app}
                    </motion.div>
                  ))}
                </div>
                
                <div className="mb-3">
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${workflow.color} text-white`}>
                    {workflow.category}
                  </span>
                </div>
                
                <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {workflow.title}
                </h3>
                
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                  {workflow.description}
                </p>
                
                <motion.button
                  className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors group-hover:translate-x-1 w-full"
                  whileHover={{ x: 5 }}
                >
                  <span className="text-sm">Run now</span>
                  <ChevronRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Enhanced Features Section
const FeaturesSection = () => {
  const features = [
    {
      icon: Eye,
      title: "Computer Vision AI",
      description: "Advanced visual perception that can see and understand any screen interface, just like human vision."
    },
    {
      icon: MousePointer,
      title: "Autonomous Control",
      description: "Our agents can click, drag, scroll, and navigate any application with pixel-perfect precision."
    },
    {
      icon: Keyboard,
      title: "Intelligent Input",
      description: "Smart text input and form completion that adapts to any website or application context."
    },
    {
      icon: Bot,
      title: "Self-Learning Agents",
      description: "AI agents that learn from interactions and continuously improve their performance over time."
    },
    {
      icon: Layers,
      title: "Multi-App Orchestration",
      description: "Seamlessly coordinate actions across multiple applications and platforms simultaneously."
    },
    {
      icon: Activity,
      title: "Real-Time Monitoring",
      description: "Live tracking and feedback of agent actions with detailed execution logs and analytics."
    }
  ];

  return (
    <section className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Revolutionary Computer Use Technology
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Experience the future of automation with AI agents that can see, understand, and interact with any digital interface
          </p>
        </motion.div>
        
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={staggerChildren}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="text-center group"
              variants={fadeInUp}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <motion.div 
                className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:shadow-2xl group-hover:shadow-blue-500/25 transition-all duration-300"
                whileHover={{ 
                  rotate: [0, -10, 10, -10, 0],
                  transition: { duration: 0.5 }
                }}
              >
                <feature.icon className="w-8 h-8 text-white" />
              </motion.div>
              <h3 className="text-xl font-semibold text-white mb-4 group-hover:text-blue-400 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Enhanced CTA Section
const CTASection = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-900 to-purple-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-black/20" />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-10 left-10 text-blue-400 opacity-20"
          animate={{
            y: [0, -30, 0],
            rotate: [0, 360, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Cpu className="w-20 h-20" />
        </motion.div>
        <motion.div
          className="absolute bottom-10 right-10 text-purple-400 opacity-20"
          animate={{
            y: [0, 30, 0],
            rotate: [0, -360, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        >
          <Network className="w-16 h-16" />
        </motion.div>
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <BlurText
            text="Ready to build your AI workforce?"
            delay={100}
            animateBy="words"
            direction="top"
            className="text-4xl md:text-6xl font-bold text-white mb-6"
          />
          <motion.p
            className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            See how Oven AI can transform your business.
          </motion.p>
          
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <motion.a
              href="https://app.useoven.com"
              className="inline-flex items-center space-x-3 bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Get Started for Free</span>
              <ChevronRight className="w-5 h-5" />
            </motion.a>
            
            <motion.button
              className="inline-flex items-center space-x-3 bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-gray-900 transition-colors duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Play className="w-5 h-5" />
              <span>Watch Demo</span>
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="bg-black py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-6 md:mb-0">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">Oven AI</span>
          </div>
          
          <div className="flex items-center space-x-8 text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Support</a>
            <a href="#" className="hover:text-white transition-colors">Docs</a>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-slate-800 text-center text-gray-400">
          <p>&copy; 2025 Oven AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

// Main Landing Page Component
const OvenLandingPage = () => {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <HeroSection />
      <SolutionSection />
      <AIEmployeesSection />
      <WorkflowCards />
      <AppIntegrations />
      <WhyOvenAISection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default OvenLandingPage;