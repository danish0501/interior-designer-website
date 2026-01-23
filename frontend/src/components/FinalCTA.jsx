import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { studioInfo } from '../data/mock';
import { Button } from './ui/button';

const FinalCTA = () => {
  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      "Hi, I'm ready to start my interior design project. Can we schedule a consultation?"
    );
    window.open(
      `https://wa.me/${studioInfo.whatsapp.replace(/[^0-9]/g, '')}?text=${message}`,
      '_blank'
    );
  };

  return (
    <section className="section-padding bg-[#E8E2D9]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div>
            <p className="text-[#7A8B7A] text-sm uppercase tracking-[0.2em] mb-4 font-medium">
              Let's Create Together
            </p>
            <h2 className="font-serif text-3xl lg:text-5xl text-[#1A1A1A] mb-6 leading-tight">
              Ready to Transform<br />Your Space?
            </h2>
            <p className="text-[#9A9590] text-lg leading-relaxed mb-8">
              Every beautiful home starts with a conversation. Tell us about
              your vision, and let's create something extraordinary together.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Button
                onClick={handleWhatsApp}
                className="bg-[#3D3D3D] hover:bg-[#1A1A1A] text-[#FAF8F5] px-8 py-4 text-base font-medium rounded-none transition-all duration-300"
              >
                <Phone className="w-5 h-5 mr-2" />
                Book Free Consultation
              </Button>
              <a
                href={`mailto:${studioInfo.email}`}
                className="inline-flex items-center justify-center px-8 py-4 border border-[#3D3D3D] text-[#3D3D3D] hover:bg-[#3D3D3D] hover:text-[#FAF8F5] transition-all duration-300 text-base font-medium"
              >
                <Mail className="w-5 h-5 mr-2" />
                Send an Email
              </a>
            </div>
          </div>

          {/* Contact Info Card */}
          <div className="bg-white rounded-sm p-8 lg:p-10 shadow-sm">
            <h3 className="font-serif text-2xl text-[#1A1A1A] mb-6">
              Get in Touch
            </h3>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-[#F5F0E8] flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 text-[#5A6B5A]" />
                </div>
                <div>
                  <p className="text-sm text-[#9A9590] mb-1">Phone</p>
                  <a
                    href={`tel:${studioInfo.phone}`}
                    className="text-[#1A1A1A] font-medium hover:text-[#5A6B5A] transition-colors duration-300"
                  >
                    {studioInfo.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-[#F5F0E8] flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 text-[#5A6B5A]" />
                </div>
                <div>
                  <p className="text-sm text-[#9A9590] mb-1">Email</p>
                  <a
                    href={`mailto:${studioInfo.email}`}
                    className="text-[#1A1A1A] font-medium hover:text-[#5A6B5A] transition-colors duration-300"
                  >
                    {studioInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-[#F5F0E8] flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-[#5A6B5A]" />
                </div>
                <div>
                  <p className="text-sm text-[#9A9590] mb-1">Location</p>
                  <p className="text-[#1A1A1A] font-medium">
                    {studioInfo.location}
                  </p>
                  <p className="text-sm text-[#9A9590] mt-1">
                    Serving: {studioInfo.areas.slice(0, 3).join(', ')} & more
                  </p>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="mt-8 pt-6 border-t border-[#E8E2D9]">
              <p className="text-sm text-[#9A9590]">
                <span className="font-medium text-[#1A1A1A]">Business Hours:</span>
                <br />Mon - Sat: 10:00 AM - 7:00 PM
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
