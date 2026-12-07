import React, { useState } from 'react';
import { Frown, Meh, MessageCircle, Smile } from 'lucide-react';
import { WHATSAPP_NUMBER } from '@/data/site';

interface PollOption {
  id: 'not-yet' | 'sometimes' | 'always';
  label: string;
  icon: React.ElementType;
}

const pollOptions: PollOption[] = [
  { id: 'not-yet', label: 'Not yet', icon: Frown },
  { id: 'sometimes', label: 'Sometimes', icon: Meh },
  { id: 'always', label: 'Always', icon: Smile },
];

const buildPollWhatsAppUrl = (answer: string): string => {
  const digits = WHATSAPP_NUMBER.replace(/[^0-9]/g, '');
  const text = `Hi AdGet Advertising, I answered "${answer}" to "Is your brand getting noticed?" and I'd like to talk about next steps.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
};

const BrandPollSection = () => {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section
      id="brand-poll"
      className="py-16 md:py-20 bg-brand-abyss relative overflow-hidden"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto glass-card rounded-2xl p-8 md:p-10 text-center border border-brand-cyan/20">
          <p className="text-sm font-medium tracking-wider text-brand-cyan mb-2">
            Quick check
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Is your brand getting noticed?
          </h2>
          <p className="text-sm md:text-base text-brand-mist mb-8">
            Pick the option that sounds closest to where your marketing is right now.
          </p>

          <div
            className="flex flex-wrap items-center justify-center gap-4"
            role="group"
            aria-label="Is your brand getting noticed?"
          >
            {pollOptions.map((option) => {
              const IconComponent = option.icon;
              const isSelected = selected === option.label;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelected(option.label)}
                  aria-pressed={isSelected}
                  className={`inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 border ${
                    isSelected
                      ? 'bg-brand-cyan text-brand-abyss border-brand-cyan shadow-[0_0_24px_rgba(63,214,255,0.38)]'
                      : 'bg-brand-navy/80 text-white border-brand-cyan/25 hover:border-brand-cyan/60 hover:bg-brand-navy'
                  }`}
                >
                  <IconComponent size={18} aria-hidden="true" />
                  <span>{option.label}</span>
                </button>
              );
            })}
          </div>

          {selected && (
            <div className="mt-7 pt-6 border-t border-brand-cyan/15 flex flex-col items-center gap-3">
              <p className="text-sm text-brand-mist">
                Selected: <span className="text-white font-semibold">{selected}</span>
              </p>
              <a
                href={buildPollWhatsAppUrl(selected)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-brand-cyan hover:bg-[#6BE2FF] text-brand-abyss font-semibold text-sm px-6 py-3 transition-all duration-200 shadow-[0_0_24px_rgba(63,214,255,0.35)]"
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>Let&apos;s fix that</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default BrandPollSection;
