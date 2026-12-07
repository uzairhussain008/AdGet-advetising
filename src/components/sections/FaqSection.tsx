import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { faqData } from '@/data/faqData';

const FaqSection = () => {
  return (
    <section id="faq" className="section-padding bg-brand-navy/60 border-y border-brand-cyan/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-9">
          <p className="text-sm font-medium tracking-wider text-brand-cyan mb-2">
            FAQ
          </p>
          <h2 className="font-bold mb-3 text-white">
            Frequently asked <span className="text-gradient">questions</span>
          </h2>
          <p className="text-brand-mist max-w-xl mx-auto text-base">
            Answers about monthly plans, one-time projects, Meta Ads, Website SEO, and working with AdGet Advertising.
          </p>
        </div>

        <div className="max-w-[760px] mx-auto glass-card rounded-2xl p-5 md:p-6">
          <Accordion type="single" collapsible className="w-full">
            {faqData.map((faq) => (
              <AccordionItem key={faq.id} value={faq.id} className="border-brand-cyan/15">
                <AccordionTrigger className="py-3.5 text-left text-[15px] font-semibold text-white hover:text-brand-cyan hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-3.5 text-brand-mist text-[15px] leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
