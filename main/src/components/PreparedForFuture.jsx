import React, { useState, useEffect, useRef } from 'react';
import { ALUMNI_TOPPERS, PARENT_TESTIMONIALS } from '../data/rkpsData';
import { useInView } from '../hooks/useInView';
import TabStrip from './ui/TabStrip';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { ChevronLeft, ChevronRight, X, Award } from 'lucide-react';

/**
 * Custom gold line-art Graduation Cap resting on Stacked Books icon
 * matching the exact SAS center-card emblem.
 */
function ScholarCapBooksIcon({ className = 'w-10 h-10' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Graduation Cap */}
      <path d="M24 6L8 13l16 7 16-7-16-7z" />
      <path d="M14 16v6c0 2.5 4.5 4.5 10 4.5s10-2 10-4.5v-6" />
      <path d="M38 14v9" />
      {/* Stacked Books */}
      <rect x="10" y="29" width="26" height="5.5" rx="1.5" />
      <rect x="13" y="34.5" width="25" height="5.5" rx="1.5" />
      <path d="M16 31.75h14" />
      <path d="M19 37.25h13" />
    </svg>
  );
}

const BOARD_NUMBERS = [
  { num: '100%', label: 'CBSE Board Pass Rate' },
  { num: '99.0%', label: 'Highest Class X Score' },
  { num: '6', label: 'CBSE 2025 Class X Subject Toppers' },
  { num: '13', label: 'Classes from Nursery to Class X' }
];

export default function PreparedForFuture() {
  const [sectionRef, inView] = useInView();
  const [activeTab, setActiveTab] = useState('alumni');
  const [centerIdx, setCenterIdx] = useState(1); // Start with 2nd scholar centered so left & right cards are rich
  const [selectedProfileIdx, setSelectedProfileIdx] = useState(null);

  const total = ALUMNI_TOPPERS.length;

  const prevSlide = () => setCenterIdx((prev) => (prev - 1 + total) % total);
  const nextSlide = () => setCenterIdx((prev) => (prev + 1) % total);

  useBodyScrollLock(selectedProfileIdx !== null);

  // Touch swipe on the portrait carousel. A swipe must not also count as a tap that opens the profile.
  const touch = useRef(null);
  const swiped = useRef(false);
  const onTouchStart = (e) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
    swiped.current = false;
  };
  const onTouchEnd = (e) => {
    if (!touch.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touch.current.x;
    const dy = t.clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      swiped.current = true;
      if (dx < 0) nextSlide();
      else prevSlide();
    }
  };
  const openProfile = (idx) => {
    if (swiped.current) {
      swiped.current = false;
      return;
    }
    setSelectedProfileIdx(idx);
  };

  // Close profile modal on Escape and cycle with Left/Right arrows
  useEffect(() => {
    if (selectedProfileIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedProfileIdx(null);
      if (e.key === 'ArrowLeft') setSelectedProfileIdx((p) => (p - 1 + total) % total);
      if (e.key === 'ArrowRight') setSelectedProfileIdx((p) => (p + 1) % total);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProfileIdx, total]);

  // Cyclic 5-card window: offsets -2 (left peek), -1, 0 (center), +1, +2 (right peek)
  const visibleSlots = [-2, -1, 0, 1, 2].map((offset) => {
    const idx = (centerIdx + offset + total) % total;
    return { offset, idx, scholar: ALUMNI_TOPPERS[idx] };
  });

  const activeProfile = selectedProfileIdx !== null ? ALUMNI_TOPPERS[selectedProfileIdx] : null;

  return (
    <section
      ref={sectionRef}
      className={`pt-14 sm:pt-16 pb-12 sm:pb-14 bg-white relative overflow-hidden ${
        inView ? 'sas-in-view' : ''
      }`}
      id="future"
    >
      {/* 1. Centered Header & Subtitle */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

        {/* 2. Exact SAS Rectangular Light-Gray Tab Bar (flush above the full-bleed carousel) */}
        <div style={{ transitionDelay: '120ms' }} className="sas-reveal-up mt-7 flex justify-center">
          <TabStrip
            activeIndex={activeTab === 'alumni' ? 0 : 1}
            fadeClass="from-[#e5e5e5]"
            wrapperClassName="max-w-full min-w-0"
            className="inline-flex flex-wrap items-center justify-center bg-[#e5e5e5] px-2 sm:px-5 py-3 sm:py-3.5 max-lg:max-w-full"
          >
            <button
              onClick={() => setActiveTab('alumni')}
              className={`px-4 sm:px-6 py-1 text-[11px] sm:text-[13px] font-extrabold tracking-wider uppercase border-r border-[#c8c8c8] transition-colors duration-300 cursor-pointer ${
                activeTab === 'alumni'
                  ? 'text-[#a22634]'
                  : 'text-[#131313] hover:text-[#a22634]'
              }`}
            >
              <span className="sm:hidden">2025 TOPPERS</span>
              <span className="hidden sm:inline">CBSE 2025 SUBJECT TOPPERS</span>
            </button>
            <button
              onClick={() => setActiveTab('parents')}
              className={`px-4 sm:px-6 py-1 text-[11px] sm:text-[13px] font-extrabold tracking-wider uppercase transition-colors duration-300 cursor-pointer ${
                activeTab === 'parents'
                  ? 'text-[#a22634]'
                  : 'text-[#131313] hover:text-[#a22634]'
              }`}
            >
              <span className="sm:hidden">PARENT VOICES</span>
              <span className="hidden sm:inline">PARENT VOICES & BOARD NUMBERS</span>
            </button>
          </TabStrip>
        </div>
      </div>

      {/* 3. Full-Bleed Edge-to-Edge Content Area */}
      <div style={{ transitionDelay: '200ms' }} className="sas-reveal-up w-full">
        {/* TAB 1: 5-slot topper card carousel (3 full centre + 2 edge peeks) */}
        {activeTab === 'alumni' && (
          <div key="tab-alumni" className="relative w-full overflow-hidden animate-fadeIn">
            {/* Left Floating Crimson Circular Arrow (positioned at inner-left card edge) */}
            <button
              onClick={prevSlide}
              className="absolute left-2 sm:left-6 lg:left-[11.2%] top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#a22634] hover:bg-[#7a1f2b] text-white flex items-center justify-center shadow-[0_6px_24px_rgba(0,0,0,0.35)] transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer"
              aria-label="Previous topper profile"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Right Floating Crimson Circular Arrow (positioned at inner-right card edge) */}
            <button
              onClick={nextSlide}
              className="absolute right-2 sm:right-6 lg:right-[11.2%] top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#a22634] hover:bg-[#7a1f2b] text-white flex items-center justify-center shadow-[0_6px_24px_rgba(0,0,0,0.35)] transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer"
              aria-label="Next topper profile"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Full-Width 5-Card Track: 5 x 25vw = 125vw so 3 cards fill center and 2 peek on edges */}
            <div
              className="flex items-stretch justify-center gap-3 sm:gap-4 w-full touch-pan-y"
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
            >
              {visibleSlots.map(({ offset, idx, scholar }) => {
                // On mobile show only center card; on md show 3 (-1, 0, +1); on lg+ show all 5 with outer peeking
                const visibilityClass =
                  Math.abs(offset) === 2
                    ? 'hidden lg:block'
                    : Math.abs(offset) === 1
                    ? 'hidden md:block'
                    : 'block';

                return (
                  <article
                    key={`${offset}-${scholar.id}`}
                    onClick={() => openProfile(idx)}
                    className={`${visibilityClass} relative shrink-0 w-[72vw] sm:w-[60vw] md:w-[31.5vw] lg:w-[24.8vw] max-w-[380px] aspect-[4/5] md:aspect-[344/330] max-h-[350px] bg-[#0b2a63] overflow-hidden group cursor-pointer select-none`}
                  >
                    {/* DEFAULT STATE: text-only topper card (score, subject, name) */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#0e3478] via-[#0b2a63] to-[#061a40] px-6 py-5 text-center flex flex-col items-center justify-center transition-all duration-400 ease-sas group-hover:opacity-0 group-hover:-translate-y-4 pointer-events-none">
                      <ScholarCapBooksIcon className="w-10 h-10 text-[#faba28]" />
                      <div className="mt-3 font-bebas text-5xl sm:text-6xl text-[#faba28] tracking-wider leading-none">
                        {scholar.score}
                      </div>
                      <div className="mt-2 text-xs sm:text-sm font-semibold text-white/80">{scholar.highlight}</div>
                      <span className="w-10 h-[2.5px] bg-[#a22634] my-4 block" />
                      <h3 className="font-bebas text-3xl sm:text-[34px] text-white tracking-wider uppercase leading-none">
                        {scholar.name}
                      </h3>
                      <span className="mt-2 text-xs font-bold text-[#faba28] tracking-wide">{scholar.classYear}</span>
                      <span className="md:hidden mt-4 text-[10px] font-bold uppercase tracking-widest text-white/60">Tap to view profile</span>
                    </div>

                    {/* HOVER / ACTIVE STATE (Exact Match of SAS Center Card "Alisha Bhandari") */}
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-400 ease-sas flex flex-col justify-between">
                      {/* Centered Content Block */}
                      <div className="flex-1 flex flex-col items-center justify-center text-center px-6 sm:px-8 pt-4 pb-3 translate-y-4 group-hover:translate-y-0 transition-transform duration-400 ease-sas">
                        <span className="text-xs sm:text-sm font-bold text-[#faba28] tracking-wide">
                          {scholar.classYear}
                        </span>
                        <h3 className="font-bebas text-3xl sm:text-[38px] text-white tracking-wider uppercase leading-none mt-1">
                          {scholar.name}
                        </h3>

                        {/* Crimson Horizontal Rule */}
                        <span className="w-16 h-[2px] bg-[#a22634] my-3 block" />

                        {/* Student Quote (only when the student has given one), else the factual summary */}
                        <p className="text-xs sm:text-[13.5px] text-white/90 leading-relaxed font-normal max-w-[260px]">
                          {scholar.quote || scholar.story}
                        </p>

                        {/* Subtle Divider */}
                        <span className="w-4/5 h-px bg-white/25 my-3 block" />

                        {/* Gold Scholar Cap on Books Emblem + Tenure/Achievement */}
                        <div className="flex items-center justify-center gap-3 text-left">
                          <ScholarCapBooksIcon className="w-9 h-9 text-[#faba28] shrink-0" />
                          <div className="leading-tight">
                            <div className="text-xs sm:text-[13px] font-bold text-white">
                              {scholar.tenure}
                            </div>
                            <div className="text-[11px] font-semibold text-[#faba28] mt-0.5">
                              {scholar.score} • {scholar.highlight}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Bottom White "MY PROFILE" Action Bar with Crimson Arrow Square */}
                      <div className="w-full bg-white flex items-stretch justify-between translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-sas border-t border-slate-200">
                        <span className="font-bebas text-lg sm:text-xl text-[#131313] tracking-wider uppercase px-5 flex items-center">
                          MY PROFILE
                        </span>
                        <span className="w-12 h-12 bg-[#a22634] hover:bg-[#7a1f2b] text-white flex items-center justify-center shrink-0 transition-colors">
                          <ChevronRight className="w-5 h-5" />
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Mobile Dot Indicator */}
            <div className="mt-5 flex justify-center gap-2 lg:hidden">
              {ALUMNI_TOPPERS.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => setCenterIdx(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === centerIdx ? 'w-7 bg-[#a22634]' : 'w-2 bg-slate-300'
                  }`}
                  aria-label={`View ${s.name}`}
                />
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: Parent Voices & Board Numbers */}
        {activeTab === 'parents' && (
          <div key="tab-parents" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 animate-fadeIn">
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
        )}
      </div>

      {/* 4. Full Graduate Profile Modal (Opened when clicking MY PROFILE) */}
      {activeProfile && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#131313]/80 backdrop-blur-sm animate-fadeIn"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProfileIdx(null);
          }}
        >
          <div className="modal-panel relative bg-white max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl grid grid-cols-1 md:grid-cols-12 animate-scaleUp border-b-4 border-[#a22634]">
            <button
              onClick={() => setSelectedProfileIdx(null)}
              className="absolute top-3 right-3 z-20 w-11 h-11 rounded-full bg-[#a22634] hover:bg-[#7a1f2b] text-white flex items-center justify-center transition-colors cursor-pointer shadow-md"
              aria-label="Close profile"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Topper details */}
            <div className="md:col-span-12 p-5 sm:p-8 pr-16 sm:pr-16 flex flex-col justify-between">
              <div>
                <span className="text-xs font-extrabold tracking-widest uppercase text-[#a22634]">
                  {activeProfile.classYear} • {activeProfile.stream}
                </span>
                <h3 className="font-bebas text-4xl sm:text-5xl text-[#0b2a63] tracking-wide uppercase leading-none mt-1">
                  {activeProfile.name}
                </h3>
                <div className="inline-flex items-center gap-2 mt-3 px-3 py-1 bg-[#071f4c]/5 text-[#0b2a63] text-xs font-bold">
                  <Award className="w-4 h-4 text-[#a22634]" />
                  <span>{activeProfile.score} • {activeProfile.highlight}</span>
                </div>

                {activeProfile.quote && (
                  <blockquote className="mt-5 pl-4 border-l-4 border-[#faba28] text-sm text-slate-700 italic leading-relaxed">
                    "{activeProfile.quote}"
                  </blockquote>
                )}

                <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                  {activeProfile.story}
                </p>
              </div>

              {/* Modal Prev / Next Navigation */}
              <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  {activeProfile.tenure}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedProfileIdx((p) => (p - 1 + total) % total)}
                    className="w-11 h-11 rounded-full border border-slate-300 hover:bg-[#0b2a63] hover:text-white hover:border-[#0b2a63] flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Previous topper"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setSelectedProfileIdx((p) => (p + 1) % total)}
                    className="w-11 h-11 rounded-full border border-slate-300 hover:bg-[#0b2a63] hover:text-white hover:border-[#0b2a63] flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Next topper"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
