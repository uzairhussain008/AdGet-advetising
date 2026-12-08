import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '@/data/site';

interface PollOption {
  id: 'not-yet' | 'sometimes' | 'always';
  label: string;
}

const pollOptions: PollOption[] = [
  { id: 'not-yet', label: 'Not yet' },
  { id: 'sometimes', label: 'Sometimes' },
  { id: 'always', label: 'Always' },
];

const PollFaceIcon: React.FC<{ id: PollOption['id']; selected: boolean }> = ({ id, selected }) => {
  const outerFill = selected ? '#2BE38B' : 'none';
  const outerStroke = '#2BE38B';
  const featureStroke = selected ? '#04152A' : '#2BE38B';

  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={selected ? 'shrink-0' : 'shrink-0 opacity-60'}
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        fill={outerFill}
        stroke={outerStroke}
        strokeWidth="2"
      />
      <circle cx="9" cy="9.5" r="1.2" fill={featureStroke} />
      <circle cx="15" cy="9.5" r="1.2" fill={featureStroke} />
      {id === 'not-yet' && (
        <path
          d="M8.5 16c1-1.3 2.2-1.8 3.5-1.8s2.5.5 3.5 1.8"
          stroke={featureStroke}
          strokeWidth="2"
          strokeLinecap="round"
        />
      )}
      {id === 'sometimes' && (
        <line
          x1="8.5"
          y1="15"
          x2="15.5"
          y2="15"
          stroke={featureStroke}
          strokeWidth="2"
          strokeLinecap="round"
        />
      )}
      {id === 'always' && (
        <path
          d="M8.5 14.5c1 1.4 2.2 2 3.5 2s2.5-.6 3.5-2"
          stroke={featureStroke}
          strokeWidth="2"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
};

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
              const isSelected = selected === option.label;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelected(option.label)}
                  aria-pressed={isSelected}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 border ${
                    isSelected
                      ? 'bg-brand-navy border-[#2BE38B] text-[#2BE38B] shadow-[0_0_20px_rgba(43,227,139,0.22)]'
                      : 'bg-brand-navy/80 text-white border-[#2BE38B]/25 hover:border-[#2BE38B]/60 hover:bg-brand-navy'
                  }`}
                >
                  <PollFaceIcon id={option.id} selected={isSelected} />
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
