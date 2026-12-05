
import React, { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronDown, MessageCircle, Image, Calendar, Mail } from 'lucide-react';
import { useMarket } from '@/hooks/use-market';
import {
  WHATSAPP_URL,
  CONTACT_EMAIL,
  US_BOOKING_URL,
  US_BOOKING_PLACEHOLDER,
} from '@/data/site';
import { useToast } from '@/hooks/use-toast';

const HeroSection = () => {
  const { isUs } = useMarket();
  const { toast } = useToast();

  // Create the circuit animation
  useEffect(() => {
    // Create circuit lines
    const createCircuitLines = () => {
      const circuitContainer = document.querySelector('.neon-circuit');
      if (!circuitContainer) return;
      
      // Clear existing lines first
      circuitContainer.innerHTML = '';
      
      // Create 12 circuit lines
      for (let i = 0; i < 12; i++) {
        const line = document.createElement('div');
        line.classList.add('circuit-line');
        
        // Randomize positioning and size
        const isHorizontal = Math.random() > 0.5;
        const width = isHorizontal ? Math.random() * 80 + 40 : 1 + Math.random() * 2;
        const height = isHorizontal ? 1 + Math.random() * 2 : Math.random() * 80 + 40;
        
        const left = Math.random() * 90;
        const top = Math.random() * 90;
        
        // Apply styles
        line.style.width = `${width}px`;
        line.style.height = `${height}px`;
        line.style.left = `${left}%`;
        line.style.top = `${top}%`;
        
        // Adjust animation delay and duration
        line.style.animationDelay = `${Math.random() * 8}s`;
        line.style.animationDuration = `${Math.random() * 4 + 6}s`;
        
        circuitContainer.appendChild(line);
      }
    };

    // Initialize circuit animation
    createCircuitLines();
    
    // Recreate circuit lines on resize
    const handleResize = () => {
      createCircuitLines();
    };
    
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleUsBookingClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!US_BOOKING_URL) {
      e.preventDefault();
      toast({
        title: `Book a call (${US_BOOKING_PLACEHOLDER})`,
        description: `Scheduling link is not configured yet. Please use the contact form below or email ${CONTACT_EMAIL}.`,
      });
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };
  
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with futuristic neon overlay */}
      <div className="absolute inset-0 bg-dark dark:bg-dark light:bg-white">
        {/* Grid pattern */}
        <div className="absolute inset-0 grid-pattern opacity-20"></div>
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-electric/5 via-transparent to-dark-lighter/80 dark:from-electric/5 dark:to-dark-lighter/80 light:from-blue-500/5 light:to-gray-100/80"></div>

        {/* Animated background elements */}
        <div className="animated-bg-overlay">
          {/* Neon particles */}
          {[...Array(30)].map((_, i) => (
            <div 
              key={i}
              className="neon-particle"
              style={{
                left: `${(i * 37) % 100}%`,
                top: `${(i * 53) % 100}%`,
                width: `${(i % 3) + 1}px`,
                height: `${((i * 7) % 25) + 8}px`,
                opacity: 0.15 + ((i % 4) * 0.08),
                animationDuration: `${((i * 3) % 15) + 12}s`,
                animationDelay: `${(i % 5) * 0.8}s`,
                transform: `rotate(${(i * 42) % 360}deg)`
              }}
            ></div>
          ))}
          
          {/* Neon grid lines - horizontal */}
          {[...Array(8)].map((_, i) => (
            <div 
              key={`h-${i}`}
              className="neon-grid-line horizontal"
              style={{
                top: `${(i + 1) * 10}%`,
                animationDelay: `${i * 0.2}s`,
                opacity: 0.03 + (i % 3 === 0 ? 0.02 : 0)
              }}
            ></div>
          ))}
          
          {/* Neon grid lines - vertical */}
          {[...Array(12)].map((_, i) => (
            <div 
              key={`v-${i}`}
              className="neon-grid-line vertical"
              style={{
                left: `${(i + 1) * 8}%`,
                animationDelay: `${i * 0.15}s`,
                opacity: 0.03 + (i % 4 === 0 ? 0.02 : 0)
              }}
            ></div>
          ))}
          
          {/* Moving gradient blobs - less opaque for futuristic look */}
          <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-blue-900/5 filter blur-[100px] animate-float-slow"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-blue-800/5 filter blur-[120px] animate-float-slow" 
            style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 right-1/3 w-48 h-48 rounded-full bg-blue-700/5 filter blur-[80px] animate-float-slow" 
            style={{ animationDelay: '4s' }}></div>
          
          {/* New circuit animation */}
          <div className="neon-circuit"></div>
        </div>
      </div>
      
      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 text-center">
        <div className="space-y-6">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight text-adaptive max-w-5xl mx-auto">
            Social Media, Branding &amp; Web Design{' '}
            <span className="text-gradient">
              {isUs ? 'for Growing US Businesses' : 'for Growing UAE Businesses'}
            </span>
          </h1>

          <p className="text-xl md:text-2xl font-semibold text-blue-300 max-w-3xl mx-auto">
            Fast Delivery. Creative Quality. Affordable Growth.
          </p>
          
          <p className="text-base md:text-lg text-gray-300 max-w-3xl mx-auto">
            We transform your brand&apos;s vision into captivating digital experiences
            that connect, engage, and convert your audience.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fade-in" style={{
          animationDelay: '1.4s',
          animationFillMode: 'forwards'
        }}>
            {isUs ? (
              <>
                <Button asChild size="lg" className="text-white font-medium px-8 gap-2 bg-blue-800 hover:bg-blue-700">
                  <a
                    href={US_BOOKING_URL || '#contact'}
                    target={US_BOOKING_URL ? '_blank' : undefined}
                    rel={US_BOOKING_URL ? 'noopener noreferrer' : undefined}
                    onClick={handleUsBookingClick}
                  >
                    <Calendar size={18} aria-hidden="true" />
                    <span>Book a call</span>
                    {!US_BOOKING_URL && (
                      <span className="text-xs text-blue-200 font-normal">
                        ({US_BOOKING_PLACEHOLDER})
                      </span>
                    )}
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-electric/50 text-adaptive hover:bg-electric/10 gap-2">
                  <a href={`mailto:${CONTACT_EMAIL}`}>
                    <Mail size={18} aria-hidden="true" />
                    {CONTACT_EMAIL}
                  </a>
                </Button>
              </>
            ) : (
              <>
                <Button asChild size="lg" className="text-white font-medium px-8 gap-2 bg-blue-800 hover:bg-blue-700">
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    <MessageCircle size={18} aria-hidden="true" />
                    Chat on WhatsApp
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-electric/50 text-adaptive hover:bg-electric/10 gap-2">
                  <a href="#portfolio">
                    <Image size={18} aria-hidden="true" />
                    View Portfolio
                  </a>
                </Button>
              </>
            )}
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce opacity-0 animate-fade-in" style={{
        animationDelay: '2s',
        animationFillMode: 'forwards'
      }}>
          <ChevronDown size={32} className="text-electric" />
        </div>
      </div>
      
      {/* Futuristic corner accent */}
      <div className="absolute top-0 left-0 w-32 h-32 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-electric/30"></div>
        <div className="absolute top-0 left-0 h-full w-[1px] bg-electric/30"></div>
      </div>
      <div className="absolute bottom-0 right-0 w-32 h-32 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-full h-[1px] bg-electric/30"></div>
        <div className="absolute bottom-0 right-0 h-full w-[1px] bg-electric/30"></div>
      </div>
    </section>
  );
};

export default HeroSection;
