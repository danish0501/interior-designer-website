import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { navItems, studioInfo } from '../data/mock';
import { Button } from './ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "./ui/sheet";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleWhatsApp = () => {
    const message = encodeURIComponent("Hi, I'm interested in interior design services.");
    window.open(`https://wa.me/${studioInfo.whatsapp.replace(/[^0-9]/g, '')}?text=${message}`, '_blank');
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#FAF8F5]/95 backdrop-blur-md shadow-sm py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center space-x-2">
            <span className="font-serif text-xl md:text-2xl font-medium text-[#1A1A1A] tracking-tight">
              {studioInfo.name}
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-10">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-[#3D3D3D] hover:text-[#5A6B5A] transition-colors duration-300 relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#5A6B5A] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <Button
              onClick={handleWhatsApp}
              className="bg-[#3D3D3D] hover:bg-[#1A1A1A] text-[#FAF8F5] px-6 py-2.5 text-sm font-medium rounded-none transition-all duration-300"
            >
              <Phone className="w-4 h-4 mr-2" />
              Book Consultation
            </Button>
          </div>

          {/* Mobile Menu */}
          <div className="lg:hidden">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <button
                  className="p-2 text-[#3D3D3D] hover:text-[#1A1A1A] transition-colors"
                  aria-label="Open menu"
                >
                  <Menu className="w-6 h-6" />
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full sm:w-[400px] bg-[#FAF8F5] border-l border-[#E8E2D9]">
                <div className="flex flex-col h-full pt-8">
                  <div className="flex-1 space-y-1">
                    {navItems.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-4 px-2 text-lg font-serif text-[#3D3D3D] hover:text-[#5A6B5A] hover:bg-[#F5F0E8] transition-all duration-300 border-b border-[#E8E2D9]"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                  <div className="pt-8 pb-8">
                    <Button
                      onClick={() => {
                        handleWhatsApp();
                        setMobileMenuOpen(false);
                      }}
                      className="w-full bg-[#3D3D3D] hover:bg-[#1A1A1A] text-[#FAF8F5] py-4 text-base font-medium rounded-none"
                    >
                      <Phone className="w-5 h-5 mr-2" />
                      Book Consultation
                    </Button>
                    <p className="text-center text-sm text-[#9A9590] mt-4">
                      {studioInfo.location}
                    </p>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
