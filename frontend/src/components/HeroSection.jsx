import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import BeforeAfterSlider from './BeforeAfterSlider';
import { transformations, studioInfo } from '../data/mock';

const HeroSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const touchStartY = useRef(0);
  const touchEndY = useRef(0);

  // Check for mobile viewport
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Touch handlers for mobile swipe
  const handleTouchStart = (e) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    touchEndY.current = e.changedTouches[0].clientY;
    const diff = touchStartY.current - touchEndY.current;
    const threshold = 50;

    if (Math.abs(diff) > threshold) {
      if (diff > 0 && currentIndex < transformations.length - 1) {
        setCurrentIndex((prev) => prev + 1);
      } else if (diff < 0 && currentIndex > 0) {
        setCurrentIndex((prev) => prev - 1);
      }
    }
  };

  const heroTransformations = transformations.slice(0, 3);

  return (
    <section className="relative min-h-screen bg-[#FAF8F5] pt-20 lg:pt-24">
      {/* Desktop View - 3 Comparisons */}
      <div className="hidden lg:block">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          {/* Hero Text */}
          <div className="text-center mb-12">
            <p className="text-[#7A8B7A] text-sm uppercase tracking-[0.2em] mb-4 font-medium">
              Interior Design Studio · {studioInfo.location}
            </p>
            <h1 className="font-serif text-5xl lg:text-6xl xl:text-7xl text-[#1A1A1A] mb-6 leading-tight">
              Transforming Spaces,<br />
              <span className="text-[#5A6B5A]">Elevating Lives</span>
            </h1>
            <p className="text-[#9A9590] text-lg max-w-2xl mx-auto leading-relaxed">
              We craft thoughtful interiors that reflect your personality
              and enhance your everyday living.
            </p>
          </div>

          {/* 3 Comparison Grid */}
          <div className="grid grid-cols-3 gap-6">
            {heroTransformations.map((item) => (
              <div key={item.id} className="card-hover">
                <BeforeAfterSlider
                  beforeImage={item.beforeImage}
                  afterImage={item.afterImage}
                  title={item.title}
                  location={item.location}
                  type={item.type}
                />
              </div>
            ))}
          </div>

          {/* Scroll Indicator */}
          <div className="flex justify-center mt-12">
            <button
              onClick={() => document.getElementById('trust-strip')?.scrollIntoView({ behavior: 'smooth' })}
              className="flex flex-col items-center text-[#9A9590] hover:text-[#3D3D3D] transition-colors duration-300 group"
            >
              <span className="text-sm mb-2">Explore our work</span>
              <ChevronDown className="w-5 h-5 animate-bounce" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile View - Single Comparison with Vertical Swipe */}
      <div
        className="lg:hidden min-h-[calc(100vh-5rem)] flex flex-col"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Hero Text */}
        <div className="px-6 pt-6 pb-4">
          <p className="text-[#7A8B7A] text-xs uppercase tracking-[0.15em] mb-2 font-medium">
            {studioInfo.location}
          </p>
          <h1 className="font-serif text-3xl text-[#1A1A1A] mb-2 leading-tight">
            Transforming Spaces
          </h1>
        </div>

        {/* Single Comparison - Full Width Vertical */}
        <div className="flex-1 px-4 pb-4">
          <div className="h-full">
            <BeforeAfterSlider
              beforeImage={transformations[currentIndex].beforeImage}
              afterImage={transformations[currentIndex].afterImage}
              title={transformations[currentIndex].title}
              location={transformations[currentIndex].location}
              type={transformations[currentIndex].type}
            />
          </div>
        </div>

        {/* Mobile Pagination Dots */}
        <div className="flex justify-center items-center space-x-2 pb-6">
          {transformations.slice(0, 4).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`transition-all duration-300 rounded-full ${
                idx === currentIndex
                  ? 'w-6 h-2 bg-[#5A6B5A]'
                  : 'w-2 h-2 bg-[#E8E2D9] hover:bg-[#9A9590]'
              }`}
              aria-label={`View project ${idx + 1}`}
            />
          ))}
        </div>

        {/* Swipe Hint */}
        <div className="text-center pb-4">
          <p className="text-xs text-[#9A9590]">
            Swipe up for more projects
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
