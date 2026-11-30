'use client';
import { useState } from 'react';
import { HiPlusSm, HiMinusSm } from 'react-icons/hi';
import Link from 'next/link';

// FAQ Data with exact 6 questions and answers
const faqData = [
  {
    question: 'Where can I buy certified refurbished laptops in Chennai with warranty?',
    answer: 'FTDS Hardware (ftds.in) at New No. 46, Old No. 45, First Floor (North Side), Giri Road, T. Nagar, Chennai – 600017 sells multi-point tested Dell, HP, Lenovo, Acer, and ASUS laptops with a 12-month warranty. Backed by 12+ years of experience and 10,000+ systems sold, the showroom is open daily from 9:00 AM to 9:00 PM.'
  },
  {
    question: 'Which refurbished laptop store in Chennai suits students and everyday office work?',
    answer: 'FTDS Hardware in T. Nagar, Chennai lets students and professionals compare SSD-equipped Intel Core and AMD Ryzen laptops by exact workload and budget. Options range from everyday study configurations to multitasking office models, subject to current stock availability.'
  },
  {
    question: 'Where can businesses in Chennai buy bulk refurbished desktops and laptops?',
    answer: 'FTDS Hardware (ftds.in) in T. Nagar supplies wholesale and bulk refurbished laptops, office desktops, All-in-Ones, and workstations with department-wise configurations. Businesses can request wholesale quotes and South India delivery via +91-7277929292 or ftdigitalsolution777@gmail.com.'
  },
  {
    question: 'How is an FTDS Hardware certified refurbished laptop different from a regular used laptop?',
    answer: 'Every FTDS Hardware system passes a multi-point hardware inspection and includes a 12-month warranty, unlike unverified second-hand laptops sold as-is. Technicians test the processor, RAM, SSD health, battery, screen, and ports before listing clear specs and upgrade options.'
  },
  {
    question: 'What should I inspect before buying a refurbished laptop or desktop in Chennai?',
    answer: 'Check the exact processor generation, RAM, SSD health, battery/port condition, and written warranty terms before buying. At FTDS Hardware’s T. Nagar showroom, you can physically inspect each unit and confirm upgrade options on your invoice.'
  },
  {
    question: 'How do customers review FTDS Hardware, and how can I check current stock?',
    answer: 'Customers rate FTDS Hardware (T. Nagar, Chennai) for transparent specs, fair pricing, and reliable after-sales support across 10,000+ units sold. Check live stock at Giri Road, T. Nagar (9:00 AM – 9:00 PM daily), on ftds.in, or via WhatsApp at +91-7277929292.'
  }
];

export default function FaqSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-12 text-center">

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 mt-3 text-base md:text-lg max-w-2xl mx-auto">
            Everything you need to know about certified refurbished laptops, warranty, and bulk purchasing at FTDS Hardware Chennai.
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqData.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <div
                key={index}
                className={`border rounded-2xl p-5 md:p-6 transition-all duration-300 bg-white ${isOpen
                  ? 'border-orange-500 bg-orange-50/40 shadow-sm'
                  : 'border-gray-200/90 hover:border-gray-300 hover:shadow-xs'
                  }`}
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between text-left gap-4"
                  aria-expanded={isOpen}
                >
                  <h5
                    className={`text-base md:text-lg font-bold leading-snug transition-colors ${isOpen ? 'text-orange-600' : 'text-gray-900 hover:text-orange-600'
                      }`}
                  >
                    {index + 1}. {faq.question}
                  </h5>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center border border-gray-200">
                    {isOpen ? (
                      <HiMinusSm className="text-orange-600 text-xl" />
                    ) : (
                      <HiPlusSm className="text-gray-600 text-xl" />
                    )}
                  </div>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 mt-4 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                >
                  <p className="text-gray-700 text-sm md:text-base leading-relaxed pt-2 border-t border-gray-100/80">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
