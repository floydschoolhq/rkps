import React, { useState } from 'react';
import { Award, TrendingUp, Trophy, GraduationCap, Play } from 'lucide-react';
import { PARENT_TESTIMONIALS } from '../data/rkpsData';
import { useInView } from '../hooks/useInView';
import CountUp from './CountUp';
import VideoModal from './ui/VideoModal';

const BOARD_NUMBERS = [
  { num: '100%', label: 'CBSE Board Pass Rate', note: 'Consistent Class X Result', icon: Award },
  { num: '99.0%', label: 'Highest Class X Score', note: 'School Top Aggregate', icon: TrendingUp },
  { num: '6', label: 'CBSE 2025 Class X Subject Toppers', note: 'Distinct Subjects', icon: Trophy },
  { num: '13', label: 'Classes from Nursery to Class X', note: 'Complete School Journey', icon: GraduationCap },
];

export default function PreparedForFuture() {
  const [sectionRef, inView] = useInView();
  const [activeVideo, setActiveVideo] = useState(null);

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

        {/* 1. Compact Board Result Strip — one unified band, hairline dividers between stats */}
        <div style={{ transitionDelay: '120ms' }} className="sas-reveal-up mt-8 sm:mt-10 max-w-5xl mx-auto rounded-2xl bg-gradient-to-br from-[#0b2a63] via-[#071f4c] to-[#05183b] border-b-4 border-b-[#a22634] shadow-xl overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10">
            {BOARD_NUMBERS.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="group relative bg-[#071f4c] hover:bg-[#0b2a63] transition-colors duration-300 px-3.5 py-4 sm:px-5 sm:py-5 flex items-center gap-3 sm:gap-4"
                >
                  {/* Gold accent line that grows on hover */}
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 h-0.5 w-0 bg-[#faba28] group-hover:w-full transition-all duration-500 ease-sas"
                  />

                  <div className="shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#faba28]/10 border border-[#faba28]/30 flex items-center justify-center text-[#faba28] group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>

                  <div className="min-w-0 text-left">
                    <CountUp
                      value={stat.num}
                      className="block font-bebas text-3xl sm:text-4xl text-[#faba28] tracking-wider leading-none tabular-nums"
                    />
                    <div className="mt-1 text-[11px] sm:text-xs text-white font-semibold leading-tight">
                      {stat.label}
                    </div>
                    <div className="mt-0.5 text-[10px] sm:text-[11px] text-white/55 leading-tight hidden sm:block">
                      {stat.note}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. Curated Parent Video Reviews */}
        <div style={{ transitionDelay: '220ms' }} className="sas-reveal-up mt-10 sm:mt-12">
          <div className="flex items-center justify-center gap-4 mb-7 sm:mb-8">
            <span className="h-px w-12 sm:w-20 bg-slate-300" />
            <span className="text-[11px] sm:text-xs font-extrabold tracking-[0.22em] text-[#0b2a63] uppercase">
              PARENT VOICES
            </span>
            <span className="h-px w-12 sm:w-20 bg-slate-300" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-7 max-w-4xl mx-auto">
            {PARENT_TESTIMONIALS.map((item) => (
              <figure
                key={item.src}
                className="group relative flex flex-col rounded-2xl bg-[#071f4c] border border-slate-200 border-b-4 border-b-[#a22634] shadow-lg overflow-hidden transition-all duration-300 ease-sas hover:-translate-y-1 hover:shadow-2xl"
              >
                <div className="relative aspect-[9/16] bg-black overflow-hidden">
                  <video
                    src={`${item.src}#t=0.1`}
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover transition-transform duration-500 ease-sas group-hover:scale-[1.03]"
                    aria-label={item.title}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />

                  <button
                    type="button"
                    onClick={() => setActiveVideo(item)}
                    aria-label={`Play review by ${item.title}`}
                    className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 cursor-pointer group/play"
                  >
                    <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#a22634] text-white flex items-center justify-center shadow-2xl ring-8 ring-white/20 transition-transform duration-300 group-hover/play:scale-110">
                      <Play className="w-6 h-6 translate-x-0.5" fill="currentColor" />
                    </span>
                    <span className="font-bebas text-base tracking-widest uppercase text-white drop-shadow">
                      Watch Review
                    </span>
                  </button>
                </div>

                <figcaption className="px-4 py-3.5 text-left border-t border-white/10">
                  <div className="font-bebas text-xl sm:text-2xl tracking-wide text-white leading-tight">
                    {item.title}
                  </div>
                  {item.role && (
                    <div className="mt-1 text-xs text-[#faba28] font-medium leading-snug">
                      {item.role}
                    </div>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </section>
  );
}
