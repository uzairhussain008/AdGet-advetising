import React from 'react';
import type { ServiceSlug } from '@/data/services';
import { useI18n } from '@/i18n/useI18n';

interface ServiceBentoSceneProps {
  slug: ServiceSlug;
  hideTags?: boolean;
  size?: 'full' | 'compact';
}

const WAVE_HEIGHTS = [8, 15, 22, 12, 26, 18, 28, 14, 24, 16, 10, 19, 13, 9] as const;

const CompactServiceScene: React.FC<{ slug: ServiceSlug }> = ({ slug }) => {
  switch (slug) {
    case 'social-media':
      return (
        <svg viewBox="0 0 144 88" className="w-full h-full" aria-hidden="true">
          <rect x="20" y="18" width="60" height="62" rx="10" transform="rotate(-9 50 49)" fill="rgba(10,42,74,0.45)" stroke="rgba(63,214,255,0.6)" />
          <rect x="34" y="13" width="62" height="66" rx="10" transform="rotate(-3 65 46)" fill="rgba(11,46,78,0.72)" stroke="rgba(63,214,255,0.6)" />
          <rect x="52" y="8" width="68" height="72" rx="11" fill="rgba(7,29,51,0.95)" stroke="rgba(63,214,255,0.6)" />
          <rect x="60" y="24" width="52" height="36" rx="6" fill="rgba(30,164,224,0.44)" stroke="rgba(63,214,255,0.6)" />
          <circle cx="65" cy="16" r="4" fill="#3FD6FF" />
          <rect x="60" y="65" width="18" height="8" rx="4" fill="rgba(43,227,139,0.28)" stroke="#2BE38B" strokeWidth="0.9" />
          <circle cx="69" cy="69" r="2.2" fill="#2BE38B" />
        </svg>
      );
    case 'video':
      return (
        <svg viewBox="0 0 144 88" className="w-full h-full" aria-hidden="true">
          <rect x="44" y="4" width="56" height="80" rx="12" fill="rgba(7,29,51,0.95)" stroke="rgba(63,214,255,0.6)" />
          <rect x="50" y="13" width="44" height="44" rx="7" fill="rgba(10,77,140,0.68)" stroke="rgba(63,214,255,0.6)" />
          <circle cx="72" cy="33" r="11" fill="rgba(43,227,139,0.18)" stroke="#2BE38B" strokeWidth="1.4" />
          <polygon points="69,28 78,33 69,38" fill="#2BE38B" />
          <rect x="50" y="63" width="44" height="3" rx="1.5" fill="rgba(63,214,255,0.22)" />
          <rect x="50" y="63" width="28" height="3" rx="1.5" fill="#3FD6FF" />
          <rect x="50" y="70" width="13" height="8" rx="2.5" fill="rgba(63,214,255,0.45)" />
          <rect x="65" y="70" width="14" height="8" rx="2.5" fill="rgba(43,227,139,0.45)" />
          <rect x="81" y="70" width="13" height="8" rx="2.5" fill="rgba(30,164,224,0.4)" />
        </svg>
      );
    case 'branding':
      return (
        <svg viewBox="0 0 144 88" className="w-full h-full" aria-hidden="true">
          <rect x="34" y="2" width="76" height="76" rx="18" fill="none" stroke="rgba(63,214,255,0.35)" />
          <rect x="44" y="10" width="56" height="56" rx="14" fill="none" stroke="rgba(63,214,255,0.52)" />
          <rect x="54" y="19" width="36" height="36" rx="10" fill="rgba(10,42,74,0.92)" stroke="rgba(63,214,255,0.6)" />
          <image href="/images/logo-icon.webp" x="62" y="27" width="20" height="20" preserveAspectRatio="xMidYMid meet" />
          <circle cx="57" cy="77" r="4.5" fill="#3FD6FF" />
          <circle cx="67" cy="77" r="4.5" fill="#1EA4E0" />
          <circle cx="77" cy="77" r="4.5" fill="#0A4D8C" />
          <circle cx="87" cy="77" r="4.5" fill="#071B2E" stroke="rgba(63,214,255,0.6)" />
        </svg>
      );
    case 'web-design':
      return (
        <svg viewBox="0 0 144 88" className="w-full h-full" aria-hidden="true">
          <rect x="10" y="8" width="124" height="72" rx="11" fill="rgba(7,29,51,0.95)" stroke="rgba(63,214,255,0.6)" />
          <circle cx="22" cy="18" r="2.3" fill="#2BE38B" />
          <circle cx="30" cy="18" r="2.3" fill="#3FD6FF" />
          <circle cx="38" cy="18" r="2.3" fill="#1EA4E0" />
          <rect x="48" y="15.5" width="44" height="5" rx="2.5" fill="rgba(63,214,255,0.2)" />
          <rect x="18" y="28" width="108" height="22" rx="5" fill="rgba(10,77,140,0.72)" stroke="rgba(63,214,255,0.6)" />
          <rect x="92" y="35" width="24" height="8" rx="4" fill="rgba(43,227,139,0.88)" />
          <rect x="18" y="55" width="51" height="17" rx="4" fill="rgba(30,164,224,0.14)" stroke="rgba(63,214,255,0.6)" />
          <rect x="75" y="55" width="51" height="17" rx="4" fill="rgba(63,214,255,0.18)" stroke="rgba(63,214,255,0.6)" />
        </svg>
      );
    case 'seo':
      return (
        <svg viewBox="0 0 144 88" className="w-full h-full" aria-hidden="true">
          <path d="M18 82A54 54 0 0 1 126 82" fill="none" stroke="rgba(63,214,255,0.42)" />
          <path d="M36 82A36 36 0 0 1 108 82" fill="none" stroke="rgba(63,214,255,0.6)" />
          <rect x="16" y="10" width="112" height="20" rx="10" fill="rgba(7,29,51,0.95)" stroke="rgba(63,214,255,0.6)" />
          <circle cx="30" cy="20" r="4.5" fill="none" stroke="#3FD6FF" strokeWidth="1.8" />
          <path d="M33.5 23.5L36.5 26.5" stroke="#3FD6FF" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="16" y="38" width="112" height="22" rx="7" fill="rgba(43,227,139,0.16)" stroke="rgba(43,227,139,0.6)" />
          <circle cx="29" cy="49" r="4" fill="#2BE38B" />
          <rect x="40" y="46" width="52" height="6" rx="3" fill="rgba(255,255,255,0.65)" />
          <polyline points="102,54 109,49 115,51 122,42" fill="none" stroke="#3FD6FF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="122" cy="42" r="2.8" fill="#2BE38B" />
        </svg>
      );
    case 'meta-ads':
      return (
        <svg viewBox="0 0 144 88" className="w-full h-full" aria-hidden="true">
          <rect x="26" y="16" width="92" height="66" rx="11" fill="rgba(7,29,51,0.95)" stroke="rgba(63,214,255,0.6)" />
          <rect x="34" y="25" width="76" height="32" rx="6" fill="rgba(10,77,140,0.75)" stroke="rgba(63,214,255,0.6)" />
          <circle cx="96" cy="36" r="5" fill="rgba(43,227,139,0.7)" />
          <rect x="34" y="64" width="42" height="6" rx="3" fill="rgba(255,255,255,0.55)" />
          <rect x="86" y="62" width="24" height="10" rx="5" fill="rgba(43,227,139,0.88)" />
          <rect x="8" y="8" width="26" height="16" rx="8" fill="rgba(7,38,36,0.94)" stroke="rgba(43,227,139,0.65)" />
          <path d="M21 12V20M17.5 16.5L21 20L24.5 16.5" fill="none" stroke="#2BE38B" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="110" y="8" width="26" height="16" rx="8" fill="rgba(7,33,54,0.94)" stroke="rgba(63,214,255,0.6)" />
          <path d="M123 20V12M119.5 15.5L123 12L126.5 15.5" fill="none" stroke="#3FD6FF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
};

const SvgCursorTag: React.FC<{
  x: number;
  y: number;
  width: number;
  label: string;
  green?: boolean;
  floatClass?: string;
}> = ({ x, y, width, label, green = false, floatClass = '' }) => (
  <g transform={`translate(${x} ${y})`} className={`sc-tag-collapsible ${floatClass}`}>
    <path d="M1 1L6 13.5L8.2 8.4L13.5 6.4Z" fill={green ? '#2BE38B' : '#3FD6FF'} />
    <rect
      x="11"
      y="9"
      width={width}
      height="22"
      rx="11"
      fill={green ? 'rgba(7,38,36,0.94)' : 'rgba(7,33,54,0.94)'}
      stroke={green ? 'rgba(43,227,139,0.62)' : 'rgba(63,214,255,0.58)'}
      strokeWidth="1.1"
    />
    <text
      x={11 + width / 2}
      y="23.5"
      textAnchor="middle"
      fontSize="10.5"
      fontWeight="600"
      fill={green ? '#CFFCE6' : '#D8F6FF'}
    >
      {label}
    </text>
  </g>
);

const ServiceBentoScene: React.FC<ServiceBentoSceneProps> = ({
  slug,
  hideTags = false,
  size = 'full',
}) => {
  const { t } = useI18n();
  if (size === 'compact') {
    return <CompactServiceScene slug={slug} />;
  }

  const aria = t(`servicesSection.scenes.${slug}.aria`);
  const svgProps = {
    role: 'img' as const,
    'aria-label': aria,
    preserveAspectRatio: 'xMaxYMax meet' as const,
    className: 'w-full h-full block select-none pointer-events-none overflow-visible',
  };

  switch (slug) {
    case 'social-media':
      return (
        <svg viewBox="0 0 360 360" {...svgProps}>
          <defs>
            <linearGradient id="sc-sm-art" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3FD6FF" stopOpacity="0.65" />
              <stop offset="52%" stopColor="#1EA4E0" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#0A4D8C" stopOpacity="0.92" />
            </linearGradient>
            <linearGradient id="sc-sm-card" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0E3456" stopOpacity="0.94" />
              <stop offset="100%" stopColor="#051628" stopOpacity="0.96" />
            </linearGradient>
          </defs>

          <g className="service-scene-depth-1">
            <rect
              x="42"
              y="92"
              width="210"
              height="248"
              rx="22"
              transform="rotate(-9 147 216)"
              fill="rgba(10,42,74,0.44)"
              stroke="rgba(63,214,255,0.28)"
              strokeWidth="1.2"
            />
            <rect
              x="82"
              y="72"
              width="216"
              height="258"
              rx="22"
              transform="rotate(-3.5 190 201)"
              fill="rgba(8,34,60,0.72)"
              stroke="rgba(63,214,255,0.4)"
              strokeWidth="1.2"
            />
          </g>

          <g className="service-scene-depth-2">
            <rect
              x="122"
              y="54"
              width="226"
              height="294"
              rx="22"
              fill="url(#sc-sm-card)"
              stroke="rgba(63,214,255,0.48)"
              strokeWidth="1.4"
            />
            <circle cx="152" cy="84" r="13" fill="#3FD6FF" fillOpacity="0.85" />
            <circle cx="152" cy="84" r="13" fill="none" stroke="#2BE38B" strokeWidth="1.4" strokeOpacity="0.65" />
            <rect x="174" y="75" width="84" height="7" rx="3.5" fill="rgba(255,255,255,0.5)" />
            <rect x="174" y="88" width="52" height="5" rx="2.5" fill="rgba(63,214,255,0.45)" />
            <circle cx="326" cy="84" r="4.5" fill="#2BE38B" />

            <rect x="138" y="108" width="194" height="176" rx="14" fill="url(#sc-sm-art)" stroke="rgba(63,214,255,0.34)" />
            <circle cx="288" cy="144" r="20" fill="rgba(255,255,255,0.22)" />
            <path d="M138 242 Q194 186 244 224 T332 198 V270 Q332 284 318 284 H152 Q138 284 138 270 Z" fill="rgba(4,21,42,0.48)" />
            <path d="M138 262 Q204 220 264 252 T332 232 V270 Q332 284 318 284 H152 Q138 284 138 270 Z" fill="rgba(43,227,139,0.25)" />

            <rect x="138" y="300" width="44" height="28" rx="14" fill="rgba(43,227,139,0.18)" stroke="rgba(43,227,139,0.55)" />
            <path
              d="M160 321.5l-1.1-1c-4-3.6-6.6-6-6.6-8.9 0-2.4 1.9-4.2 4.2-4.2 1.3 0 2.6.6 3.5 1.6.9-1 2.2-1.6 3.5-1.6 2.3 0 4.2 1.8 4.2 4.2 0 2.9-2.6 5.3-6.6 8.9l-1.1 1z"
              fill="#2BE38B"
            />
            <path
              d="M210 318a2 2 0 0 1-2 2h-11l-4 4v-14a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2z"
              fill="none"
              stroke="#3FD6FF"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <rect x="272" y="311" width="60" height="6" rx="3" fill="rgba(255,255,255,0.24)" />
          </g>

          <g className="service-scene-depth-3">
            <g className="service-float-a">
              <rect x="256" y="10" width="48" height="48" rx="14" transform="rotate(10 280 34)" fill="rgba(7,38,36,0.94)" stroke="rgba(43,227,139,0.55)" strokeWidth="1.2" />
              <path
                d="M280 43.2l-1.4-1.3c-5-4.5-8.2-7.4-8.2-11 0-3 2.3-5.2 5.2-5.2 1.7 0 3.3.8 4.4 2 1.1-1.2 2.7-2 4.4-2 2.9 0 5.2 2.2 5.2 5.2 0 3.6-3.2 6.5-8.2 11l-1.4 1.3z"
                fill="#2BE38B"
              />
            </g>
            <g className="service-float-b">
              <rect x="302" y="96" width="44" height="44" rx="13" transform="rotate(-11 324 118)" fill="rgba(7,33,54,0.94)" stroke="rgba(63,214,255,0.58)" strokeWidth="1.2" />
              <path
                d="M332 121a1.8 1.8 0 0 1-1.8 1.8h-9.4l-3.6 3.4v-12.4a1.8 1.8 0 0 1 1.8-1.8h11.2a1.8 1.8 0 0 1 1.8 1.8z"
                fill="none"
                stroke="#3FD6FF"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </g>
            {!hideTags && (
              <>
                <SvgCursorTag x={18} y={138} width={78} label={t('servicesSection.tags.designer')} floatClass="service-float-b" />
                <SvgCursorTag x={30} y={292} width={88} label={t('servicesSection.tags.copywriter')} green floatClass="service-float-c" />
              </>
            )}
          </g>
        </svg>
      );

    case 'video':
      return (
        <svg viewBox="0 0 180 288" {...svgProps}>
          <defs>
            <linearGradient id="sc-vid-bg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0A4D8C" stopOpacity="0.88" />
              <stop offset="55%" stopColor="#071D33" />
              <stop offset="100%" stopColor="#030D18" />
            </linearGradient>
            <linearGradient id="sc-vid-bar" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3FD6FF" />
              <stop offset="100%" stopColor="#2BE38B" />
            </linearGradient>
          </defs>

          <g className="service-scene-depth-1">
            <rect x="2" y="2" width="176" height="284" rx="29" fill="rgba(63,214,255,0.06)" stroke="rgba(63,214,255,0.22)" strokeWidth="1.2" />
          </g>

          <g className="service-scene-depth-2">
            <rect x="8" y="8" width="164" height="272" rx="24" fill="rgba(6,24,44,0.96)" stroke="rgba(63,214,255,0.52)" strokeWidth="1.4" />
            <rect x="70" y="18" width="40" height="4.5" rx="2.25" fill="rgba(255,255,255,0.22)" />

            <rect x="18" y="30" width="144" height="162" rx="16" fill="url(#sc-vid-bg)" stroke="rgba(63,214,255,0.34)" />
            <circle cx="90" cy="108" r="32" fill="rgba(43,227,139,0.14)" stroke="rgba(43,227,139,0.85)" strokeWidth="1.8" />
            <polygon points="82,94 107,108 82,122" fill="#2BE38B" />

            <rect x="30" y="174" width="120" height="5" rx="2.5" fill="rgba(255,255,255,0.16)" />
            <rect x="30" y="174" width="80" height="5" rx="2.5" fill="url(#sc-vid-bar)" />

            {WAVE_HEIGHTS.map((h, i) => (
              <rect
                key={i}
                x={22 + i * 10}
                y={214 - h / 2}
                width="4.2"
                height={h}
                rx="2.1"
                fill={i === 4 || i === 6 ? '#2BE38B' : i % 2 === 0 ? '#3FD6FF' : '#1EA4E0'}
                fillOpacity={i === 4 || i === 6 ? 1 : i % 2 === 0 ? 0.88 : 0.56}
              />
            ))}

            <rect x="18" y="238" width="44" height="28" rx="6" fill="rgba(63,214,255,0.34)" stroke="rgba(63,214,255,0.52)" />
            <rect x="68" y="238" width="44" height="28" rx="6" fill="rgba(43,227,139,0.28)" stroke="rgba(43,227,139,0.55)" />
            <rect x="118" y="238" width="44" height="28" rx="6" fill="rgba(30,164,224,0.28)" stroke="rgba(255,255,255,0.22)" />
            <rect x="89" y="233" width="2.6" height="38" rx="1.3" fill="#2BE38B" />
            <circle cx="90.3" cy="233" r="3.8" fill="#2BE38B" />
          </g>

          {!hideTags && (
            <g className="service-scene-depth-3 sc-tag-collapsible">
              <g className="service-float-a">
                <rect x="122" y="40" width="32" height="32" rx="10" transform="rotate(-10 138 56)" fill="rgba(7,33,54,0.92)" stroke="rgba(63,214,255,0.55)" />
                <circle cx="133" cy="51" r="2.6" fill="none" stroke="#3FD6FF" strokeWidth="1.6" />
                <circle cx="133" cy="61" r="2.6" fill="none" stroke="#3FD6FF" strokeWidth="1.6" />
                <path d="M145 49l-10 10M139 56l6 6M135 53l4 3" fill="none" stroke="#3FD6FF" strokeWidth="1.6" strokeLinecap="round" />
              </g>
            </g>
          )}
        </svg>
      );

    case 'branding':
      return (
        <svg viewBox="0 0 210 210" {...svgProps}>
          <g className="service-scene-depth-1">
            <rect x="10" y="10" width="194" height="194" rx="40" fill="rgba(63,214,255,0.03)" stroke="rgba(63,214,255,0.16)" strokeWidth="1.2" />
            <rect x="28" y="28" width="166" height="166" rx="34" fill="rgba(63,214,255,0.04)" stroke="rgba(63,214,255,0.26)" strokeWidth="1.2" />
            <rect x="46" y="46" width="136" height="136" rx="28" fill="rgba(30,164,224,0.06)" stroke="rgba(63,214,255,0.38)" strokeWidth="1.3" />
            <rect x="64" y="64" width="106" height="106" rx="22" fill="rgba(30,164,224,0.1)" stroke="#1EA4E0" strokeOpacity="0.52" strokeWidth="1.3" />
          </g>

          <g className="service-scene-depth-2">
            <rect x="82" y="82" width="76" height="76" rx="18" fill="rgba(7,29,51,0.95)" stroke="rgba(63,214,255,0.68)" strokeWidth="1.5" />
            <image
              href="/images/logo-icon.webp"
              x="98"
              y="98"
              width="44"
              height="44"
              preserveAspectRatio="xMidYMid meet"
            />
          </g>

          <g className="service-scene-depth-3">
            <g className="service-float-c">
              <rect x="102" y="168" width="96" height="30" rx="15" fill="rgba(4,20,37,0.94)" stroke="rgba(63,214,255,0.34)" strokeWidth="1.1" />
              <circle cx="120" cy="183" r="8.5" fill="#3FD6FF" />
              <circle cx="140" cy="183" r="8.5" fill="#1EA4E0" />
              <circle cx="160" cy="183" r="8.5" fill="#0A4D8C" />
              <circle cx="180" cy="183" r="8.5" fill="#071B2E" stroke="rgba(63,214,255,0.62)" strokeWidth="1.2" />
            </g>
          </g>
        </svg>
      );

    case 'web-design':
      return (
        <svg viewBox="0 0 240 160" {...svgProps}>
          <defs>
            <linearGradient id="sc-web-hero" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0A4D8C" stopOpacity="0.92" />
              <stop offset="55%" stopColor="#1EA4E0" stopOpacity="0.58" />
              <stop offset="100%" stopColor="#3FD6FF" stopOpacity="0.38" />
            </linearGradient>
          </defs>

          <g className="service-scene-depth-2">
            <rect x="8" y="20" width="246" height="156" rx="16" fill="rgba(7,29,51,0.96)" stroke="rgba(63,214,255,0.52)" strokeWidth="1.4" />
            <line x1="8" y1="46" x2="254" y2="46" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
            <circle cx="25" cy="33" r="4" fill="#2BE38B" />
            <circle cx="38" cy="33" r="4" fill="#3FD6FF" />
            <circle cx="51" cy="33" r="4" fill="#1EA4E0" />
            <rect x="68" y="27" width="114" height="12" rx="6" fill="rgba(255,255,255,0.09)" stroke="rgba(63,214,255,0.28)" />

            <rect x="22" y="58" width="214" height="44" rx="9" fill="url(#sc-web-hero)" stroke="rgba(63,214,255,0.42)" />
            <rect x="34" y="70" width="84" height="7" rx="3.5" fill="rgba(255,255,255,0.62)" />
            <rect x="34" y="83" width="54" height="5" rx="2.5" fill="rgba(255,255,255,0.34)" />
            <rect x="176" y="72" width="46" height="16" rx="8" fill="#2BE38B" fillOpacity="0.9" />

            <rect x="22" y="112" width="102" height="48" rx="8" fill="rgba(30,164,224,0.14)" stroke="rgba(63,214,255,0.36)" />
            <rect x="34" y="124" width="52" height="6" rx="3" fill="rgba(255,255,255,0.4)" />
            <rect x="34" y="136" width="76" height="5" rx="2.5" fill="rgba(63,214,255,0.3)" />

            <rect x="134" y="112" width="102" height="48" rx="8" fill="rgba(63,214,255,0.14)" stroke="rgba(63,214,255,0.38)" />
            <rect x="146" y="124" width="48" height="6" rx="3" fill="rgba(255,255,255,0.4)" />
            <rect x="146" y="136" width="68" height="5" rx="2.5" fill="rgba(43,227,139,0.42)" />
          </g>

          <g className="service-scene-depth-3">
            <g className="service-float-c">
              <rect x="190" y="2" width="38" height="38" rx="11" transform="rotate(8 209 21)" fill="rgba(7,33,54,0.95)" stroke="rgba(63,214,255,0.6)" strokeWidth="1.2" />
              <path d="M214 15l6 6-6 6M204 15l-6 6 6 6" fill="none" stroke="#3FD6FF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            {!hideTags && (
              <>
                <SvgCursorTag x={4} y={66} width={58} label={t('servicesSection.tags.design')} floatClass="service-float-a" />
                <SvgCursorTag x={10} y={118} width={76} label={t('servicesSection.tags.developer')} green floatClass="service-float-b" />
              </>
            )}
          </g>
        </svg>
      );

    case 'seo':
      return (
        <svg viewBox="0 0 340 176" {...svgProps}>
          <g className="service-scene-depth-1">
            <path d="M18 176A156 156 0 0 1 330 176" fill="none" stroke="#3FD6FF" strokeOpacity="0.16" strokeWidth="1.2" />
            <path d="M58 176A116 116 0 0 1 290 176" fill="none" stroke="#3FD6FF" strokeOpacity="0.26" strokeWidth="1.2" />
            <path d="M98 176A76 76 0 0 1 250 176" fill="none" stroke="#1EA4E0" strokeOpacity="0.38" strokeWidth="1.3" />
            <circle cx="88" cy="84" r="3.5" fill="#3FD6FF" fillOpacity="0.72" />
            <circle cx="242" cy="52" r="4" fill="#2BE38B" fillOpacity="0.82" />
            <circle cx="298" cy="108" r="3" fill="#3FD6FF" fillOpacity="0.6" />
          </g>

          <g className="service-scene-depth-2">
            <rect x="26" y="10" width="266" height="36" rx="18" fill="rgba(7,29,51,0.95)" stroke="rgba(63,214,255,0.52)" strokeWidth="1.3" />
            <circle cx="50" cy="28" r="7" fill="none" stroke="#3FD6FF" strokeWidth="2.1" />
            <path d="M55 33l5 5" stroke="#3FD6FF" strokeWidth="2.1" strokeLinecap="round" />
            <rect x="70" y="24.5" width="126" height="7" rx="3.5" fill="rgba(255,255,255,0.45)" />
            <circle cx="272" cy="28" r="4" fill="#2BE38B" />

            <rect x="26" y="56" width="266" height="114" rx="16" fill="rgba(7,29,51,0.92)" stroke="rgba(63,214,255,0.28)" strokeWidth="1.2" />
            <rect x="38" y="68" width="242" height="36" rx="10" fill="rgba(43,227,139,0.13)" stroke="rgba(43,227,139,0.55)" />
            <circle cx="54" cy="86" r="5" fill="#2BE38B" />
            <rect x="68" y="79" width="120" height="6.5" rx="3.25" fill="rgba(255,255,255,0.72)" />
            <rect x="68" y="90" width="76" height="4.5" rx="2.25" fill="rgba(43,227,139,0.55)" />
            <path d="M262 93V79M256 85l6-6 6 6" fill="none" stroke="#2BE38B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

            <circle cx="54" cy="122" r="3.5" fill="rgba(255,255,255,0.34)" />
            <rect x="68" y="119" width="110" height="6" rx="3" fill="rgba(255,255,255,0.28)" />
            <circle cx="54" cy="148" r="3.5" fill="rgba(255,255,255,0.24)" />
            <rect x="68" y="145" width="84" height="6" rx="3" fill="rgba(255,255,255,0.18)" />
          </g>

          <g className="service-scene-depth-3">
            <g className="service-float-b">
              <rect x="220" y="94" width="110" height="70" rx="14" fill="rgba(7,33,54,0.96)" stroke="rgba(63,214,255,0.58)" strokeWidth="1.3" />
              <path d="M234 150 L256 138 L276 142 L298 122 L316 108 V152 H234 Z" fill="rgba(63,214,255,0.2)" />
              <polyline points="234,150 256,138 276,142 298,122 316,108" fill="none" stroke="#3FD6FF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="316" cy="108" r="4.5" fill="#2BE38B" />
            </g>
          </g>
        </svg>
      );

    case 'meta-ads':
      return (
        <svg viewBox="0 0 340 184" {...svgProps}>
          <defs>
            <linearGradient id="sc-ad-media" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0A4D8C" stopOpacity="0.9" />
              <stop offset="55%" stopColor="#1EA4E0" stopOpacity="0.56" />
              <stop offset="100%" stopColor="#3FD6FF" stopOpacity="0.38" />
            </linearGradient>
          </defs>

          <g className="service-scene-depth-1">
            <path d="M48 48 C88 48 92 86 128 90" fill="none" stroke="#3FD6FF" strokeOpacity="0.55" strokeWidth="1.6" strokeDasharray="4 4" />
            <path d="M40 96 H128" fill="none" stroke="#2BE38B" strokeOpacity="0.6" strokeWidth="1.6" strokeDasharray="4 4" />
            <path d="M48 144 C88 144 92 110 128 106" fill="none" stroke="#1EA4E0" strokeOpacity="0.55" strokeWidth="1.6" strokeDasharray="4 4" />

            <g transform="translate(30 48)">
              <circle r="17" fill="#08243E" stroke="#3FD6FF" strokeOpacity="0.58" strokeWidth="1.4" />
              <circle cy="-4" r="4.4" fill="#3FD6FF" />
              <path d="M-7.5 8C-7.5 3.2 7.5 3.2 7.5 8" fill="none" stroke="#3FD6FF" strokeWidth="2" strokeLinecap="round" />
            </g>
            <g transform="translate(22 96)">
              <circle r="16" fill="#072629" stroke="#2BE38B" strokeOpacity="0.62" strokeWidth="1.4" />
              <circle cy="-3.6" r="4" fill="#2BE38B" />
              <path d="M-6.8 7.5C-6.8 3 6.8 3 6.8 7.5" fill="none" stroke="#2BE38B" strokeWidth="2" strokeLinecap="round" />
            </g>
            <g transform="translate(30 144)">
              <circle r="16" fill="#08243E" stroke="#1EA4E0" strokeOpacity="0.58" strokeWidth="1.4" />
              <circle cy="-3.6" r="4" fill="#1EA4E0" />
              <path d="M-6.8 7.5C-6.8 3 6.8 3 6.8 7.5" fill="none" stroke="#1EA4E0" strokeWidth="2" strokeLinecap="round" />
            </g>
          </g>

          <g className="service-scene-depth-2">
            <rect x="128" y="34" width="204" height="142" rx="18" fill="rgba(7,29,51,0.96)" stroke="rgba(63,214,255,0.52)" strokeWidth="1.4" />
            <rect x="142" y="46" width="76" height="20" rx="10" fill="rgba(63,214,255,0.16)" stroke="rgba(63,214,255,0.45)" />
            <text x="180" y="59.5" textAnchor="middle" fontSize="10" fontWeight="600" fill="#3FD6FF">
              {t('servicesSection.tags.sponsored')}
            </text>
            <circle cx="298" cy="56" r="2" fill="rgba(255,255,255,0.42)" />
            <circle cx="306" cy="56" r="2" fill="rgba(255,255,255,0.42)" />
            <circle cx="314" cy="56" r="2" fill="rgba(255,255,255,0.42)" />

            <rect x="142" y="74" width="176" height="62" rx="10" fill="url(#sc-ad-media)" stroke="rgba(63,214,255,0.34)" />
            <path d="M142 136V108Q192 84 242 104T318 88V126Q318 136 308 136H152Q142 136 142 136Z" fill="rgba(4,21,42,0.46)" />
            <circle cx="284" cy="92" r="9.5" fill="rgba(43,227,139,0.58)" />

            <rect x="142" y="148" width="92" height="6.5" rx="3.25" fill="rgba(255,255,255,0.52)" />
            <rect x="142" y="159" width="56" height="4.5" rx="2.25" fill="rgba(255,255,255,0.24)" />
            <rect x="266" y="146" width="52" height="20" rx="10" fill="#2BE38B" fillOpacity="0.9" />
          </g>

          <g className="service-scene-depth-3">
            <g className="service-float-a">
              <rect x="122" y="4" width="66" height="26" rx="13" fill="rgba(7,38,36,0.95)" stroke="rgba(43,227,139,0.65)" strokeWidth="1.2" />
              <text x="148" y="20.5" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">
                {t('servicesSection.tags.cpl')}
              </text>
              <path d="M172 11.5v10.5M167.5 18l4.5 4 4.5-4" fill="none" stroke="#2BE38B" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <g className="service-float-c">
              <rect x="254" y="8" width="66" height="26" rx="13" fill="rgba(7,33,54,0.95)" stroke="rgba(63,214,255,0.62)" strokeWidth="1.2" />
              <text x="280" y="24.5" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">
                {t('servicesSection.tags.ctr')}
              </text>
              <path d="M304 26.5V16M299.5 20l4.5-4 4.5 4" fill="none" stroke="#3FD6FF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </g>
        </svg>
      );
  }
};

export default ServiceBentoScene;
