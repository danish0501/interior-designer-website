import React, { useState } from 'react';
import { styles } from '../data/mock';

const SignatureStyles = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section className="section-padding bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <p className="text-[#7A8B7A] text-sm uppercase tracking-[0.2em] mb-4 font-medium">
            Design Philosophy
          </p>
          <h2 className="font-serif text-3xl lg:text-5xl text-[#1A1A1A] mb-4">
            Signature Styles
          </h2>
          <p className="text-[#9A9590] max-w-xl mx-auto">
            Every home has a personality. We help you discover and express yours.
          </p>
        </div>

        {/* Styles Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6">
          {styles.map((style, index) => (
            <div
              key={style.name}
              className="relative aspect-[3/4] overflow-hidden rounded-sm group cursor-pointer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Image */}
              <img
                src={style.image}
                alt={style.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlay */}
              <div className={`absolute inset-0 transition-all duration-500 ${
                hoveredIndex === index
                  ? 'bg-[#1A1A1A]/60'
                  : 'bg-gradient-to-t from-[#1A1A1A]/70 via-transparent to-transparent'
              }`} />
              
              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-4 lg:p-5">
                <h3 className="font-serif text-xl lg:text-2xl text-white mb-1 transition-transform duration-300 group-hover:-translate-y-1">
                  {style.name}
                </h3>
                <p className={`text-white/80 text-sm transition-all duration-300 ${
                  hoveredIndex === index ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                }`}>
                  {style.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SignatureStyles;
