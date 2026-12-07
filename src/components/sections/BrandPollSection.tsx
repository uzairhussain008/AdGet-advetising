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
      className="py-[56px] md:py-[88px] px-4 bg-brand-abyss relative overflow-hidden"
    >
      <div className="container mx-auto">
        <div className="max-w-[760px] mx-auto glass-card rounded-2xl p-6 text-center border border-brand-cyan/20">
          <p className="text-xs font-medium tracking-wider text-brand-cyan mb-1.5">
            Quick check
          </p>
          <h2 className="font-bold text-white mb-2">
            Is your brand getting noticed?
          </h2>
          <p className="text-sm text-brand-mist mb-5">
            Pick the option that sounds closest to where your marketing is right now.
          </p>

          <div
            className="flex flex-wrap items-center justify-center gap-3"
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
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 border ${
                    isSelected
                      ? 'bg-brand-navy border-[#2BE38B] text-white shadow-[0_0_20px_rgba(43,227,139,0.24)]'
                      : 'bg-brand-navy/80 text-white border-brand-cyan/25 hover:border-[#2BE38B]/60 hover:bg-brand-navy'
                  }`}
                >
                  <IconComponent
                    size={19}
                    aria-hidden="true"
                    className={
                      isSelected
                        ? 'fill-[#2BE38B] text-[#04152A]'
                        : 'text-[#2BE38B]/60 fill-transparent'
                    }
                  />
                  <span>{option.label}</span>
                </button>
              );
            })}
          </div>

          {selected && (
            <div className="mt-5 pt-4 border-t border-brand-cyan/15 flex flex-col sm:flex-row items-center justify-center gap-3">
              <p className="text-sm text-brand-mist">
                Selected: <span className="text-white font-semibold">{selected}</span>
              </p>
              <a
                href={buildPollWhatsAppUrl(selected)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#2BE38B] hover:bg-[#12B76A] active:bg-[#12B76A] text-[#04152A] font-semibold text-sm px-5 py-2.5 transition-colors"
              >
                <MessageCircle size={15} aria-hidden="true" />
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
