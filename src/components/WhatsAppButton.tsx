import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppMessageUrl } from '@/data/site';
import { useI18n } from '@/i18n/useI18n';

const WhatsAppButton = () => {
  const { t } = useI18n();

  return (
    <a
      href={buildWhatsAppMessageUrl(t('messages.whatsappDefault'))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with AdGet Advertising on WhatsApp"
      className="fixed bottom-4 end-4 z-40 w-[44px] h-[44px] inline-flex items-center justify-center rounded-full bg-[#2BE38B] hover:bg-[#12B76A] active:bg-[#12B76A] text-[#04152A] shadow-[0_8px_24px_rgba(43,227,139,0.32)] transition-all duration-200 hover:scale-105"
    >
      <MessageCircle size={20} aria-hidden="true" />
    </a>
  );
};

export default WhatsAppButton;
