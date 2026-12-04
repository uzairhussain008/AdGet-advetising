
import React, { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronDown, MessageSquare, Image } from 'lucide-react';

const HeroSection = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  
  const scrollToPortfolio = () => {
    document.getElementById('portfolio')?.scrollIntoView({
      behavior: 'smooth'
    });
  };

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
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${Math.random() * 3 + 1}px`,
                height: `${Math.random() * 30 + 5}px`,
                opacity: Math.random() * 0.4 + 0.1,
                animationDuration: `${Math.random() * 20 + 10}s`,
                animationDelay: `${Math.random() * 5}s`,
                transform: `rotate(${Math.random() * 360}deg)`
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
          <h1 className="text-4xl md:text-7xl lg:text-8xl font-extrabold leading-tight text-adaptive">
            <div className="overflow-hidden">
              <span className="block opacity-0 animate-fade-in" style={{
              animationDelay: '0.2s',
              animationFillMode: 'forwards'
            }}>
                Fast Delivery.
              </span>
            </div>
            <div className="overflow-hidden">
              <span style={{
              animationDelay: '0.5s',
              animationFillMode: 'forwards'
            }} className="block text-gradient opacity-0 animate-fade-in">
                Creative Quality.
              </span>
            </div>
            <div className="overflow-hidden">
              <span className="block opacity-0 animate-fade-in" style={{
              animationDelay: '0.8s',
              animationFillMode: 'forwards'
            }}>
                Affordable Growth.
              </span>
            </div>
          </h1>
          
          <p className="text-lg md:text-xl text-adaptive-muted max-w-3xl mx-auto opacity-0 animate-fade-in" style={{
          animationDelay: '1.1s',
          animationFillMode: 'forwards'
        }}>
            We transform your brand's vision into captivating digital experiences
            that connect, engage, and convert your audience.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fade-in" style={{
          animationDelay: '1.4s',
          animationFillMode: 'forwards'
        }}>
            <Button size="lg" onClick={scrollToPortfolio} className="text-white font-medium px-8 gap-2 bg-blue-800 hover:bg-blue-700">
              <Image size={18} />
              View Portfolio
            </Button>
            <Button size="lg" variant="outline" className="border-electric/50 text-adaptive hover:bg-electric/10 gap-2" onClick={scrollToContact}>
              <MessageSquare size={18} />
              Contact Us
            </Button>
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
