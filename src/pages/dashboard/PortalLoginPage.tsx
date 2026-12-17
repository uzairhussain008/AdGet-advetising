import React, { useState } from 'react';
import { Navigate, Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, ArrowRight, Lock, MessageCircle } from 'lucide-react';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { BRAND_NAME, WHATSAPP_URL } from '@/data/site';
import { getSupabaseClient } from '@/lib/supabase';
import { usePortalAuth } from '@/hooks/usePortalAuth';
import { useToast } from '@/hooks/use-toast';
import { useI18n } from '@/i18n/useI18n';

const PortalLoginPage: React.FC = () => {
  const { isDemoMode, loading, session, ensureInitialized } = usePortalAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { t } = useI18n();

  React.useEffect(() => {
    if (!isDemoMode) {
      void ensureInitialized();
    }
  }, [isDemoMode, ensureInitialized]);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isDemoMode && !loading && session) {
    return <Navigate to="/dashboard/" replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (isDemoMode) {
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
      if (!supabase) return;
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
    <div className="min-h-screen bg-brand-abyss text-white flex flex-col justify-center px-4 py-10">
      <div className="w-full max-w-md mx-auto space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link to="/" aria-label={`${BRAND_NAME} ${t('nav.home')}`}>
            <picture>
              <source srcSet="/images/logo-full.webp" type="image/webp" />
              <img
                src="/images/logo-full.png"
                alt={BRAND_NAME}
                width={813}
                height={329}
                className="h-8 w-auto"
              />
            </picture>
          </Link>

          <div className="flex items-center gap-2.5">
            <LanguageSwitcher />
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-mist hover:text-brand-cyan transition-colors whitespace-nowrap"
            >
              <ArrowLeft size={15} className="rtl:rotate-180" aria-hidden="true" />
              <span>{t('portal.shell.backToSite')}</span>
            </Link>
          </div>
        </div>

        <div className="glass-card rounded-2xl border border-brand-cyan/25 p-5 sm:p-6 space-y-5">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-cyan">
              <Lock size={13} aria-hidden="true" />
              <span>{t('portalSection.loginBadge')}</span>
            </div>
            <h1 className="text-2xl font-extrabold text-white">{t('portal.login.heading')}</h1>
            <p className="text-xs sm:text-sm text-[var(--text-muted)]">
              {t('portal.login.subtitle')}
            </p>
          </div>

          {isDemoMode ? (
            <div className="rounded-xl bg-brand-navy/80 border border-brand-cyan/30 p-4 space-y-3">
              <p className="text-sm text-white font-medium">
                {t('portal.login.notConnected')}
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                {t('portal.login.demoHint')}
              </p>
              <Link
                to="/dashboard/"
                className="btn-glow btn-glow--solid inline-flex items-center justify-center min-h-[44px] w-full px-5 py-2.5 font-semibold text-sm"
              >
                {t('portal.login.viewDemo')}
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
              <div>
                <label htmlFor="portal-email" className="block text-xs font-medium text-white mb-1">
                  {t('portalSection.emailLabel')}
                </label>
                <input
                  id="portal-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('portalSection.emailPlaceholder')}
                  className="w-full min-h-[42px] rounded-xl bg-brand-abyss/80 border border-brand-cyan/25 px-3.5 py-2 text-sm text-white placeholder:text-brand-mist/60 focus:border-brand-cyan focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="portal-password"
                  className="block text-xs font-medium text-white mb-1"
                >
                  {t('portalSection.passwordLabel')}
                </label>
                <input
                  id="portal-password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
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
            </form>
          )}

          <div className="pt-3 border-t border-brand-cyan/15 text-center">
            <p className="text-xs sm:text-sm text-[var(--text-muted)]">
              {t('portal.login.forgotPassword')}{' '}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-brand-cyan hover:text-white transition-colors"
              >
                <MessageCircle size={13} aria-hidden="true" />
                <span>{t('portalSection.whatsappCta')}</span>
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortalLoginPage;
