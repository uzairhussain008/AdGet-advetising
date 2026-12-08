import React from 'react';
import type { ServiceSlug } from '@/data/services';

interface ServiceMiniGraphicProps {
  slug: ServiceSlug;
  compact?: boolean;
}

const ServiceMiniGraphic: React.FC<ServiceMiniGraphicProps> = ({ slug, compact = false }) => {
  const heightClass = compact ? 'h-20' : 'h-[84px]';

  switch (slug) {
    case 'social-media':
      return (
        <div
          aria-hidden="true"
          className={`w-full ${heightClass} rounded-xl bg-brand-abyss/80 border border-brand-cyan/20 p-2 flex flex-col justify-between`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-gradient inline-block shrink-0" />
              <span className="h-1.5 w-12 rounded-full bg-white/30 inline-block" />
            </div>
            <span className="w-1.5 h-1.5 rounded-full bg-[#2BE38B] inline-block" />
          </div>

          <div className="my-1 flex-1 rounded-lg bg-gradient-to-br from-brand-cobalt/50 via-brand-azure/25 to-brand-cyan/20 border border-brand-cyan/15 relative overflow-hidden">
            <div className="absolute right-1.5 top-1.5 w-2 h-2 rounded-full bg-brand-cyan/60" />
            <svg viewBox="0 0 120 36" className="w-full h-full" preserveAspectRatio="none">
              <path
                d="M0 36 L0 26 L28 14 L52 24 L82 10 L120 22 L120 36 Z"
                fill="rgba(63, 214, 255, 0.22)"
              />
            </svg>
          </div>

          <div className="flex items-center gap-2">
            {/* Green Heart Like Box */}
            <span className="inline-flex items-center justify-center px-1.5 py-0.5 rounded-md bg-[#2BE38B]/15 border border-[#2BE38B]/35 text-[#2BE38B]">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </span>
            {/* Comment */}
            <svg
              width="11"
              height="11"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-brand-mist"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            <span className="ml-auto h-1.5 w-7 rounded-full bg-white/15 inline-block" />
          </div>
        </div>
      );

    case 'video':
      return (
        <div
          aria-hidden="true"
          className={`w-full ${heightClass} rounded-xl bg-brand-abyss/80 border border-brand-cyan/20 p-2 flex items-center justify-center`}
        >
          <div className="relative h-full w-14 rounded-lg bg-gradient-to-b from-brand-navy via-[#0A2F50] to-brand-abyss border border-brand-cyan/30 flex flex-col justify-between p-1.5 overflow-hidden">
            <div className="flex justify-end gap-1">
              <span className="w-1 h-1 rounded-full bg-[#2BE38B]" />
              <span className="w-1 h-1 rounded-full bg-white/30" />
            </div>

            <div className="mx-auto w-6 h-6 rounded-full bg-[#2BE38B]/20 border border-[#2BE38B]/75 flex items-center justify-center shadow-[0_0_10px_rgba(43,227,139,0.3)]">
              <svg width="9" height="9" viewBox="0 0 16 16" fill="#2BE38B">
                <polygon points="4,2 14,8 4,14" />
              </svg>
            </div>

            <div className="space-y-1">
              <span className="block h-1 w-8 rounded-full bg-white/35" />
              <div className="w-full h-1 rounded-full bg-white/15 overflow-hidden">
                <div className="h-full w-2/3 rounded-full bg-[#2BE38B]" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'branding':
      return (
        <div
          aria-hidden="true"
          className={`w-full ${heightClass} rounded-xl bg-brand-abyss/80 border border-brand-cyan/20 p-2 flex items-center justify-between gap-2`}
        >
          <div className="h-full aspect-square max-h-[68px] rounded-lg bg-brand-navy border border-brand-cyan/25 flex items-center justify-center p-1.5 shrink-0 relative">
            <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-[#2BE38B]" />
            <picture>
              <source srcSet="/images/logo-icon.webp" type="image/webp" />
              <img
                src="/images/logo-icon.png"
                alt=""
                width={512}
                height={512}
                className="w-full h-full object-contain"
              />
            </picture>
          </div>

          <div className="grid grid-cols-2 gap-1.5 flex-1 h-full max-h-[68px]">
            <span className="rounded-md bg-brand-cyan border border-white/15" />
            <span className="rounded-md bg-[#2BE38B] border border-white/20" />
            <span className="rounded-md bg-brand-azure border border-white/15" />
            <span className="rounded-md bg-brand-cobalt border border-white/15" />
          </div>
        </div>
      );

    case 'web-design':
      return (
        <div
          aria-hidden="true"
          className={`w-full ${heightClass} rounded-xl bg-brand-abyss/80 border border-brand-cyan/20 overflow-hidden flex flex-col`}
        >
          <div className="px-2 py-1 border-b border-brand-cyan/15 bg-brand-navy/70 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2BE38B]" />
            <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan" />
            <span className="w-1.5 h-1.5 rounded-full bg-brand-mist/60" />
            <span className="ml-1.5 h-1.5 w-12 rounded-full bg-white/15" />
          </div>

          <div className="p-2 flex-1 flex flex-col justify-between gap-1.5">
            <div className="flex-1 rounded-md bg-gradient-to-r from-brand-cobalt/45 to-brand-cyan/20 border border-brand-cyan/20 flex items-center justify-between px-2">
              <span className="h-1.5 w-10 rounded-full bg-white/40" />
              <span className="h-2.5 w-7 rounded-full bg-[#2BE38B]" />
            </div>
            <div className="space-y-1">
              <span className="block h-1.5 w-4/5 rounded-full bg-white/35" />
              <span className="block h-1.5 w-3/5 rounded-full bg-brand-mist/40" />
            </div>
          </div>
        </div>
      );

    case 'seo':
      return (
        <div
          aria-hidden="true"
          className={`w-full ${heightClass} rounded-xl bg-brand-abyss/80 border border-brand-cyan/20 p-2 flex flex-col justify-between gap-1.5`}
        >
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-brand-navy border border-brand-cyan/25">
            <svg
              width="10"
              height="10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#2BE38B"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <span className="h-1.5 w-14 rounded-full bg-white/30 inline-block" />
          </div>

          <div className="flex-1 flex items-end">
            <svg viewBox="0 0 140 44" className="w-full h-9 overflow-visible">
              <defs>
                <linearGradient id={`seo-fill-${compact ? 'c' : 's'}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3FD6FF" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#3FD6FF" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M4 38 L34 31 L64 33 L96 17 L134 6 L134 42 L4 42 Z"
                fill={`url(#seo-fill-${compact ? 'c' : 's'})`}
              />
              <polyline
                fill="none"
                stroke="#3FD6FF"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                points="4,38 34,31 64,33 96,17 134,6"
              />
              <circle cx="134" cy="6" r="3.5" fill="#2BE38B" />
            </svg>
          </div>
        </div>
      );

    case 'meta-ads':
      return (
        <div
          aria-hidden="true"
          className={`w-full ${heightClass} rounded-xl bg-brand-abyss/80 border border-brand-cyan/20 p-2 flex flex-col justify-between`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-semibold tracking-wide text-brand-cyan">
              Sponsored
            </span>
            <span className="px-2 py-0.5 rounded bg-brand-cobalt/80 border border-brand-cyan/30 text-[9px] font-semibold text-white">
              CTA
            </span>
          </div>

          <div className="my-1 h-4 rounded-md bg-gradient-to-r from-brand-navy to-brand-cobalt/45 border border-brand-cyan/15" />

          <div className="grid grid-cols-2 gap-1.5">
            <div className="rounded-md bg-brand-navy/90 border border-brand-cyan/25 px-1.5 py-1 text-center">
              <span className="text-[10px] font-bold tracking-wider text-white">CPL</span>
            </div>
            <div className="rounded-md bg-brand-navy/90 border border-[#2BE38B]/40 px-1.5 py-1 inline-flex items-center justify-center gap-1">
              <span className="text-[10px] font-bold tracking-wider text-[#2BE38B]">CTR</span>
              <svg
                width="9"
                height="9"
                viewBox="0 0 16 16"
                fill="none"
                stroke="#2BE38B"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 12L12 4" />
                <path d="M6 4h6v6" />
              </svg>
            </div>
          </div>
        </div>
      );
  }
};

export default ServiceMiniGraphic;
