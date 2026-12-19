import React, { useEffect, useRef, useState } from 'react';
import { qualifiedStats, type StatItem } from '@/data/stats';
import { useI18n } from '@/i18n/useI18n';

const COUNT_DURATION_MS = 700;

interface StatCardProps {
  item: StatItem & { value: number };
  label: string;
  suffix: string;
  shouldAnimate: boolean;
  prefersReducedMotion: boolean;
}

const StatCard: React.FC<StatCardProps> = ({
  item,
  label,
  suffix,
  shouldAnimate,
  prefersReducedMotion,
}) => {
  const [displayValue, setDisplayValue] = useState<number>(() =>
    prefersReducedMotion ? item.value : 0
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(item.value);
      return;
    }
    if (!shouldAnimate) return;

    let rafId = 0;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / COUNT_DURATION_MS);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(item.value * eased));

      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [item.value, prefersReducedMotion, shouldAnimate]);

  return (
    <div className="stat-orbit-card h-[150px] rounded-[20px] bg-[var(--surface-1)]/85 border border-[var(--edge)] backdrop-blur-md p-6 flex flex-col items-center justify-center text-center relative">
      <span aria-hidden="true" className="stat-orbit-dot" />
      <p
        className="relative z-[2] text-[36px] sm:text-[42px] font-bold leading-none tracking-tight text-white tabular-nums"
        dir={item.id === 'clients' ? 'ltr' : undefined}
      >
        <span dir="ltr">{displayValue.toLocaleString('en-US')}</span>
        {suffix && (
          <span className="text-[#2BE38B] font-semibold">{suffix}</span>
        )}
      </p>
      <p className="relative z-[2] mt-2.5 text-[14px] leading-snug text-[var(--text-muted)]">
        {label}
      </p>
    </div>
  );
};

const NumbersSection: React.FC = () => {
  const { t } = useI18n();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [isDocHidden, setIsDocHidden] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof window === 'undefined') return;

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries.some((entry) => entry.isIntersecting);
          setIsInView(visible);
          if (visible) {
            setHasEntered(true);
          }
        },
        { threshold: 0.15 }
      );
      observer.observe(el);
    } else {
      setHasEntered(true);
      setIsInView(true);
    }

    const onVisibility = () => {
      setIsDocHidden(document.hidden);
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  if (qualifiedStats.length < 2) {
    return null;
  }

  const isPaused = !isInView || isDocHidden;

  return (
    <section
      id="numbers"
      ref={sectionRef}
      aria-label={t('numbers.sectionAria')}
      className={`py-12 md:py-16 px-4 bg-brand-abyss relative overflow-hidden ${
        isPaused ? 'is-paused' : ''
      }`}
    >
      <div className="container mx-auto max-w-[720px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {qualifiedStats.map((item) => (
            <StatCard
              key={item.id}
              item={item}
              label={t(`numbers.items.${item.id}`)}
              suffix={
                item.id === 'experience' || item.id === 'clients'
                  ? t(`numbers.suffixes.${item.id}`)
                  : item.suffix
              }
              shouldAnimate={hasEntered}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NumbersSection;
