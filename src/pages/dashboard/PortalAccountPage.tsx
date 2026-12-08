import React, { useState } from 'react';
import { LogOut, RefreshCw, Shield, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PortalShell from '@/components/dashboard/PortalShell';
import { PortalNeedHelpCard } from '@/components/dashboard/PortalNeedHelpCard';
import { demoPortalProfile } from '@/data/demoPortal';
import { usePortalAuth } from '@/hooks/usePortalAuth';
import { useToast } from '@/hooks/use-toast';
import { useI18n } from '@/i18n/useI18n';

const PortalAccountPage: React.FC = () => {
  const { isDemoMode, session, profile, refreshProfile, signOut } = usePortalAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const { t } = useI18n();
  const [refreshing, setRefreshing] = useState(false);

  const displayName = isDemoMode
    ? demoPortalProfile.greetingName
    : profile?.full_name?.trim() || t('portal.account.clientFallback');
  const displayPlan = isDemoMode
    ? t('portal.dashboard.demoPlan')
    : profile?.plan?.trim() || t('portal.account.notAssigned');
  const displayEmail = isDemoMode
    ? t('portal.account.demoEmail')
    : session?.user?.email || '—';
  const rawRole = isDemoMode ? 'client' : profile?.role || 'client';
  const displayRole =
    rawRole === 'admin' ? t('portal.account.roles.admin') : t('portal.account.roles.client');

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await refreshProfile();
      toast({
        title: t('portal.account.updatedTitle'),
        description: t('portal.account.updatedDesc'),
      });
    } finally {
      setRefreshing(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    toast({
      title: t('portal.shell.signedOutTitle'),
      description: t('portal.shell.signedOutDesc'),
    });
    navigate('/dashboard/login/', { replace: true });
  };

  return (
    <PortalShell>
      <div className="space-y-6">
        <div className="rounded-2xl bg-brand-navy/85 border border-brand-cyan/20 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-brand-cyan/15 border border-brand-cyan/30 flex items-center justify-center text-brand-cyan shrink-0">
              <User size={20} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium tracking-wider text-brand-cyan">
                {t('portal.account.eyebrow')}
              </p>
              <h1 className="text-2xl font-extrabold text-white truncate">{displayName}</h1>
            </div>
          </div>

          <span className="self-start sm:self-center inline-flex items-center px-3.5 py-1.5 rounded-full bg-brand-abyss border border-brand-cyan/35 text-xs sm:text-sm font-medium text-brand-cyan whitespace-nowrap">
            {displayPlan}
          </span>
        </div>

        <section
          aria-label={t('portal.account.detailsAria')}
          className="glass-card rounded-2xl border border-brand-cyan/20 p-5 sm:p-6 space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl bg-brand-abyss/70 border border-brand-cyan/15 p-4 min-w-0">
              <p className="text-xs text-brand-mist mb-1">{t('portal.account.fullNameLabel')}</p>
              <p className="text-sm font-semibold text-white break-words">{displayName}</p>
            </div>
            <div className="rounded-xl bg-brand-abyss/70 border border-brand-cyan/15 p-4 min-w-0">
              <p className="text-xs text-brand-mist mb-1">{t('portal.account.emailLabel')}</p>
              <p className="text-sm font-semibold text-white break-all">{displayEmail}</p>
            </div>
            <div className="rounded-xl bg-brand-abyss/70 border border-brand-cyan/15 p-4 min-w-0">
              <p className="text-xs text-brand-mist mb-1">{t('portal.account.currentPlanLabel')}</p>
              <p className="text-sm font-semibold text-white break-words">{displayPlan}</p>
            </div>
            <div className="rounded-xl bg-brand-abyss/70 border border-brand-cyan/15 p-4 flex items-center justify-between gap-2 min-w-0">
              <div className="min-w-0">
                <p className="text-xs text-brand-mist mb-1">{t('portal.account.accessRoleLabel')}</p>
                <p className="text-sm font-semibold text-white capitalize">{displayRole}</p>
              </div>
              <Shield size={18} className="text-brand-cyan/80 shrink-0" aria-hidden="true" />
            </div>
          </div>

          {!isDemoMode && (
            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-brand-cyan/15">
              <button
                type="button"
                disabled={refreshing}
                onClick={() => void handleRefresh()}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 rounded-full border border-brand-cyan/35 bg-brand-abyss/70 hover:border-brand-cyan text-white text-sm font-semibold transition-colors disabled:opacity-60"
              >
                <RefreshCw
                  size={15}
                  className={refreshing ? 'animate-spin' : ''}
                  aria-hidden="true"
                />
                <span>
                  {refreshing ? t('portal.account.refreshing') : t('portal.account.refreshBtn')}
                </span>
              </button>

              {session && (
                <button
                  type="button"
                  onClick={() => void handleSignOut()}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 rounded-full bg-brand-cobalt hover:bg-brand-azure text-white text-sm font-semibold transition-colors"
                >
                  <LogOut size={15} className="rtl:rotate-180" aria-hidden="true" />
                  <span>{t('portal.shell.signOut')}</span>
                </button>
              )}
            </div>
          )}
        </section>

        <PortalNeedHelpCard
          clientName={isDemoMode ? demoPortalProfile.greetingName : profile?.full_name}
          plan={isDemoMode ? t('portal.dashboard.demoPlan') : profile?.plan}
        />
      </div>
    </PortalShell>
  );
};

export default PortalAccountPage;
