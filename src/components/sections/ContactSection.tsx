import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Phone, Mail, Calendar, Clock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useMarket } from '@/hooks/use-market';
import { socialLinks } from '@/data/socialLinks';
import {
  WHATSAPP_URL,
  WHATSAPP_DISPLAY,
  CONTACT_EMAIL,
  US_BOOKING_URL,
  US_BOOKING_PLACEHOLDER,
  SUPPORT_HOURS,
  DELIVERY_TIME_NOTE,
} from '@/data/site';
import SocialIcon from '@/components/SocialIcon';

const ContactSection = () => {
  const { isUs } = useMarket();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      toast({
        title: 'Message Sent!',
        description: "We'll get back to you as soon as possible.",
        variant: 'default',
      });
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
      setIsSubmitting(false);
    }, 1500);
  };

  const handleBookCallClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!US_BOOKING_URL) {
      e.preventDefault();
      toast({
        title: `Book a call (${US_BOOKING_PLACEHOLDER})`,
        description: `Please submit the message form or email ${CONTACT_EMAIL}.`,
      });
    }
  };

  const orderedSupportHours = isUs
    ? [SUPPORT_HOURS.us, SUPPORT_HOURS.ae]
    : [SUPPORT_HOURS.ae, SUPPORT_HOURS.us];

  return (
    <section id="contact" className="section-padding bg-dark">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-blue-400 mb-2">
            Contact Us
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Have a project in mind? Reach out to us and let&apos;s create something amazing together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="glass-card p-8 rounded-lg animate-fade-in">
            <h3 className="text-2xl font-bold mb-6 text-white">Send Us a Message</h3>

            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Your name"
                    className="bg-dark-light border-gray-700 focus:border-blue-400 focus:ring-blue-400/30"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Your email"
                    className="bg-dark-light border-gray-700 focus:border-blue-400 focus:ring-blue-400/30"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    name="subject"
                    placeholder="What's this about?"
                    className="bg-dark-light border-gray-700 focus:border-blue-400 focus:ring-blue-400/30"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell us about your project..."
                    className="bg-dark-light border-gray-700 focus:border-blue-400 focus:ring-blue-400/30 min-h-[120px]"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <Button type="submit" disabled={isSubmitting} className="w-full bg-blue-700 hover:bg-blue-600 text-white">
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>
              </div>
            </form>
          </div>

          <div
            className="space-y-8 animate-fade-in"
            style={{ animationDelay: '0.2s' }}
          >
            <div>
              <h3 className="text-2xl font-bold mb-6 text-white">Connect With Us</h3>
              <p className="text-gray-300 mb-8">
                We&apos;re available for new projects, collaborations, and consultations. Reach out to us through any of these channels and we&apos;ll get back to you promptly.
              </p>

              <div className="space-y-4">
                {isUs ? (
                  <>
                    <a
                      href={US_BOOKING_URL || '#contact'}
                      target={US_BOOKING_URL ? '_blank' : undefined}
                      rel={US_BOOKING_URL ? 'noopener noreferrer' : undefined}
                      onClick={handleBookCallClick}
                      className="flex items-center gap-4 glass-card p-4 rounded-lg hover:border-blue-400/50 transition-colors group border border-blue-500/30"
                    >
                      <div className="w-12 h-12 rounded-full bg-blue-500/15 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <Calendar size={20} aria-hidden="true" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white">Book a call</h4>
                        <p className="text-gray-300 text-sm">
                          {US_BOOKING_URL || US_BOOKING_PLACEHOLDER}
                        </p>
                      </div>
                    </a>

                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="flex items-center gap-4 glass-card p-4 rounded-lg hover:border-blue-400/50 transition-colors group"
                    >
                      <div className="w-12 h-12 rounded-full bg-blue-500/15 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <Mail size={20} aria-hidden="true" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white">Email</h4>
                        <p className="text-gray-300">{CONTACT_EMAIL}</p>
                      </div>
                    </a>

                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 glass-card p-4 rounded-lg hover:border-blue-400/50 transition-colors group"
                    >
                      <div className="w-12 h-12 rounded-full bg-blue-500/15 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <Phone size={20} aria-hidden="true" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white">WhatsApp</h4>
                        <p className="text-gray-300">{WHATSAPP_DISPLAY}</p>
                      </div>
                    </a>
                  </>
                ) : (
                  <>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 glass-card p-4 rounded-lg hover:border-blue-400/50 transition-colors group border border-blue-500/30"
                    >
                      <div className="w-12 h-12 rounded-full bg-blue-500/15 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <Phone size={20} aria-hidden="true" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white">WhatsApp</h4>
                        <p className="text-gray-300">{WHATSAPP_DISPLAY}</p>
                      </div>
                    </a>

                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="flex items-center gap-4 glass-card p-4 rounded-lg hover:border-blue-400/50 transition-colors group"
                    >
                      <div className="w-12 h-12 rounded-full bg-blue-500/15 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <Mail size={20} aria-hidden="true" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white">Email</h4>
                        <p className="text-gray-300">{CONTACT_EMAIL}</p>
                      </div>
                    </a>
                  </>
                )}
              </div>

              {/* Support Hours & Delivery Note */}
              <div className="mt-6 glass-card p-5 rounded-lg border border-white/10">
                <div className="flex items-center gap-2 mb-3">
                  <Clock size={18} className="text-blue-400" aria-hidden="true" />
                  <h4 className="text-sm uppercase tracking-widest text-blue-400 font-semibold">
                    Support Hours &amp; Delivery Time
                  </h4>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                  {orderedSupportHours.map((entry) => (
                    <div
                      key={entry.market}
                      className="rounded-md bg-dark-light/70 border border-white/5 p-3"
                    >
                      <p className="text-sm font-semibold text-white">{entry.label}</p>
                      <p className="text-xs text-blue-300">{entry.timeZone}</p>
                      <p className="text-xs text-gray-300 mt-1">{entry.hours}</p>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-gray-200 border-t border-white/10 pt-3">
                  <span className="font-semibold text-white">Delivery time:</span>{' '}
                  {DELIVERY_TIME_NOTE}.
                </p>
              </div>

              {socialLinks.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-sm uppercase tracking-widest text-blue-400 mb-3">
                    Social Channels
                  </h4>
                  <div className="flex flex-wrap gap-3">
                    {socialLinks.map((social) => (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.ariaLabel}
                        className="glass-card px-4 py-3 rounded-lg flex items-center justify-center gap-2 text-gray-200 hover:text-white hover:border-blue-400/50 transition-colors"
                      >
                        <SocialIcon name={social.name} size={18} className="text-blue-400" />
                        <span className="text-sm font-medium">{social.name}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="glass-card p-6 rounded-lg border-l-2 border-blue-500">
              <h3 className="text-lg font-bold text-white mb-2">Ready to elevate your brand?</h3>
              <p className="text-gray-300 mb-4">
                We&apos;re looking forward to discussing how we can help your business grow with our creative solutions.
              </p>
              {isUs ? (
                <div className="flex flex-wrap gap-3">
                  <Button asChild className="bg-blue-700 hover:bg-blue-600 text-white">
                    <a
                      href={US_BOOKING_URL || '#contact'}
                      target={US_BOOKING_URL ? '_blank' : undefined}
                      rel={US_BOOKING_URL ? 'noopener noreferrer' : undefined}
                      onClick={handleBookCallClick}
                    >
                      Book a call {!US_BOOKING_URL ? `(${US_BOOKING_PLACEHOLDER})` : ''}
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="border-electric/50 text-white hover:bg-electric/10"
                  >
                    <a href={`mailto:${CONTACT_EMAIL}`}>Email {CONTACT_EMAIL}</a>
                  </Button>
                </div>
              ) : (
                <Button asChild className="bg-blue-700 hover:bg-blue-600 text-white">
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    Schedule a Consultation
                  </a>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;