export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqData: FaqItem[] = [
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
