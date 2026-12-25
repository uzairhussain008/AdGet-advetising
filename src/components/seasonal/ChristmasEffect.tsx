import React, { useEffect, useRef, useState } from 'react';
import { Snowflake } from 'lucide-react';
import { SEASONAL } from '@/data/site';
import { useI18n } from '@/i18n/useI18n';
import './christmas.css';

interface Flake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  amp: number;
  freq: number;
  phase: number;
  alpha: number;
  color: string;
}

const BULB_COLORS = ['#3FD6FF', '#2BE38B', '#1EA4E0', '#FFF3D6'] as const;
const WIRE_PATH =
  'M0 2 Q100 8 200 2 Q300 8 400 2 Q500 8 600 2 Q700 8 800 2 Q900 8 1000 2 Q1100 8 1200 2';

const BULBS = Array.from({ length: 18 }, (_, i) => {
  const swag = Math.floor(i / 3);
  const t = ((i % 3) + 1) * 0.25;
  const xPct = ((swag * 200 + t * 200) / 1200) * 100;
  const yPx = 2 + 12 * t * (1 - t);
  const duration = 2.5 + ((i * 7) % 10) * 0.16;
  const delay = -((i * 1.13) % 4);
  return {
    key: i,
    left: `${xPct.toFixed(2)}%`,
    top: `${yPx.toFixed(2)}px`,
    color: BULB_COLORS[i % BULB_COLORS.length],
    animationDuration: `${duration.toFixed(2)}s`,
    animationDelay: `${delay.toFixed(2)}s`,
  };
});

function checkSeasonalActive(): boolean {
  if (typeof window === 'undefined') return false;
  const override = new URLSearchParams(window.location.search).get('xmas');
  if (override === 'off') return false;
  if (override === 'on') return true;
  return SEASONAL.enabled && Date.now() < new Date(SEASONAL.until).getTime();
}

function makeFlake(w: number, h: number, randomY: boolean): Flake {
  return {
    x: Math.random() * w,
    y: randomY ? Math.random() * h : -6 - Math.random() * 20,
    r: 1 + Math.random() * 2,
    vy: 14 + Math.random() * 24,
    vx: (Math.random() - 0.5) * 8,
    amp: 8 + Math.random() * 14,
    freq: 0.4 + Math.random() * 0.65,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.35 + Math.random() * 0.35,
    color: Math.random() < 0.55 ? '#FFFFFF' : '#CFEFFF',
  };
}

export const ChristmasGreeting: React.FC = () => {
  const { t } = useI18n();
  return (
    <p
      aria-live="off"
      className="absolute top-[6px] inline-flex items-center justify-center gap-1.5 text-[13px] leading-none text-white/60 whitespace-nowrap select-none pointer-events-none"
    >
      <Snowflake size={13} strokeWidth={1.7} className="shrink-0" aria-hidden="true" />
      <span>{t('hero.seasonalGreeting')}</span>
    </p>
  );
};

interface ChristmasEffectProps {
  onActiveChange?: (active: boolean) => void;
}

const ChristmasEffect: React.FC<ChristmasEffectProps> = ({ onActiveChange }) => {
  const [active, setActive] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!checkSeasonalActive()) {
      onActiveChange?.(false);
      return;
    }

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onMq = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', onMq);

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    let cancelled = false;
    let timeoutId: number | undefined;
    let idleId: number | undefined;

    const enable = () => {
      if (cancelled) return;
      setActive(true);
      onActiveChange?.(true);
    };

    if (typeof win.requestIdleCallback === 'function') {
      idleId = win.requestIdleCallback(enable, { timeout: 1500 });
    } else {
      timeoutId = window.setTimeout(enable, 1500);
    }

    return () => {
      cancelled = true;
      mq.removeEventListener?.('change', onMq);
      if (idleId !== undefined) win.cancelIdleCallback?.(idleId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      onActiveChange?.(false);
    };
  }, [onActiveChange]);

  useEffect(() => {
    if (!active || reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let flakes: Flake[] = [];
    let rafId = 0;
    let lastDraw = 0;
    let lastStep = performance.now();
    let heroVisible = true;
    let tabHidden = document.hidden;
    let resizeTimer: number | undefined;
    const minFrame = 1000 / 30;

    const setup = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = width < 768 ? 26 : 50;
      if (flakes.length === 0) {
        flakes = Array.from({ length: target }, () => makeFlake(width, height, true));
      } else if (flakes.length > target) {
        flakes.length = target;
      } else {
        while (flakes.length < target) flakes.push(makeFlake(width, height, true));
      }
    };

    const draw = (now: number) => {
      rafId = 0;
      if (tabHidden || !heroVisible) return;
      rafId = window.requestAnimationFrame(draw);
      if (now - lastDraw < minFrame) return;
      const dt = Math.min((now - lastStep) / 1000, 0.1);
      lastDraw = now;
      lastStep = now;

      const t = now * 0.001;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.vy * dt;
        f.x += f.vx * dt;
        if (f.y - f.r > height) {
          f.y = -f.r - 2;
          f.x = Math.random() * width;
        }
        if (f.x < -24) f.x = width + 24;
        else if (f.x > width + 24) f.x = -24;

        const sx = f.x + Math.sin(t * f.freq + f.phase) * f.amp;
        ctx.globalAlpha = f.alpha;
        ctx.fillStyle = f.color;
        ctx.beginPath();
        ctx.arc(sx, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const syncRun = () => {
      if (tabHidden || !heroVisible) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        ctx.clearRect(0, 0, width, height);
      } else if (!rafId) {
        lastStep = performance.now();
        lastDraw = 0;
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(setup, 150);
    };

    const onVis = () => {
      tabHidden = document.hidden;
      syncRun();
    };

    setup();

    let observer: IntersectionObserver | null = null;
    const heroEl = document.getElementById('home');
    if (heroEl && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          heroVisible = entry.isIntersecting;
          syncRun();
        },
        { threshold: 0.01 }
      );
      observer.observe(heroEl);
    }

    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVis);
    syncRun();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVis);
      observer?.disconnect();
    };
  }, [active, reducedMotion]);

  if (!active) return null;

  return (
    <>
      <div
        aria-hidden="true"
        className="hidden md:block absolute top-0 inset-x-0 h-[14px] pointer-events-none z-[51]"
      >
        <svg
          viewBox="0 0 1200 14"
          preserveAspectRatio="none"
          className="block w-full h-full"
          aria-hidden="true"
        >
          <path
            d={WIRE_PATH}
            fill="none"
            stroke="rgba(167,182,203,0.28)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        {BULBS.map((b) => (
          <span
            key={b.key}
            className="xmas-bulb"
            style={{
              left: b.left,
              top: b.top,
              color: b.color,
              animationDuration: b.animationDuration,
              animationDelay: b.animationDelay,
            }}
          />
        ))}
      </div>

      {!reducedMotion && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="fixed inset-0 w-full h-full pointer-events-none z-[30]"
        />
      )}
    </>
  );
};

export default ChristmasEffect;
