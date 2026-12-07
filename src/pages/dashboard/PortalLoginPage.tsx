import React, { useState } from 'react';
import { Navigate, Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Lock, MessageCircle } from 'lucide-react';
import { BRAND_NAME, WHATSAPP_URL } from '@/data/site';
import { supabase } from '@/lib/supabase';
import { usePortalAuth } from '@/hooks/usePortalAuth';
import { useToast } from '@/hooks/use-toast';

const PortalLoginPage: React.FC = () => {
  const { isDemoMode, loading, session } = usePortalAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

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

    if (isDemoMode || !supabase) {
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
    <div className="min-h-screen bg-brand-abyss text-white flex flex-col justify-center px-4 py-10">
      <div className="w-full max-w-md mx-auto space-y-5">
        <div className="flex items-center justify-between">
          <Link to="/" aria-label={`${BRAND_NAME} home`}>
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

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-mist hover:text-brand-cyan transition-colors"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to site</span>
          </Link>
        </div>

        <div className="glass-card rounded-2xl border border-brand-cyan/25 p-5 sm:p-6 space-y-5">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-cyan">
              <Lock size={13} aria-hidden="true" />
              <span>Client login</span>
            </div>
            <h1 className="text-2xl font-extrabold text-white">Sign in to your portal</h1>
            <p className="text-xs sm:text-sm text-brand-mist">
              Enter the email and password provided for your AdGet Advertising account.
            </p>
          </div>

          {isDemoMode ? (
            <div className="rounded-xl bg-brand-navy/80 border border-brand-cyan/30 p-4 space-y-3">
              <p className="text-sm text-white font-medium">
                Portal authentication is not connected yet.
              </p>
              <p className="text-xs text-brand-mist">
                You can browse the static Demo preview while environment keys are unconfigured.
              </p>
              <Link
                to="/dashboard/"
                className="inline-flex items-center justify-center min-h-[44px] w-full px-5 py-2.5 rounded-full bg-brand-cyan hover:bg-[#6BE2FF] text-brand-abyss font-semibold text-sm transition-colors"
              >
                View Demo preview
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
              <div>
                <label htmlFor="portal-email" className="block text-xs font-medium text-white mb-1">
                  Email
                </label>
                <input
                  id="portal-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full min-h-[42px] rounded-xl bg-brand-abyss/80 border border-brand-cyan/25 px-3.5 py-2 text-sm text-white placeholder:text-brand-mist/60 focus:border-brand-cyan focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="portal-password"
                  className="block text-xs font-medium text-white mb-1"
                >
                  Password
                </label>
                <input
                  id="portal-password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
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

              <button
                type="submit"
                disabled={submitting}
                className="w-full min-h-[44px] rounded-full bg-brand-cyan hover:bg-[#6BE2FF] disabled:opacity-60 text-brand-abyss font-semibold text-sm px-6 py-2.5 transition-colors shadow-[0_0_20px_rgba(63,214,255,0.28)]"
              >
                {submitting ? 'Signing in...' : 'Sign in'}
              </button>
            </form>
          )}

          <div className="pt-3 border-t border-brand-cyan/15 text-center">
            <p className="text-xs sm:text-sm text-brand-mist">
              Forgot your password?{' '}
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
      </div>
    </div>
  );
};

export default PortalLoginPage;
