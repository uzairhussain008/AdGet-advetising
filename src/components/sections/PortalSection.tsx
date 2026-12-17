import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BarChart3,
  Calendar,
  CalendarCheck,
  Check,
  CheckCircle2,
  Eye,
  FolderOpen,
  Globe,
  MessageSquare,
  Upload,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { usePortalAuth } from '@/hooks/usePortalAuth';
import { useToast } from '@/hooks/use-toast';
import { useI18n } from '@/i18n/useI18n';
import { getSupabaseClient } from '@/lib/supabase';

const floatingChips = [
  {
    id: 'chip-calendar',
    labelKey: 'portalSection.chips.calendar',
    icon: Calendar,
    position: 'top-2 -start-6',
    duration: '6.4s',
    delay: '0s',
  },
  {
    id: 'chip-approvals',
    labelKey: 'portalSection.chips.approvals',
    icon: CheckCircle2,
    position: '-top-3.5 end-6',
    duration: '7.6s',
    delay: '0.9s',
  },
  {
    id: 'chip-files',
    labelKey: 'portalSection.chips.files',
    icon: FolderOpen,
    position: 'top-1/2 -start-7 -translate-y-1/2',
    duration: '8.4s',
    delay: '1.6s',
  },
  {
    id: 'chip-reports',
    labelKey: 'portalSection.chips.reports',
    icon: BarChart3,
    position: 'top-1/3 -end-7',
    duration: '6.9s',
    delay: '0.5s',
  },
  {
    id: 'chip-notes',
    labelKey: 'portalSection.chips.revisions',
    icon: MessageSquare,
    position: '-bottom-3.5 start-6',
    duration: '8.8s',
    delay: '1.2s',
  },
  {
    id: 'chip-website',
    labelKey: 'portalSection.chips.website',
    icon: Globe,
    position: 'bottom-2 -end-6',
    duration: '7.2s',
    delay: '2.1s',
  },
] as const;

const minimalPortalSteps = [
  {
    id: 'step-upload',
    icon: Upload,
    titleKey: 'portal.guides.steps.1.title',
    captionKey: 'portal.guides.steps.1.caption',
  },
  {
    id: 'step-review',
    icon: Eye,
    titleKey: 'portal.guides.steps.2.title',
    captionKey: 'portal.guides.steps.2.caption',
  },
  {
    id: 'step-scheduled',
    icon: CalendarCheck,
    titleKey: 'portal.guides.steps.3.title',
    captionKey: 'portal.guides.steps.3.caption',
  },
] as const;

const websiteStageKeys = ['brief', 'design', 'build', 'review', 'live'] as const;

const PortalSection: React.FC = () => {
  const { isDemoMode, session, ensureInitialized } = usePortalAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { t } = useI18n();

  const sectionRef = useRef<HTMLElement | null>(null);
  const [isInView, setIsInView] = useState(true);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (isDemoMode) {
      navigate('/dashboard/login/');
      return;
    }

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setErrorMsg(t('portalSection.errMissingFields'));
      return;
    }

    setSubmitting(true);
    try {
      await ensureInitialized();
      const supabase = await getSupabaseClient();
      if (!supabase) {
        navigate('/dashboard/login/');
        return;
      }
      const { error } = await supabase.auth.signInWithPassword({
        email: trimmedEmail,
        password,
      });

      if (error) {
        const lower = error.message.toLowerCase();
        const friendly =
          lower.includes('invalid') || lower.includes('credentials')
            ? t('portalSection.errInvalidCreds')
            : error.message;
        setErrorMsg(friendly);
        toast({
          title: t('portalSection.errFailedTitle'),
          description: friendly,
          variant: 'destructive',
        });
        return;
      }

      navigate('/dashboard/', { replace: true });
    } catch {
      const fallback = t('portalSection.errGeneric');
      setErrorMsg(fallback);
      toast({
        title: t('portalSection.errErrorTitle'),
        description: fallback,
        variant: 'destructive',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="portal"
      className={`py-[36px] md:py-[42px] px-4 bg-brand-navy/50 border-y border-brand-cyan/10 relative overflow-hidden ${
        isInView ? '' : 'is-paused'
      }`}
    >
      <div className="absolute inset-0 bg-gradient-to-tr from-brand-cobalt/15 via-transparent to-brand-cyan/10 pointer-events-none" />

      <div className="container mx-auto max-w-[1140px] relative z-10">
        <div className="text-center mb-6">
          <p className="text-sm font-medium tracking-wider text-brand-cyan mb-1.5">
            {t('portalSection.eyebrow')}
          </p>
          <h2 className="font-bold text-white mb-2">
            {t('portalSection.titleStart')}{' '}
            <span className="text-gradient">{t('portalSection.titleAccent')}</span>
          </h2>
          <p className="text-[var(--text-muted)] max-w-3xl mx-auto text-base">
            {t('portalSection.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)] gap-6 lg:gap-[30px] items-center">
          {/* Left column: Real Sign in card */}
          <div className="min-w-0">
            <div className="glass-card rounded-2xl border border-brand-cyan/25 p-5 space-y-4">
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-white">{t('portalSection.loginHeading')}</h3>
                <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                  {t('portalSection.loginSub')}
                </p>
              </div>

              {!isDemoMode && session ? (
                <div className="rounded-xl bg-brand-abyss/80 border border-brand-cyan/30 p-4 space-y-3">
                  <p className="text-sm font-medium text-white">
                    {t('portalSection.alreadySignedIn')}
                  </p>
                  <Link
                    to="/dashboard/"
                    className="btn-glow btn-glow--solid inline-flex items-center justify-center min-h-[44px] w-full px-5 py-2.5 font-semibold text-sm"
                  >
                    {t('portalSection.openPortal')}
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
                  <div>
                    <label
                      htmlFor="home-portal-email"
                      className="block text-xs font-medium text-white mb-1"
                    >
                      {t('portalSection.emailLabel')}
                    </label>
                    <input
                      id="home-portal-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required={!isDemoMode}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t('portalSection.emailPlaceholder')}
                      className="w-full min-h-[42px] rounded-xl bg-brand-abyss/80 border border-brand-cyan/25 px-3.5 py-2 text-sm text-white placeholder:text-brand-mist/60 focus:border-brand-cyan focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="home-portal-password"
                      className="block text-xs font-medium text-white mb-1"
                    >
                      {t('portalSection.passwordLabel')}
                    </label>
                    <input
                      id="home-portal-password"
                      name="password"
                      type="password"
                      autoComplete="current-password"
                      required={!isDemoMode}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={t('portalSection.passwordPlaceholder')}
                      className="w-full min-h-[42px] rounded-xl bg-brand-abyss/80 border border-brand-cyan/25 px-3.5 py-2 text-sm text-white placeholder:text-brand-mist/60 focus:border-brand-cyan focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 p-3 rounded-xl bg-red-500/15 border border-red-500/35 text-xs sm:text-sm text-red-200"
                    >
                      <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {isDemoMode ? (
                    <Link
                      to="/dashboard/login/"
                      className="btn-shiny w-full min-h-[44px] inline-flex items-center justify-center gap-2 font-semibold text-sm px-6 py-2.5"
                    >
                      <span>{t('portalSection.signIn')}</span>
                      <ArrowRight
                        size={15}
                        className="btn-shiny-arrow rtl:rotate-180 shrink-0"
                        aria-hidden="true"
                      />
                    </Link>
                  ) : (
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-shiny w-full min-h-[44px] inline-flex items-center justify-center gap-2 font-semibold text-sm px-6 py-2.5"
                    >
                      <span>{submitting ? t('portalSection.signingIn') : t('portalSection.signIn')}</span>
                      <ArrowRight
                        size={15}
                        className="btn-shiny-arrow rtl:rotate-180 shrink-0"
                        aria-hidden="true"
                      />
                    </button>
                  )}
                </form>
              )}

              <p className="pt-3 border-t border-brand-cyan/15 text-xs sm:text-sm text-[var(--text-muted)]">
                {t('portalSection.notCustomerYet')}{' '}
                <a
                  href="#pricing"
                  className="underline underline-offset-2 hover:text-brand-cyan transition-colors"
                >
                  {t('portalSection.pickPlanLink')}
                </a>
              </p>
            </div>
          </div>

          {/* Right column: HTML & CSS Dashboard UI with floating icon chips + minimal soft strip */}
          <div className="min-w-0">
            {/* Floating-chip wrapper wraps only the dashboard preview frame */}
            <div className="relative lg:mx-9">
              {/* Desktop floating icon chips around preview inside 36px margin */}
              {floatingChips.map((chip) => {
                const ChipIcon = chip.icon;
                return (
                  <div
                    key={chip.id}
                    aria-hidden="true"
                    style={{
                      animationDuration: chip.duration,
                      animationDelay: chip.delay,
                    }}
                    className={`hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-brand-navy/95 border border-brand-cyan/35 shadow-[0_6px_20px_rgba(2,9,17,0.75)] text-xs font-medium text-white absolute z-20 pointer-events-none animate-portal-chip ${chip.position}`}
                  >
                    <ChipIcon size={13} className="text-brand-cyan shrink-0" />
                    <span>{t(chip.labelKey)}</span>
                  </div>
                );
              })}

              {/* Dashboard Preview Frame */}
              <div
                aria-hidden="true"
                className="rounded-2xl bg-brand-abyss border border-brand-cyan/30 p-3.5 sm:p-4 shadow-[0_0_45px_rgba(63,214,255,0.18)] space-y-2.5"
              >
                {/* Small Preview chip in top-left corner inside the frame */}
                <div className="flex items-center justify-start">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-brand-navy border border-brand-cyan/35 text-[11px] font-semibold tracking-wide text-brand-cyan">
                    {t('portalSection.preview.badge')}
                  </span>
                </div>

                {/* Greeting + plan chip */}
                <div className="rounded-xl bg-brand-navy/90 border border-brand-cyan/20 px-4 py-3 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-brand-cyan">{t('portalSection.preview.thisMonth')}</p>
                    <p className="text-base font-bold text-white">{t('portalSection.preview.hiThere')}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-brand-abyss border border-brand-cyan/35 text-[11px] font-semibold text-brand-cyan whitespace-nowrap shrink-0">
                    {t('portalSection.preview.planChip')}
                  </span>
                </div>

                {/* Three progress cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div className="rounded-xl bg-brand-navy/85 border border-brand-cyan/15 p-3 space-y-2 min-w-0">
                    <div className="flex items-baseline justify-between gap-1">
                      <span className="text-xs font-semibold text-white">{t('portalSection.preview.postsTitle')}</span>
                      <span className="text-xs font-bold text-brand-cyan tabular-nums">
                        {t('portalSection.preview.postsCount')}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-brand-abyss overflow-hidden">
                      <div className="h-full w-3/5 rounded-full bg-brand-gradient" />
                    </div>
                    <p className="text-[11px] text-[var(--text-muted)]">{t('portalSection.preview.postsCaption')}</p>
                  </div>

                  <div className="rounded-xl bg-brand-navy/85 border border-brand-cyan/15 p-3 space-y-2 min-w-0">
                    <div className="flex items-baseline justify-between gap-1">
                      <span className="text-xs font-semibold text-white">{t('portalSection.preview.reelsTitle')}</span>
                      <span className="text-xs font-bold text-brand-cyan tabular-nums">
                        {t('portalSection.preview.reelsCount')}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-brand-abyss overflow-hidden">
                      <div className="h-full w-2/3 rounded-full bg-brand-gradient" />
                    </div>
                    <p className="text-[11px] text-[var(--text-muted)]">{t('portalSection.preview.reelsCaption')}</p>
                  </div>

                  <div className="rounded-xl bg-brand-navy/85 border border-brand-cyan/15 p-3 space-y-2 min-w-0">
                    <div className="flex items-baseline justify-between gap-1">
                      <span className="text-xs font-semibold text-white">{t('portalSection.preview.websiteTitle')}</span>
                      <span className="text-[11px] font-semibold text-brand-cyan">{t('portal.stages.build')}</span>
                    </div>
                    <div className="grid grid-cols-5 gap-1">
                      {websiteStageKeys.map((stageKey) => (
                        <span
                          key={stageKey}
                          className={`text-center py-0.5 px-0.5 rounded text-[9px] font-semibold border truncate ${
                            stageKey === 'build'
                              ? 'bg-brand-cyan text-brand-abyss border-brand-cyan'
                              : stageKey === 'brief' || stageKey === 'design'
                                ? 'bg-brand-cobalt/50 text-white border-brand-cyan/25'
                                : 'bg-brand-abyss text-[var(--text-muted)] border-white/10'
                          }`}
                        >
                          {t(`portal.stages.${stageKey}`)}
                        </span>
                      ))}
                    </div>
                    <p className="text-[11px] text-[var(--text-muted)]">{t('portalSection.preview.milestoneStage')}</p>
                  </div>
                </div>

                {/* Needs your OK card with two buttons */}
                <div className="rounded-xl bg-brand-navy/95 border border-brand-cyan/25 p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold text-white">{t('portalSection.preview.needsOkTitle')}</p>
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-[10px] font-semibold text-amber-300">
                      {t('portalSection.preview.waitingBadge')}
                    </span>
                  </div>
                  <div className="rounded-lg bg-brand-abyss/80 border border-brand-cyan/15 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white">
                        {t('portalSection.preview.cardTitle')}
                      </p>
                      <p className="text-[11px] text-[var(--text-muted)]">{t('portalSection.preview.readyForReview')}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-brand-cyan text-brand-abyss text-[11px] font-semibold">
                        <Check size={11} />
                        <span>{t('portalSection.preview.approve')}</span>
                      </span>
                      <span className="inline-flex items-center px-3 py-1 rounded-full border border-brand-cyan/35 text-white text-[11px] font-medium">
                        {t('portalSection.preview.requestChanges')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile row of 6 icon chips below preview */}
            <div
              aria-hidden="true"
              className="flex flex-wrap justify-center gap-2 mt-4 lg:hidden"
            >
              {floatingChips.map((chip) => {
                const ChipIcon = chip.icon;
                return (
                  <div
                    key={`${chip.id}-mobile`}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-navy border border-brand-cyan/25 text-xs font-medium text-white"
                  >
                    <ChipIcon size={12} className="text-brand-cyan shrink-0" />
                    <span>{t(chip.labelKey)}</span>
                  </div>
                );
              })}
            </div>

            {/* Minimal soft 3-node strip centred directly under preview, matching its width */}
            <div className="mt-7 lg:mt-10 lg:mx-9 relative">
              {/* Desktop/tablet horizontal travelling-gradient SVG line (7s loop) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 600 4"
                preserveAspectRatio="none"
                className="hidden sm:block pointer-events-none absolute top-[19px] inset-x-0 w-full h-[4px] z-0"
              >
                <defs>
                  <linearGradient id="portal-travel-grad-h" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3FD6FF" />
                    <stop offset="100%" stopColor="#2BE38B" />
                  </linearGradient>
                </defs>
                <path
                  d="M 100 2 L 500 2"
                  fill="none"
                  stroke="rgba(63, 214, 255, 0.18)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 100 2 L 500 2"
                  fill="none"
                  stroke="url(#portal-travel-grad-h)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="travel-path-7s"
                />
              </svg>

              {/* Mobile vertical travelling-gradient SVG line (7s loop) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 4 200"
                preserveAspectRatio="none"
                className="sm:hidden pointer-events-none absolute start-[18px] top-[20px] bottom-[20px] w-[4px] h-[calc(100%-40px)] z-0"
              >
                <defs>
                  <linearGradient id="portal-travel-grad-v" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#3FD6FF" />
                    <stop offset="100%" stopColor="#2BE38B" />
                  </linearGradient>
                </defs>
                <path
                  d="M 2 0 L 2 200"
                  fill="none"
                  stroke="rgba(63, 214, 255, 0.18)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 2 0 L 2 200"
                  fill="none"
                  stroke="url(#portal-travel-grad-v)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="travel-path-7s-v"
                />
              </svg>

              <ol
                aria-label={t('portalSection.stepsAria')}
                className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-4 relative z-10"
              >
                {minimalPortalSteps.map((step) => {
                  const StepIcon = step.icon;
                  return (
                    <li
                      key={step.id}
                      className="flex flex-row sm:flex-col items-center sm:items-center text-start sm:text-center gap-3.5 sm:gap-2.5 min-w-0"
                    >
                      <span className="w-10 h-10 rounded-full shrink-0 bg-[var(--surface-1)]/90 border border-[var(--edge-strong)] backdrop-blur-md shadow-[0_6px_18px_rgba(2,9,17,0.65)] flex items-center justify-center text-brand-cyan">
                        <StepIcon size={18} strokeWidth={1.6} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[15px] font-semibold text-white leading-snug">
                          {t(step.titleKey)}
                        </p>
                        <p className="text-[13px] text-[var(--text-muted)] leading-snug mt-0.5">
                          {t(step.captionKey)}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortalSection;
