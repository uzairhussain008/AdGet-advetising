import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Image as ImageIcon, MessageCircle } from 'lucide-react';
import { buildWhatsAppMessageUrl } from '@/data/site';
import type { ServiceSlug } from '@/data/services';
import ServiceBentoScene from '@/components/services/ServiceBentoScene';
import { Button } from '@/components/ui/Button';
import { useI18n } from '@/i18n/useI18n';

interface HeroSectionProps {
  seasonalGreeting?: React.ReactNode;
}

interface HeroCardSpec {
  slug: ServiceSlug;
  positionStyle: React.CSSProperties;
  rotate: string;
  amplitude: string;
  duration: string;
  delay: string;
  parallaxFactor: number;
}

const heroCards: HeroCardSpec[] = [
  {
    slug: 'social-media',
    positionStyle: { top: '6%', insetInlineStart: '3%' },
    rotate: '-4deg',
    amplitude: '8px',
    duration: '6.2s',
    delay: '0s',
    parallaxFactor: 0.7,
  },
  {
    slug: 'video',
    positionStyle: { top: '36%', insetInlineStart: '11%' },
    rotate: '3deg',
    amplitude: '11px',
    duration: '8.4s',
    delay: '-2.1s',
    parallaxFactor: 1,
  },
  {
    slug: 'branding',
    positionStyle: { top: '64%', insetInlineStart: '2%' },
    rotate: '-2deg',
    amplitude: '7px',
    duration: '7.1s',
    delay: '-4.3s',
    parallaxFactor: 0.6,
  },
  {
    slug: 'web-design',
    positionStyle: { top: '10%', insetInlineEnd: '9%' },
    rotate: '4deg',
    amplitude: '10px',
    duration: '7.8s',
    delay: '-1.2s',
    parallaxFactor: -0.7,
  },
  {
    slug: 'seo',
    positionStyle: { top: '42%', insetInlineEnd: '2%' },
    rotate: '-3deg',
    amplitude: '12px',
    duration: '9.1s',
    delay: '-3.5s',
    parallaxFactor: -1,
  },
  {
    slug: 'meta-ads',
    positionStyle: { top: '68%', insetInlineEnd: '12%' },
    rotate: '2deg',
    amplitude: '6px',
    duration: '5.8s',
    delay: '-0.7s',
    parallaxFactor: -0.65,
  },
];

const negateRotation = (deg: string): string =>
  deg.startsWith('-') ? deg.slice(1) : `-${deg}`;

const HERO_SHINY_PHRASES = [
  'impossible to ignore',
  'impossible à ignorer',
  'unübersehbar',
  'onmogelijk te negeren',
  'مستحيلة التجاهل',
] as const;

const renderHeroHeadline = (text: string, isVisible: boolean): React.ReactNode => {
  for (const phrase of HERO_SHINY_PHRASES) {
    const idx = text.indexOf(phrase);
    if (idx !== -1) {
      const afterPhrase = text.slice(idx + phrase.length);
      const punctMatch = afterPhrase.match(/^\s*([.!?۔]+)/);
      const trailingPunct = punctMatch ? punctMatch[1] : '';
      const rest = punctMatch ? afterPhrase.slice(punctMatch[0].length) : afterPhrase;
      const lastSpaceIdx = phrase.lastIndexOf(' ');
      const prefix = lastSpaceIdx !== -1 ? phrase.slice(0, lastSpaceIdx + 1) : '';
      const lastWord = lastSpaceIdx !== -1 ? phrase.slice(lastSpaceIdx + 1) : phrase;

      return (
        <>
          {text.slice(0, idx)}
          <span className={`hero-shiny-text${isVisible ? '' : ' is-paused'}`}>
            {prefix}
            <span className="whitespace-nowrap">
              {lastWord}
              {trailingPunct}
            </span>
          </span>
          {rest}
        </>
      );
    }
  }
  return text;
};

const HeroSection: React.FC<HeroSectionProps> = ({ seasonalGreeting }) => {
  const { lang, t } = useI18n();
  const isRtl = lang === 'ar';
  const sectionRef = useRef<HTMLElement>(null);
  const [stripPaused, setStripPaused] = useState(false);
  const [heroVisible, setHeroVisible] = useState(true);

  // Subtle circuit lines + pointer parallax (respecting prefers-reduced-motion)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const circuitContainer = document.querySelector('.neon-circuit');

    const createCircuitLines = () => {
      if (!circuitContainer) return;
      circuitContainer.innerHTML = '';

      if (prefersReducedMotion) return;

      for (let i = 0; i < 10; i++) {
        const line = document.createElement('div');
        line.classList.add('circuit-line');

        const isHorizontal = i % 2 === 0;
        const width = isHorizontal ? 50 + ((i * 19) % 70) : 1.5;
        const height = isHorizontal ? 1.5 : 50 + ((i * 23) % 70);

        line.style.width = `${width}px`;
        line.style.height = `${height}px`;
        line.style.left = `${(i * 17 + 5) % 90}%`;
        line.style.top = `${(i * 23 + 8) % 85}%`;
        line.style.animationDelay = `${(i * 0.7) % 6}s`;
        line.style.animationDuration = `${6 + (i % 4)}s`;

        circuitContainer.appendChild(line);
      }
    };

    createCircuitLines();

    const section = sectionRef.current;
    const handlePointerMove = (e: MouseEvent) => {
      if (!section || prefersReducedMotion || window.innerWidth < 1024) return;
      const rect = section.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      const maxShift = 10;
      section.style.setProperty('--parallax-x', `${(nx * maxShift).toFixed(2)}px`);
      section.style.setProperty('--parallax-y', `${(ny * maxShift).toFixed(2)}px`);
    };

    const handlePointerLeave = () => {
      if (!section) return;
      section.style.setProperty('--parallax-x', '0px');
      section.style.setProperty('--parallax-y', '0px');
    };

    window.addEventListener('resize', createCircuitLines);
    section?.addEventListener('mousemove', handlePointerMove, { passive: true });
    section?.addEventListener('mouseleave', handlePointerLeave);

    let heroObserver: IntersectionObserver | null = null;
    if (section && typeof IntersectionObserver !== 'undefined') {
      heroObserver = new IntersectionObserver(
        ([entry]) => {
          setHeroVisible(Boolean(entry?.isIntersecting));
        },
        { threshold: 0.05 }
      );
      heroObserver.observe(section);
    }

    return () => {
      window.removeEventListener('resize', createCircuitLines);
      section?.removeEventListener('mousemove', handlePointerMove);
      section?.removeEventListener('mouseleave', handlePointerLeave);
      heroObserver?.disconnect();
    };
  }, []);

  const renderFloatingCard = (card: HeroCardSpec) => {
    const parallaxX = isRtl ? -card.parallaxFactor : card.parallaxFactor;
    const rotated = isRtl ? negateRotation(card.rotate) : card.rotate;
    return (
      <div
        key={card.slug}
        className="hidden lg:block absolute z-10 pointer-events-none"
        style={{
          ...card.positionStyle,
          transform: `translate3d(calc(var(--parallax-x, 0px) * ${parallaxX}), calc(var(--parallax-y, 0px) * ${Math.abs(
            card.parallaxFactor
          )}), 0)`,
          transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        aria-hidden="true"
      >
        <div
          className="hero-float-card rounded-[20px] p-2.5 w-[168px] h-[136px] flex flex-col justify-between animate-hero-float-var"
          style={
            {
              '--hero-rotate': rotated,
              '--hero-amp': card.amplitude,
              animationDuration: card.duration,
              animationDelay: card.delay,
            } as React.CSSProperties
          }
        >
          <p className="relative z-10 w-full text-center text-[12px] leading-tight font-medium text-white truncate">
            {t(`hero.cards.${card.slug}`)}
          </p>
          <div className="relative z-10 flex-1 min-h-0 mt-1.5">
            <ServiceBentoScene slug={card.slug} size="compact" />
          </div>
        </div>
      </div>
    );
  };

  const renderStripCard = (card: HeroCardSpec, keyPrefix: string) => (
    <div
      key={`${keyPrefix}-${card.slug}`}
      className="hero-float-card rounded-[20px] p-2.5 w-[168px] h-[136px] flex flex-col justify-between shrink-0 mx-2"
    >
      <p className="relative z-10 w-full text-center text-[12px] leading-tight font-medium text-white truncate">
        {t(`hero.cards.${card.slug}`)}
      </p>
      <div className="relative z-10 flex-1 min-h-0 mt-1.5">
        <ServiceBentoScene slug={card.slug} size="compact" />
      </div>
    </div>
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[calc(100svh-72px)] py-12 lg:py-16 flex flex-col items-center justify-center overflow-hidden bg-brand-abyss"
    >
      {/* Neon Dark Theme Background (Abyss, Navy, Cyan glow, Grid pattern) */}
      <div className="absolute inset-0 bg-brand-abyss" aria-hidden="true">
        <div className="absolute inset-0 grid-pattern opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-cobalt/15 via-transparent to-brand-navy/85" />

        <div className="animated-bg-overlay">
          {[...Array(24)].map((_, i) => (
            <div
              key={i}
              className="neon-particle"
              style={{
                left: `${(i * 37) % 100}%`,
                top: `${(i * 53) % 100}%`,
                width: `${(i % 3) + 1}px`,
                height: `${((i * 7) % 24) + 8}px`,
                opacity: 0.12 + (i % 4) * 0.06,
                animationDuration: `${((i * 3) % 15) + 12}s`,
                animationDelay: `${(i % 5) * 0.8}s`,
                transform: `rotate(${(i * 42) % 360}deg)`,
              }}
            />
          ))}

          {[...Array(6)].map((_, i) => (
            <div
              key={`h-${i}`}
              className="neon-grid-line horizontal"
              style={{
                top: `${(i + 1) * 14}%`,
                animationDelay: `${i * 0.25}s`,
                opacity: 0.04,
              }}
            />
          ))}

          {[...Array(8)].map((_, i) => (
            <div
              key={`v-${i}`}
              className="neon-grid-line vertical"
              style={{
                left: `${(i + 1) * 11}%`,
                animationDelay: `${i * 0.2}s`,
                opacity: 0.04,
              }}
            />
          ))}

          <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-brand-cyan/10 filter blur-[110px] animate-float-slow" />
          <div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-brand-cobalt/15 filter blur-[120px] animate-float-slow"
            style={{ animationDelay: '2s' }}
          />
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[28rem] h-[28rem] rounded-full bg-brand-azure/10 filter blur-[130px] animate-float-slow"
            style={{ animationDelay: '4s' }}
          />

          <div className="neon-circuit" />
        </div>
      </div>

      {/* Desktop Scattered Floating Cards Stage (>=1024px) */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 lg:min-h-[520px] xl:min-h-[540px] flex flex-col items-center justify-center">
        {heroCards.map(renderFloatingCard)}

        {/* Centered Copy & CTAs (constrained so it never overlaps perimeter floating cards) */}
        <div className="relative z-20 text-center max-w-[436px] xl:max-w-[560px] mx-auto space-y-5 py-4">
          <h1 className="text-[clamp(2.2rem,4.3vw,4rem)] font-extrabold leading-[1.12] tracking-tight text-white [text-wrap:balance]">
            {renderHeroHeadline(t('hero.h1'), heroVisible)}
          </h1>

          <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-xl mx-auto leading-relaxed">
            {t('hero.subline')}
          </p>

          {seasonalGreeting && (
            <div className="!mt-0 relative h-0 flex justify-center">
              {seasonalGreeting}
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <Button
              variant="cta"
              arrow
              paused={!heroVisible}
              href={buildWhatsAppMessageUrl(t('messages.whatsappDefault'))}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <MessageCircle size={17} className="text-[#8FD8FF] shrink-0" aria-hidden="true" />
              <span>{t('hero.ctaTalk')}</span>
            </Button>
            <Button
              variant="shiny"
              tone="cyan"
              href="#portfolio"
              className="w-full sm:w-auto"
            >
              <ImageIcon size={17} className="text-brand-cyan shrink-0" aria-hidden="true" />
              <span>{t('hero.ctaWork')}</span>
            </Button>
          </div>
        </div>

        {/* Below 1024px: Slow auto-scrolling horizontal strip under the buttons */}
        <div
          className="lg:hidden mt-8 w-full hero-strip-wrapper overflow-hidden"
          onTouchStart={() => setStripPaused(true)}
          onTouchEnd={() => setStripPaused(false)}
          onTouchCancel={() => setStripPaused(false)}
          aria-hidden="true"
        >
          <div
            className="hero-strip-track"
            style={stripPaused ? { animationPlayState: 'paused' } : undefined}
          >
            <div className="flex items-center">
              {heroCards.map((card) => renderStripCard(card, 'hero-primary'))}
            </div>
            <div className="flex items-center">
              {heroCards.map((card) => renderStripCard(card, 'hero-dup'))}
            </div>
          </div>
        </div>

        {/* Subtle Scroll Indicator */}
        <div className="hidden lg:flex justify-center mt-6 relative z-20">
          <a
            href="#services"
            aria-label={t('hero.scrollLabel')}
            className="p-2 rounded-full text-brand-cyan/80 hover:text-brand-cyan transition-colors"
          >
            <ChevronDown size={26} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Neon Corner Accents */}
      <div className="absolute top-0 start-0 w-24 h-24 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 start-0 w-full h-[1px] bg-brand-cyan/30" />
        <div className="absolute top-0 start-0 h-full w-[1px] bg-brand-cyan/30" />
      </div>
      <div className="absolute bottom-0 end-0 w-24 h-24 pointer-events-none" aria-hidden="true">
        <div className="absolute bottom-0 end-0 w-full h-[1px] bg-brand-cyan/30" />
        <div className="absolute bottom-0 end-0 h-full w-[1px] bg-brand-cyan/30" />
      </div>
    </section>
  );
};

export default HeroSection;
