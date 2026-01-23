import React, { useState, useRef, useEffect } from 'react';
import { MoveHorizontal } from 'lucide-react';

const BeforeAfterSlider = ({ beforeImage, afterImage, title, location, type }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const containerRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setShowHint(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percentage = (x / rect.width) * 100;
    setSliderPosition(percentage);
    setShowHint(false);
  };

  const handleMouseDown = (e) => {
    setIsDragging(true);
    handleMove(e.clientX);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e) => {
    setIsDragging(true);
    handleMove(e.touches[0].clientX);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseUp);
    return () => {
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseUp);
    };
  }, []);

  return (
    <div className="relative group">
      {/* Main Container */}
      <div
        ref={containerRef}
        className="relative w-full aspect-[4/3] lg:aspect-[16/10] overflow-hidden cursor-grab active:cursor-grabbing select-none rounded-sm"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* After Image (Background) */}
        <div className="absolute inset-0">
          <img
            src={afterImage}
            alt={`${title} - After`}
            className="w-full h-full object-cover"
            draggable="false"
          />
        </div>

        {/* Before Image (Clipped) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <img
            src={beforeImage}
            alt={`${title} - Before`}
            className="w-full h-full object-cover"
            draggable="false"
          />
        </div>

        {/* Slider Line */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg z-10"
          style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
        >
          {/* Slider Handle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-xl flex items-center justify-center transition-transform duration-200 hover:scale-110">
            <MoveHorizontal className="w-5 h-5 text-[#3D3D3D]" />
          </div>
        </div>

        {/* Labels */}
        <div className="absolute top-4 left-4 z-20">
          <span className="bg-[#1A1A1A]/70 backdrop-blur-sm text-white text-xs font-medium px-3 py-1.5 rounded-full">
            Before
          </span>
        </div>
        <div className="absolute top-4 right-4 z-20">
          <span className="bg-white/90 backdrop-blur-sm text-[#1A1A1A] text-xs font-medium px-3 py-1.5 rounded-full">
            After
          </span>
        </div>

        {/* Hint Overlay */}
        {showHint && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 z-30 pointer-events-none animate-fade-in">
            <div className="flex items-center space-x-2 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
              <MoveHorizontal className="w-4 h-4 text-[#3D3D3D]" />
              <span className="text-sm font-medium text-[#3D3D3D]">Drag to reveal</span>
            </div>
          </div>
        )}

        {/* Gradient Overlay for Info */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
      </div>

      {/* Info Bar */}
      <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
        <div className="flex items-end justify-between">
          <div>
            <h3 className="font-serif text-lg text-white font-medium mb-1">{title}</h3>
            <p className="text-white/80 text-sm">{location}</p>
          </div>
          <span className="text-xs font-medium text-white/90 bg-[#7A8B7A]/80 backdrop-blur-sm px-3 py-1 rounded-full">
            {type}
          </span>
        </div>
      </div>
    </div>
  );
};

export default BeforeAfterSlider;
