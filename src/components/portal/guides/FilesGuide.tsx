import React from 'react';
import { Mail, MessageCircle } from 'lucide-react';
import { CalloutBadge, GuideCardFrame } from './GuideShell';
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from '@/data/site';
import { useI18n } from '@/i18n/useI18n';

const whatsappDigits = WHATSAPP_NUMBER.replace(/[^0-9]/g, '');

interface FilesGuideProps {
  clientName?: string | null;
}

export const FilesGuide: React.FC<FilesGuideProps> = ({ clientName }) => {
  const { t } = useI18n();
  const cleanName = clientName?.trim() || '';

  const waMessage = t('portal.guides.files.uploadWaMessage', {
    nameSuffix: cleanName ? t('portal.guides.files.nameSuffix', { name: cleanName }) : '',
  });
  const whatsAppHref = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(waMessage)}`;

  const emailSubject = t('portal.guides.files.uploadEmailSubject', {
    nameSuffix: cleanName ? t('portal.guides.files.nameDashSuffix', { name: cleanName }) : '',
  });
  const emailBody = t('portal.guides.files.uploadEmailBody', {
    nameLine: cleanName ? t('portal.guides.files.nameBodyLine', { name: cleanName }) : '',
  });
  const emailHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(emailBody)}`;

  return (
    <div className="space-y-5">
      <GuideCardFrame>
        <div className="rounded-xl border border-dashed border-brand-cyan/25 bg-brand-navy/40 p-3.5 sm:p-4 space-y-3">
          <svg
            viewBox="0 0 600 186"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            dir="ltr"
            className="w-full h-auto"
            aria-hidden="true"
          >
            {/* Monthly report wireframe row with small line chart */}
            <rect
              x="2"
              y="2"
              width="596"
              height="62"
              rx="12"
              stroke="rgba(63,214,255,0.48)"
              strokeWidth="1.25"
              strokeDasharray="4 3"
              fill="rgba(6,31,53,0.58)"
            />
            <rect
              x="16"
              y="15"
              width="36"
              height="36"
              rx="9"
              stroke="rgba(63,214,255,0.55)"
              strokeWidth="1.2"
              fill="rgba(63,214,255,0.08)"
            />
            <line
              x1="25"
              y1="27"
              x2="43"
              y2="27"
              stroke="rgba(63,214,255,0.55)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <line
              x1="25"
              y1="34"
              x2="43"
              y2="34"
              stroke="rgba(63,214,255,0.4)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <line
              x1="25"
              y1="41"
              x2="37"
              y2="41"
              stroke="rgba(63,214,255,0.3)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />

            <text x="66" y="29" fill="#FFFFFF" fontSize="13" fontWeight="700" opacity="0.9">
              {t('portal.files.reportTitle')}
            </text>
            <line
              x1="66"
              y1="43"
              x2="230"
              y2="43"
              stroke="rgba(63,214,255,0.38)"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Small line chart wireframe inside Monthly report row */}
            <rect
              x="364"
              y="13"
              width="124"
              height="40"
              rx="8"
              stroke="rgba(63,214,255,0.38)"
              strokeWidth="1"
              fill="rgba(2,9,17,0.6)"
            />
            <line
              x1="376"
              y1="44"
              x2="476"
              y2="44"
              stroke="rgba(63,214,255,0.25)"
              strokeWidth="1"
            />
            <polyline
              points="378,40 398,35 418,37 438,26 456,28 474,19"
              stroke="#2BE38B"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="398" cy="35" r="2.2" fill="#3FD6FF" />
            <circle cx="438" cy="26" r="2.2" fill="#3FD6FF" />
            <circle cx="474" cy="19" r="2.5" fill="#2BE38B" />

            <rect
              x="502"
              y="20"
              width="78"
              height="26"
              rx="13"
              stroke="rgba(63,214,255,0.5)"
              strokeWidth="1.2"
            />
            <line
              x1="518"
              y1="33"
              x2="564"
              y2="33"
              stroke="rgba(63,214,255,0.55)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="580" cy="14" r="9" fill="#061F35" stroke="#3FD6FF" strokeWidth="1.25" />
            <text x="580" y="18" textAnchor="middle" fill="#3FD6FF" fontSize="10" fontWeight="700">
              1
            </text>

            {/* Month-grouped folders wireframe */}
            <rect
              x="2"
              y="76"
              width="596"
              height="108"
              rx="12"
              stroke="rgba(63,214,255,0.38)"
              strokeWidth="1.25"
              strokeDasharray="4 3"
              fill="rgba(2,9,17,0.5)"
            />
            <line
              x1="18"
              y1="93"
              x2="112"
              y2="93"
              stroke="rgba(63,214,255,0.55)"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <line
              x1="2"
              y1="108"
              x2="598"
              y2="108"
              stroke="rgba(63,214,255,0.22)"
              strokeWidth="1"
            />
            <circle cx="580" cy="92" r="9" fill="#061F35" stroke="#3FD6FF" strokeWidth="1.25" />
            <text x="580" y="96" textAnchor="middle" fill="#3FD6FF" fontSize="10" fontWeight="700">
              2
            </text>

            {/* Folder row 1 */}
            <path
              d="M18 122H28L31 125H40C41.1046 125 42 125.895 42 127V136C42 137.105 41.1046 138 40 138H18C16.8954 138 16 137.105 16 136V124C16 122.895 16.8954 122 18 122Z"
              stroke="rgba(63,214,255,0.6)"
              strokeWidth="1.2"
            />
            <line
              x1="54"
              y1="130"
              x2="238"
              y2="130"
              stroke="rgba(63,214,255,0.48)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <rect
              x="512"
              y="120"
              width="68"
              height="20"
              rx="10"
              stroke="rgba(63,214,255,0.42)"
              strokeWidth="1"
            />
            <line
              x1="2"
              y1="146"
              x2="598"
              y2="146"
              stroke="rgba(63,214,255,0.16)"
              strokeWidth="1"
            />

            {/* Folder row 2 */}
            <path
              d="M18 158H28L31 161H40C41.1046 161 42 161.895 42 163V172C42 173.105 41.1046 174 40 174H18C16.8954 174 16 173.105 16 172V160C16 158.895 16.8954 158 18 158Z"
              stroke="rgba(63,214,255,0.6)"
              strokeWidth="1.2"
            />
            <line
              x1="54"
              y1="166"
              x2="200"
              y2="166"
              stroke="rgba(63,214,255,0.42)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <rect
              x="512"
              y="156"
              width="68"
              height="20"
              rx="10"
              stroke="rgba(63,214,255,0.42)"
              strokeWidth="1"
            />
          </svg>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            <div className="flex items-center gap-2 text-xs text-brand-mist">
              <CalloutBadge number={1} />
              <span>{t('portal.guides.files.reportCaption')}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-brand-mist">
              <CalloutBadge number={2} />
              <span>{t('portal.guides.files.foldersCaption')}</span>
            </div>
          </div>
        </div>
      </GuideCardFrame>

      {/* Send us your footage or logos card */}
      <section
        aria-label={t('portal.guides.files.uploadTitle')}
        className="rounded-2xl bg-brand-navy/85 border border-brand-cyan/25 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="min-w-0">
          <h2 className="text-base font-bold text-white">
            {t('portal.guides.files.uploadTitle')}
          </h2>
          <p className="text-xs sm:text-sm text-brand-mist mt-1 break-words">
            {t('portal.guides.files.uploadDesc', { email: CONTACT_EMAIL })}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href={whatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-full bg-[#2BE38B] hover:bg-[#12B76A] active:bg-[#12B76A] text-[#04152A] font-semibold text-sm transition-colors whitespace-nowrap"
          >
            <MessageCircle size={15} aria-hidden="true" />
            <span>{t('portal.shell.whatsapp')}</span>
          </a>
          <a
            href={emailHref}
            className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-full border border-brand-cyan/35 bg-brand-abyss/70 hover:border-brand-cyan text-white font-semibold text-sm transition-colors whitespace-nowrap"
          >
            <Mail size={15} className="text-brand-cyan" aria-hidden="true" />
            <span>{t('portal.shell.email')}</span>
          </a>
        </div>
      </section>
    </div>
  );
};
