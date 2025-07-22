import React from 'react';
import OvenAILogo from '../assets/OvenAI.jpeg'; 

const PremiumFooter = () => {
  return (
    <footer className="py-16 border-t border-white/10 footer-section">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-gray-900 to-black rounded-lg flex items-center justify-center">
                <img src={OvenAILogo} alt="Oven AI Logo" className="w-6 h-6" />
              </div>
              <span className="text-white font-semibold text-xl">Oven AI</span>
            </div>
            <p className="text-gray-400 text-sm">Self-Evolving AI Agents to automate any task.</p>
            <div className="mt-4 text-gray-400 text-sm space-y-1">
              <p>Heuris Tech Pty Ltd</p>
              <p>9 Horsham Place, Helensvale</p>
              <p>Queensland 4212, Australia</p>
              <p className="pt-2"><a href="mailto:Hello@heuris.co" className="hover:text-white transition">Hello@heuris.co</a></p>
            </div>
          </div>
          <div className="md:col-span-3 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-sm font-semibold text-white mb-4">Product</h3>
              <ul className="space-y-3">
                {/* <li>
                  <a href="/features" className="text-gray-400 hover:text-white text-sm transition">
                    Features
                  </a>
                </li> */}
                <li>
                  <a href="/pricing" className="text-gray-400 hover:text-white text-sm transition">
                    Pricing
                  </a>
                </li>
                {/* <li>
                  <a href="/features#integrations" className="text-gray-400 hover:text-white text-sm transition">
                    Integrations
                  </a>
                </li> */}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white mb-4">Company</h3>
              <ul className="space-y-3">
                <li>
                  <a href="/about" className="text-gray-400 hover:text-white text-sm transition">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="/blog" className="text-gray-400 hover:text-white text-sm transition">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="https://medium.com/@oven_ai" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-sm transition">
                    Medium
                  </a>
                </li>
                <li>
                  <a href="https://www.linkedin.com/company/heurislabs/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-sm transition">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="mailto:Hello@heuris.co" className="text-gray-400 hover:text-white text-sm transition">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white mb-4">Legal</h3>
              <ul className="space-y-3">
                <li>
                  <a href="/privacy" className="text-gray-400 hover:text-white text-sm transition">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="/terms" className="text-gray-400 hover:text-white text-sm transition">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/10 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Heuris Tech Pty Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default PremiumFooter; 