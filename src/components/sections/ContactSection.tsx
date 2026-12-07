import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Phone, Mail, CheckCircle2, AlertCircle, Info, MessageCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { allSocialLinks } from '@/data/socialLinks';
import {
  WHATSAPP_URL,
  WHATSAPP_DISPLAY,
  CONTACT_EMAIL,
  FORM_ENDPOINT,
} from '@/data/site';
import SocialIcon from '@/components/SocialIcon';
import { Tooltip } from '@/components/ui/tooltip';

type SubmissionStatus =
  | { type: 'idle' }
  | { type: 'success'; message: string }
  | { type: 'mailto'; message: string; mailtoHref: string }
  | { type: 'error'; message: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '', // honeypot field
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<SubmissionStatus>({ type: 'idle' });
  const { toast } = useToast();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(formData.subject.trim() || 'Project Inquiry — AdGet Advertising');
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: 'idle' });

    if (formData.website.trim() !== '') {
      return;
    }

    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (!name || !EMAIL_PATTERN.test(email) || !subject || !message) {
      const validationMsg = 'Please fill in your name, a valid email address, subject, and message.';
      setStatus({ type: 'error', message: validationMsg });
      toast({
        title: 'Check form fields',
        description: validationMsg,
        variant: 'destructive',
      });
      return;
    }

    const endpoint = FORM_ENDPOINT.trim();

    if (!endpoint) {
      const mailtoHref = buildMailtoHref();
      const notice = `No online form endpoint is configured yet, so your message was not submitted to a server. Your email client has been prepared to send directly to ${CONTACT_EMAIL}.`;
      setStatus({ type: 'mailto', message: notice, mailtoHref });
      toast({
        title: 'Opening email client',
        description: `Prefilled an email to ${CONTACT_EMAIL}.`,
      });
      window.location.href = mailtoHref;
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (!response.ok) {
        throw new Error(`Form submission failed (${response.status})`);
      }

      const successMsg = 'Your inquiry has been submitted. Thank you for reaching out to AdGet Advertising.';
      setStatus({ type: 'success', message: successMsg });
      toast({
        title: 'Message sent',
        description: successMsg,
      });
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        website: '',
      });
    } catch {
      const errorMsg = `We could not deliver your inquiry online. Please email ${CONTACT_EMAIL} or message us on WhatsApp at ${WHATSAPP_DISPLAY}.`;
      setStatus({ type: 'error', message: errorMsg });
      toast({
        title: 'Submission failed',
        description: errorMsg,
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-padding bg-brand-navy/40 border-t border-brand-cyan/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <p className="text-sm font-medium tracking-wider text-brand-cyan mb-2">
            Contact us
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Get in <span className="text-gradient">touch</span>
          </h2>
          <p className="text-brand-mist max-w-2xl mx-auto">
            Have a project in mind? Reach out and let&apos;s discuss how we can help your brand stand out.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="glass-card p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-6 text-white">Send us a message</h3>

            <form onSubmit={handleSubmit} noValidate>
              <div className="space-y-4">
                <div className="sr-only" aria-hidden="true">
                  <Label htmlFor="contact-website">Company Website</Label>
                  <Input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <Label htmlFor="name" className="text-white">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Your name"
                    className="mt-1.5 bg-brand-abyss/80 border-brand-cyan/25 text-white placeholder:text-brand-mist/60 focus:border-brand-cyan"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="text-white">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Your email"
                    className="mt-1.5 bg-brand-abyss/80 border-brand-cyan/25 text-white placeholder:text-brand-mist/60 focus:border-brand-cyan"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="subject" className="text-white">Subject</Label>
                  <Input
                    id="subject"
                    name="subject"
                    placeholder="What's this about?"
                    className="mt-1.5 bg-brand-abyss/80 border-brand-cyan/25 text-white placeholder:text-brand-mist/60 focus:border-brand-cyan"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="message" className="text-white">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell us about your project..."
                    className="mt-1.5 bg-brand-abyss/80 border-brand-cyan/25 text-white placeholder:text-brand-mist/60 focus:border-brand-cyan min-h-[120px]"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                {!FORM_ENDPOINT.trim() && status.type === 'idle' && (
                  <p className="text-xs text-brand-mist">
                    Submitting opens your email app with your message prefilled for{' '}
                    <a href={`mailto:${CONTACT_EMAIL}`} className="text-brand-cyan hover:underline">
                      {CONTACT_EMAIL}
                    </a>
                    .
                  </p>
                )}

                {status.type === 'success' && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 p-3.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-sm text-emerald-200"
                  >
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{status.message}</span>
                  </div>
                )}

                {status.type === 'mailto' && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 p-3.5 rounded-lg bg-brand-cyan/15 border border-brand-cyan/35 text-sm text-white"
                  >
                    <Info size={18} className="mt-0.5 shrink-0 text-brand-cyan" aria-hidden="true" />
                    <div className="space-y-1">
                      <p>{status.message}</p>
                      <a href={status.mailtoHref} className="inline-block text-brand-cyan underline font-medium">
                        Click here if your email app did not open
                      </a>
                    </div>
                  </div>
                )}

                {status.type === 'error' && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-500/15 border border-red-500/30 text-sm text-red-200"
                  >
                    <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{status.message}</span>
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-full bg-brand-cyan hover:bg-[#6BE2FF] text-brand-abyss font-semibold py-6"
                >
                  {isSubmitting ? 'Sending...' : FORM_ENDPOINT.trim() ? 'Send message' : 'Open prefilled email'}
                </Button>
              </div>
            </form>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-white">Connect with us</h3>
              <p className="text-brand-mist mb-6">
                Reach out through WhatsApp or email to discuss new campaigns, branding, websites, SEO, or ongoing social media management.
              </p>

              <div className="space-y-4">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 glass-card p-4 rounded-xl group"
                >
                  <div className="w-12 h-12 rounded-full bg-brand-cyan/15 border border-brand-cyan/25 flex items-center justify-center text-brand-cyan group-hover:bg-brand-cyan group-hover:text-brand-abyss transition-colors">
                    <Phone size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">WhatsApp</h4>
                    <p className="text-brand-mist">{WHATSAPP_DISPLAY}</p>
                  </div>
                </a>

                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="flex items-center gap-4 glass-card p-4 rounded-xl group"
                >
                  <div className="w-12 h-12 rounded-full bg-brand-cyan/15 border border-brand-cyan/25 flex items-center justify-center text-brand-cyan group-hover:bg-brand-cyan group-hover:text-brand-abyss transition-colors">
                    <Mail size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">Email</h4>
                    <p className="text-brand-mist">{CONTACT_EMAIL}</p>
                  </div>
                </a>
              </div>

              <div className="mt-6">
                <h4 className="text-sm font-medium tracking-wider text-brand-cyan mb-3">
                  Social channels
                </h4>
                <div className="flex flex-wrap gap-3">
                  {allSocialLinks.map((social) =>
                    social.href ? (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.ariaLabel}
                        className="glass-card px-4 py-3 rounded-xl flex items-center justify-center gap-2 text-white hover:border-brand-cyan/50 transition-colors"
                      >
                        <SocialIcon name={social.name} size={18} className="text-brand-cyan" />
                        <span className="text-sm font-medium">{social.name}</span>
                      </a>
                    ) : (
                      <Tooltip key={social.name} text="Link coming soon">
                        <span
                          tabIndex={0}
                          role="img"
                          aria-label={`${social.name}: Link coming soon`}
                          className="glass-card px-4 py-3 rounded-xl flex items-center justify-center gap-2 text-brand-mist/60 border border-white/10 cursor-not-allowed"
                        >
                          <SocialIcon name={social.name} size={18} className="text-brand-mist/50" />
                          <span className="text-sm font-medium">{social.name}</span>
                        </span>
                      </Tooltip>
                    )
                  )}
                </div>
              </div>
            </div>

            <div className="glass-card p-6 rounded-2xl border border-brand-cyan/25">
              <h3 className="text-lg font-bold text-white mb-2">Ready to grow your brand?</h3>
              <p className="text-brand-mist mb-4 text-sm">
                Start a conversation with our team about your next campaign, website, or social media plan.
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-brand-cyan hover:bg-[#6BE2FF] text-brand-abyss font-semibold text-sm px-5 py-2.5 transition-colors"
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>Let&apos;s talk</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;