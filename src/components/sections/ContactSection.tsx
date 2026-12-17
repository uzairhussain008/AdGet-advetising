import React, { useEffect, useRef, useState } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { allSocialLinks } from '@/data/socialLinks';
import {
  buildWhatsAppMessageUrl,
  CONTACT_EMAIL,
  DEBUG_FORM_ERRORS,
  WEB3FORMS_ACCESS_KEY,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from '@/data/site';
import SocialIcon from '@/components/SocialIcon';
import { Tooltip } from '@/components/ui/tooltip';
import { useI18n } from '@/i18n/useI18n';

type SubmissionStatus =
  | { type: 'idle' }
  | { type: 'success'; message: string }
  | { type: 'mailto'; message: string; mailtoHref: string }
  | { type: 'error'; message: string; isSendFailure?: boolean; debugMessage?: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

const ContactSection = () => {
  const { t } = useI18n();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    botcheck: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<SubmissionStatus>({ type: 'idle' });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [contactVisible, setContactVisible] = useState(true);
  const sectionRef = useRef<HTMLElement | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setContactVisible(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!copiedEmail) return;
    const timer = window.setTimeout(() => setCopiedEmail(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copiedEmail]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
    } catch {
      const helper = document.createElement('textarea');
      helper.value = CONTACT_EMAIL;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();
      try {
        document.execCommand('copy');
        setCopiedEmail(true);
      } finally {
        document.body.removeChild(helper);
      }
    }
  };

  const buildPrefilledWhatsAppHref = () => {
    const lines = [
      t('messages.whatsappDefault'),
      '',
      `${t('contact.nameLabel')}: ${formData.name.trim()}`,
      `${t('contact.emailLabel')}: ${formData.email.trim()}`,
    ];
    if (formData.phone.trim()) {
      lines.push(`${t('contact.mailtoPhoneLine')}: ${formData.phone.trim()}`);
    }
    if (formData.subject.trim()) {
      lines.push(`${t('contact.subjectLabel')}: ${formData.subject.trim()}`);
    }
    lines.push('', formData.message.trim());
    return buildWhatsAppMessageUrl(lines.join('\n'));
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      formData.subject.trim() || 'New message from adgetadvertising.pages.dev'
    );
    const phoneLine = formData.phone.trim()
      ? `\n${t('contact.mailtoPhoneLine')}: ${formData.phone.trim()}`
      : '';
    const body = encodeURIComponent(
      `${t('contact.nameLabel')}: ${formData.name.trim()}\n${t('contact.emailLabel')}: ${formData.email.trim()}${phoneLine}\n\n${formData.message.trim()}`
    );
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const showSendFailure = (statusCode: number, responseText: string, debugDetail: string) => {
    console.error('contact form', statusCode, responseText);
    const errorMsg = t('contact.errorMsg');
    setStatus({
      type: 'error',
      message: errorMsg,
      isSendFailure: true,
      debugMessage: debugDetail,
    });
    toast({
      title: t('contact.errorTitle'),
      description: errorMsg,
      variant: 'destructive',
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: 'idle' });

    if (formData.botcheck) {
      return;
    }

    const name = formData.name.trim();
    const email = formData.email.trim();
    const phone = formData.phone.trim();
    const inquirySubject = formData.subject.trim();
    const message = formData.message.trim();

    if (!name || !EMAIL_PATTERN.test(email) || !message) {
      const validationMsg = t('contact.validationMsg');
      setStatus({ type: 'error', message: validationMsg, isSendFailure: false });
      toast({
        title: t('contact.validationTitle'),
        description: validationMsg,
        variant: 'destructive',
      });
      return;
    }

    const accessKey = WEB3FORMS_ACCESS_KEY.trim();

    if (!accessKey) {
      const mailtoHref = buildMailtoHref();
      const notice = t('contact.mailtoNotice', { email: CONTACT_EMAIL });
      setStatus({ type: 'mailto', message: notice, mailtoHref });
      toast({
        title: t('contact.mailtoTitle'),
        description: t('contact.mailtoDesc', { email: CONTACT_EMAIL }),
      });
      window.location.href = mailtoHref;
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: 'New message from adgetadvertising.pages.dev',
          from_name: 'AdGet website',
          name,
          email,
          phone,
          message,
          ...(inquirySubject ? { inquiry_subject: inquirySubject } : {}),
          botcheck: formData.botcheck,
        }),
      });

      const responseText = await response.text();
      let data: { success?: boolean; message?: string } | null = null;
      try {
        data = responseText
          ? (JSON.parse(responseText) as { success?: boolean; message?: string })
          : null;
      } catch {
        data = null;
      }

      if (!response.ok || data?.success !== true) {
        const serverMessage =
          data?.message?.trim() || responseText.trim() || `HTTP ${response.status}`;
        showSendFailure(response.status, responseText, serverMessage);
        return;
      }

      const successMsg = t('contact.successMsg');
      setStatus({ type: 'success', message: successMsg });
      toast({
        title: t('contact.successTitle'),
        description: successMsg,
      });
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        botcheck: false,
      });
    } catch (err) {
      const errText = err instanceof Error ? err.message : String(err);
      showSendFailure(0, errText, errText);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section-padding bg-brand-navy/40 border-t border-brand-cyan/10"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <p className="text-sm font-medium tracking-wider text-brand-cyan mb-2">
            {t('contact.eyebrow')}
          </p>
          <h2 className="font-bold mb-3 text-white">
            {t('contact.titleStart')}{' '}
            <span className="text-gradient">{t('contact.titleAccent')}</span>
          </h2>
          <p className="text-[var(--text-muted)] max-w-2xl mx-auto text-base">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left column: Info (WhatsApp, plain-text email + Copy button, Social icons) */}
          <div className="lg:col-span-5 space-y-5 min-w-0">
            <div className="glass-card p-5 rounded-2xl space-y-4">
              <div>
                <h3 className="text-xl font-bold mb-1.5 text-white">{t('contact.connectTitle')}</h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  {t('contact.connectDesc')}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glow inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 font-semibold text-sm whitespace-nowrap"
                >
                  <MessageCircle size={16} className="text-[#2BE38B]" aria-hidden="true" />
                  <span dir="ltr">{t('contact.whatsappBtn', { number: WHATSAPP_DISPLAY })}</span>
                </a>

                <div className="inline-flex items-center gap-2 h-[44px] ps-3.5 pe-1.5 rounded-full bg-brand-abyss/80 border border-brand-cyan/25 min-w-0 max-w-full">
                  <span className="text-sm text-white select-all truncate" dir="ltr">
                    {CONTACT_EMAIL}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={copiedEmail ? t('contact.copiedAria') : t('contact.copyAria')}
                    className="btn-glow btn-glow--cyan inline-flex items-center gap-1 h-[32px] px-3 text-xs font-semibold hover:text-brand-cyan shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check size={13} className="text-[#2BE38B]" aria-hidden="true" />
                        <span className="text-[#2BE38B]">{t('contact.copied')}</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} aria-hidden="true" />
                        <span>{t('contact.copy')}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-medium tracking-wider text-brand-cyan mb-2.5">
                {t('contact.socialChannels')}
              </h4>
              <div className="flex flex-wrap gap-2">
                {allSocialLinks.map((social) =>
                  social.href ? (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.ariaLabel}
                      className="glass-card px-3 py-2 rounded-xl flex items-center justify-center gap-1.5 text-white hover:border-brand-cyan/50 transition-colors"
                    >
                      <SocialIcon name={social.name} size={15} className="text-brand-cyan shrink-0" />
                      <span className="text-xs font-medium">{social.name}</span>
                    </a>
                  ) : (
                    <Tooltip key={social.name} text={t('contact.linkComingSoon')}>
                      <span
                        tabIndex={0}
                        role="img"
                        aria-label={t('contact.socialComingSoonAria', { name: social.name })}
                        className="glass-card px-3 py-2 rounded-xl flex items-center justify-center gap-1.5 text-brand-mist/60 border border-white/10 cursor-not-allowed"
                      >
                        <SocialIcon name={social.name} size={15} className="text-brand-mist/50 shrink-0" />
                        <span className="text-xs font-medium">{social.name}</span>
                      </span>
                    </Tooltip>
                  )
                )}
              </div>
            </div>

            <div className="glass-card p-5 rounded-2xl border border-brand-cyan/25">
              <h3 className="text-base font-bold text-white mb-1.5">{t('contact.readyTitle')}</h3>
              <p className="text-[var(--text-muted)] mb-3.5 text-sm">
                {t('contact.readyDesc')}
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn-shiny ${
                  contactVisible ? '' : 'is-paused'
                } inline-flex items-center gap-2 font-semibold text-sm px-5 py-2.5`}
              >
                <MessageCircle size={15} className="text-[#2BE38B] shrink-0" aria-hidden="true" />
                <span>{t('contact.letsTalk')}</span>
                <ArrowRight
                  size={15}
                  className="btn-shiny-arrow rtl:rotate-180 shrink-0"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right column: Web3Forms contact form */}
          <div className="lg:col-span-7 glass-card p-5 md:p-6 rounded-2xl min-w-0">
            <h3 className="text-xl font-bold mb-4 text-white">{t('contact.formTitle')}</h3>

            <form onSubmit={handleSubmit} noValidate>
              <div className="space-y-3">
                <div className="sr-only" aria-hidden="true">
                  <Label htmlFor="contact-botcheck">{t('contact.honeypotLabel')}</Label>
                  <input
                    id="contact-botcheck"
                    name="botcheck"
                    type="checkbox"
                    tabIndex={-1}
                    autoComplete="off"
                    checked={formData.botcheck}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        botcheck: e.target.checked,
                      }))
                    }
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="min-w-0">
                    <Label htmlFor="name" className="text-xs font-medium text-white">
                      {t('contact.nameLabel')} <span className="text-brand-cyan">*</span>
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      placeholder={t('contact.namePlaceholder')}
                      className="mt-1 h-[44px] bg-brand-abyss/80 border-brand-cyan/25 text-sm text-white placeholder:text-brand-mist/60 focus:border-brand-cyan"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="min-w-0">
                    <Label htmlFor="email" className="text-xs font-medium text-white">
                      {t('contact.emailLabel')} <span className="text-brand-cyan">*</span>
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder={t('contact.emailPlaceholder')}
                      className="mt-1 h-[44px] bg-brand-abyss/80 border-brand-cyan/25 text-sm text-white placeholder:text-brand-mist/60 focus:border-brand-cyan"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="min-w-0">
                    <Label htmlFor="phone" className="text-xs font-medium text-white">
                      {t('contact.phoneLabel')}{' '}
                      <span className="text-brand-mist font-normal">{t('contact.optional')}</span>
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder={t('contact.phonePlaceholder')}
                      className="mt-1 h-[44px] bg-brand-abyss/80 border-brand-cyan/25 text-sm text-white placeholder:text-brand-mist/60 focus:border-brand-cyan"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="min-w-0">
                    <Label htmlFor="subject" className="text-xs font-medium text-white">
                      {t('contact.subjectLabel')}{' '}
                      <span className="text-brand-mist font-normal">{t('contact.optional')}</span>
                    </Label>
                    <Input
                      id="subject"
                      name="subject"
                      placeholder={t('contact.subjectPlaceholder')}
                      className="mt-1 h-[44px] bg-brand-abyss/80 border-brand-cyan/25 text-sm text-white placeholder:text-brand-mist/60 focus:border-brand-cyan"
                      value={formData.subject}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="message" className="text-xs font-medium text-white">
                    {t('contact.messageLabel')} <span className="text-brand-cyan">*</span>
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder={t('contact.messagePlaceholder')}
                    className="mt-1 bg-brand-abyss/80 border-brand-cyan/25 text-sm text-white placeholder:text-brand-mist/60 focus:border-brand-cyan min-h-[100px]"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                {!WEB3FORMS_ACCESS_KEY.trim() && (
                  <p className="text-xs text-brand-mist">
                    {t('contact.formNotConnectedPrefix')}{' '}
                    <span className="text-white" dir="ltr">{CONTACT_EMAIL}</span>.
                  </p>
                )}

                {status.type === 'success' && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 p-3 rounded-lg bg-[#2BE38B]/15 border border-[#2BE38B]/35 text-sm text-[#2BE38B]"
                  >
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{status.message}</span>
                  </div>
                )}

                {status.type === 'mailto' && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 p-3 rounded-lg bg-brand-cyan/15 border border-brand-cyan/35 text-sm text-white"
                  >
                    <Info size={18} className="mt-0.5 shrink-0 text-brand-cyan" aria-hidden="true" />
                    <div className="space-y-1 min-w-0">
                      <p>{status.message}</p>
                      <a href={status.mailtoHref} className="inline-block text-brand-cyan underline font-medium">
                        {t('contact.mailtoFallback')}
                      </a>
                    </div>
                  </div>
                )}

                {status.type === 'error' && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-lg bg-red-500/15 border border-red-500/30 text-sm text-red-200 space-y-2.5"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                      <div className="min-w-0 space-y-1">
                        <p>{status.message}</p>
                        {DEBUG_FORM_ERRORS && status.debugMessage && (
                          <p className="text-xs text-brand-mist break-words">
                            {status.debugMessage}
                          </p>
                        )}
                      </div>
                    </div>

                    {status.isSendFailure && (
                      <div className="flex flex-wrap items-center gap-2.5 pt-0.5 ps-7">
                        <a
                          href={buildPrefilledWhatsAppHref()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-glow inline-flex items-center justify-center gap-1.5 min-h-[38px] px-4 py-1.5 font-semibold text-xs sm:text-sm whitespace-nowrap"
                        >
                          <MessageCircle size={14} className="shrink-0 text-[#2BE38B]" aria-hidden="true" />
                          <span>{t('contact.sendWhatsappBtn')}</span>
                        </a>
                        <a
                          href={buildMailtoHref()}
                          className="btn-glow btn-glow--cyan inline-flex items-center justify-center gap-1.5 min-h-[38px] px-4 py-1.5 hover:text-brand-cyan font-medium text-xs sm:text-sm whitespace-nowrap"
                        >
                          <Mail size={14} className="shrink-0 text-brand-cyan" aria-hidden="true" />
                          <span>{t('contact.sendEmailBtn')}</span>
                        </a>
                      </div>
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-glow w-full h-[44px] inline-flex items-center justify-center font-semibold text-sm px-6"
                >
                  {isSubmitting ? t('contact.submittingBtn') : t('contact.submitBtn')}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;