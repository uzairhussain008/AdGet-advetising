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
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-medium px-4 py-3 shadow-lg shadow-emerald-950/50 transition-all duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-dark"
    >
      <MessageCircle size={20} aria-hidden="true" />
      <span className="text-sm">WhatsApp</span>
    </a>
  );
};

export default WhatsAppButton;
