import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { faqData } from '@/data/faqData';
import { CONTACT_EMAIL, WHATSAPP_DISPLAY } from '@/data/site';
import { useI18n } from '@/i18n/useI18n';

const FaqDecoration = lazy(() => import('./FaqDecoration'));

const FaqSection = () => {
  const { t } = useI18n();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [showDecoration, setShowDecoration] = useState(false);

  useEffect(() => {
    const update = () => {
      if (window.innerWidth >= 1100) {
        setShowDecoration(true);
      }
    };
    update();
    window.addEventListener('resize', update, { passive: true });
    return () => window.removeEventListener('resize', update);
  }, []);

  return (
    <section
      id="faq"
      className="section-padding bg-brand-navy/60 border-y border-brand-cyan/10 overflow-visible"
    >
      <div ref={wrapperRef} className="relative w-full overflow-visible">
        {showDecoration && (
          <Suspense fallback={null}>
            <FaqDecoration wrapperRef={wrapperRef} />
          </Suspense>
        )}

        <div className="container mx-auto px-4 relative z-10 overflow-visible">
          <div className="text-center mb-9">
            <p className="text-sm font-medium tracking-wider text-brand-cyan mb-2">
              {t('faq.eyebrow')}
            </p>
            <h2 className="font-bold mb-3 text-white">
              {t('faq.titleStart')}{' '}
              <span className="text-gradient">{t('faq.titleAccent')}</span>
            </h2>
            <p className="text-[var(--text-muted)] max-w-xl mx-auto text-base">
              {t('faq.subtitle')}
            </p>
          </div>

          <div className="max-w-[760px] mx-auto glass-card rounded-2xl p-5 md:p-6">
            <Accordion type="single" collapsible className="w-full">
              {faqData.map((faq) => (
                <AccordionItem key={faq.id} value={faq.id} className="border-brand-cyan/15">
                  <AccordionTrigger className="py-3.5 text-start text-[15px] font-semibold text-white hover:text-brand-cyan hover:no-underline">
                    {t(`faq.items.${faq.id}.q`)}
                  </AccordionTrigger>
                  <AccordionContent className="pb-3.5 text-[var(--text-muted)] text-[15px] leading-relaxed">
                    {t(`faq.items.${faq.id}.a`, {
                      whatsapp: WHATSAPP_DISPLAY,
                      email: CONTACT_EMAIL,
                    })}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
