import React from 'react';
import { MapPin, Phone, Mail, Instagram, ArrowUp } from 'lucide-react';
import { studioInfo, navItems } from '../data/mock';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1A1A1A] text-[#FAF8F5]">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <h3 className="font-serif text-2xl font-medium mb-4">
              {studioInfo.name}
            </h3>
            <p className="text-[#9A9590] text-sm leading-relaxed mb-6">
              {studioInfo.description}
            </p>
            <div className="flex items-center space-x-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-[#3D3D3D] flex items-center justify-center hover:border-[#7A8B7A] hover:text-[#7A8B7A] transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-medium text-sm uppercase tracking-wider mb-6 text-[#9A9590]">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-[#E8E2D9] hover:text-[#7A8B7A] transition-colors duration-300 text-sm"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="font-medium text-sm uppercase tracking-wider mb-6 text-[#9A9590]">
              Service Areas
            </h4>
            <ul className="space-y-3">
              {studioInfo.areas.map((area) => (
                <li key={area}>
                  <span className="text-[#E8E2D9] text-sm">{area}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-medium text-sm uppercase tracking-wider mb-6 text-[#9A9590]">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href={`tel:${studioInfo.phone}`}
                  className="flex items-start space-x-3 text-[#E8E2D9] hover:text-[#7A8B7A] transition-colors duration-300"
                >
                  <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{studioInfo.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${studioInfo.email}`}
                  className="flex items-start space-x-3 text-[#E8E2D9] hover:text-[#7A8B7A] transition-colors duration-300"
                >
                  <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{studioInfo.email}</span>
                </a>
              </li>
              <li>
                <div className="flex items-start space-x-3 text-[#E8E2D9]">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{studioInfo.location}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#3D3D3D]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-[#9A9590] text-sm">
              © {new Date().getFullYear()} {studioInfo.name}. All rights reserved.
            </p>
            <button
              onClick={scrollToTop}
              className="flex items-center space-x-2 text-[#9A9590] hover:text-[#FAF8F5] transition-colors duration-300 text-sm"
            >
              <span>Back to top</span>
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
