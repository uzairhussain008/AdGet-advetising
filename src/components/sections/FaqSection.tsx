import React, { useEffect, useRef } from 'react';
import { Clock, CreditCard, MessageCircle, RefreshCw, Shield } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { faqData } from '@/data/faqData';
import { CONTACT_EMAIL, WHATSAPP_DISPLAY } from '@/data/site';
import { useI18n } from '@/i18n/useI18n';

interface FaqFloatSpec {
  id: string;
  sizePx: number;
  positionStyle: React.CSSProperties;
  rotate: string;
  amplitude: string;
  duration: string;
  delay: string;
  parallaxFactor: number;
  renderIcon: () => React.ReactNode;
}

const faqFloats: FaqFloatSpec[] = [
  {
    id: 'faq-float-question',
    sizePx: 72,
    positionStyle: { top: '18%', left: '6%' },
    rotate: '-5deg',
    amplitude: '8px',
    duration: '7.4s',
    delay: '0s',
    parallaxFactor: 0.75,
    renderIcon: () => (
      <svg
        width="34"
        height="34"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-[#2BE38B]"
        aria-hidden="true"
      >
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
        <path d="M12 17h.01" />
      </svg>
    ),
  },
  {
    id: 'faq-float-revisions',
    sizePx: 56,
    positionStyle: { top: '46%', left: 'min(12%, calc(50% - 448px))' },
    rotate: '4deg',
    amplitude: '10px',
    duration: '8.6s',
    delay: '-2.3s',
    parallaxFactor: 1.0,
    renderIcon: () => (
      <RefreshCw size={24} strokeWidth={2} className="text-[#2BE38B]" aria-hidden="true" />
    ),
  },
  {
    id: 'faq-float-policy',
    sizePx: 56,
    positionStyle: { top: '74%', left: '4%' },
    rotate: '-3deg',
    amplitude: '7px',
    duration: '6.4s',
    delay: '-4.1s',
    parallaxFactor: 0.6,
    renderIcon: () => (
      <Shield size={24} strokeWidth={2} className="text-[#2BE38B]" aria-hidden="true" />
    ),
  },
  {
    id: 'faq-float-turnaround',
    sizePx: 56,
    positionStyle: { top: '10%', right: '5%' },
    rotate: '5deg',
    amplitude: '9px',
    duration: '6.8s',
    delay: '-1.4s',
    parallaxFactor: -0.7,
    renderIcon: () => (
      <Clock size={24} strokeWidth={2} className="text-[#2BE38B]" aria-hidden="true" />
    ),
  },
  {
    id: 'faq-float-payment',
    sizePx: 56,
    positionStyle: { top: '40%', right: 'min(11%, calc(50% - 448px))' },
    rotate: '-4deg',
    amplitude: '6px',
    duration: '8.9s',
    delay: '-3.2s',
    parallaxFactor: -1.0,
    renderIcon: () => (
      <CreditCard size={24} strokeWidth={2} className="text-[#2BE38B]" aria-hidden="true" />
    ),
  },
  {
    id: 'faq-float-support',
    sizePx: 56,
    positionStyle: { top: '68%', right: '3%' },
    rotate: '3deg',
    amplitude: '8px',
    duration: '6.1s',
    delay: '-0.8s',
    parallaxFactor: -0.65,
    renderIcon: () => (
      <MessageCircle size={24} strokeWidth={2} className="text-[#2BE38B]" aria-hidden="true" />
    ),
  },
];

const FaqSection = () => {
  const { t } = useI18n();
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wrapper = wrapperRef.current;
    if (!wrapper || prefersReducedMotion) return;

    const handlePointerMove = (e: MouseEvent) => {
      if (window.innerWidth < 1100) return;
      const rect = wrapper.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      const maxShift = 8;
      wrapper.style.setProperty('--faq-parallax-x', `${(nx * maxShift).toFixed(2)}px`);
      wrapper.style.setProperty('--faq-parallax-y', `${(ny * maxShift).toFixed(2)}px`);
    };

    const handlePointerLeave = () => {
      wrapper.style.setProperty('--faq-parallax-x', '0px');
      wrapper.style.setProperty('--faq-parallax-y', '0px');
    };

    wrapper.addEventListener('mousemove', handlePointerMove, { passive: true });
    wrapper.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      wrapper.removeEventListener('mousemove', handlePointerMove);
      wrapper.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, []);

  return (
    <section
      id="faq"
      className="section-padding bg-brand-navy/60 border-y border-brand-cyan/10 overflow-visible"
    >
      <div ref={wrapperRef} className="relative w-full overflow-visible">
        {faqFloats.map((item) => (
          <div
            key={item.id}
            className="faq-float"
            aria-hidden="true"
            style={
              {
                ...item.positionStyle,
                width: `${item.sizePx}px`,
                height: `${item.sizePx}px`,
                '--faq-rotate': item.rotate,
                '--faq-amp': item.amplitude,
                animationDuration: item.duration,
                animationDelay: item.delay,
                translate: `calc(var(--faq-parallax-x, 0px) * ${item.parallaxFactor}) calc(var(--faq-parallax-y, 0px) * ${Math.abs(
                  item.parallaxFactor
                )})`,
              } as React.CSSProperties
            }
          >
            {item.renderIcon()}
          </div>
        ))}

        <div className="container mx-auto px-4 relative z-10 overflow-visible">
          <div className="text-center mb-9">
            <p className="text-sm font-medium tracking-wider text-brand-cyan mb-2">
              {t('faq.eyebrow')}
            </p>
            <h2 className="font-bold mb-3 text-white">
              {t('faq.titleStart')}{' '}
              <span className="text-gradient">{t('faq.titleAccent')}</span>
            </h2>
            <p className="text-brand-mist max-w-xl mx-auto text-base">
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
                  <AccordionContent className="pb-3.5 text-brand-mist text-[15px] leading-relaxed">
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
