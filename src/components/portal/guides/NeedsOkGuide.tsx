import React from 'react';
import { CalloutBadge, GuideCardFrame } from './GuideShell';
import { useI18n } from '@/i18n/useI18n';

export const NeedsOkGuide: React.FC = () => {
  const { t } = useI18n();

  return (
    <GuideCardFrame>
      <div className="rounded-xl border border-dashed border-brand-cyan/25 bg-brand-navy/40 p-3.5 sm:p-4 space-y-3.5">
        <svg
          viewBox="0 0 560 154"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          dir="ltr"
          className="w-full h-auto"
          aria-hidden="true"
        >
          {/* Outer item card wireframe */}
          <rect
            x="2"
            y="2"
            width="556"
            height="150"
            rx="14"
            stroke="rgba(63,214,255,0.4)"
            strokeWidth="1.25"
            strokeDasharray="4 3"
            fill="rgba(2,9,17,0.55)"
          />

          {/* Image thumbnail with mountain icon */}
          <rect
            x="16"
            y="16"
            width="84"
            height="70"
            rx="10"
            stroke="rgba(63,214,255,0.5)"
            strokeWidth="1.25"
            fill="rgba(6,31,53,0.55)"
          />
          <circle cx="38" cy="34" r="5" stroke="rgba(63,214,255,0.55)" strokeWidth="1.2" />
          <path
            d="M25 70L43 50L56 63L67 53L88 70"
            stroke="rgba(63,214,255,0.6)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Video thumbnail with play icon */}
          <rect
            x="110"
            y="16"
            width="84"
            height="70"
            rx="10"
            stroke="rgba(63,214,255,0.55)"
            strokeWidth="1.25"
            fill="rgba(6,31,53,0.65)"
          />
          <circle
            cx="152"
            cy="51"
            r="14"
            stroke="rgba(43,227,139,0.65)"
            strokeWidth="1.25"
            fill="rgba(43,227,139,0.08)"
          />
          <path
            d="M148.5 45.5L158.5 51L148.5 56.5V45.5Z"
            stroke="#2BE38B"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />

          {/* Title & summary skeleton lines */}
          <rect
            x="210"
            y="18"
            width="58"
            height="14"
            rx="7"
            stroke="rgba(63,214,255,0.45)"
            strokeWidth="1"
          />
          <line
            x1="210"
            y1="46"
            x2="386"
            y2="46"
            stroke="rgba(63,214,255,0.58)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <line
            x1="210"
            y1="61"
            x2="350"
            y2="61"
            stroke="rgba(63,214,255,0.38)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <line
            x1="210"
            y1="75"
            x2="310"
            y2="75"
            stroke="rgba(63,214,255,0.28)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Preview link chip + callout 1 */}
          <rect
            x="430"
            y="18"
            width="106"
            height="28"
            rx="14"
            stroke="rgba(63,214,255,0.55)"
            strokeWidth="1.2"
            fill="rgba(6,31,53,0.7)"
          />
          <text
            x="475"
            y="36"
            textAnchor="middle"
            fill="rgba(63,214,255,0.9)"
            fontSize="11"
            fontWeight="600"
          >
            {t('portal.guides.needsOk.previewChip')}
          </text>
          <path
            d="M510 29H517V36M517 29L510 36"
            stroke="rgba(63,214,255,0.8)"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="536" cy="18" r="9" fill="#061F35" stroke="#3FD6FF" strokeWidth="1.25" />
          <text x="536" y="22" textAnchor="middle" fill="#3FD6FF" fontSize="10" fontWeight="700">
            1
          </text>

          {/* Approve button skeleton + callout 2 */}
          <rect
            x="16"
            y="104"
            width="146"
            height="32"
            rx="16"
            stroke="rgba(43,227,139,0.65)"
            strokeWidth="1.25"
            fill="rgba(43,227,139,0.12)"
          />
          <path
            d="M36 120L40 124L48 116"
            stroke="#2BE38B"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="56"
            y1="120"
            x2="136"
            y2="120"
            stroke="rgba(43,227,139,0.65)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="162" cy="104" r="9" fill="#061F35" stroke="#3FD6FF" strokeWidth="1.25" />
          <text x="162" y="108" textAnchor="middle" fill="#3FD6FF" fontSize="10" fontWeight="700">
            2
          </text>

          {/* Request changes button skeleton + comment box + callout 3 */}
          <rect
            x="182"
            y="104"
            width="174"
            height="32"
            rx="16"
            stroke="rgba(63,214,255,0.48)"
            strokeWidth="1.25"
            strokeDasharray="3 2"
            fill="rgba(6,31,53,0.5)"
          />
          <line
            x1="202"
            y1="120"
            x2="334"
            y2="120"
            stroke="rgba(63,214,255,0.5)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <rect
            x="372"
            y="102"
            width="164"
            height="36"
            rx="9"
            stroke="rgba(63,214,255,0.38)"
            strokeWidth="1.15"
            strokeDasharray="3 2.5"
          />
          <line
            x1="384"
            y1="115"
            x2="494"
            y2="115"
            stroke="rgba(63,214,255,0.38)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <line
            x1="384"
            y1="126"
            x2="454"
            y2="126"
            stroke="rgba(63,214,255,0.25)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="356" cy="104" r="9" fill="#061F35" stroke="#3FD6FF" strokeWidth="1.25" />
          <text x="356" y="108" textAnchor="middle" fill="#3FD6FF" fontSize="10" fontWeight="700">
            3
          </text>
        </svg>

        {/* Three numbered callout captions */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
          <div className="flex items-center gap-2 text-xs text-brand-mist">
            <CalloutBadge number={1} />
            <span>{t('portal.guides.needsOk.callout1')}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-brand-mist">
            <CalloutBadge number={2} />
            <span>{t('portal.guides.needsOk.callout2')}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-brand-mist">
            <CalloutBadge number={3} />
            <span>{t('portal.guides.needsOk.callout3')}</span>
          </div>
        </div>
      </div>
    </GuideCardFrame>
  );
};
