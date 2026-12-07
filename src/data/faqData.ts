import { CONTACT_EMAIL, WHATSAPP_DISPLAY } from '@/data/site';

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqData: FaqItem[] = [
  {
    id: 'revisions',
    question: 'How many revisions are included in each project?',
    answer: '[Policy to be confirmed by AdGet]',
  },
  {
    id: 'turnaround',
    question: 'What is your typical turnaround time?',
    answer: '[Policy to be confirmed by AdGet]',
  },
  {
    id: 'payment',
    question: 'How do payment and monthly packages work?',
    answer: '[Policy to be confirmed by AdGet]',
  },
  {
    id: 'files',
    question: 'What file formats and source files will I receive?',
    answer:
      'Deliverables include ready-to-publish exports alongside editable source files as agreed in your project scope.',
  },
  {
    id: 'languages',
    question: 'Which languages do you design campaigns in?',
    answer:
      'We produce campaigns in English and Arabic and adapt layouts for regional audiences upon request.',
  },
  {
    id: 'contact',
    question: 'How can I contact your team to get started?',
    answer: `You can message us on WhatsApp at ${WHATSAPP_DISPLAY}, email ${CONTACT_EMAIL}, or submit the contact form below.`,
  },
];
