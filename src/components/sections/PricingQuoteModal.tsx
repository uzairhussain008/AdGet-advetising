import React from 'react';
import { Mail, MessageCircle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { formatAed } from '@/data/pricing';
import { ADVANCE_PERCENT, PAYMENT_METHODS } from '@/data/site';
import { sanitizeHref } from '@/lib/sanitizeHref';
import { useI18n } from '@/i18n/useI18n';

interface PricingQuoteModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  modalMode: 'monthly' | 'one-time';
  monthlySummaryLine: string;
  monthlyAdvanceAed: number;
  oneTimeCount: number;
  oneTimePriceSummary: string;
  clientName: string;
  onClientNameChange: (value: string) => void;
  clientBrand: string;
  onClientBrandChange: (value: string) => void;
  hasContinued: boolean;
  onContinue: () => void;
  whatsAppHref: string;
  mailtoHref: string;
  remainingPercent: number;
}

const PricingQuoteModal: React.FC<PricingQuoteModalProps> = ({
  open,
  onOpenChange,
  modalMode,
  monthlySummaryLine,
  monthlyAdvanceAed,
  oneTimeCount,
  oneTimePriceSummary,
  clientName,
  onClientNameChange,
  clientBrand,
  onClientBrandChange,
  hasContinued,
  onContinue,
  whatsAppHref,
  mailtoHref,
  remainingPercent,
}) => {
  const { t } = useI18n();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-brand-navy border border-brand-cyan/30 text-white max-w-lg rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-white">
            {t('pricing.modal.title')}
          </DialogTitle>
          <DialogDescription className="text-sm text-brand-mist">
            {modalMode === 'monthly'
              ? monthlySummaryLine
              : t('pricing.modal.oneTimeDesc', {
                  count: oneTimeCount,
                  summary: oneTimePriceSummary,
                })}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 pt-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="quote-client-name"
                className="block text-xs font-medium text-brand-mist mb-1"
              >
                {t('pricing.modal.nameLabel')}
              </label>
              <input
                id="quote-client-name"
                type="text"
                maxLength={80}
                value={clientName}
                onChange={(e) => onClientNameChange(e.target.value)}
                placeholder={t('pricing.modal.namePlaceholder')}
                className="w-full min-h-[42px] rounded-xl bg-brand-abyss/80 border border-brand-cyan/25 px-3.5 py-2 text-sm text-white placeholder:text-brand-mist/55 focus:border-brand-cyan focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="quote-client-brand"
                className="block text-xs font-medium text-brand-mist mb-1"
              >
                {t('pricing.modal.brandLabel')}
              </label>
              <input
                id="quote-client-brand"
                type="text"
                maxLength={80}
                value={clientBrand}
                onChange={(e) => onClientBrandChange(e.target.value)}
                placeholder={t('pricing.modal.brandPlaceholder')}
                className="w-full min-h-[42px] rounded-xl bg-brand-abyss/80 border border-brand-cyan/25 px-3.5 py-2 text-sm text-white placeholder:text-brand-mist/55 focus:border-brand-cyan focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={whatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onContinue}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#2BE38B] hover:bg-[#12B76A] active:bg-[#12B76A] text-[#04152A] font-semibold text-sm px-4 py-3 transition-colors"
            >
              <MessageCircle size={18} aria-hidden="true" />
              <span>{t('pricing.modal.whatsapp')}</span>
            </a>

            <a
              href={mailtoHref}
              onClick={onContinue}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl border border-brand-cyan/40 bg-brand-abyss hover:border-brand-cyan text-white font-semibold text-sm px-4 py-3 transition-colors"
            >
              <Mail size={18} aria-hidden="true" />
              <span>{t('pricing.modal.email')}</span>
            </a>
          </div>

          {hasContinued && (
            <div className="rounded-xl bg-brand-abyss/80 border border-brand-cyan/25 p-4 space-y-2.5">
              <h4 className="text-sm font-bold text-brand-cyan">{t('pricing.modal.nextTitle')}</h4>
              <ol className="space-y-2 text-xs sm:text-sm text-white/90">
                <li>
                  <span className="font-semibold text-white">(a)</span>{' '}
                  {t('pricing.modal.stepA', { percent: ADVANCE_PERCENT })}
                  {modalMode === 'monthly' ? ` (${formatAed(monthlyAdvanceAed)})` : ''}
                  .{' '}
                  {PAYMENT_METHODS.length === 0 ? (
                    <span className="text-brand-mist">
                      {t('pricing.modal.stepADetailsFallback')}
                    </span>
                  ) : (
                    <ul className="mt-1.5 space-y-1 ps-4">
                      {PAYMENT_METHODS.map((method) => {
                        const safeMethodUrl = sanitizeHref(method.url);
                        return (
                          <li key={method.label} className="text-xs text-brand-mist">
                            <span className="font-medium text-white">{method.label}:</span>{' '}
                            {method.details}
                            {safeMethodUrl && (
                              <>
                                {' '}
                                <a
                                  href={safeMethodUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-brand-cyan underline hover:text-white"
                                >
                                  {t('pricing.modal.payLink')}
                                </a>
                              </>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
                <li>
                  <span className="font-semibold text-white">(b)</span>{' '}
                  {t('pricing.modal.stepB')}
                </li>
                <li>
                  <span className="font-semibold text-white">(c)</span>{' '}
                  {t('pricing.modal.stepC')}
                </li>
                <li>
                  <span className="font-semibold text-white">(d)</span>{' '}
                  {modalMode === 'monthly'
                    ? t('pricing.modal.stepDMonthly')
                    : t('pricing.modal.stepDOneTime', { remaining: remainingPercent })}
                </li>
              </ol>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PricingQuoteModal;
