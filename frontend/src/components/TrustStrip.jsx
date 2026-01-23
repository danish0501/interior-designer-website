import React from 'react';
import { stats } from '../data/mock';

const TrustStrip = () => {
  return (
    <section id="trust-strip" className="bg-[#1A1A1A] py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center group"
            >
              <div className="flex items-baseline justify-center space-x-1 mb-2">
                <span className="font-serif text-4xl lg:text-5xl text-[#FAF8F5] font-medium group-hover:text-[#7A8B7A] transition-colors duration-300">
                  {stat.value}
                </span>
                {stat.suffix && (
                  <span className="text-[#7A8B7A] text-2xl">{stat.suffix}</span>
                )}
              </div>
              <p className="text-[#9A9590] text-sm uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustStrip;
