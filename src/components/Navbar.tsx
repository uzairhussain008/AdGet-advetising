import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { MenuIcon, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth'
    });
    setMobileMenuOpen(false);
  };
  return <header className={cn('fixed top-0 w-full z-50 transition-all duration-300 ease-in-out', isScrolled ? 'bg-dark/80 backdrop-blur-lg py-3 shadow-sm border-b border-gray-200/20 dark:border-electric/10' : 'bg-transparent py-5')}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center group">
          <img alt="AdGet Advertising" className="h-[3.5rem] md:h-[4rem] w-auto transition-transform duration-300 group-hover:scale-105" src="/lovable-uploads/63f0a7c3-a7b0-4908-80b2-b85709d2f668.png" />
        </a>

        {/* Desktop Navigation - centered */}
        <nav className="hidden md:flex justify-center flex-1">
          <div className="flex space-x-8">
            {[{
            id: 'home',
            label: 'Home'
          }, {
            id: 'about',
            label: 'About'
          }, {
            id: 'services',
            label: 'Services'
          }, {
            id: 'portfolio',
            label: 'Portfolio'
          }, {
            id: 'packages',
            label: 'Packages'
          }, {
            id: 'why-us',
            label: 'Why Us'
          }, {
            id: 'contact',
            label: 'Contact'
          }].map(item => <button key={item.id} onClick={() => scrollToSection(item.id)} className="text-gray-300 hover:text-electric transition-colors duration-200 text-sm uppercase tracking-wider relative group">
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-electric transition-all duration-300 group-hover:w-full"></span>
              </button>)}
          </div>
        </nav>

        {/* Dashboard Login Button */}
        <div className="flex items-center gap-4">
          <Link to="/dashboard">
            <Button variant="outline" className="bg-transparent border border-electric hover:bg-electric/10 text-white">
              Client Dashboard
            </Button>
          </Link>
          
          {/* Mobile menu button */}
          <Button variant="ghost" size="icon" className="md:hidden text-white hover:text-electric hover:bg-transparent ml-2" onClick={toggleMobileMenu}>
            {mobileMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        <div className={cn('fixed inset-0 bg-dark/95 backdrop-blur-lg z-50 flex flex-col items-center justify-center md:hidden transition-all duration-300 ease-in-out', mobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none')}>
          <nav className="flex flex-col space-y-8 items-center">
            {[{
            id: 'home',
            label: 'Home'
          }, {
            id: 'about',
            label: 'About'
          }, {
            id: 'services',
            label: 'Services'
          }, {
            id: 'portfolio',
            label: 'Portfolio'
          }, {
            id: 'packages',
            label: 'Packages'
          }, {
            id: 'why-us',
            label: 'Why Us'
          }, {
            id: 'contact',
            label: 'Contact'
          }].map(item => <button key={item.id} onClick={() => scrollToSection(item.id)} className="text-gray-300 hover:text-electric transition-colors duration-200 text-xl tracking-wider relative group">
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-electric transition-all duration-300 group-hover:w-full"></span>
              </button>)}
            
            <Link to="/dashboard" className="mt-6">
              <Button variant="outline" className="bg-transparent border border-electric hover:bg-electric/10 text-white">
                Client Dashboard
              </Button>
            </Link>
          </nav>
          
          <Button variant="ghost" size="icon" className="absolute top-5 right-5 text-white hover:text-electric hover:bg-transparent" onClick={toggleMobileMenu}>
            <X size={24} />
          </Button>
        </div>
      </div>
    </header>;
};
export default Navbar;