import React, { useEffect } from 'react';
import { Clock, CreditCard, MessageCircle, RefreshCw, Shield } from 'lucide-react';

interface FaqFloatSpec {
  id: string;
  sizePx: number;
  positionStyle: React.CSSProperties;
  rotate: string;
  amplitude: string;
  duration: string;
  delay: string;
  parallaxFactor: number;
  renderIcon: () => React.ReactNode;
}

const faqFloats: FaqFloatSpec[] = [
  {
    id: 'faq-float-question',
    sizePx: 64,
    positionStyle: { top: '16%', left: '1.5%' },
    rotate: '-5deg',
    amplitude: '8px',
    duration: '7.4s',
    delay: '0s',
    parallaxFactor: 0.75,
    renderIcon: () => (
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-[#2BE38B]"
        aria-hidden="true"
      >
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
        <path d="M12 17h.01" />
      </svg>
    ),
  },
  {
    id: 'faq-float-revisions',
    sizePx: 50,
    positionStyle: { top: '48%', left: '2.2%' },
    rotate: '4deg',
    amplitude: '10px',
    duration: '8.6s',
    delay: '-2.3s',
    parallaxFactor: 1.0,
    renderIcon: () => (
      <RefreshCw size={21} strokeWidth={2} className="text-[#2BE38B]" aria-hidden="true" />
    ),
  },
  {
    id: 'faq-float-policy',
    sizePx: 50,
    positionStyle: { top: '76%', left: '1.2%' },
    rotate: '-3deg',
    amplitude: '7px',
    duration: '6.4s',
    delay: '-4.1s',
    parallaxFactor: 0.6,
    renderIcon: () => (
      <Shield size={21} strokeWidth={2} className="text-[#2BE38B]" aria-hidden="true" />
    ),
  },
  {
    id: 'faq-float-turnaround',
    sizePx: 50,
    positionStyle: { top: '12%', right: '1.8%' },
    rotate: '5deg',
    amplitude: '9px',
    duration: '6.8s',
    delay: '-1.4s',
    parallaxFactor: -0.7,
    renderIcon: () => (
      <Clock size={21} strokeWidth={2} className="text-[#2BE38B]" aria-hidden="true" />
    ),
  },
  {
    id: 'faq-float-payment',
    sizePx: 50,
    positionStyle: { top: '44%', right: '2.4%' },
    rotate: '-4deg',
    amplitude: '6px',
    duration: '8.9s',
    delay: '-3.2s',
    parallaxFactor: -1.0,
    renderIcon: () => (
      <CreditCard size={21} strokeWidth={2} className="text-[#2BE38B]" aria-hidden="true" />
    ),
  },
  {
    id: 'faq-float-support',
    sizePx: 50,
    positionStyle: { top: '74%', right: '1.4%' },
    rotate: '3deg',
    amplitude: '8px',
    duration: '6.1s',
    delay: '-0.8s',
    parallaxFactor: -0.65,
    renderIcon: () => (
      <MessageCircle size={21} strokeWidth={2} className="text-[#2BE38B]" aria-hidden="true" />
    ),
  },
];

interface FaqDecorationProps {
  wrapperRef: React.RefObject<HTMLDivElement>;
}

const FaqDecoration: React.FC<FaqDecorationProps> = ({ wrapperRef }) => {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wrapper = wrapperRef.current;
    if (!wrapper || prefersReducedMotion) return;

    const handlePointerMove = (e: MouseEvent) => {
      if (window.innerWidth < 1100) return;
      const rect = wrapper.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      const maxShift = 8;
      wrapper.style.setProperty('--faq-parallax-x', `${(nx * maxShift).toFixed(2)}px`);
      wrapper.style.setProperty('--faq-parallax-y', `${(ny * maxShift).toFixed(2)}px`);
    };

    const handlePointerLeave = () => {
      wrapper.style.setProperty('--faq-parallax-x', '0px');
      wrapper.style.setProperty('--faq-parallax-y', '0px');
    };

    wrapper.addEventListener('mousemove', handlePointerMove, { passive: true });
    wrapper.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      wrapper.removeEventListener('mousemove', handlePointerMove);
      wrapper.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [wrapperRef]);

  return (
    <>
      {faqFloats.map((item) => (
        <div
          key={item.id}
          className="faq-float"
          aria-hidden="true"
          style={
            {
              ...item.positionStyle,
              width: `${item.sizePx}px`,
              height: `${item.sizePx}px`,
              '--faq-rotate': item.rotate,
              '--faq-amp': item.amplitude,
              animationDuration: item.duration,
              animationDelay: item.delay,
              translate: `calc(var(--faq-parallax-x, 0px) * ${item.parallaxFactor}) calc(var(--faq-parallax-y, 0px) * ${Math.abs(
                item.parallaxFactor
              )})`,
            } as React.CSSProperties
          }
        >
          {item.renderIcon()}
        </div>
      ))}
    </>
  );
};

export default FaqDecoration;
