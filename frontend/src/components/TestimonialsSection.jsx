import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonials } from '../data/mock';

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="section-padding bg-[#F5F0E8]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <p className="text-[#7A8B7A] text-sm uppercase tracking-[0.2em] mb-4 font-medium">
            Client Stories
          </p>
          <h2 className="font-serif text-3xl lg:text-5xl text-[#1A1A1A] mb-4">
            What Our Clients Say
          </h2>
        </div>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-white rounded-sm p-8 lg:p-12 shadow-sm">
            {/* Quote Icon */}
            <div className="absolute -top-4 left-8 lg:left-12">
              <div className="w-8 h-8 bg-[#7A8B7A] rounded-full flex items-center justify-center">
                <Quote className="w-4 h-4 text-white" />
              </div>
            </div>

            {/* Testimonial Content */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:space-x-8">
              {/* Image */}
              <div className="flex-shrink-0 mb-6 lg:mb-0">
                <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full overflow-hidden ring-4 ring-[#F5F0E8]">
                  <img
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Quote */}
              <div className="flex-1">
                <blockquote className="font-serif text-xl lg:text-2xl text-[#1A1A1A] leading-relaxed mb-6">
                  "{testimonials[currentIndex].quote}"
                </blockquote>
                <div>
                  <p className="font-medium text-[#1A1A1A]">
                    {testimonials[currentIndex].name}
                  </p>
                  <p className="text-[#9A9590] text-sm">
                    {testimonials[currentIndex].project} · {testimonials[currentIndex].location}
                  </p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-[#E8E2D9]">
              <div className="flex items-center space-x-2">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`transition-all duration-300 rounded-full ${
                      idx === currentIndex
                        ? 'w-6 h-2 bg-[#5A6B5A]'
                        : 'w-2 h-2 bg-[#E8E2D9] hover:bg-[#9A9590]'
                    }`}
                    aria-label={`View testimonial ${idx + 1}`}
                  />
                ))}
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={prevTestimonial}
                  className="w-10 h-10 rounded-full border border-[#E8E2D9] flex items-center justify-center text-[#3D3D3D] hover:bg-[#3D3D3D] hover:text-white hover:border-[#3D3D3D] transition-all duration-300"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="w-10 h-10 rounded-full border border-[#E8E2D9] flex items-center justify-center text-[#3D3D3D] hover:bg-[#3D3D3D] hover:text-white hover:border-[#3D3D3D] transition-all duration-300"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
