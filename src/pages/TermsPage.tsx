import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CONTACT_EMAIL, WHATSAPP_DISPLAY } from '@/data/site';
import { useMarket } from '@/hooks/use-market';

const TermsPage: React.FC = () => {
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
              Terms of Service
            </h1>
            <p className="text-sm text-gray-300 mb-8">
              Last updated: [Date to be confirmed by AdGet Advertising]
            </p>

            <div className="space-y-8 text-gray-200 leading-relaxed">
              <section>
                <h2 className="text-xl font-bold text-white mb-2">1. Scope of Services</h2>
                <p>
                  This draft outlines the general terms under which AdGet Advertising provides creative design, social media management, branding, video editing, and web design services. Specific deliverables, timelines, and pricing are confirmed in writing for each project or monthly plan.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-2">2. Estimates, Payments &amp; Cancellations</h2>
                <p>
                  [Policy to be confirmed by AdGet — insert accepted payment methods, deposit requirements for one-time projects, monthly billing cycle rules, and cancellation/refund terms.]
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-2">3. Revisions &amp; Turnaround</h2>
                <p>
                  [Policy to be confirmed by AdGet — insert included revision rounds, client feedback response windows, and delivery schedule terms.]
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-2">4. Intellectual Property &amp; Source Files</h2>
                <p>
                  [Confirm ownership transfer upon full payment, licensing of stock fonts/assets, and portfolio display rights.]
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-2">5. Governing Law &amp; Contact</h2>
                <p>
                  [Specify applicable UAE jurisdiction.] For questions regarding these draft terms, contact{' '}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="text-blue-400 hover:underline">
                    {CONTACT_EMAIL}
                  </a>{' '}
                  or WhatsApp {WHATSAPP_DISPLAY}.
                </p>
              </section>
            </div>

            <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap gap-4 text-sm">
              <Link to="/privacy" className="text-blue-400 hover:underline">
                Read Privacy Policy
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

export default TermsPage;
