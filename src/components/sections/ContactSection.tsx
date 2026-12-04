import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Phone, Mail, ExternalLink } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    toast
  } = useToast();
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const {
      name,
      value
    } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Message Sent!",
        description: "We'll get back to you as soon as possible.",
        variant: "default"
      });
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      setIsSubmitting(false);
    }, 1500);
  };
  return <section id="contact" className="section-padding bg-dark-lighter">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In <span className="text-gradient">Touch</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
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
                  <Input id="name" name="name" placeholder="Your name" className="bg-dark-light border-gray-700 focus:border-electric focus:ring-electric/30" value={formData.name} onChange={handleChange} required />
                </div>
                
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" placeholder="Your email" className="bg-dark-light border-gray-700 focus:border-electric focus:ring-electric/30" value={formData.email} onChange={handleChange} required />
                </div>
                
                <div>
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" name="subject" placeholder="What's this about?" className="bg-dark-light border-gray-700 focus:border-electric focus:ring-electric/30" value={formData.subject} onChange={handleChange} required />
                </div>
                
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" name="message" placeholder="Tell us about your project..." className="bg-dark-light border-gray-700 focus:border-electric focus:ring-electric/30 min-h-[120px]" value={formData.message} onChange={handleChange} required />
                </div>
                
                <Button type="submit" disabled={isSubmitting} className="w-full bg-blue-800 hover:bg-blue-700">
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>
              </div>
            </form>
          </div>
          
          <div className="space-y-8 animate-fade-in" style={{
          animationDelay: '0.2s'
        }}>
            <div>
              <h3 className="text-2xl font-bold mb-6 text-white">Connect With Us</h3>
              <p className="text-gray-400 mb-8">
                We're available for new projects, collaborations, and consultations. Reach out to us through any of these channels and we'll get back to you promptly.
              </p>
              
              <div className="space-y-6">
                <a href="https://wa.me/971545391457" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 glass-card p-4 rounded-lg hover:border-electric/50 transition-colors group">
                  <div className="w-12 h-12 rounded-full bg-electric/10 flex items-center justify-center text-electric group-hover:bg-electric group-hover:text-white transition-colors">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">WhatsApp</h4>
                    <p className="text-gray-400">+971 54 539 1457</p>
                  </div>
                </a>
                
                <a href="mailto:adget.advertising@gmail.com" className="flex items-center gap-4 glass-card p-4 rounded-lg hover:border-electric/50 transition-colors group">
                  <div className="w-12 h-12 rounded-full bg-electric/10 flex items-center justify-center text-electric group-hover:bg-electric group-hover:text-white transition-colors">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">Email</h4>
                    <p className="text-gray-400">adget.advertising@gmail.com</p>
                  </div>
                </a>
                
                <a href="https://www.behance.net/adgetadvertising" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 glass-card p-4 rounded-lg hover:border-electric/50 transition-colors group">
                  <div className="w-12 h-12 rounded-full bg-electric/10 flex items-center justify-center text-electric group-hover:bg-electric group-hover:text-white transition-colors">
                    <ExternalLink size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">Behance</h4>
                    <p className="text-gray-400">View our portfolio</p>
                  </div>
                </a>
              </div>
            </div>
            
            <div className="glass-card p-6 rounded-lg border-l-2 border-electric">
              <h4 className="font-bold text-white mb-2">Ready to elevate your brand?</h4>
              <p className="text-gray-400 mb-4">
                We're looking forward to discussing how we can help your business grow with our creative solutions.
              </p>
              <Button className="bg-indigo-800 hover:bg-indigo-700">
                Schedule a Consultation
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default ContactSection;