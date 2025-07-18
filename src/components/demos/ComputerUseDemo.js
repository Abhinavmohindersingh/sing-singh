import React from 'react';
import { motion } from 'framer-motion';
import { Minimize2, Maximize2, X, Wifi, Battery } from 'lucide-react';
import ComputerUseVideo from '../../assets/computer-use-demo.mp4';

const ComputerUseDemo = () => {
  const [time, setTime] = React.useState('');

  React.useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div 
      className="bg-black/50 backdrop-blur-2xl border border-white/10 rounded-2xl p-4 shadow-2xl w-full h-full flex flex-col"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-between text-gray-400 text-xs px-2 mb-2">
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
      
      <div className="flex-grow bg-black/30 rounded-lg p-1 border border-white/10">
        <div className="bg-[#1e1e1e] rounded-md h-full flex flex-col">
          <div className="flex items-center justify-between px-3 py-1.5 border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-red-500 rounded-full"></span>
              <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
              <span className="w-3 h-3 bg-green-500 rounded-full"></span>
            </div>
            <span className="text-xs text-gray-300">/bin/bash - Agent Activity</span>
            <div className="flex items-center gap-2 text-gray-400">
              <Minimize2 size={14} />
              <Maximize2 size={14} />
              <X size={14} />
            </div>
          </div>
          <div className="flex-grow p-2 overflow-hidden">
            <video
              src={ComputerUseVideo}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover rounded"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ComputerUseDemo; 