import React from 'react';
import { ArrowRight } from 'lucide-react';
import BeforeAfterSlider from './BeforeAfterSlider';
import { transformations, studioInfo } from '../data/mock';
import { Button } from './ui/button';

const FeaturedTransformations = () => {
  const handleWhatsApp = () => {
    const message = encodeURIComponent("Hi, I'd like to see more of your interior projects.");
    window.open(`https://wa.me/${studioInfo.whatsapp.replace(/[^0-9]/g, '')}?text=${message}`, '_blank');
  };

  return (
    <section className="section-padding bg-[#F5F0E8]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12 lg:mb-16">
          <div>
            <p className="text-[#7A8B7A] text-sm uppercase tracking-[0.2em] mb-4 font-medium">
              Portfolio
            </p>
            <h2 className="font-serif text-3xl lg:text-5xl text-[#1A1A1A] mb-4">
              Featured Transformations
            </h2>
            <p className="text-[#9A9590] max-w-xl">
              Real homes, real transformations. See how we've helped families
              create spaces they love.
            </p>
          </div>
          <a
            href="/projects"
            className="hidden lg:flex items-center space-x-2 text-[#3D3D3D] hover:text-[#5A6B5A] transition-colors duration-300 group mt-6 lg:mt-0"
          >
            <span className="font-medium">View all projects</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>

        {/* Transformations Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {transformations.slice(0, 4).map((item, index) => (
            <div
              key={item.id}
              className={`card-hover ${
                index === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <BeforeAfterSlider
                beforeImage={item.beforeImage}
                afterImage={item.afterImage}
                title={item.title}
                location={item.location}
                type={item.type}
              />
              {/* Project Description */}
              <div className="mt-4 lg:mt-5">
                <p className="text-[#9A9590] text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="lg:hidden mt-8 text-center">
          <a
            href="/projects"
            className="inline-flex items-center space-x-2 text-[#3D3D3D] hover:text-[#5A6B5A] transition-colors duration-300 font-medium"
          >
            <span>View all projects</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-[#FAF8F5] rounded-sm p-8 lg:p-12">
            <h3 className="font-serif text-2xl lg:text-3xl text-[#1A1A1A] mb-4">
              Ready to transform your space?
            </h3>
            <p className="text-[#9A9590] mb-6 max-w-lg mx-auto">
              Let's discuss your vision and create something beautiful together.
            </p>
            <Button
              onClick={handleWhatsApp}
              className="bg-[#3D3D3D] hover:bg-[#1A1A1A] text-[#FAF8F5] px-8 py-3 text-sm font-medium rounded-none transition-all duration-300"
            >
              Start a Conversation
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedTransformations;
