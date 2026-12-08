import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { BRAND_NAME, CONTACT_EMAIL, WHATSAPP_DISPLAY } from '@/data/site';
import { useI18n } from '@/i18n/useI18n';

const TermsPage: React.FC = () => {
  const { t, lang } = useI18n();

  return (
    <div className="min-h-screen bg-brand-abyss text-white">
      <Navbar />
      <main id="main-content" className="pt-12 pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-brand-cyan hover:text-white transition-colors"
            >
              <ArrowLeft size={16} className="rtl:rotate-180" aria-hidden="true" />
              <span>{t('legal.backHome')}</span>
            </Link>
          </div>

          <div className="glass-card p-8 md:p-10 rounded-2xl border border-brand-cyan/20">
            {lang !== 'en' && (
              <div className="mb-6 rounded-xl bg-brand-cyan/10 border border-brand-cyan/30 px-4 py-3 text-sm text-brand-cyan">
                {t('legal.englishOnlyNote')}
              </div>
            )}

            <div dir="ltr" className="text-left">
              <div className="inline-block px-3 py-1 rounded-full bg-brand-cyan/15 border border-brand-cyan/35 text-brand-cyan text-xs font-medium mb-4">
                Editable draft
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
                Terms of Service
              </h1>
              <p className="text-sm text-brand-mist mb-8">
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
                    [Specify applicable governing law and jurisdiction.] For questions regarding these draft terms, contact{' '}
                    <a href={`mailto:${CONTACT_EMAIL}`} className="text-blue-400 hover:underline">
                      {CONTACT_EMAIL}
                    </a>{' '}
                    or WhatsApp {WHATSAPP_DISPLAY}.
                  </p>
                </section>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap gap-4 text-sm">
              <Link to="/privacy/" className="text-blue-400 hover:underline">
                {t('legal.readPrivacy')}
              </Link>
              <Link to="/" className="text-gray-300 hover:text-white">
                {t('legal.returnBrand', { brand: BRAND_NAME })}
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
