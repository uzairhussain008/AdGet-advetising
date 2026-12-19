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

          <div className="glass-card p-8 md:p-10 rounded-[26px]">
            {lang !== 'en' && (
              <div className="mb-6 rounded-xl bg-brand-cyan/10 border border-brand-cyan/30 px-4 py-3 text-sm text-brand-cyan">
                {t('legal.englishOnlyNote')}
              </div>
            )}

            <div dir="ltr" className="text-left">
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
                Terms of Service
              </h1>
              <p className="text-sm text-brand-mist mb-8">
                AdGet Advertising — Service Terms
              </p>

              <div className="space-y-8 text-white/90 leading-relaxed">
                <section>
                  <h2 className="text-xl font-bold text-white mb-2">1. Scope of Services</h2>
                  <p>
                    These terms outline how AdGet Advertising provides creative design, social media management (Facebook and Instagram), branding, video editing, Website SEO, Meta Ads management, and web design services. Specific deliverables, timelines, and pricing are confirmed in writing for each project or monthly plan. Reels are edited from client-provided footage and professional shooting is not included. Paid advertising budgets are paid directly by the client to Meta. Websites, domain registration, hosting, ongoing SEO, and website maintenance or major updates are quoted separately.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-white mb-2">2. Payments &amp; Cancellations</h2>
                  <p>
                    Work starts after the 40% advance. For monthly plans, the 40% advance starts the work, the remaining balance is due on your first delivery, and from month 2 the full monthly fee is due at the start of each month. For one-time projects, 40% is payable in advance and the remaining 60% after the project is completed. All prices are in AED and exclude VAT where applicable. Monthly plans can be cancelled with 30 days&apos; written notice; the advance is non-refundable once work has started.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-white mb-2">3. Revisions &amp; Turnaround</h2>
                  <p>
                    Each deliverable includes up to 2 rounds of revisions; extra rounds are quoted separately. First drafts for posts and reels are shared within 48 working hours after we receive your brief and materials. Websites and brand identities follow the timeline confirmed in your quote.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-white mb-2">4. Intellectual Property &amp; Final Files</h2>
                  <p>
                    Final files are released after full payment. Upon full settlement, rights to the approved deliverables transfer to the client, excluding any third-party licensed stock assets or fonts that remain subject to their respective licences.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-white mb-2">5. Contact</h2>
                  <p>
                    For questions regarding these terms, contact{' '}
                    <a href={`mailto:${CONTACT_EMAIL}`} className="text-brand-cyan hover:underline">
                      {CONTACT_EMAIL}
                    </a>{' '}
                    or WhatsApp {WHATSAPP_DISPLAY}.
                  </p>
                </section>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-white/[0.08] flex flex-wrap gap-4 text-sm">
              <Link to="/privacy/" className="text-brand-cyan hover:underline">
                {t('legal.readPrivacy')}
              </Link>
              <Link to="/" className="text-[var(--text-muted)] hover:text-white transition-colors">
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
