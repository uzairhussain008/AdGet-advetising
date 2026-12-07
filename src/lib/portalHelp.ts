import { CONTACT_EMAIL, WHATSAPP_NUMBER } from '@/data/site';
import type { ItemStatus } from '@/lib/supabase';

const whatsappDigits = WHATSAPP_NUMBER.replace(/[^0-9]/g, '');

export const buildPortalHelpLinks = (
  clientName?: string | null,
  plan?: string | null
): { whatsAppHref: string; emailHref: string } => {
  const cleanName = clientName?.trim();
  const cleanPlan = plan?.trim();

  const contextParts: string[] = [];
  if (cleanName) contextParts.push(`Name: ${cleanName}`);
  if (cleanPlan) contextParts.push(`Plan: ${cleanPlan}`);

  const inlineContext =
    contextParts.length > 0 ? ` (${contextParts.join(', ')})` : '';

  const waMessage = `Hi AdGet Advertising, I need help with my client portal${inlineContext}.`;
  const whatsAppHref = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    waMessage
  )}`;

  const subjectSuffix = cleanName ? ` — ${cleanName}` : '';
  const emailSubject = `Client portal help${subjectSuffix}`;
  const emailBody = [
    'Hi AdGet Advertising,',
    '',
    'I need help with my client portal.',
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

export const portalStatusBadgeMeta: Record<
  PortalBadgeStatus,
  { label: string; style: string }
> = {
  planned: {
    label: 'planned',
    style: 'bg-slate-500/15 text-slate-300 border-slate-400/35',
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
