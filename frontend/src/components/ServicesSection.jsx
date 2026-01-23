import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { services } from '../data/mock';

const ServicesSection = () => {
  return (
    <section className="section-padding bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <p className="text-[#7A8B7A] text-sm uppercase tracking-[0.2em] mb-4 font-medium">
            What We Offer
          </p>
          <h2 className="font-serif text-3xl lg:text-5xl text-[#1A1A1A] mb-4">
            Our Services
          </h2>
          <p className="text-[#9A9590] max-w-xl mx-auto">
            Comprehensive interior solutions tailored to your needs and vision.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="group bg-white rounded-sm overflow-hidden card-hover border border-[#E8E2D9]"
            >
              {/* Image */}
              <div className="relative aspect-[16/9] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/40 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6 lg:p-8">
                <h3 className="font-serif text-xl lg:text-2xl text-[#1A1A1A] mb-3">
                  {service.title}
                </h3>
                <p className="text-[#9A9590] text-sm leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Features */}
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center space-x-2">
                      <Check className="w-4 h-4 text-[#7A8B7A] flex-shrink-0" />
                      <span className="text-sm text-[#3D3D3D]">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Link */}
                <a
                  href="/services"
                  className="inline-flex items-center space-x-2 text-[#3D3D3D] hover:text-[#5A6B5A] transition-colors duration-300 text-sm font-medium group/link"
                >
                  <span>Learn more</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
