import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { BRAND_NAME, CONTACT_EMAIL, WHATSAPP_DISPLAY } from '@/data/site';
import { useI18n } from '@/i18n/useI18n';

const PrivacyPolicyPage: React.FC = () => {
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
                Privacy Policy
              </h1>
              <p className="text-sm text-brand-mist mb-8">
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
            </div>

            <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap gap-4 text-sm">
              <Link to="/terms/" className="text-blue-400 hover:underline">
                {t('legal.readTerms')}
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

export default PrivacyPolicyPage;
