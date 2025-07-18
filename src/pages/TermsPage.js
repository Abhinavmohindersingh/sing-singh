import React from 'react';
import PageLayout from '../components/PageLayout';
import { motion } from 'framer-motion';

const TermsPage = () => {
  return (
    <PageLayout>
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-left"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Terms of Service</h1>
          <p className="text-gray-400 mb-10">Last Updated: July 19, 2024</p>

          <div className="prose prose-invert prose-lg max-w-none text-gray-300">
            <p>Welcome, and thank you for your interest in Heuris Tech Pty Ltd (“Oven AI,” “we,” or “us”), makers of the Oven AI software platform. These Terms of Service (“Terms”) govern your access to and use of Oven AI's software, platform, APIs, Documentation, and related tools, including our website and all related software made available by Oven AI to build, deploy, host, and manage software projects (collectively, the “Service”). By using the Service, you agree to these Terms.</p>
            <p>Please also read our Privacy Policy⁠, which explains how we collect, use, disclose, and process personal data.</p>
            <p>If you are using the Service as part of your work for a company or organization that has a Master Services Agreement (“MSA”) with Oven AI, your use of the Service is governed by that MSA.</p>
            <p>If you are entering into these Terms on behalf of an entity, you represent that you have the legal authority to bind that entity.</p>

            <h2 className="text-white">1. Access and Use</h2>
            <h3 className="text-white">1.1. Provision of Access</h3>
            <p>Oven AI is an applied research company working on automating coding and other digital tasks. The Service offers a suite of tools driven by machine learning to help users automate workflows more easily and efficiently and can provide suggested actions, code, outputs or other functions. Subject to your compliance with these Terms, Oven AI grants you a limited right to access and use the Service.</p>
            
            <h3 className="text-white">1.2. Content</h3>
            <p>You may provide inputs to the Service (“Inputs”) and receive code, outputs, or other functions based on the Inputs provided by you (collectively, “Suggestions”) (Inputs and Suggestions are collectively “Content”). We may use Content to provide the Service, comply with applicable law, enforce our terms and policies, and keep the Service safe. By submitting Inputs to the Service, you represent and warrant that you have all rights, licenses, and permissions that are necessary for us to process the Inputs under these Terms and to provide the Service to you.</p>

            <h3 className="text-white">1.3. Model Training</h3>
            <p>OVEN AI WILL NOT USE CONTENT TO TRAIN, OR ALLOW ANY THIRD PARTY TO TRAIN, ANY AI MODELS, UNLESS YOU’VE EXPLICITLY AGREED TO THE USE OF CONTENT FOR TRAINING. You can find instructions in the Service for how to manage your preferences regarding the use of Inputs and Suggestions for training.</p>

            <h3 className="text-white">1.4. Limitations for Suggestions</h3>
            <p>You acknowledge that Suggestions are generated automatically by machine learning technology and may be similar to or the same as Suggestions provided to other customers, and no rights to any Suggestions generated, provided, or returned by the Service for or to other customers are granted to you under these Terms. Further, you acknowledge that there are numerous limitations that apply with respect to Suggestions provided by large language and other AI models (each an “AI Model”), including that (i) Suggestions may contain errors or misleading information, (ii) AI Models are based on predefined rules and algorithms that lack the ability to think creatively and come up with new ideas and can result in repetitive or formulaic content, (iii) AI Models can struggle with understanding the nuances of language, including slang, idioms, and cultural references, (iv) AI Models can struggle with complex tasks that require reasoning, judgment and decision-making, and (v) data used to train AI models may be of poor quality or biased. You agree that you are responsible for evaluating, and bearing all risks associated with, the use of any Suggestions, including any reliance on the accuracy, completeness, or usefulness of Suggestions.</p>

            <h3 className="text-white">1.5. Use Restrictions</h3>
            <p>Except and solely to the extent such a restriction is impermissible under applicable law, you may not: (i) reverse engineer, disassemble, decompile, decode, or otherwise attempt to derive or gain access to the source code, object code or underlying structure of the Service; (ii) reproduce, modify, translate, or create derivative works of the Service; (iii) rent, lease, lend, or sell the Service; (iv) remove any proprietary notices from the Service; (v) use the Service or any Suggestions to develop or train a model that is competitive with the Service, or engage in model extraction or theft attacks; (vi) probe, scan or attempt to penetrate the Service; (vii) provide to any third party the results of any benchmark tests of the Service, unless you include all necessary information for others to replicate the tests; (viii) harvest, scrape, or extract data from the Service; (ix) use the Service in any manner that infringes, misappropriates, or otherwise violates any third party’s intellectual or other rights, or that violates any applicable laws or regulations; (x) send or otherwise provide to Oven AI data or information that is subject to specific protections under applicable laws beyond any requirements that apply to "personal information" or "personal data" generally, such as for illustrative purposes, information that is regulated by the Health Insurance Portability and Accountability Act, the Payment Card Industry Data Security Standard, the Gramm-Leach-Bliley Act, and other U.S. federal, state or foreign laws applying specific security standards; or (xi) knowingly permit any third party to do any of the foregoing. You will promptly notify Oven AI of any unauthorized use that comes to your attention and provide reasonable cooperation to prevent and terminate such use to the extent it is within your control.</p>
            
            <h2 className="text-white">2. Eligibility</h2>
            <p>You must be at least the age of majority in your jurisdiction (e.g., 18 years old in Australia) or 18 years old, whichever is higher, to use the Service...</p>
            
            <h2 className="text-white">3. Account Registration and Access</h2>
            <p>If you believe that your account is no longer secure, you must immediately notify us at Hello@heuris.co.</p>
            
            <h2 className="text-white">4. Payment Terms</h2>
            <h3 className="text-white">4.1. Paid Services</h3>
            <p>Certain features of the Service may require you to pay fees. Before you pay any fees, you will have an opportunity to review and accept the fees that you will be charged. Unless otherwise specifically provided for in these Terms, all fees are in Australian Dollars (AUD) and are non-refundable, except as required by law.</p>
            <h3 className="text-white">4.2. Pricing</h3>
            <p>Oven AI reserves the right to determine pricing for the Service. Oven AI will make reasonable efforts to keep pricing information published on the Service up to date. We encourage you to check our pricing page periodically for current pricing information. Oven AI may change the fees for any feature of the Service, including additional fees or charges, if Oven AI gives you advance notice of changes before they apply through the Service user interface, a pop-up notice, email, or through other reasonable means. Your continued use of the Service after the price change becomes effective constitutes your agreement to pay the changed amount. You will be responsible for all taxes associated with the Service, other than taxes based on Oven AI’s net income.</p>
            <h3 className="text-white">4.3. Payment Processing</h3>
            <p>To facilitate payment for the Service via bank account, credit card, or debit card, we use Stripe, Inc. and its affiliates (“Stripe”), a third-party payment processor. These payment processing services are provided by Stripe and are subject to the Stripe terms and conditions and other policies available at https://stripe.com/legal and Stripe’s Global Privacy Policy available at: https://stripe.com/privacy (collectively, the "Stripe Agreements"). By agreeing to these Terms, users that use the payment functions of the Service also agree to be bound by the Stripe Agreements, as the same may be modified by Stripe from time to time. You hereby authorize Stripe to store and continue billing your specified payment method even after such payment method has expired, to avoid interruptions in payment for your use of the Service. Please contact Stripe for more information. Oven AI assumes no liability or responsibility for any payments you make through the Service.</p>

            <h2 className="text-white">5. Ownership and Licenses</h2>
            <h3 className="text-white">5.1. Service</h3>
            <p>Oven AI and its licensors shall own and retain all right, title and interest in and to the Service, all improvements, enhancements or modifications thereto, and all intellectual property rights associated with the foregoing. There are no implied licenses in these Terms and Oven AI reserves all rights to the Service not granted in these Terms.</p>
            <h3 className="text-white">5.2. Feedback</h3>
            <p>We appreciate the thoughts and comments from our users. If you choose to provide input and suggestions regarding existing functionalities, problems with or proposed modifications or improvements to the Service (“Feedback”), then you grant Oven AI the right to exploit the Feedback without restriction or compensation to you.</p>
            <h3 className="text-white">5.3. Content</h3>
            <p>You retain all of your right, title, and interest that you have in Inputs, and Oven AI hereby assigns to you all of our right, title, and interest if any in and to any Suggestions.</p>
            <h3 className="text-white">5.4. Usage Data</h3>
            <p>Oven AI may: (i) collect, analyze, and otherwise process Usage Data internally for its business purposes, including for security and analytics, to enhance the Service, and for other development and corrective purposes; and (ii) disclose Usage Data to third parties only in an aggregated and/or de-identified form and in a manner that does not identify you. “Usage Data” means technical logs, data, and learnings about Customer’s use of and interactions with the Service, but excludes Content.</p>

            <h2 className="text-white">9. Termination</h2>
            <p>...If you believe we have suspended or terminated your account in error, you can file an appeal with us by contacting Hello@heuris.co.</p>

            <h2 className="text-white">11. Copyright complaints</h2>
            <p>If you believe that your intellectual property rights have been infringed, please send notice to Hello@heuris.co...</p>

            <h2 className="text-white">16. Dispute Resolution</h2>
            <h3 className="text-white">16.3. Pre-Arbitration Dispute Resolution</h3>
            <p>Oven AI is always interested in resolving disputes amicably and efficiently, and most customer concerns can be resolved quickly and to the customer’s satisfaction by emailing Hello@heuris.co. If such efforts prove unsuccessful, a party who intends to seek arbitration must first send to the other, by certified mail, a written Notice of Dispute (“Notice”) to Heuris Tech Pty Ltd, 9 Horsham Place, Helensvale, Queensland 4212, Australia, with an electronic copy additionally sent to Hello@heuris.co.</p>

            <h2 className="text-white">17. Miscellaneous</h2>
            <h3 className="text-white">17.2. Governing Law</h3>
            <p>The laws of Queensland, Australia will govern these Terms except for its conflicts of laws principles. Except as provided in the Dispute Resolution section above, all claims arising out of or relating to these Terms will be brought exclusively in the courts of Queensland, Australia.</p>
            <h3 className="text-white">17.4. Contact Information</h3>
            <p>You may contact us by sending correspondence to Heuris Tech Pty Ltd, 9 Horsham Place, Helensvale, Queensland 4212, Australia, or by emailing us at Hello@heuris.co.</p>
          </div>
        </motion.div>
      </div>
    </PageLayout>
  );
};

export default TermsPage; 