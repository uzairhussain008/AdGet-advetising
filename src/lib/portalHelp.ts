import { CONTACT_EMAIL, WHATSAPP_NUMBER } from '@/data/site';
import type { ItemStatus } from '@/lib/supabase';

const whatsappDigits = WHATSAPP_NUMBER.replace(/[^0-9]/g, '');

type TranslatorFn = (key: string, vars?: Record<string, string | number>) => string;

export const buildPortalHelpLinks = (
  clientName?: string | null,
  plan?: string | null,
  t?: TranslatorFn
): { whatsAppHref: string; emailHref: string } => {
  const cleanName = clientName?.trim();
  const cleanPlan = plan?.trim();

  const contextParts: string[] = [];
  if (cleanName) {
    contextParts.push(
      t ? t('portal.help.nameLabel', { name: cleanName }) : `Name: ${cleanName}`
    );
  }
  if (cleanPlan) {
    contextParts.push(
      t ? t('portal.help.planLabel', { plan: cleanPlan }) : `Plan: ${cleanPlan}`
    );
  }

  const inlineContext =
    contextParts.length > 0 ? ` (${contextParts.join(', ')})` : '';

  const waMessage = t
    ? t('portal.help.waMessage', { context: inlineContext })
    : `Hi AdGet Advertising, I need help with my client portal${inlineContext}.`;
  const whatsAppHref = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    waMessage
  )}`;

  const subjectSuffix = cleanName ? ` — ${cleanName}` : '';
  const emailSubject = t
    ? t('portal.help.emailSubject', { suffix: subjectSuffix })
    : `Client portal help${subjectSuffix}`;
  const emailBody = [
    t ? t('portal.help.emailGreeting') : 'Hi AdGet Advertising,',
    '',
    t ? t('portal.help.emailBody') : 'I need help with my client portal.',
    ...contextParts,
  ].join('\n');

  const emailHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(emailBody)}`;

  return { whatsAppHref, emailHref };
};

export type PortalBadgeStatus =
  | ItemStatus
  | 'planned'
  | 'in progress'
  | 'waiting for you'
  | 'approved'
  | 'published';

export const getStatusTranslationKey = (status: PortalBadgeStatus | string): string => {
  switch (status) {
    case 'planned':
      return 'portal.statuses.planned';
    case 'in_progress':
    case 'in progress':
      return 'portal.statuses.in_progress';
    case 'awaiting_approval':
    case 'waiting for you':
      return 'portal.statuses.awaiting_approval';
    case 'changes_requested':
      return 'portal.statuses.changes_requested';
    case 'approved':
      return 'portal.statuses.approved';
    case 'published':
      return 'portal.statuses.published';
    default:
      return '';
  }
};

export const portalStatusBadgeMeta: Record<
  PortalBadgeStatus,
  { label: string; style: string }
> = {
  planned: {
    label: 'planned',
    style: 'bg-white/[0.06] text-[var(--text-muted)] border-white/[0.14]',
  },
  in_progress: {
    label: 'in progress',
    style: 'bg-brand-azure/20 text-[#7AD2FF] border-brand-azure/50',
  },
  'in progress': {
    label: 'in progress',
    style: 'bg-brand-azure/20 text-[#7AD2FF] border-brand-azure/50',
  },
  awaiting_approval: {
    label: 'waiting for you',
    style: 'bg-amber-500/15 text-amber-300 border-amber-400/45',
  },
  'waiting for you': {
    label: 'waiting for you',
    style: 'bg-amber-500/15 text-amber-300 border-amber-400/45',
  },
  changes_requested: {
    label: 'changes requested',
    style: 'bg-amber-500/20 text-amber-200 border-amber-400/50',
  },
  approved: {
    label: 'approved',
    style: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/45',
  },
  published: {
    label: 'published',
    style: 'bg-brand-cyan/15 text-brand-cyan border-brand-cyan/45',
  },
};

export const extractPortalErrorMessage = (err: unknown): string => {
  if (err instanceof Error) return err.message;
  if (err && typeof err === 'object') {
    const rec = err as {
      message?: unknown;
      details?: unknown;
      hint?: unknown;
      error_description?: unknown;
    };
    const parts = [rec.message, rec.details, rec.hint, rec.error_description].filter(
      (value): value is string => typeof value === 'string' && value.trim().length > 0
    );
    if (parts.length > 0) return parts.join(' ');
  }
  return typeof err === 'string' ? err : '';
};

export const mapRespondError = (err: unknown, t: TranslatorFn): string => {
  const realMessage = extractPortalErrorMessage(err);
  console.error('respond_to_item error:', realMessage || err, err);
  const lower = realMessage.toLowerCase();
  if (lower.includes('not allowed')) {
    return t('portal.dashboard.errNotAllowed');
  }
  if (lower.includes('item is not awaiting approval')) {
    return t('portal.dashboard.errAlreadyAnswered');
  }
  return t('portal.dashboard.errSaveFailed');
};

