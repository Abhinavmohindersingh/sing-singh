import React from 'react';
import PageLayout from '../components/PageLayout';
import { motion } from 'framer-motion';

const PrivacyPolicyPage = () => {
  return (
    <PageLayout>
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-left"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Privacy Policy</h1>
          <p className="text-gray-400 mb-10">Last Updated: July 19, 2024</p>

          <div className="prose prose-invert prose-lg max-w-none text-gray-300">
            <h2 className="text-white">Introduction</h2>
            <p>We at Heuris Tech Pty Ltd (“Oven AI,” “we,” or “us”) are strongly committed to respecting your privacy and keeping secure any information you share with us. This privacy policy (“Privacy Policy”) explains how we collect, use, disclose, and process your personal data when you use Oven AI's software, platform, APIs, Documentation, and related tools, including our website and all related software made available by Oven AI to build, deploy, host, and manage software projects (“Service”). It also tells you how you can access and update your personal information and describes the data protection rights that may be available under your country's or state's laws.</p>
            
            <h2 className="text-white">1. Personal data we collect</h2>
            <p>We collect personal data you provide to us directly, such as account and payment information, as well as data we receive automatically from your use of the Service, like device and log information. We do not knowingly collect sensitive personal information or data from children under 18.</p>

            <h2 className="text-white">2. How we use personal data</h2>
            <p>We use your data to provide, maintain, and improve the Service, manage your account, communicate with you, and ensure security. We do not use your Inputs or Suggestions to train our models unless you explicitly consent or report them to us for review.</p>

            <h2 className="text-white">3. How we share personal data</h2>
            <p>Your data may be shared with service providers, for business transfers, to comply with legal obligations, with our affiliates, and with your consent. We do not sell your personal data.</p>

            <h2 className="text-white">4. Retention</h2>
            <p>We retain your personal data only for as long as necessary to operate the Service and for legitimate business and legal needs.</p>
            
            <h2 className="text-white">5. Security</h2>
            <p>We implement commercially reasonable security measures to protect your data, but no system is completely secure.</p>

            <h2 className="text-white">6. Your rights and choices</h2>
            <p>Depending on your location, you may have rights to access, delete, correct, or transfer your personal data. You can exercise these rights by contacting us at Hello@heuris.co. We do not use your data for targeted advertising.</p>

            <h2 className="text-white">7. Jurisdiction-Specific Disclosures</h2>
            <p>Our data processing is based on contractual necessity, legitimate interests, and, where applicable, your consent. We provide detailed disclosures in line with various jurisdictional requirements.</p>

            <h2 className="text-white">8. Privacy policy changes</h2>
            <p>We may update this policy from time to time. We will notify you of any material changes by updating the date at the top of this page.</p>
            
            <h2 className="text-white">9. Contacting us</h2>
            <p>If you have any questions about this Privacy Policy, please contact us at Hello@heuris.co.</p>
          </div>
        </motion.div>
      </div>
    </PageLayout>
  );
};

export default PrivacyPolicyPage; 