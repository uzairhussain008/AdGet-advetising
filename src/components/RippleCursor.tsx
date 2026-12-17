import React, { useEffect, useRef, useState } from 'react';

const POOL_SIZE = 8;
const MOVE_RIPPLE_INTERVAL_MS = 90;
const MIN_MOVE_DIST_SQ = 196; // 14px squared

const isSuppressedTarget = (target: EventTarget | null): boolean => {
  if (!(target instanceof Element)) return false;
  return Boolean(
    target.closest(
      'input, textarea, select, [contenteditable="true"], [role="dialog"], [data-ripple-disable]'
    )
  );
};

const RippleCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const ringRef = useRef<HTMLSpanElement | null>(null);
  const poolRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const fineMq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const sync = () => {
      setEnabled(fineMq.matches && !reduceMq.matches);
    };

    sync();
    fineMq.addEventListener('change', sync);
    reduceMq.addEventListener('change', sync);
    return () => {
      fineMq.removeEventListener('change', sync);
      reduceMq.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;

    let rafId = 0;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let ringVisible = false;
    let poolIndex = 0;
    let lastMoveRippleTime = 0;
    let lastRippleX = -100;
    let lastRippleY = -100;

    const setRingOpacity = (visible: boolean) => {
      if (ringVisible === visible) return;
      ringVisible = visible;
      if (ringRef.current) {
        ringRef.current.style.opacity = visible ? '1' : '0';
      }
    };

    const spawnRipple = (x: number, y: number) => {
      const node = poolRefs.current[poolIndex];
      poolIndex = (poolIndex + 1) % POOL_SIZE;
      if (!node) return;

      node.style.setProperty('--rx', `${(x - 14).toFixed(1)}px`);
      node.style.setProperty('--ry', `${(y - 14).toFixed(1)}px`);

      if (node.classList.contains('ripple-cursor-wave--a')) {
        node.classList.remove('ripple-cursor-wave--a');
        node.classList.add('ripple-cursor-wave--b');
      } else {
        node.classList.remove('ripple-cursor-wave--b');
        node.classList.add('ripple-cursor-wave--a');
      }
    };

    const animateRing = () => {
      rafId = 0;
      const ring = ringRef.current;
      if (!ring) return;

      currentX += (targetX - currentX) * 0.2;
      currentY += (targetY - currentY) * 0.2;
      ring.style.transform = `translate3d(${(currentX - 7).toFixed(1)}px, ${(currentY - 7).toFixed(1)}px, 0)`;

      if (Math.abs(targetX - currentX) > 0.2 || Math.abs(targetY - currentY) > 0.2) {
        rafId = window.requestAnimationFrame(animateRing);
      }
    };

    const scheduleRing = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(animateRing);
      }
    };

    // Single unified pointer handler driving lagging ring + throttled movement/click ripples
    const handlePointer = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') {
        setRingOpacity(false);
        return;
      }

      if (e.type === 'pointerout' && e.relatedTarget === null) {
        setRingOpacity(false);
        return;
      }

      if (isSuppressedTarget(e.target)) {
        setRingOpacity(false);
        return;
      }

      const x = e.clientX;
      const y = e.clientY;

      if (!ringVisible) {
        currentX = x;
        currentY = y;
      }
      targetX = x;
      targetY = y;
      setRingOpacity(true);
      scheduleRing();

      if (e.type === 'pointerdown') {
        lastMoveRippleTime = performance.now();
        lastRippleX = x;
        lastRippleY = y;
        spawnRipple(x, y);
      } else if (e.type === 'pointermove') {
        const now = performance.now();
        const dx = x - lastRippleX;
        const dy = y - lastRippleY;
        if (now - lastMoveRippleTime >= MOVE_RIPPLE_INTERVAL_MS && dx * dx + dy * dy >= MIN_MOVE_DIST_SQ) {
          lastMoveRippleTime = now;
          lastRippleX = x;
          lastRippleY = y;
          spawnRipple(x, y);
        }
      }
    };

    window.addEventListener('pointermove', handlePointer, { passive: true });
    window.addEventListener('pointerdown', handlePointer, { passive: true });
    window.addEventListener('pointerout', handlePointer, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointer);
      window.removeEventListener('pointerdown', handlePointer);
      window.removeEventListener('pointerout', handlePointer);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="ripple-cursor-layer">
      <span ref={ringRef} className="ripple-cursor-ring" />
      {Array.from({ length: POOL_SIZE }).map((_, idx) => (
        <span
          key={idx}
          ref={(el) => {
            poolRefs.current[idx] = el;
          }}
          className="ripple-cursor-wave"
        />
      ))}
    </div>
  );
};

export default RippleCursor;
