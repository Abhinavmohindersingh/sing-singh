import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Star } from 'lucide-react';
import MagneticButton from '../components/MagneticButton';
import PremiumNavbar from '../components/PremiumNavbar';
import PremiumFooter from '../components/PremiumFooter';
import LenisProvider from '../components/LenisProvider';

const PricingPage = () => {
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = [
    {
      name: 'Starter',
      price: { monthly: 0, annual: 0 },
      description: 'For individuals and small teams getting started.',
      features: [
        'Free credits worth $300',
        'Access to all Integrations',
        '10 Crone jobs per month',
      ],
      cta: 'Get Started Free',
      href: 'https://app.useoven.com/sign-up',
    },
    {
      name: 'Pro',
      price: { monthly: 49, annual: 470 },
      description: 'For professionals who need more power and features.',
      isPopular: true,
      features: [
        'Free credits worth $1000',
        'Access to all Integrations',
        'Cheap pricing for API calls',
        '100 Crone jobs per month',
      ],
      cta: 'Upgrade to Pro',
      href: 'https://app.useoven.com/sign-up',
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'For large organizations with custom needs.',
      features: [
        'Everything in Pro',
        'Dedicated account manager',
        'Custom integrations',
        'On-premise deployment',
        '24/7 priority support',
      ],
      cta: 'Contact Sales',
      href: 'mailto:hello@heuris.co',
    },
  ];

  return (
    <LenisProvider>
      <div className="min-h-screen bg-black text-white">
        <PremiumNavbar />
        <main className="pt-24 pb-20">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-5xl md:text-7xl font-bold text-white mb-6"
            >
              Pricing Plans
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-12"
            >
              Choose the plan that's right for you and your team.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex items-center justify-center space-x-4 mb-12"
            >
              <span className={`text-lg font-medium ${!isAnnual ? 'text-white' : 'text-gray-400'}`}>
                Monthly
              </span>
              <div
                onClick={() => setIsAnnual(!isAnnual)}
                className={`w-14 h-8 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ${
                  isAnnual ? 'bg-purple-600' : 'bg-gray-700'
                }`}
              >
                <motion.div
                  className="w-6 h-6 bg-white rounded-full"
                  layout
                  transition={{ type: 'spring', stiffness: 700, damping: 30 }}
                  initial={false}
                  animate={{ x: isAnnual ? '1.25rem' : '0rem' }}
                />
              </div>
              <span className={`text-lg font-medium ${isAnnual ? 'text-white' : 'text-gray-400'}`}>
                Annual (Save 20%)
              </span>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
              {plans.map((plan, index) => (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className="relative group h-full"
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
                  <div
                    className={`relative p-8 rounded-2xl border ${
                      plan.isPopular ? 'border-purple-500' : 'border-white/10'
                    } bg-black/40 backdrop-blur-xl shadow-2xl h-full flex flex-col`}
                  >
                    {plan.isPopular && (
                      <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2">
                        <div className="flex items-center space-x-2 px-4 py-1 bg-purple-600 text-white rounded-full text-sm font-semibold">
                          <Star className="w-4 h-4" />
                          <span>Most Popular</span>
                        </div>
                      </div>
                    )}
                    <h3 className="text-2xl font-semibold text-white mb-4">{plan.name}</h3>
                    <p className="text-gray-400 mb-6">{plan.description}</p>
                    <div className="mb-8">
                      {typeof plan.price === 'object' ? (
                        <div>
                          <div className="flex items-baseline justify-center">
                            <span className="text-4xl font-bold text-white">
                              ${isAnnual ? plan.price.annual : plan.price.monthly}
                            </span>
                            <span className="text-gray-400 ml-2">
                              {isAnnual ? '/year' : '/month'}
                            </span>
                          </div>
                          {isAnnual && plan.price.monthly > 0 && (
                            <p className="text-sm text-gray-500 mt-2">
                              (${Math.round(plan.price.annual / 12)}/month billed annually)
                            </p>
                          )}
                        </div>
                      ) : (
                        <span className="text-4xl font-bold text-white">{plan.price}</span>
                      )}
                    </div>
                    <ul className="space-y-4 text-left mb-8">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-center space-x-3">
                          <Check className="w-5 h-5 text-green-500" />
                          <span className="text-gray-300">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto">
                      <a href={plan.href} target="_blank" rel="noopener noreferrer" className="block">
                        <MagneticButton className="w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium rounded-lg hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300">
                          {plan.cta}
                        </MagneticButton>
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </main>
        <PremiumFooter />
      </div>
    </LenisProvider>
  );
};

export default PricingPage; 