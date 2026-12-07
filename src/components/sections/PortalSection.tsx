import React, { useState } from 'react';
import {
  AlertCircle,
  BarChart3,
  Calendar,
  Check,
  CheckCircle2,
  FolderOpen,
  Globe,
  Lock,
  MessageCircle,
  MessageSquare,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { WHATSAPP_URL } from '@/data/site';
import { usePortalAuth } from '@/hooks/usePortalAuth';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/lib/supabase';

const floatingChips = [
  {
    id: 'chip-calendar',
    label: 'Calendar',
    icon: Calendar,
    position: 'top-2 -left-4',
    duration: '6.4s',
    delay: '0s',
  },
  {
    id: 'chip-approvals',
    label: 'Approvals',
    icon: CheckCircle2,
    position: '-top-3 right-6',
    duration: '7.6s',
    delay: '0.9s',
  },
  {
    id: 'chip-files',
    label: 'Files',
    icon: FolderOpen,
    position: 'top-1/2 -left-6 -translate-y-1/2',
    duration: '8.4s',
    delay: '1.6s',
  },
  {
    id: 'chip-reports',
    label: 'Reports',
    icon: BarChart3,
    position: 'top-1/3 -right-5',
    duration: '6.9s',
    delay: '0.5s',
  },
  {
    id: 'chip-notes',
    label: 'Revisions',
    icon: MessageSquare,
    position: '-bottom-3 left-8',
    duration: '8.8s',
    delay: '1.2s',
  },
  {
    id: 'chip-website',
    label: 'Website',
    icon: Globe,
    position: 'bottom-3 -right-4',
    duration: '7.2s',
    delay: '2.1s',
  },
] as const;

const websiteStages = ['Brief', 'Design', 'Build', 'Review', 'Live'] as const;

const PortalSection: React.FC = () => {
  const { isDemoMode, session } = usePortalAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (isDemoMode || !supabase) {
      navigate('/dashboard/login/');
      return;
    }

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setErrorMsg('Please enter both your email address and password.');
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: trimmedEmail,
        password,
      });

      if (error) {
        const lower = error.message.toLowerCase();
        const friendly =
          lower.includes('invalid') || lower.includes('credentials')
            ? 'Incorrect email or password. Please check your details and try again.'
            : error.message;
        setErrorMsg(friendly);
        toast({
          title: 'Sign-in failed',
          description: friendly,
          variant: 'destructive',
        });
        return;
      }

      navigate('/dashboard/', { replace: true });
    } catch {
      const fallback = 'Unable to sign in right now. Please try again shortly.';
      setErrorMsg(fallback);
      toast({
        title: 'Sign-in error',
        description: fallback,
        variant: 'destructive',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="portal"
      className="py-16 md:py-20 px-4 bg-brand-navy/50 border-y border-brand-cyan/10 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-tr from-brand-cobalt/15 via-transparent to-brand-cyan/10 pointer-events-none" />

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-10 md:mb-12">
          <p className="text-sm font-medium tracking-wider text-brand-cyan mb-2">
            Client portal
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Your <span className="text-gradient">client portal</span>
          </h2>
          <p className="text-brand-mist max-w-2xl mx-auto">
            Approve designs, see your content calendar and find your files, in one place.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left column: Real Sign in card */}
          <div className="lg:col-span-5">
            <div className="glass-card rounded-2xl border border-brand-cyan/25 p-5 sm:p-6 space-y-5">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-cyan">
                  <Lock size={13} aria-hidden="true" />
                  <span>Client login</span>
                </div>
                <h3 className="text-xl font-bold text-white">Sign in to your workspace</h3>
                <p className="text-xs sm:text-sm text-brand-mist">
                  Use the email and password provided for your account.
                </p>
              </div>

              {!isDemoMode && session ? (
                <div className="rounded-xl bg-brand-abyss/80 border border-brand-cyan/30 p-4 space-y-3">
                  <p className="text-sm font-medium text-white">
                    You are currently signed in to your client portal.
                  </p>
                  <Link
                    to="/dashboard/"
                    className="inline-flex items-center justify-center min-h-[44px] w-full px-5 py-2.5 rounded-full bg-brand-cyan hover:bg-[#6BE2FF] text-brand-abyss font-semibold text-sm transition-colors"
                  >
                    Open client portal
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
                  <div>
                    <label
                      htmlFor="home-portal-email"
                      className="block text-xs font-medium text-white mb-1"
                    >
                      Email
                    </label>
                    <input
                      id="home-portal-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required={!isDemoMode}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full min-h-[42px] rounded-xl bg-brand-abyss/80 border border-brand-cyan/25 px-3.5 py-2 text-sm text-white placeholder:text-brand-mist/60 focus:border-brand-cyan focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="home-portal-password"
                      className="block text-xs font-medium text-white mb-1"
                    >
                      Password
                    </label>
                    <input
                      id="home-portal-password"
                      name="password"
                      type="password"
                      autoComplete="current-password"
                      required={!isDemoMode}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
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
                      className="w-full min-h-[44px] inline-flex items-center justify-center rounded-full bg-brand-cyan hover:bg-[#6BE2FF] text-brand-abyss font-semibold text-sm px-6 py-2.5 transition-colors shadow-[0_0_20px_rgba(63,214,255,0.28)]"
                    >
                      Sign in
                    </Link>
                  ) : (
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full min-h-[44px] rounded-full bg-brand-cyan hover:bg-[#6BE2FF] disabled:opacity-60 text-brand-abyss font-semibold text-sm px-6 py-2.5 transition-colors shadow-[0_0_20px_rgba(63,214,255,0.28)]"
                    >
                      {submitting ? 'Signing in...' : 'Sign in'}
                    </button>
                  )}
                </form>
              )}

              <p className="pt-3 border-t border-brand-cyan/15 text-xs sm:text-sm text-brand-mist">
                No access yet? It comes with every plan.{' '}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-brand-cyan hover:text-white transition-colors"
                >
                  <MessageCircle size={13} aria-hidden="true" />
                  <span>Message us on WhatsApp</span>
                </a>
              </p>
            </div>
          </div>

          {/* Right column: HTML & CSS Dashboard UI with floating icon chips */}
          <div className="lg:col-span-7">
            <div className="relative px-0 lg:px-5 py-2">
              {/* Desktop floating icon chips around preview */}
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
                    <ChipIcon size={13} className="text-brand-cyan" />
                    <span>{chip.label}</span>
                  </div>
                );
              })}

              {/* Scaled HTML/CSS Dashboard Frame */}
              <div
                aria-hidden="true"
                className="rounded-2xl bg-brand-abyss border border-brand-cyan/30 p-4 sm:p-5 shadow-[0_0_45px_rgba(63,214,255,0.18)] lg:scale-[0.95] origin-center space-y-3.5"
              >
                {/* Greeting + plan chip */}
                <div className="rounded-xl bg-brand-navy/90 border border-brand-cyan/20 px-4 py-3 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-medium text-brand-cyan">This month</p>
                    <p className="text-base font-bold text-white">Hi there</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-brand-abyss border border-brand-cyan/35 text-[11px] font-semibold text-brand-cyan whitespace-nowrap">
                    Standard plan
                  </span>
                </div>

                {/* Three progress cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div className="rounded-xl bg-brand-navy/85 border border-brand-cyan/15 p-3 space-y-2">
                    <div className="flex items-baseline justify-between gap-1">
                      <span className="text-xs font-semibold text-white">Posts</span>
                      <span className="text-xs font-bold text-brand-cyan tabular-nums">
                        9 of 15
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-brand-abyss overflow-hidden">
                      <div className="h-full w-3/5 rounded-full bg-brand-gradient" />
                    </div>
                    <p className="text-[11px] text-brand-mist">Monthly cycle</p>
                  </div>

                  <div className="rounded-xl bg-brand-navy/85 border border-brand-cyan/15 p-3 space-y-2">
                    <div className="flex items-baseline justify-between gap-1">
                      <span className="text-xs font-semibold text-white">Reels</span>
                      <span className="text-xs font-bold text-brand-cyan tabular-nums">
                        5 of 8
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-brand-abyss overflow-hidden">
                      <div className="h-full w-2/3 rounded-full bg-brand-gradient" />
                    </div>
                    <p className="text-[11px] text-brand-mist">Edited cuts</p>
                  </div>

                  <div className="rounded-xl bg-brand-navy/85 border border-brand-cyan/15 p-3 space-y-2">
                    <div className="flex items-baseline justify-between gap-1">
                      <span className="text-xs font-semibold text-white">Website</span>
                      <span className="text-[11px] font-semibold text-brand-cyan">Build</span>
                    </div>
                    <div className="grid grid-cols-5 gap-1">
                      {websiteStages.map((stage) => (
                        <span
                          key={stage}
                          className={`text-center py-0.5 rounded text-[9px] font-semibold border ${
                            stage === 'Build'
                              ? 'bg-brand-cyan text-brand-abyss border-brand-cyan'
                              : stage === 'Brief' || stage === 'Design'
                                ? 'bg-brand-cobalt/50 text-white border-brand-cyan/25'
                                : 'bg-brand-abyss text-brand-mist border-white/10'
                          }`}
                        >
                          {stage}
                        </span>
                      ))}
                    </div>
                    <p className="text-[11px] text-brand-mist">Milestone stage</p>
                  </div>
                </div>

                {/* Needs your OK card with two buttons */}
                <div className="rounded-xl bg-brand-navy/95 border border-brand-cyan/25 p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold text-white">Needs your OK</p>
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-[10px] font-semibold text-amber-300">
                      waiting for you
                    </span>
                  </div>
                  <div className="rounded-lg bg-brand-abyss/80 border border-brand-cyan/15 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <div>
                      <p className="text-xs font-semibold text-white">
                        Social media carousel &amp; caption
                      </p>
                      <p className="text-[11px] text-brand-mist">Ready for review</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-brand-cyan text-brand-abyss text-[11px] font-semibold">
                        <Check size={11} />
                        <span>Approve</span>
                      </span>
                      <span className="inline-flex items-center px-3 py-1 rounded-full border border-brand-cyan/35 text-white text-[11px] font-medium">
                        Request changes
                      </span>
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
                      <ChipIcon size={12} className="text-brand-cyan" />
                      <span>{chip.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortalSection;
