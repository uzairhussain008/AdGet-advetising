import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    id: 'revisions',
    question: 'How many revisions are included in each project?',
    answer:
      'Every package includes unlimited reasonable revisions on active deliverables until you approve the final look. You can leave time-stamped comments or design notes directly through our client portal or WhatsApp.',
  },
  {
    id: 'turnaround',
    question: 'What is your typical turnaround time?',
    answer:
      'You receive your first draft within 48 hours for social media graphics, branding concepts, and short-form video edits. Larger website builds and full campaign rollouts follow clear milestone dates agreed upfront.',
  },
  {
    id: 'payment',
    question: 'How do payment and monthly packages work?',
    answer:
      'Monthly retainers can be customized in real time using our Packages section and billed monthly via card, bank transfer, or invoice with no long-term lock-in. One-off branding or web projects follow a simple 50% kickoff and 50% final delivery split.',
  },
  {
    id: 'files',
    question: 'What file formats and source files will I receive?',
    answer:
      'You receive web- and print-ready exports (PNG, JPG, PDF, MP4) alongside editable source files (AI, PSD, Figma, or Premiere project files depending on the deliverable) once approved.',
  },
  {
    id: 'languages',
    question: 'Which languages do you design campaigns in?',
    answer:
      'Our creative team produces campaigns in English and Arabic—including right-to-left typography and localized social copy—and can adapt layouts for bilingual or regional markets upon request.',
  },
  {
    id: 'contact',
    question: 'How can I contact your team to get started?',
    answer:
      'You can message us instantly on WhatsApp using the chat button, email adget.advertising@gmail.com, or submit the contact form below. Most inquiries receive a response within a few hours.',
  },
];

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
            Quick answers about revisions, turnaround times, billing, deliverables, languages, and how to reach us.
          </p>
        </div>

        <div className="max-w-3xl mx-auto glass-card rounded-xl p-6 md:p-8">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq) => (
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
