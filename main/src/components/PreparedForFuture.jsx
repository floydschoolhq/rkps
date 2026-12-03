import React from 'react';
import { PARENT_TESTIMONIALS } from '../data/rkpsData';
import { useInView } from '../hooks/useInView';

const BOARD_NUMBERS = [
  { num: '100%', label: 'CBSE Board Pass Rate' },
  { num: '99.0%', label: 'Highest Class X Score' },
  { num: '6', label: 'CBSE 2025 Class X Subject Toppers' },
  { num: '13', label: 'Classes from Nursery to Class X' }
];

export default function PreparedForFuture() {
  const [sectionRef, inView] = useInView();

  return (
    <section
      ref={sectionRef}
      className={`pt-14 sm:pt-16 pb-12 sm:pb-14 bg-white relative overflow-hidden ${
        inView ? 'sas-in-view' : ''
      }`}
      id="future"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header & Subtitle */}
        <div className="sas-reveal-down text-center max-w-3xl mx-auto">
          <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl tracking-wider uppercase leading-none">
            <span className="text-[#0b2a63]">PREPARED FOR </span>
            <span className="text-[#a22634]">THE FUTURE</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            The CBSE Class X board exam is a big step for every RKPS student.
            Our students finish Class X with good results and the confidence to take on higher classes and life ahead.
          </p>
        </div>

        {/* Parent Voices & Board Numbers */}
        <div style={{ transitionDelay: '150ms' }} className="sas-reveal-up pt-8">
          {/* Board Result Numbers Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
            {BOARD_NUMBERS.map((stat, i) => (
              <div
                key={i}
                className="bg-[#071f4c] text-white p-4 sm:p-6 text-center border-b-4 border-[#a22634] shadow-md"
              >
                <div className="font-bebas text-3xl sm:text-5xl text-[#faba28] tracking-wider leading-none">
                  {stat.num}
                </div>
                <div className="mt-2 text-xs sm:text-sm text-white/85 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Parent Video Reviews */}
          <div className="grid grid-cols-2 gap-4 sm:gap-6 max-w-xl mx-auto">
            {PARENT_TESTIMONIALS.map((item) => (
              <figure
                key={item.src}
                className="bg-[#071f4c] border-b-4 border-[#a22634] shadow-md overflow-hidden"
              >
                <video
                  src={`${item.src}#t=0.1`}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full aspect-[9/16] object-cover bg-black"
                  aria-label={item.title}
                />
                <figcaption className="px-3 sm:px-5 py-2 sm:py-3 font-bebas text-base sm:text-xl text-white tracking-wide uppercase">
                  {item.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
