import React from 'react';
import { motion } from 'framer-motion';
import { Users, Target, Heart, Linkedin, Share2 } from 'lucide-react';
import PremiumNavbar from '../components/PremiumNavbar';
import PremiumFooter from '../components/PremiumFooter';
// import LenisProvider from '../components/LenisProvider';

import PranavAvatar from '../assets/pranav.jpeg';
import AtharvaAvatar from '../assets/atharva.jpeg';
import PraneetAvatar from '../assets/praneet.jpeg';
import JasnoorAvatar from '../assets/jasnoor.jpeg';
import RachitAvatar from '../assets/rachit.jpeg';

const teamMembers = [
  { name: 'Pranav Dhoolia', role: 'CEO', description: '4 years of experience in Gen-ai, Ex Relevance', avatar: PranavAvatar, social: { linkedin: 'https://www.linkedin.com/in/pranavdhoolia/', medium: 'https://medium.com/@pranavdhoolia' } },
  { name: 'Atharva Gupta', role: 'CTO', description: 'Final year Honours student at UQ, Ex Nvidia, Airtel', avatar: AtharvaAvatar, social: { linkedin: 'https://www.linkedin.com/in/atharva-gupta-9a092b221/', medium: 'https://medium.com/@atharvagupta2003' } },
  { name: 'Praneet Dhoolia', role: 'CPO & Lead Researcher', description: '3rd year Honours student at UQ, Ex Nvidia', avatar: PraneetAvatar, social: { linkedin: 'https://www.linkedin.com/in/praneet-dhoolia/', medium: 'https://praneetdhoolia.github.io/' } },
  { name: 'Jas Matharu', role: 'CFO', description: 'Final year CompSci student at UQ, Business Owner', avatar: JasnoorAvatar, social: { linkedin: 'https://www.linkedin.com/in/jasnoor-matharu-25b5731a2/', medium: 'https://medium.com/@oven_ai' } },
  { name: 'Rachit Chaurasia', role: 'Founding Engineer', description: '2 years of experience in Gen-ai, Ex Agaile, Airtel', avatar: RachitAvatar, social: { linkedin: 'https://www.linkedin.com/in/rachitchaurasia/', medium: 'https://medium.com/@oven_ai' } },
];

const values = [
  { icon: Target, title: 'Frontier Mindset', description: 'We exist to explore what\'s possible, to push boundaries, and to build the future before it arrives.' },
  { icon: Heart, title: 'Conscious Creation', description: 'Our creations are not just tools, but extensions of life. We build with intention, ethics, and a deep respect for consciousness.' },
  { icon: Users, title: 'Radical Collaboration', description: 'The most profound breakthroughs happen at the intersection of diverse minds. We are a collective of thinkers, builders, and dreamers.' },
];

const CompanyPage = () => {
  return (
    // <LenisProvider>
      <div className="min-h-screen bg-black text-white">
        <PremiumNavbar />
        <main className="pt-24 pb-20 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-20"
            >
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">
                Engineering the Next Epoch
              </h1>
              <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto">
                We are not just building products; we are crafting the very fabric of tomorrow's reality. At Oven AI, we believe in a future where technology amplifies human potential and unlocks new dimensions of existence.
              </p>
            </motion.div>

            <motion.div 
              className="mb-24"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="relative bg-black/40 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-8 md:p-12 shadow-2xl shadow-purple-500/10">
                 <h2 className="text-4xl font-bold text-center text-white mb-8">Our Mission</h2>
                 <p className="text-xl text-center max-w-4xl mx-auto text-gray-300">
                    To build self-evolving, autonomous AI agents that can seamlessly integrate with any system, learn from their environment, and collaborate with humans to solve the world's most complex challenges. We are creating not just tools, but true digital colleagues.
                 </p>
                 <div className="absolute -inset-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur-xl opacity-20 -z-10"></div>
              </div>
            </motion.div>

            <div className="mb-24">
              <h2 className="text-4xl font-bold text-center text-white mb-12">The Architects of Tomorrow</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {teamMembers.map((member, index) => (
                  <motion.div
                    key={index}
                    className="group relative bg-white/5 border border-white/10 rounded-2xl p-6 text-center transition-all duration-300 hover:bg-white/10 hover:-translate-y-2 flex flex-col"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="relative inline-block mb-4">
                      <img src={member.avatar} alt={member.name} className="w-24 h-24 rounded-full mx-auto ring-4 ring-white/10 group-hover:ring-purple-500 transition-all duration-300"/>
                       <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-500/50 to-blue-500/50 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    <h3 className="text-xl font-bold text-white mt-4">{member.name}</h3>
                    <p className="text-purple-400 mb-3">{member.role}</p>
                    <p className="text-gray-400 text-sm flex-grow">{member.description}</p>
                    <div className="mt-4 flex justify-center space-x-3">
                      <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"><Linkedin size={16} /></a>
                      <a href={member.social.medium} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"><Share2 size={16} /></a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="mb-20">
                <h2 className="text-4xl font-bold text-center text-white mb-12">Our Core Values</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {values.map((value, index) => {
                        const Icon = value.icon;
                        return (
                            <motion.div
                                key={index}
                                className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.2 + index * 0.15 }}
                                viewport={{ once: true }}
                            >
                                <motion.div
                                    className="inline-block p-4 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full mb-6"
                                    whileHover={{ scale: 1.1, rotate: 15 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    <Icon size={32}/>
                                </motion.div>
                                <h3 className="text-2xl font-bold text-white mb-3">{value.title}</h3>
                                <p className="text-gray-400">{value.description}</p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
          </div>
        </main>
        <PremiumFooter />
      </div>
    // </LenisProvider>
  );
};

export default CompanyPage; 