import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CONTACT_EMAIL, WHATSAPP_DISPLAY } from '@/data/site';
import { useMarket } from '@/hooks/use-market';

const PrivacyPolicyPage: React.FC = () => {
  const { marketPath } = useMarket();

  return (
    <div className="min-h-screen bg-dark text-white">
      <Navbar />
      <main id="main-content" className="pt-28 pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-8">
            <Link
              to={marketPath}
              className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Back to Home
            </Link>
          </div>

          <div className="glass-card p-8 md:p-10 rounded-xl border border-white/10">
            <div className="inline-block px-3 py-1 rounded bg-blue-500/15 border border-blue-400/30 text-blue-300 text-xs font-medium uppercase tracking-wider mb-4">
              Editable Draft
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Privacy Policy
            </h1>
            <p className="text-sm text-gray-300 mb-8">
              Last updated: [Date to be confirmed by AdGet Advertising]
            </p>

            <div className="space-y-8 text-gray-200 leading-relaxed">
              <section>
                <h2 className="text-xl font-bold text-white mb-2">1. Who We Are</h2>
                <p>
                  This draft Privacy Policy describes how AdGet Advertising (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) collects and uses information submitted through this website. [Add legal entity registration details, trade license jurisdiction, and office address if applicable.]
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-2">2. Information You Provide</h2>
                <p>
                  When you submit a contact inquiry or message us directly, we may receive the name, email address, project subject, and message details you choose to share. [Specify whether analytics cookies, third-party embeds, or payment processors are active before publishing.]
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-2">3. How We Use Information</h2>
                <p>
                  [Confirm specific purposes, retention periods, and lawful bases — for example: responding to project inquiries, preparing service proposals, and delivering contracted creative work.]
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-2">4. Sharing &amp; Third-Party Services</h2>
                <p>
                  If you click external links such as WhatsApp or Behance, those platforms process data under their own privacy policies. [List any third-party tools, hosting providers, or scheduling/CRM services used by AdGet Advertising.]
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-2">5. Notice for US Visitors (Editable Draft)</h2>
                <p className="mb-3">
                  For visitors accessing our website from the United States:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-200">
                  <li>
                    <strong>Data Collected via Contact Form:</strong> When you fill out our contact form, we collect only the details you voluntarily enter: your name, email address, subject, and message description.
                  </li>
                  <li>
                    <strong>How to Request Deletion or Access:</strong> You may request that we confirm, update, or delete any personal inquiry information you submitted through the contact form by emailing{' '}
                    <a href={`mailto:${CONTACT_EMAIL}`} className="text-blue-400 hover:underline">
                      {CONTACT_EMAIL}
                    </a>{' '}
                    with the subject line &ldquo;Data Deletion Request&rdquo;.
                  </li>
                  <li>
                    <strong>State Privacy Disclosures:</strong> [Confirm applicable US state privacy disclosures, verification steps, and response timelines before publishing.]
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-2">6. Contact Us</h2>
                <p>
                  For any privacy questions or requests, please contact{' '}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="text-blue-400 hover:underline">
                    {CONTACT_EMAIL}
                  </a>{' '}
                  or reach us on WhatsApp at {WHATSAPP_DISPLAY}.
                </p>
              </section>
            </div>

            <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap gap-4 text-sm">
              <Link to="/terms" className="text-blue-400 hover:underline">
                Read Terms of Service
              </Link>
              <Link to={marketPath} className="text-gray-300 hover:text-white">
                Return to AdGet Advertising
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default PrivacyPolicyPage;
