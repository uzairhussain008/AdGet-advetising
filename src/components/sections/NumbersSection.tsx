import React, { useEffect, useRef, useState } from 'react';
import { qualifiedStats, type StatItem } from '@/data/stats';
import { useI18n } from '@/i18n/useI18n';

const COUNT_DURATION_MS = 700;

interface StatCardProps {
  item: StatItem & { value: number };
  label: string;
  shouldAnimate: boolean;
  prefersReducedMotion: boolean;
}

const StatCard: React.FC<StatCardProps> = ({
  item,
  label,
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
    <div className="stat-orbit-card min-h-[150px] rounded-[20px] bg-[var(--surface-1)]/85 border border-[var(--edge)] backdrop-blur-md p-5 flex flex-col items-center justify-center text-center relative">
      <span aria-hidden="true" className="stat-orbit-dot" />
      <p
        className="relative z-[2] text-[38px] sm:text-[42px] font-bold leading-none tracking-tight text-white tabular-nums"
        dir="ltr"
      >
        <span>{displayValue.toLocaleString('en-US')}</span>
        {item.suffix && (
          <span className="text-[#2BE38B] font-semibold ms-0.5">{item.suffix}</span>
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
    if (!el || typeof IntersectionObserver === 'undefined') {
      setHasEntered(true);
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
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
    return () => observer.disconnect();
  }, []);

  if (qualifiedStats.length < 3) {
    return null;
  }

  return (
    <section
      id="numbers"
      ref={sectionRef}
      aria-label={t('numbers.sectionAria')}
      className={`py-12 md:py-16 px-4 bg-brand-abyss relative overflow-hidden ${
        isInView ? '' : 'is-paused'
      }`}
    >
      <div className="container mx-auto max-w-[1040px]">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {qualifiedStats.map((item) => (
            <StatCard
              key={item.id}
              item={item}
              label={t(`numbers.items.${item.id}`)}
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
