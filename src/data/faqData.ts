import { CONTACT_EMAIL, WHATSAPP_DISPLAY } from '@/data/site';

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqData: FaqItem[] = [
  {
    id: 'plans-vs-one-time',
    question: 'What is the difference between monthly plans and one-time projects?',
    answer:
      'Monthly plans cover ongoing social media posts, reels, captions, scheduling, and Facebook and Instagram account management. Monthly plans: 40% advance to start, the balance on your first delivery, and from month 2 the full monthly fee at the start of each month. One-time projects are standalone deliverables such as logo design, brand identity, social media templates, reel editing, Website SEO, or website design and development.',
  },
  {
    id: 'websites',
    question: 'Do you build websites?',
    answer:
      'Yes. Website design and development is offered as a custom one-time project quoted to your scope. Websites are not included inside monthly social media plans, and domain registration, hosting, and ongoing maintenance are quoted separately.',
  },
  {
    id: 'which-ads',
    question: 'Which ads do you run?',
    answer:
      'We run Meta Ads management for Facebook and Instagram only. Google, TikTok, YouTube, and LinkedIn ads are not included.',
  },
  {
    id: 'ad-spend',
    question: 'Who pays for ad spend?',
    answer:
      'You pay the ad budget directly to Meta inside your own ad account. The ad account stays in your name, and ad spend is separate from our Meta Ads management fee.',
  },
  {
    id: 'single-service',
    question: 'Can I buy just one service?',
    answer:
      'Yes. You can book individual one-time projects such as logo design, brand identity, a social media template set, reel editing, Website SEO, or a custom website without committing to a monthly plan.',
  },
  {
    id: 'outside-uae',
    question: 'Do you work with brands outside the UAE?',
    answer: 'We work with brands in the UAE, USA and beyond.',
  },
  {
    id: 'seo-timeline',
    question: 'How long does SEO take?',
    answer:
      'Results depend on competition and market; we do not make ranking promises. Website SEO is offered as a one-time audit and on-page/technical setup project, with ongoing SEO quoted separately.',
  },
  {
    id: 'revisions',
    question: 'How many revisions are included?',
    answer: '[Policy to be confirmed by AdGet]',
  },
  {
    id: 'payment',
    question: 'What are your payment terms?',
    answer: '[Policy to be confirmed by AdGet]',
  },
  {
    id: 'turnaround',
    question: 'What is your typical turnaround time?',
    answer: '[Policy to be confirmed by AdGet]',
  },
  {
    id: 'cancellation',
    question: 'What is your cancellation notice policy?',
    answer: '[Policy to be confirmed by AdGet]',
  },
  {
    id: 'contact',
    question: 'How can I contact AdGet Advertising?',
    answer: `You can message us on WhatsApp at ${WHATSAPP_DISPLAY}, email ${CONTACT_EMAIL}, or submit the contact form on this page.`,
  },
];
