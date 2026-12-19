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

          <div className="glass-card p-8 md:p-10 rounded-[26px]">
            {lang !== 'en' && (
              <div className="mb-6 rounded-xl bg-brand-cyan/10 border border-brand-cyan/30 px-4 py-3 text-sm text-brand-cyan">
                {t('legal.englishOnlyNote')}
              </div>
            )}

            <div dir="ltr" className="text-left">
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
                Privacy Policy
              </h1>
              <p className="text-sm text-brand-mist mb-8">
                AdGet Advertising — Privacy Notice
              </p>

              <div className="space-y-8 text-white/90 leading-relaxed">
                <section>
                  <h2 className="text-xl font-bold text-white mb-2">1. Who We Are</h2>
                  <p>
                    This Privacy Policy describes how AdGet Advertising (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) collects and uses information submitted through this website.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-white mb-2">2. Information You Provide</h2>
                  <p>
                    When you submit a contact inquiry, request a quote, or message us directly, we receive the name, brand details, email address, project subject, and message details you choose to share.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-white mb-2">3. How We Use Information</h2>
                  <p>
                    We use the information you provide solely to respond to project inquiries, prepare service quotes, communicate about your project, and deliver contracted creative and marketing work. We keep inquiry details only as long as needed to support your request or ongoing client relationship.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-white mb-2">4. Sharing &amp; Third-Party Services</h2>
                  <p>
                    We do not sell your personal information. If you click external links such as WhatsApp or Behance, those platforms process data under their own privacy policies.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-white mb-2">5. Notice for US Visitors</h2>
                  <p className="mb-3">
                    For visitors accessing our website from the United States:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-white/90">
                    <li>
                      <strong>Data Collected via Contact Form:</strong> When you fill out our contact form, we collect only the details you voluntarily enter: your name, email address, subject, and message description.
                    </li>
                    <li>
                      <strong>How to Request Deletion or Access:</strong> You may request that we confirm, update, or delete any personal inquiry information you submitted through the contact form by emailing{' '}
                      <a href={`mailto:${CONTACT_EMAIL}`} className="text-brand-cyan hover:underline">
                        {CONTACT_EMAIL}
                      </a>{' '}
                      with the subject line &ldquo;Data Deletion Request&rdquo;.
                    </li>
                    <li>
                      <strong>No Sale of Personal Data:</strong> We do not sell or share personal inquiry details for cross-context behavioural advertising.
                    </li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-white mb-2">6. Contact Us</h2>
                  <p>
                    For any privacy questions or requests, please contact{' '}
                    <a href={`mailto:${CONTACT_EMAIL}`} className="text-brand-cyan hover:underline">
                      {CONTACT_EMAIL}
                    </a>{' '}
                    or reach us on WhatsApp at {WHATSAPP_DISPLAY}.
                  </p>
                </section>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-white/[0.08] flex flex-wrap gap-4 text-sm">
              <Link to="/terms/" className="text-brand-cyan hover:underline">
                {t('legal.readTerms')}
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

export default PrivacyPolicyPage;
