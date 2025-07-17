import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Calendar, Clock, Send, CheckCircle } from 'lucide-react';
import MagneticButton from './MagneticButton';

const CronJobScheduler = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showSelectors, setShowSelectors] = useState(false);
  const [time, setTime] = useState('09:00');
  const [date, setDate] = useState('2023-10-27');
  const [jobCreated, setJobCreated] = useState(false);

  const initialPhrase = "collect all latest ai news and give me a summary";

  useEffect(() => {
    setInput(initialPhrase);
  }, []);

  const handleSend = () => {
    if (input.trim() === '') return;

    setMessages([...messages, { type: 'user', text: input }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { type: 'bot', text: "Of course! When would you like me to schedule this?" }]);
      setShowSelectors(true);
    }, 2000);
  };
  
  const handleSchedule = () => {
    setShowSelectors(false);
    setJobCreated(true);
    setMessages(prev => [...prev, { type: 'user', text: `Schedule for ${date} at ${time}` }, {type: 'bot', text: "Done! Your cron job has been created successfully."}]);
  };


  const times = Array.from({ length: 48 }, (_, i) => {
    const hours = Math.floor(i / 2);
    const minutes = i % 2 === 0 ? '00' : '30';
    return `${String(hours).padStart(2, '0')}:${minutes}`;
  });

  return (
    <div className="bg-gray-900/50 rounded-lg p-4 font-mono text-sm text-gray-300 w-full">
      <div className="h-64 overflow-y-auto mb-4 p-2 flex flex-col space-y-4">
        <AnimatePresence>
          {messages.map((msg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex items-start gap-2 ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-xs md:max-w-md p-3 rounded-lg ${msg.type === 'user' ? 'bg-purple-600 text-white' : 'bg-white/10'}`}>
                {msg.text}
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex items-start gap-2 justify-start"
            >
              <div className="max-w-xs md:max-w-md p-3 rounded-lg bg-white/10 flex items-center">
                  <motion.span className="w-2 h-2 bg-purple-400 rounded-full mx-1" animate={{scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5]}} transition={{duration: 1, repeat: Infinity}}/>
                  <motion.span className="w-2 h-2 bg-purple-400 rounded-full mx-1" animate={{scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5]}} transition={{duration: 1, repeat: Infinity, delay: 0.2}}/>
                  <motion.span className="w-2 h-2 bg-purple-400 rounded-full mx-1" animate={{scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5]}} transition={{duration: 1, repeat: Infinity, delay: 0.4}}/>
              </div>
            </motion.div>
          )}
           {jobCreated && (
             <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex items-center gap-2 justify-center text-green-400"
            >
                <CheckCircle size={18}/>
                <span>Cron job created successfully</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {!jobCreated && (
        <AnimatePresence>
          {!showSelectors ? (
            <motion.div initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}} className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                className="flex-1 bg-black/30 border border-white/20 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Type your command..."
              />
              <MagneticButton onClick={handleSend} className="p-2.5 bg-purple-600 rounded-md">
                <Send size={18} />
              </MagneticButton>
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col sm:flex-row items-center gap-2"
            >
              <div className="relative w-full sm:w-auto">
                <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16}/>
                <select
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full sm:w-auto appearance-none bg-black/30 border border-white/20 rounded-md pl-9 pr-8 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  {times.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={16}/>
              </div>
              <div className="relative w-full sm:w-auto">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16}/>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full sm:w-auto appearance-none bg-black/30 border border-white/20 rounded-md pl-9 py-2 pr-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <MagneticButton onClick={handleSchedule} className="w-full sm:w-auto p-2.5 bg-purple-600 rounded-md flex-shrink-0">
                <Send size={18} />
              </MagneticButton>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
};

export default CronJobScheduler; 