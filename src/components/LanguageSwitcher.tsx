import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { LANGUAGES, useI18n, type Lang } from '@/i18n/useI18n';
import { cn } from '@/lib/utils';

interface LanguageSwitcherProps {
  className?: string;
}

const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ className }) => {
  const { lang, setLang, t } = useI18n();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentLangOption = LANGUAGES.find((item) => item.code === lang) ?? LANGUAGES[0];

  useEffect(() => {
    if (!open) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', handleKey);
    document.addEventListener('mousedown', handleOutside);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.removeEventListener('mousedown', handleOutside);
    };
  }, [open]);

  const handleSelect = (code: Lang) => {
    setLang(code);
    setOpen(false);
  };

  return (
    <div ref={containerRef} className={cn('relative inline-flex items-center', className)}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={t('nav.language')}
        className="inline-flex items-center gap-1.5 rounded-full border border-brand-cyan/30 hover:border-brand-cyan bg-brand-abyss/70 text-white hover:text-brand-cyan font-medium text-xs px-3 py-1.5 transition-colors whitespace-nowrap"
      >
        <Globe size={13} className="text-brand-cyan" aria-hidden="true" />
        <span>{currentLangOption.shortLabel}</span>
        <ChevronDown
          size={12}
          className={cn('text-brand-mist transition-transform', open && 'rotate-180')}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t('nav.language')}
          className="absolute end-0 top-full mt-2 w-40 rounded-xl bg-brand-navy border border-brand-cyan/25 p-1.5 shadow-2xl space-y-0.5 z-50"
        >
          {LANGUAGES.map((item) => {
            const active = item.code === lang;
            return (
              <li key={item.code}>
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => handleSelect(item.code)}
                  className={cn(
                    'w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg text-sm transition-colors text-start',
                    active
                      ? 'bg-brand-cyan/15 text-brand-cyan font-semibold'
                      : 'text-white hover:bg-white/5'
                  )}
                >
                  <span>{item.nativeName}</span>
                  {active && <Check size={13} aria-hidden="true" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default LanguageSwitcher;
