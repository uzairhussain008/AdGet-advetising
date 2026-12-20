import React, { useEffect, useRef, useState } from 'react';

const FooterWordmark: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const shellRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const rafRef = useRef<number | null>(null);
  const pendingCoordsRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof window === 'undefined') return;

    if (typeof IntersectionObserver !== 'undefined') {
      const observer = new IntersectionObserver(
        (entries) => {
          setIsVisible(entries.some((entry) => entry.isIntersecting));
        },
        { threshold: 0.01 }
      );
      observer.observe(el);

      return () => observer.disconnect();
    }

    setIsVisible(true);
    return undefined;
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof window === 'undefined') return;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia?.('(hover: none), (pointer: coarse)').matches;
    if (reducedMotion || isCoarsePointer) return;

    const flush = () => {
      rafRef.current = null;
      const coords = pendingCoordsRef.current;
      if (!coords || !el) return;
      el.style.setProperty('--mx', `${coords.x.toFixed(1)}px`);
      el.style.setProperty('--my', `${coords.y.toFixed(1)}px`);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      const rect = (shellRef.current ?? el).getBoundingClientRect();
      pendingCoordsRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(flush);
      }
    };

    const handlePointerEnter = () => setIsHovered(true);
    const handlePointerLeave = () => setIsHovered(false);

    el.addEventListener('pointermove', handlePointerMove, { passive: true });
    el.addEventListener('pointerenter', handlePointerEnter);
    el.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      el.removeEventListener('pointermove', handlePointerMove);
      el.removeEventListener('pointerenter', handlePointerEnter);
      el.removeEventListener('pointerleave', handlePointerLeave);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`footer-wordmark-wrap ${isVisible ? '' : 'is-paused'} ${isHovered ? 'is-hovered' : ''}`}
    >
      <div ref={shellRef} className="footer-wordmark-shell">
        <div className="footer-wordmark-base" />
        <img
          src="/images/logo-full.webp"
          alt=""
          width={813}
          height={329}
          loading="lazy"
          decoding="async"
          className="footer-wordmark-glow"
        />
      </div>
    </div>
  );
};

export default FooterWordmark;
