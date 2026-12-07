import React from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_URL } from '@/data/socialLinks';

const WhatsAppButton = () => {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with AdGet Advertising on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-brand-cyan hover:bg-[#6BE2FF] text-brand-abyss font-semibold px-4 py-3 shadow-[0_8px_24px_rgba(63,214,255,0.35)] transition-all duration-200 hover:scale-105"
    >
      <MessageCircle size={18} aria-hidden="true" />
      <span className="text-sm">WhatsApp</span>
    </a>
  );
};

export default WhatsAppButton;
