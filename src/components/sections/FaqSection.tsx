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
    <section id="faq" className="section-padding bg-dark">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-widest text-blue-400 mb-2">
            FAQ
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Answers about monthly plans, one-time projects, Meta Ads, Website SEO, and working with AdGet Advertising.
          </p>
        </div>

        <div className="max-w-3xl mx-auto glass-card rounded-xl p-6 md:p-8">
          <Accordion type="single" collapsible className="w-full">
            {faqData.map((faq) => (
              <AccordionItem key={faq.id} value={faq.id} className="border-white/10">
                <AccordionTrigger className="text-left text-base md:text-lg font-semibold text-white hover:text-blue-300 hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-300 text-sm md:text-base leading-relaxed">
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
