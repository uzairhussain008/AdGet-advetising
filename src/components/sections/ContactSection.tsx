import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Phone, Mail } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { socialLinks, WHATSAPP_URL, WHATSAPP_DISPLAY, CONTACT_EMAIL } from '@/data/socialLinks';
import SocialIcon from '@/components/SocialIcon';

const ContactSection = () => {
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
            Have a project in mind? Reach out to us and let's create something amazing together.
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
                We're available for new projects, collaborations, and consultations. Reach out to us through any of these channels and we'll get back to you promptly.
              </p>

              <div className="space-y-4">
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
                We're looking forward to discussing how we can help your business grow with our creative solutions.
              </p>
              <Button asChild className="bg-blue-700 hover:bg-blue-600 text-white">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  Schedule a Consultation
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;