export function initSpotlight(container: HTMLElement | null): () => void {
  if (!container || typeof window === 'undefined') {
    return () => {};
  }

  const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (!pointerQuery.matches || motionQuery.matches) {
    return () => {};
  }

  let rafId = 0;
  let activeCard: HTMLElement | null = null;
  let lastX = 0;
  let lastY = 0;

  const flush = () => {
    rafId = 0;
    if (!activeCard) return;
    const rect = activeCard.getBoundingClientRect();
    activeCard.style.setProperty('--mx', `${Math.round(lastX - rect.left)}px`);
    activeCard.style.setProperty('--my', `${Math.round(lastY - rect.top)}px`);
  };

  const handlePointerMove = (event: PointerEvent) => {
    if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') {
      return;
    }
    const target = event.target as HTMLElement | null;
    const card = target?.closest<HTMLElement>('[data-spotlight]') ?? null;
    if (!card) {
      activeCard = null;
      return;
    }
    activeCard = card;
    lastX = event.clientX;
    lastY = event.clientY;
    if (!rafId) {
      rafId = window.requestAnimationFrame(flush);
    }
  };

  const handlePointerLeave = () => {
    activeCard = null;
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  container.addEventListener('pointermove', handlePointerMove, { passive: true });
  container.addEventListener('pointerleave', handlePointerLeave);

  return () => {
    container.removeEventListener('pointermove', handlePointerMove);
    container.removeEventListener('pointerleave', handlePointerLeave);
    if (rafId) {
      window.cancelAnimationFrame(rafId);
    }
  };
}
