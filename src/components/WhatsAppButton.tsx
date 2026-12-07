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
      className="fixed bottom-4 right-4 z-40 w-[44px] h-[44px] inline-flex items-center justify-center rounded-full bg-[#2BE38B] hover:bg-[#12B76A] active:bg-[#12B76A] text-[#04152A] shadow-[0_8px_24px_rgba(43,227,139,0.32)] transition-all duration-200 hover:scale-105"
    >
      <MessageCircle size={20} aria-hidden="true" />
    </a>
  );
};

export default WhatsAppButton;
