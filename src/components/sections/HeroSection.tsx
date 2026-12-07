import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Image as ImageIcon, MessageCircle } from 'lucide-react';
import { WHATSAPP_URL } from '@/data/site';
import type { ServiceSlug } from '@/data/services';
import ServiceMiniGraphic from '@/components/ServiceMiniGraphic';

interface HeroCardSpec {
  slug: ServiceSlug;
  label: string;
  side: 'left' | 'right';
  duration: string;
  delay: string;
  parallaxFactor: number;
  offsetClass: string;
}

const leftCards: HeroCardSpec[] = [
  {
    slug: 'social-media',
    label: 'Social media',
    side: 'left',
    duration: '6.5s',
    delay: '0s',
    parallaxFactor: 0.7,
    offsetClass: 'translate-x-2',
  },
  {
    slug: 'video',
    label: 'Reels & video',
    side: 'left',
    duration: '8s',
    delay: '-2.2s',
    parallaxFactor: 1,
    offsetClass: '-translate-x-2',
  },
  {
    slug: 'branding',
    label: 'Logo & branding',
    side: 'left',
    duration: '7.2s',
    delay: '-4.1s',
    parallaxFactor: 0.6,
    offsetClass: 'translate-x-3',
  },
];

const rightCards: HeroCardSpec[] = [
  {
    slug: 'web-design',
    label: 'Website',
    side: 'right',
    duration: '7s',
    delay: '-1.1s',
    parallaxFactor: -0.7,
    offsetClass: '-translate-x-2',
  },
  {
    slug: 'seo',
    label: 'Website SEO',
    side: 'right',
    duration: '8.6s',
    delay: '-3.4s',
    parallaxFactor: -1,
    offsetClass: 'translate-x-2',
  },
  {
    slug: 'meta-ads',
    label: 'Meta ads',
    side: 'right',
    duration: '6.2s',
    delay: '-0.6s',
    parallaxFactor: -0.65,
    offsetClass: '-translate-x-3',
  },
];

const allHeroCards = [...leftCards, ...rightCards];

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [stripPaused, setStripPaused] = useState(false);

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
      const maxShift = 12;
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

    return () => {
      window.removeEventListener('resize', createCircuitLines);
      section?.removeEventListener('mousemove', handlePointerMove);
      section?.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, []);

  const renderFloatingCard = (card: HeroCardSpec) => (
    <div
      key={card.slug}
      className={card.offsetClass}
      style={{
        transform: `translate3d(calc(var(--parallax-x, 0px) * ${card.parallaxFactor}), calc(var(--parallax-y, 0px) * ${Math.abs(
          card.parallaxFactor
        )}), 0)`,
        transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      <div
        className={`hero-float-card rounded-2xl p-3 w-44 xl:w-48 ${
          card.side === 'left' ? 'animate-hero-float-left' : 'animate-hero-float-right'
        }`}
        style={{
          animationDuration: card.duration,
          animationDelay: card.delay,
        }}
      >
        <p className="text-xs font-semibold text-white mb-2 truncate">{card.label}</p>
        <ServiceMiniGraphic slug={card.slug} compact />
      </div>
    </div>
  );

  const renderStripCard = (card: HeroCardSpec, keyPrefix: string) => (
    <div
      key={`${keyPrefix}-${card.slug}`}
      className="hero-float-card rounded-2xl p-3 w-44 shrink-0 mx-2"
    >
      <p className="text-xs font-semibold text-white mb-2 truncate">{card.label}</p>
      <ServiceMiniGraphic slug={card.slug} compact />
    </div>
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[calc(100svh-72px)] pt-[72px] pb-16 sm:pb-20 flex flex-col items-center justify-center overflow-hidden bg-brand-abyss"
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

      {/* Main 3-Zone Hero Stage on >=1024px: Left Cards | Clear Centered Copy | Right Cards */}
      <div className="container mx-auto px-4 relative z-10 w-full max-w-[1440px]">
        <div className="lg:grid lg:grid-cols-[200px_minmax(0,1fr)_200px] xl:grid-cols-[230px_minmax(0,1fr)_230px] items-center gap-6">
          {/* Left Floating Cards (1024px+) */}
          <div className="hidden lg:flex flex-col items-start gap-6 py-4" aria-hidden="true">
            {leftCards.map(renderFloatingCard)}
          </div>

          {/* Centered Copy & CTAs */}
          <div className="text-center max-w-3xl mx-auto space-y-6 py-4">
            <h1 className="text-[clamp(2.25rem,4.6vw,4.25rem)] font-extrabold leading-[1.12] tracking-tight text-white [text-wrap:balance]">
              Make your brand impossible to ignore.
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-brand-mist max-w-2xl mx-auto leading-relaxed">
              Social media marketing, performance marketing, branding, websites and full account management, for brands that want to be remembered.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-brand-cyan hover:bg-[#6BE2FF] text-brand-abyss font-semibold text-base px-8 py-3.5 transition-all duration-200 shadow-[0_0_24px_rgba(63,214,255,0.32)] hover:shadow-[0_0_32px_rgba(63,214,255,0.5)]"
              >
                <MessageCircle size={18} aria-hidden="true" />
                <span>Let&apos;s talk</span>
              </a>
              <a
                href="#portfolio"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-brand-cyan/45 bg-brand-navy/60 hover:bg-brand-navy hover:border-brand-cyan text-white font-semibold text-base px-8 py-3.5 transition-all duration-200"
              >
                <ImageIcon size={18} className="text-brand-cyan" aria-hidden="true" />
                <span>See our work</span>
              </a>
            </div>
          </div>

          {/* Right Floating Cards (1024px+) */}
          <div className="hidden lg:flex flex-col items-end gap-6 py-4" aria-hidden="true">
            {rightCards.map(renderFloatingCard)}
          </div>
        </div>

        {/* Below 1024px: Slow auto-scrolling horizontal strip under the buttons */}
        <div
          className="lg:hidden mt-10 hero-strip-wrapper overflow-hidden"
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
              {allHeroCards.map((card) => renderStripCard(card, 'hero-primary'))}
            </div>
            <div className="flex items-center">
              {allHeroCards.map((card) => renderStripCard(card, 'hero-dup'))}
            </div>
          </div>
        </div>

        {/* Subtle Scroll Indicator */}
        <div className="hidden lg:flex justify-center mt-8">
          <a
            href="#services"
            aria-label="Scroll to services"
            className="p-2 rounded-full text-brand-cyan/80 hover:text-brand-cyan transition-colors"
          >
            <ChevronDown size={28} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Neon Corner Accents */}
      <div className="absolute top-0 left-0 w-24 h-24 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-brand-cyan/30" />
        <div className="absolute top-0 left-0 h-full w-[1px] bg-brand-cyan/30" />
      </div>
      <div className="absolute bottom-0 right-0 w-24 h-24 pointer-events-none" aria-hidden="true">
        <div className="absolute bottom-0 right-0 w-full h-[1px] bg-brand-cyan/30" />
        <div className="absolute bottom-0 right-0 h-full w-[1px] bg-brand-cyan/30" />
      </div>
    </section>
  );
};

export default HeroSection;
