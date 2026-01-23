import React from 'react';
import { faqs } from '../data/mock';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';

const FAQSection = () => {
  return (
    <section className="section-padding bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Section Header */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="text-[#7A8B7A] text-sm uppercase tracking-[0.2em] mb-4 font-medium">
              Have Questions?
            </p>
            <h2 className="font-serif text-3xl lg:text-5xl text-[#1A1A1A] mb-4">
              Frequently Asked<br />Questions
            </h2>
            <p className="text-[#9A9590] mb-6">
              Everything you need to know about working with us.
              Can't find the answer you're looking for? Reach out to us.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center text-[#3D3D3D] hover:text-[#5A6B5A] transition-colors duration-300 font-medium text-sm"
            >
              Contact us for more questions
            </a>
          </div>

          {/* FAQ Accordion */}
          <div>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-white border border-[#E8E2D9] rounded-sm px-6 data-[state=open]:shadow-sm transition-shadow duration-300"
                >
                  <AccordionTrigger className="text-left font-medium text-[#1A1A1A] py-5 hover:no-underline hover:text-[#5A6B5A] transition-colors duration-300 [&[data-state=open]]:text-[#5A6B5A]">
                    <span className="pr-4">{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent className="text-[#9A9590] leading-relaxed pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
