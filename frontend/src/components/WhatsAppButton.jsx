import React from 'react';
import { MessageCircle } from 'lucide-react';
import { studioInfo } from '../data/mock';

const WhatsAppButton = () => {
  const handleClick = () => {
    const message = encodeURIComponent(
      "Hi, I'm interested in interior design services. Can we discuss my project?"
    );
    window.open(
      `https://wa.me/${studioInfo.whatsapp.replace(/[^0-9]/g, '')}?text=${message}`,
      '_blank'
    );
  };

  return (
    <button
      onClick={handleClick}
      className="whatsapp-float group"
      aria-label="Chat on WhatsApp"
    >
      <div className="relative">
        {/* Pulse Animation */}
        <div className="absolute inset-0 bg-[#25D366] rounded-full animate-ping opacity-25" />
        
        {/* Main Button */}
        <div className="relative flex items-center justify-center w-14 h-14 md:w-16 md:h-16 bg-[#25D366] rounded-full shadow-lg">
          <MessageCircle className="w-6 h-6 md:w-7 md:h-7 text-white" fill="white" />
        </div>
        
        {/* Tooltip */}
        <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <div className="bg-[#1A1A1A] text-white text-sm py-2 px-4 rounded-lg whitespace-nowrap shadow-lg">
            Chat with us
            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1 w-2 h-2 bg-[#1A1A1A] rotate-45" />
          </div>
        </div>
      </div>
    </button>
  );
};

export default WhatsAppButton;
