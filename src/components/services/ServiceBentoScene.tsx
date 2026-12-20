import React from 'react';
import type { ServiceSlug } from '@/data/services';
import { useI18n } from '@/i18n/useI18n';

interface ServiceBentoSceneProps {
  slug: ServiceSlug;
  hideTags?: boolean;
  size?: 'full' | 'compact';
}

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
          <circle cx="77" cy="77" r="4.5" fill="#075AA1" />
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

const WAVE_PATH_CYAN = 'M72 226v8M90 219v22M108 217v26M144 223v14M162 222v16M180 221v18M198 226v8';
const WAVE_PATH_AZURE = 'M81 223v14M99 224v12M135 222v16M153 218v24M171 225v10M189 224v12';
const WAVE_PATH_GREEN = 'M117 218v24M126 216v28';

const CursorTag: React.FC<{
  x: number;
  y: number;
  w: number;
  label: string;
  tone?: 'cyan' | 'green' | 'azure';
  cls?: string;
}> = ({ x, y, w, label, tone = 'cyan', cls = '' }) => {
  const s = tone === 'green' ? '#2BE38B' : tone === 'azure' ? '#1EA4E0' : '#3FD6FF';
  const f = tone === 'green' ? '#062222' : '#061C30';
  return (
    <g transform={`translate(${x} ${y})`} className={`sc-tag-collapsible ${cls}`}>
      <path d="M0 0 5 12 7 7 12 5Z" fill={s} />
      <rect x="10" y="9" width={w} height="20" rx="10" fill={f} stroke={s} strokeOpacity=".62" />
      <text x={10 + w / 2} y="22" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#E6F8FF">{label}</text>
    </g>
  );
};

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
  const cls = 'w-full h-full block select-none pointer-events-none';

  switch (slug) {
    case 'social-media':
      return (
        <svg viewBox="0 0 510 320" preserveAspectRatio="xMaxYMax meet" role="img" aria-label={aria} className={cls}>
          <defs>
            <linearGradient id="sm-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0D3152" stopOpacity=".88" /><stop offset="1" stopColor="#041322" stopOpacity=".96" /></linearGradient>
            <linearGradient id="sm-p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3FD6FF" stopOpacity=".5" /><stop offset=".55" stopColor="#1EA4E0" stopOpacity=".4" /><stop offset="1" stopColor="#075AA1" stopOpacity=".86" /></linearGradient>
          </defs>
          <g className="service-scene-depth-1">
            <rect x="24" y="34" width="460" height="286" rx="22" fill="#071F36" fillOpacity=".38" stroke="#3FD6FF" strokeOpacity=".14" />
            <path d="M14 60v0m0 40v0m0 40v0M496 40v0m0 40v0m0 40v0" stroke="#3FD6FF" strokeOpacity=".22" strokeWidth="3" strokeLinecap="round" />
          </g>
          <g className="service-scene-depth-2">
            <rect x="44" y="14" width="448" height="314" rx="22" fill="url(#sm-w)" stroke="#3FD6FF" strokeOpacity=".34" />
            <path d="M78 14.5h380" stroke="#3FD6FF" strokeOpacity=".45" />
            <path d="M44 46h448" stroke="#fff" strokeOpacity=".08" />
            <path d="M446 30h0" stroke="#2BE38B" strokeWidth="7" strokeLinecap="round" />
            <path d="M460 30h0" stroke="#3FD6FF" strokeWidth="7" strokeLinecap="round" />
            <path d="M474 30h0" stroke="#1EA4E0" strokeWidth="7" strokeLinecap="round" />
            <path d="M74 68h112" stroke="#fff" strokeOpacity=".72" strokeWidth="8.5" strokeLinecap="round" />
            <path d="M76 88h138m-138 13h124m-124 13h142m-142 13h112m-112 13h130m-130 13h92" stroke="#B8D9EE" strokeOpacity=".28" strokeWidth="4.8" strokeLinecap="round" />
            <rect x="74" y="176" width="82" height="26" rx="13" fill="#2BE38B" fillOpacity=".2" stroke="#2BE38B" strokeOpacity=".68" />
            <text x="115" y="193" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#E8FFF3">{t('servicesSection.tags.apply')}</text>
            <rect x="242" y="62" width="226" height="148" rx="14" fill="url(#sm-p)" stroke="#3FD6FF" strokeOpacity=".44" />
            <circle cx="418" cy="100" r="14" fill="#fff" fillOpacity=".24" />
            <path d="M242 184l64-54 42 34 40-26 80 46v12a14 14 0 0 1-14 14H256a14 14 0 0 1-14-14z" fill="#041426" fillOpacity=".46" />
            <path d="M242 194l80-42 72 34 74-26v36a14 14 0 0 1-14 14H256a14 14 0 0 1-14-14z" fill="#2BE38B" fillOpacity=".2" />
            <circle cx="355" cy="136" r="16" fill="none" stroke="#fff" strokeOpacity=".34" />
            <path d="M343 144l8-8 6 6 5-5 6 7" fill="none" stroke="#fff" strokeOpacity=".65" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M62 320A216 146 0 0 1 474 320" fill="#0A2642" fillOpacity=".28" stroke="#3FD6FF" strokeOpacity=".22" />
            <path d="M134 320A140 94 0 0 1 402 320" fill="none" stroke="#3FD6FF" strokeOpacity=".12" strokeDasharray="3 5" />
          </g>
          <g className="service-scene-depth-3">
            <g className="service-float-a"><circle cx="268" cy="264" r="24" fill="#062034" stroke="#2BE38B" strokeOpacity=".6" /><path d="M268 273l-1-1c-4-3.6-6.6-6-6.6-8.7a4 4 0 0 1 7.6-1.7 4 4 0 0 1 7.6 1.7c0 2.7-2.6 5.1-6.6 8.7z" fill="#2BE38B" /></g>
            <g className="service-float-c"><circle cx="150" cy="286" r="19" fill="#061C30" stroke="#3FD6FF" strokeOpacity=".48" /><path d="M157 288a2 2 0 0 1-2 2h-7l-3 3v-10a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z" fill="none" stroke="#3FD6FF" strokeWidth="1.6" /></g>
            <g className="service-float-d"><circle cx="386" cy="286" r="19" fill="#061C30" stroke="#1EA4E0" strokeOpacity=".5" /><path d="M380 286l12-6-4 12-2.6-4.4z" fill="none" stroke="#3FD6FF" strokeWidth="1.5" /></g>
            {!hideTags && <><CursorTag x={10} y={82} w={84} label={t('servicesSection.tags.copywriter')} cls="service-float-b" /><CursorTag x={136} y={196} w={76} label={t('servicesSection.tags.manager')} tone="green" cls="service-float-c" /><CursorTag x={372} y={198} w={78} label={t('servicesSection.tags.designer')} tone="azure" cls="service-float-a" /></>}
          </g>
        </svg>
      );

    case 'video':
      return (
        <svg viewBox="0 0 268 310" preserveAspectRatio="xMidYMax meet" role="img" aria-label={aria} className={cls}>
          <defs>
            <linearGradient id="vd-s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#075AA1" stopOpacity=".88" /><stop offset=".6" stopColor="#071D33" /><stop offset="1" stopColor="#030D18" /></linearGradient>
            <linearGradient id="vd-b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3FD6FF" /><stop offset="1" stopColor="#2BE38B" /></linearGradient>
          </defs>
          <g className="service-scene-depth-1">
            <g transform="rotate(-11 72 184)">
              <rect x="14" y="138" width="112" height="82" rx="14" fill="#0A2A4A" fillOpacity=".48" stroke="#3FD6FF" strokeOpacity=".28" />
              <path d="M28 161h64" stroke="#fff" strokeOpacity=".34" strokeWidth="5.5" strokeLinecap="round" />
              <path d="M28 174h46" stroke="#3FD6FF" strokeOpacity=".3" strokeWidth="4" strokeLinecap="round" />
              <rect x="28" y="192" width="38" height="14" rx="7" fill="#2BE38B" fillOpacity=".22" stroke="#2BE38B" strokeOpacity=".48" />
            </g>
            <path d="M24 276h220" stroke="#3FD6FF" strokeOpacity=".12" strokeDasharray="3 5" />
          </g>
          <g className="service-scene-depth-2">
            <rect x="58" y="24" width="152" height="278" rx="26" fill="#06182C" stroke="#3FD6FF" strokeOpacity=".46" />
            <path d="M88 24.5h92" stroke="#3FD6FF" strokeOpacity=".58" />
            <path d="M116 36h36" stroke="#fff" strokeOpacity=".2" strokeWidth="4" strokeLinecap="round" />
            <rect x="68" y="46" width="132" height="162" rx="16" fill="url(#vd-s)" stroke="#3FD6FF" strokeOpacity=".3" />
            <circle cx="134" cy="118" r="29" fill="#2BE38B" fillOpacity=".14" stroke="#2BE38B" strokeWidth="1.6" />
            <path d="M127 105l22 13-22 13z" fill="#2BE38B" />
            <path d="M82 190h104" stroke="#fff" strokeOpacity=".16" strokeWidth="4.4" strokeLinecap="round" />
            <path d="M82 190h70" stroke="url(#vd-b)" strokeWidth="4.4" strokeLinecap="round" />
            <path d={WAVE_PATH_CYAN} stroke="#3FD6FF" strokeWidth="3.6" strokeLinecap="round" />
            <path d={WAVE_PATH_AZURE} stroke="#1EA4E0" strokeWidth="3.6" strokeLinecap="round" strokeOpacity=".62" />
            <path d={WAVE_PATH_GREEN} stroke="#2BE38B" strokeWidth="3.6" strokeLinecap="round" />
            <rect x="68" y="254" width="40" height="32" rx="6" fill="#3FD6FF" fillOpacity=".3" stroke="#3FD6FF" strokeOpacity=".48" />
            <rect x="114" y="254" width="40" height="32" rx="6" fill="#2BE38B" fillOpacity=".25" stroke="#2BE38B" strokeOpacity=".52" />
            <rect x="160" y="254" width="40" height="32" rx="6" fill="#1EA4E0" fillOpacity=".26" stroke="#fff" strokeOpacity=".22" />
            <path d="M134 250v40" stroke="#2BE38B" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="134" cy="249" r="3.4" fill="#2BE38B" />
          </g>
          <g className="service-scene-depth-3">
            <g className="service-float-a"><g transform="rotate(-13 38 74)"><rect x="16" y="52" width="44" height="44" rx="12" fill="#08243E" stroke="#3FD6FF" strokeOpacity=".5" /><path d="M33 66l14 8-14 8z" fill="#3FD6FF" /></g></g>
            <g className="service-float-b"><g transform="rotate(11 228 84)"><rect x="206" y="62" width="44" height="44" rx="12" fill="#08243E" stroke="#3FD6FF" strokeOpacity=".48" /><circle cx="222" cy="78" r="3" fill="none" stroke="#3FD6FF" strokeWidth="1.6" /><circle cx="222" cy="90" r="3" fill="none" stroke="#3FD6FF" strokeWidth="1.6" /><path d="M236 76l-12 12m4-4l8 8" stroke="#3FD6FF" strokeWidth="1.6" strokeLinecap="round" /></g></g>
            <g className="service-float-c"><g transform="rotate(8 36 228)"><rect x="16" y="208" width="40" height="40" rx="11" fill="#07242A" stroke="#2BE38B" strokeOpacity=".5" /><path d="M39 220v12a3.5 3.5 0 1 1-2-3.2V222l7-2v8" fill="none" stroke="#2BE38B" strokeWidth="1.7" strokeLinecap="round" /></g></g>
            {!hideTags && <g className="service-float-d sc-tag-collapsible"><g transform="rotate(-8 228 216)"><rect x="196" y="202" width="62" height="28" rx="10" fill="#061C30" stroke="#3FD6FF" strokeOpacity=".58" /><text x="227" y="220" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#DDF7FF">{t('servicesSection.tags.reel')}</text></g></g>}
          </g>
        </svg>
      );

    case 'branding':
      return (
        <svg viewBox="0 0 268 122" preserveAspectRatio="xMidYMax meet" role="img" aria-label={aria} className={cls}>
          <g className="service-scene-depth-1">
            <rect x="16" y="2" width="236" height="162" rx="34" fill="rgba(63,214,255,0.015)" stroke="rgba(63,214,255,0.09)" />
            <rect x="34" y="10" width="200" height="146" rx="30" fill="rgba(63,214,255,0.025)" stroke="rgba(63,214,255,0.16)" />
            <rect x="52" y="18" width="164" height="130" rx="26" fill="rgba(30,164,224,0.04)" stroke="rgba(63,214,255,0.24)" />
            <rect x="70" y="26" width="128" height="114" rx="22" fill="rgba(30,164,224,0.06)" stroke="rgba(63,214,255,0.34)" />
            <rect x="88" y="34" width="92" height="98" rx="18" fill="rgba(30,164,224,0.09)" stroke="rgba(30,164,224,0.48)" />
            <rect x="104" y="42" width="60" height="60" rx="15" fill="rgba(7,29,51,0.92)" stroke="rgba(63,214,255,0.68)" strokeWidth="1.3" />
          </g>

          <g className="service-scene-depth-2">
            <line x1="114" y1="42.5" x2="154" y2="42.5" stroke="rgba(255,255,255,0.42)" />
            <image href="/images/logo-icon.webp" x="116" y="54" width="36" height="36" preserveAspectRatio="xMidYMid meet" />
          </g>

          <g className="service-scene-depth-3">
            <g className="service-float-c">
              <rect x="14" y="84" width="84" height="26" rx="13" fill="rgba(4,20,37,0.94)" stroke="rgba(63,214,255,0.34)" />
              <circle cx="29" cy="97" r="7" fill="#3FD6FF" />
              <circle cx="47" cy="97" r="7" fill="#1EA4E0" />
              <circle cx="65" cy="97" r="7" fill="#075AA1" />
              <circle cx="83" cy="97" r="7" fill="#071B2E" stroke="rgba(63,214,255,0.62)" />
            </g>
            {!hideTags && (
              <g className="service-float-a sc-tag-collapsible">
                <rect x="196" y="24" width="46" height="34" rx="11" fill="rgba(7,32,56,0.94)" stroke="rgba(63,214,255,0.48)" />
                <text x="219" y="46" textAnchor="middle" fontSize="14" fontWeight="600" fill="#E6F8FF">
                  {t('servicesSection.tags.aa')}
                </text>
              </g>
            )}
            <g className="service-float-b">
              <circle cx="38" cy="30" r="2.2" fill="#3FD6FF" fillOpacity="0.65" />
            </g>
            <g className="service-float-d">
              <circle cx="232" cy="94" r="2.2" fill="#2BE38B" fillOpacity="0.72" />
            </g>
          </g>
        </svg>
      );

    case 'web-design':
      return (
        <svg viewBox="0 0 268 122" preserveAspectRatio="xMaxYMax meet" role="img" aria-label={aria} className={cls}>
          <g className="service-scene-depth-1">
            <rect x="26" y="6" width="256" height="128" rx="14" fill="rgba(7,29,51,0.4)" stroke="rgba(63,214,255,0.16)" />
          </g>

          {/* Cropped glass code editor */}
          <g className="service-scene-depth-2">
            <rect x="38" y="10" width="246" height="124" rx="13" fill="rgba(5,20,36,0.95)" stroke="rgba(63,214,255,0.42)" strokeWidth="1.2" />
            <line x1="60" y1="10.5" x2="262" y2="10.5" stroke="rgba(63,214,255,0.52)" />
            <line x1="38" y1="28" x2="284" y2="28" stroke="rgba(255,255,255,0.08)" />
            <circle cx="51" cy="19" r="2.7" fill="#2BE38B" />
            <circle cx="60" cy="19" r="2.7" fill="#3FD6FF" />
            <circle cx="69" cy="19" r="2.7" fill="#1EA4E0" />
            <rect x="84" y="16" width="70" height="6" rx="3" fill="rgba(255,255,255,0.09)" />

            <g fontFamily="ui-monospace,SFMono-Regular,monospace" fontSize="7.4" fill="rgba(184,217,238,0.34)">
              <text x="48" y="40">1</text><text x="48" y="50">2</text><text x="48" y="60">3</text>
              <text x="48" y="70">4</text><text x="48" y="80">5</text><text x="48" y="90">6</text>
              <text x="48" y="100">7</text><text x="48" y="110">8</text><text x="48" y="120">9</text>
            </g>
            <g fontFamily="ui-monospace,SFMono-Regular,monospace" fontSize="7.5">
              <text x="61" y="40"><tspan fill="#3FD6FF">&lt;section</tspan> <tspan fill="#2BE38B">class=</tspan><tspan fill="#B8D9EE">&quot;hero&quot;</tspan><tspan fill="#3FD6FF">&gt;</tspan></text>
              <text x="71" y="50"><tspan fill="#1EA4E0">&lt;div</tspan> <tspan fill="#2BE38B">class=</tspan><tspan fill="#B8D9EE">&quot;wrap&quot;</tspan><tspan fill="#1EA4E0">&gt;</tspan></text>
              <text x="81" y="60"><tspan fill="#3FD6FF">&lt;h1&gt;</tspan><tspan fill="#E5F4FF">AdGet Web</tspan><tspan fill="#3FD6FF">&lt;/h1&gt;</tspan></text>
              <text x="81" y="70"><tspan fill="#1EA4E0">&lt;p&gt;</tspan><tspan fill="#B8D9EE">Fast &amp; clear</tspan><tspan fill="#1EA4E0">&lt;/p&gt;</tspan></text>
              <text x="81" y="80"><tspan fill="#2BE38B">&lt;a</tspan> <tspan fill="#3FD6FF">href=</tspan><tspan fill="#B8D9EE">&quot;#start&quot;</tspan><tspan fill="#2BE38B">&gt;</tspan></text>
              <text x="91" y="90"><tspan fill="#E5F4FF">Launch</tspan></text>
              <text x="81" y="100"><tspan fill="#2BE38B">&lt;/a&gt;</tspan></text>
              <text x="71" y="110"><tspan fill="#1EA4E0">&lt;/div&gt;</tspan></text>
              <text x="61" y="120"><tspan fill="#3FD6FF">&lt;/section&gt;</tspan></text>
            </g>
          </g>

          {/* Overlapping floating browser preview + Developer tag */}
          <g className="service-scene-depth-3">
            <g className="service-float-b">
              <rect x="6" y="60" width="76" height="54" rx="9" fill="rgba(7,31,54,0.95)" stroke="rgba(63,214,255,0.58)" strokeWidth="1.1" />
              <circle cx="15" cy="68" r="1.8" fill="#2BE38B" />
              <circle cx="21" cy="68" r="1.8" fill="#3FD6FF" />
              <rect x="13" y="75" width="62" height="16" rx="4" fill="rgba(30,164,224,0.34)" stroke="rgba(63,214,255,0.34)" />
              <rect x="52" y="80" width="17" height="6" rx="3" fill="#2BE38B" />
              <rect x="13" y="96" width="28" height="11" rx="3" fill="rgba(63,214,255,0.16)" />
              <rect x="46" y="96" width="29" height="11" rx="3" fill="rgba(43,227,139,0.16)" />
            </g>
            {!hideTags && (
              <CursorTag x={12} y={14} w={74} label={t('servicesSection.tags.developer')} tone="green" cls="service-float-a" />
            )}
            <g className="service-float-d">
              <circle cx="248" cy="20" r="2.2" fill="#2BE38B" />
            </g>
          </g>
        </svg>
      );

    case 'seo':
      return (
        <svg viewBox="0 0 298 200" preserveAspectRatio="xMaxYMax meet" role="img" aria-label={aria} className={cls}>
          <defs>
            <linearGradient id="seo-wedge" x1=".5" y1="0" x2=".5" y2="1">
              <stop offset="0" stopColor="#3FD6FF" stopOpacity=".28" />
              <stop offset="1" stopColor="#075AA1" stopOpacity=".02" />
            </linearGradient>
            <linearGradient id="seo-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3FD6FF" stopOpacity=".26" />
              <stop offset="1" stopColor="#3FD6FF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g className="service-scene-depth-1">
            <path d="M164 200L66 56A174 174 0 0 1 262 56Z" fill="url(#seo-wedge)" />
            <path d="M126 200a38 38 0 0 1 76 0M94 200a70 70 0 0 1 140 0M62 200a102 102 0 0 1 204 0M30 200a134 134 0 0 1 268 0M-2 200a166 166 0 0 1 332 0" fill="none" stroke="#3FD6FF" strokeOpacity=".26" />
            <path d="M164 200L36 108M164 200L108 42M164 200V32M164 200l58-158M164 200l126-92" stroke="#3FD6FF" strokeOpacity=".15" />
            <path d="M88 118h0M164 96h0M248 126h0" stroke="#3FD6FF" strokeWidth="6.4" strokeLinecap="round" />
            <path d="M122 76h0M208 70h0M272 170h0" stroke="#2BE38B" strokeWidth="6.8" strokeLinecap="round" />
          </g>
          <g className="service-scene-depth-2">
            <rect x="26" y="66" width="212" height="58" rx="14" fill="#071D33" fillOpacity=".84" stroke="#3FD6FF" strokeOpacity=".24" />
            <path d="M40 82h110" stroke="#fff" strokeOpacity=".34" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M40 94h72" stroke="#2BE38B" strokeOpacity=".44" strokeWidth="4.2" strokeLinecap="round" />
            <path d="M40 108h92" stroke="#fff" strokeOpacity=".16" strokeWidth="3.8" strokeLinecap="round" />
            <rect x="18" y="18" width="224" height="36" rx="18" fill="#061C30" fillOpacity=".95" stroke="#3FD6FF" strokeOpacity=".52" strokeWidth="1.2" />
            <path d="M48 18.5h164" stroke="#3FD6FF" strokeOpacity=".52" />
            <circle cx="40" cy="36" r="6.2" fill="none" stroke="#3FD6FF" strokeWidth="1.9" />
            <path d="M44.5 40.5l4 4" stroke="#3FD6FF" strokeWidth="1.9" strokeLinecap="round" />
            <path d="M60 36h112" stroke="#fff" strokeOpacity=".48" strokeWidth="5.8" strokeLinecap="round" />
            <circle cx="222" cy="36" r="3.6" fill="#2BE38B" />
          </g>
          <g className="service-scene-depth-3">
            <g className="service-float-b">
              <rect x="152" y="102" width="132" height="82" rx="14" fill="#061C30" fillOpacity=".95" stroke="#3FD6FF" strokeOpacity=".54" strokeWidth="1.2" />
              <path d="M166 126h104M166 146h104M166 166h104" stroke="#fff" strokeOpacity=".07" />
              <path d="M168 164l24-14 22 5 26-23 26-16v50h-98z" fill="url(#seo-area)" />
              <path d="M168 164l24-14 22 5 26-23 26-16" fill="none" stroke="#3FD6FF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="266" cy="116" r="4.2" fill="#2BE38B" />
            </g>
            <g className="service-float-a">
              <rect x="252" y="24" width="24" height="24" rx="8" fill="#072624" fillOpacity=".94" stroke="#2BE38B" strokeOpacity=".54" />
              <circle cx="264" cy="36" r="3.5" fill="#2BE38B" />
            </g>
            <g className="service-float-d">
              <circle cx="34" cy="166" r="14" fill="#061C30" fillOpacity=".9" stroke="#3FD6FF" strokeOpacity=".4" />
              <circle cx="34" cy="166" r="3.2" fill="#3FD6FF" />
            </g>
          </g>
        </svg>
      );

    case 'meta-ads':
      return (
        <svg viewBox="0 0 298 200" preserveAspectRatio="xMaxYMax meet" role="img" aria-label={aria} className={cls}>
          <defs>
            <linearGradient id="ma-img" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#075AA1" stopOpacity=".9" />
              <stop offset=".54" stopColor="#1EA4E0" stopOpacity=".54" />
              <stop offset="1" stopColor="#3FD6FF" stopOpacity=".34" />
            </linearGradient>
          </defs>
          <g className="service-scene-depth-1">
            <text x="162" y="148" textAnchor="middle" fontSize="112" fontWeight="700" letterSpacing="6" fill="none" stroke="#fff" strokeOpacity=".14">{t('servicesSection.tags.ads')}</text>
            <path d="M50 68h232M50 150h232M280 64v90" stroke="#3FD6FF" strokeOpacity=".15" />
            <text x="162" y="162" textAnchor="middle" fontSize="6.5" fill="#B8D9EE" fillOpacity=".36">24 px</text>
            <text x="278" y="61" textAnchor="end" fontSize="6.5" fill="#B8D9EE" fillOpacity=".36">16 px</text>
            <path d="M44 62c30 0 34 34 60 38" fill="none" stroke="#3FD6FF" strokeOpacity=".52" strokeWidth="1.4" strokeDasharray="3.5 3.5" />
            <path d="M36 112h68" fill="none" stroke="#2BE38B" strokeOpacity=".56" strokeWidth="1.4" strokeDasharray="3.5 3.5" />
            <path d="M44 162c30 0 34-38 60-42" fill="none" stroke="#1EA4E0" strokeOpacity=".52" strokeWidth="1.4" strokeDasharray="3.5 3.5" />
            <g fill="#08243E" strokeWidth="1.2">
              <circle cx="28" cy="62" r="15" stroke="#3FD6FF" strokeOpacity=".58" />
              <circle cx="20" cy="112" r="14" stroke="#2BE38B" strokeOpacity=".6" />
              <circle cx="28" cy="162" r="14" stroke="#1EA4E0" strokeOpacity=".58" />
            </g>
            <path d="M21.5 69c0-4.2 13-4.2 13 0M28 58.5h0" stroke="#3FD6FF" strokeWidth="1.7" strokeLinecap="round" fill="none" />
            <path d="M14 118.5c0-3.9 12-3.9 12 0M20 108.8h0" stroke="#2BE38B" strokeWidth="1.7" strokeLinecap="round" fill="none" />
            <path d="M22 168.5c0-3.9 12-3.9 12 0M28 158.8h0" stroke="#1EA4E0" strokeWidth="1.7" strokeLinecap="round" fill="none" />
            <circle cx="28" cy="58.5" r="3.6" fill="#3FD6FF" />
            <circle cx="20" cy="108.8" r="3.3" fill="#2BE38B" />
            <circle cx="28" cy="158.8" r="3.3" fill="#1EA4E0" />
          </g>
          <g className="service-scene-depth-2">
            <rect x="102" y="46" width="184" height="140" rx="16" fill="#061A2E" fillOpacity=".94" stroke="#3FD6FF" strokeOpacity=".48" strokeWidth="1.2" />
            <path d="M126 46.5h136" stroke="#3FD6FF" strokeOpacity=".52" />
            <rect x="114" y="57" width="68" height="18" rx="9" fill="#3FD6FF" fillOpacity=".16" stroke="#3FD6FF" strokeOpacity=".42" />
            <text x="148" y="69" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="#3FD6FF">{t('servicesSection.tags.sponsored')}</text>
            <path d="M256 66h0M263 66h0M270 66h0" stroke="#fff" strokeOpacity=".42" strokeWidth="3.6" strokeLinecap="round" />
            <rect x="114" y="83" width="160" height="62" rx="10" fill="url(#ma-img)" stroke="#3FD6FF" strokeOpacity=".32" />
            <path d="M114 145v-27q44-22 90-4t70-16v37q0 10-10 10H124z" fill="#041426" fillOpacity=".48" />
            <circle cx="244" cy="100" r="8.5" fill="#2BE38B" fillOpacity=".62" />
            <path d="M116 159h80" stroke="#fff" strokeOpacity=".52" strokeWidth="5.6" strokeLinecap="round" />
            <path d="M116 169h48" stroke="#fff" strokeOpacity=".24" strokeWidth="4.2" strokeLinecap="round" />
            <rect x="228" y="155" width="46" height="18" rx="9" fill="#2BE38B" fillOpacity=".9" />
          </g>
          <g className="service-scene-depth-3">
            <g className="service-float-a">
              <rect x="98" y="12" width="60" height="24" rx="12" fill="#072624" fillOpacity=".95" stroke="#2BE38B" strokeOpacity=".62" />
              <text x="122" y="27.5" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">{t('servicesSection.tags.cpl')}</text>
              <path d="M144 19v9.5m-4-3.5l4 3.6 4-3.6" fill="none" stroke="#2BE38B" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <g className="service-float-c">
              <rect x="218" y="14" width="60" height="24" rx="12" fill="#072136" fillOpacity=".95" stroke="#3FD6FF" strokeOpacity=".6" />
              <text x="242" y="29.5" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">{t('servicesSection.tags.ctr')}</text>
              <path d="M264 31v-9.5m-4 3.5l4-3.6 4 3.6" fill="none" stroke="#3FD6FF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </g>
        </svg>
      );
  }
};

export default ServiceBentoScene;
