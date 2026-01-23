import React from 'react';
import { processSteps } from '../data/mock';

const ProcessTimeline = () => {
  return (
    <section className="section-padding bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <p className="text-[#7A8B7A] text-sm uppercase tracking-[0.2em] mb-4 font-medium">
            How We Work
          </p>
          <h2 className="font-serif text-3xl lg:text-5xl text-[#FAF8F5] mb-4">
            Our Process
          </h2>
          <p className="text-[#9A9590] max-w-xl mx-auto">
            A structured approach that ensures transparency, quality, and your complete satisfaction.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Desktop Timeline Line */}
          <div className="hidden lg:block absolute top-8 left-0 right-0 h-px bg-[#3D3D3D]" />

          {/* Steps */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-4">
            {processSteps.map((step, index) => (
              <div key={step.step} className="relative">
                {/* Step Number - Desktop */}
                <div className="hidden lg:flex items-center justify-center mb-8">
                  <div className="w-16 h-16 rounded-full bg-[#7A8B7A] flex items-center justify-center z-10">
                    <span className="font-serif text-2xl text-[#FAF8F5] font-medium">
                      {step.step}
                    </span>
                  </div>
                </div>

                {/* Content Card */}
                <div className="lg:text-center group">
                  {/* Mobile Layout */}
                  <div className="lg:hidden flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#7A8B7A] flex items-center justify-center">
                      <span className="font-serif text-lg text-[#FAF8F5] font-medium">
                        {step.step}
                      </span>
                    </div>
                    <div className="flex-1 pb-8 border-b border-[#3D3D3D] lg:border-0">
                      <h3 className="font-serif text-xl text-[#FAF8F5] mb-2">
                        {step.title}
                      </h3>
                      <p className="text-[#9A9590] text-sm leading-relaxed mb-2">
                        {step.description}
                      </p>
                      <span className="text-[#7A8B7A] text-xs font-medium uppercase tracking-wider">
                        {step.duration}
                      </span>
                    </div>
                  </div>

                  {/* Desktop Layout */}
                  <div className="hidden lg:block">
                    <h3 className="font-serif text-xl text-[#FAF8F5] mb-3 group-hover:text-[#7A8B7A] transition-colors duration-300">
                      {step.title}
                    </h3>
                    <p className="text-[#9A9590] text-sm leading-relaxed mb-3">
                      {step.description}
                    </p>
                    <span className="text-[#7A8B7A] text-xs font-medium uppercase tracking-wider">
                      {step.duration}
                    </span>
                  </div>
                </div>

                {/* Connector Arrow - Desktop */}
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 -right-2 transform translate-x-1/2 z-20">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      className="text-[#3D3D3D]"
                    >
                      <path
                        d="M6 12L10 8L6 4"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessTimeline;
