import React from 'react';
import { PARENT_TESTIMONIALS } from '../data/rkpsData';
import { useInView } from '../hooks/useInView';
import StudentTestimonials from './StudentTestimonials';

// Parent reviews in the shape the reel carousel expects.
const PARENT_VIDEOS = PARENT_TESTIMONIALS.map((p, i) => ({ ...p, id: i + 1, video: p.src }));

export default function PreparedForFuture() {
  const [sectionRef, inView] = useInView();

  return (
    <section
      ref={sectionRef}
      className={`py-16 sm:py-24 bg-[#f8f9fa] watermark-shield relative overflow-hidden border-t border-slate-200/70 ${
        inView ? 'sas-in-view' : ''
      }`}
      id="future"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Centered Header & Subtitle */}
        <div className="sas-reveal-down text-center max-w-3xl mx-auto">
          <span className="inline-block text-[11px] sm:text-xs font-extrabold tracking-[0.22em] text-[#a22634] uppercase mb-2">
            CBSE BOARD EXCELLENCE
          </span>
          <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl tracking-wider uppercase leading-none">
            <span className="text-[#0b2a63]">PREPARED FOR </span>
            <span className="text-[#a22634]">THE FUTURE</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            The CBSE Class X board exam is a big step for every RKPS student.
            Our students finish Class X with good results and the confidence to take on higher classes and life ahead.
          </p>
        </div>

        {/* Curated Parent Video Reviews */}
        <div style={{ transitionDelay: '220ms' }} className="sas-reveal-up mt-10 sm:mt-12">
          <div className="flex items-center justify-center gap-4 mb-7 sm:mb-8">
            <span className="h-px w-12 sm:w-20 bg-slate-300" />
            <span className="text-[11px] sm:text-xs font-extrabold tracking-[0.22em] text-[#0b2a63] uppercase">
              PARENT VOICES
            </span>
            <span className="h-px w-12 sm:w-20 bg-slate-300" />
          </div>

          {/* Same reel carousel as the student reviews: the centre video autoplays while on screen,
              neighbours peek in on larger screens, swipe or arrows move left / right, and it moves
              on to the next parent when a video ends. */}
          <StudentTestimonials
            items={PARENT_VIDEOS}
            eyebrow={null}
            label="Parent video reviews"
            noun="parent review"
            light
            className="text-center"
          />
        </div>
      </div>
    </section>
  );
}
