import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { LEARNING_STAGES } from '../data/rkpsData';
import { useInView } from '../hooks/useInView';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap';
import TabStrip from './ui/TabStrip';
import { CheckCircle2, ArrowRight, FileText } from 'lucide-react';


// How long each stage stays up before the section moves on to the next one by itself.
const AUTO_ADVANCE_MS = 5000;

export default function LearningStages() {
  // The reveal is bound to the content wrapper, not the <section>: the section's large top padding
  // sits underneath the overlapping "Reasons to Soar" card, so triggering on the section top made the
  // headline animate while it was still hidden.
  const [contentRef, inView] = useInView({ start: 'top 80%' });

  // idx = shown stage, prev = stage underneath during the cross-fade, dir = +1 forward / -1 back.
  const [stage, setStage] = useState({ idx: 0, prev: null, dir: 1 });
  const active = LEARNING_STAGES[stage.idx];
  const previous = stage.prev !== null ? LEARNING_STAGES[stage.prev] : null;

  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const indicatorRef = useRef(null);
  const textRef = useRef(null);
  const mediaRef = useRef(null);
  const parallaxRef = useRef(null);
  const firstRun = useRef(true);

  const selectStage = (idx) => {
    if (idx === stage.idx) return;
    setStage({ idx, prev: stage.idx, dir: idx > stage.idx ? 1 : -1 });
  };

  // Is the section on screen right now? The auto-advance only runs while it is, so a visitor
  // who scrolls down to it starts at whichever stage was showing rather than one mid-cycle.
  const [onScreen, setOnScreen] = useState(false);
  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.25 });
    io.observe(node);
    return () => io.disconnect();
  }, []);

  // Auto-advance: Pre Primary -> Primary -> Middle -> Secondary -> back to Pre Primary, every 5 seconds.
  // Clicking a tab restarts the 5-second count, because the timer resets whenever the stage changes.
  useEffect(() => {
    if (!onScreen) return;
    const t = setTimeout(() => {
      setStage((s) => ({ idx: (s.idx + 1) % LEARNING_STAGES.length, prev: s.idx, dir: 1 }));
    }, AUTO_ADVANCE_MS);
    return () => clearTimeout(t);
  }, [stage.idx, onScreen]);

  const onTabKeyDown = (e) => {
    const last = LEARNING_STAGES.length - 1;
    const next =
      e.key === 'ArrowRight' ? (stage.idx === last ? 0 : stage.idx + 1)
      : e.key === 'ArrowLeft' ? (stage.idx === 0 ? last : stage.idx - 1)
      : null;
    if (next === null) return;
    e.preventDefault();
    selectStage(next);
    trackRef.current?.querySelectorAll('[role="tab"]')[next]?.focus();
  };

  // Sliding tab indicator: glides to the active tab and follows resizes.
  useLayoutEffect(() => {
    const track = trackRef.current;
    const bar = indicatorRef.current;
    if (!track || !bar) return;

    const place = (animate) => {
      const tab = track.querySelectorAll('[role="tab"]')[stage.idx];
      if (!tab) return;
      const vars = { x: tab.offsetLeft, width: tab.offsetWidth };
      if (animate && !prefersReducedMotion()) {
        gsap.to(bar, { ...vars, duration: 0.6, ease: 'expo.out', overwrite: true });
      } else {
        gsap.set(bar, vars);
      }
    };

    place(!firstRun.current);
    const ro = new ResizeObserver(() => place(false));
    ro.observe(track);
    return () => ro.disconnect();
  }, [stage.idx]);

  // Preload every stage photo so a switch never waits on the network or image decoding.
  useLayoutEffect(() => {
    LEARNING_STAGES.forEach(({ image }) => {
      const img = new Image();
      img.src = image;
      img.decode?.().catch(() => {});
    });
  }, []);

  // Stage switch: the new photo cross-fades in over the old one while settling from a slight zoom,
  // and the copy slides in line by line. Only opacity and transform are animated (GPU-composited),
  // so the switch stays smooth; a clip-path wipe repainted the whole photo every frame and stuttered.
  useLayoutEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Always right → left, whichever tab was picked.
      const d = 1;
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      // A fade + straight slide that eases
      // to a stop (power3.out). The new photo glides in from the right over the old one, which stays put.
      const slide = { duration: 1.2, ease: 'power3.out', overwrite: true };
      tl.fromTo(
        '[data-stage-layer="current"]',
        { xPercent: 60 * d, autoAlpha: 0 },
        { xPercent: 0, autoAlpha: 1, ...slide },
        0
      );

      // Copy slides in as one block from the right (no per-line stagger).
      tl.fromTo(textRef.current, { autoAlpha: 0, x: 80 * d }, { autoAlpha: 1, x: 0, ...slide }, 0);
    }, sectionRef);

    return () => ctx.revert();
  }, [stage]);

  // Gentle scroll parallax on the photo.
  useLayoutEffect(() => {
    if (prefersReducedMotion() || !parallaxRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        parallaxRef.current,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: { trigger: mediaRef.current, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
        }
      );
    });
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      // Top padding = how far the "Reasons to Soar" card hangs into this section + breathing room.
      // Keep in sync with the card's translate-y / -mb / section pb in WhyChooseRkps.jsx:
      //   base: 160+160-32 = 288px overhang (+56px photo) → 22rem
      //   sm:   224+224-48 = 400px overhang               → 30rem
      //   lg:   192+192-64 = 320px overhang (+24px photo) → 26rem
      className="pt-[22rem] sm:pt-[30rem] lg:pt-[26rem] pb-20 sm:pb-28 bg-[#f8f9fa] relative z-10 overflow-hidden"
      id="stages"
    >
      <div
        ref={contentRef}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${inView ? 'sas-in-view' : ''}`}
      >
        {/* Section Headline + Tabs */}
        <div className="text-center sm:text-left mb-8 sm:mb-12">
          <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl tracking-wider uppercase leading-none">
            <span className="text-[#0b2a63]">LEARNING </span>
            <span className="text-[#a22634]">AT EVERY STAGE</span>
          </h2>

          <div ref={trackRef}>
            <TabStrip
              activeIndex={stage.idx}
              wrapperClassName="sas-reveal-left mt-6"
              className="relative flex flex-wrap gap-5 sm:gap-8 border-b border-slate-200 pb-3 max-lg:pb-4"
            >
              {LEARNING_STAGES.map((stg, idx) => (
                <button
                  key={stg.id}
                  role="tab"
                  aria-selected={idx === stage.idx}
                  tabIndex={idx === stage.idx ? 0 : -1}
                  onClick={() => selectStage(idx)}
                  onKeyDown={onTabKeyDown}
                  className={`shrink-0 font-bebas text-xl sm:text-2xl tracking-wide uppercase pb-2 transition-colors duration-300 relative cursor-pointer ${
                    idx === stage.idx ? 'text-[#a22634]' : 'text-slate-400 hover:text-[#0b2a63]'
                  }`}
                >
                  {stg.label}
                </button>
              ))}
              <span
                ref={indicatorRef}
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-1 w-0 bg-[#a22634] rounded-full pointer-events-none"
              />
            </TabStrip>
          </div>
        </div>

        {/* Content Split: stage copy + photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mt-8">
          <div ref={textRef} className="sas-reveal-up lg:col-span-6 flex flex-col justify-center">
            <span data-stage-line className="text-xs sm:text-sm font-extrabold tracking-[0.18em] text-[#0b2a63] uppercase">
              {active.ageRange}
            </span>

            <h3 data-stage-line className="font-bebas text-3xl sm:text-4xl md:text-5xl text-[#2b2b2b] tracking-wide uppercase mt-1">
              {active.stageName}
            </h3>

            <p data-stage-line className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              {active.desc}
            </p>

            <ul className="mt-6 space-y-2.5">
              {active.highlights.map((item) => (
                <li
                  key={`${active.id}-${item}`}
                  data-stage-line
                  className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 font-medium"
                >
                  <CheckCircle2 data-stage-check className="w-4 h-4 text-[#a22634] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div data-stage-line className="mt-8 flex flex-wrap items-center gap-3">
              {/* Goes to the age & class table on the Admissions page, which covers every stage */}
              <Link
                to="/admissions#eligibility"
                className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 rounded-full border-2 border-[#a22634] text-[#a22634] hover:bg-[#a22634] hover:text-white font-bebas text-base sm:text-lg tracking-wider uppercase transition-all duration-400 ease-sas shadow-sm hover:scale-105 active:scale-95 cursor-pointer"
              >
                <span>{active.btnText}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/downloads#curriculum"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-[#0b2a63] text-[#0b2a63] hover:text-white border border-slate-200 font-bebas text-base tracking-wider uppercase transition-all duration-300 shadow-xs"
              >
                <FileText className="w-4 h-4" />
                <span>CBSE Syllabus</span>
              </Link>
            </div>
          </div>

          {/* Photo card: previous stage stays underneath while the new one fades in over it */}
          <div ref={mediaRef} className="sas-reveal-swoop lg:col-span-6">
            <div className="relative aspect-[16/10] sm:aspect-[4/3] rounded-3xl lg:rounded-tl-[110px] lg:rounded-br-[110px] overflow-hidden shadow-xl border-4 border-white bg-slate-200 isolate">
              <div ref={parallaxRef} className="absolute -inset-y-[8%] inset-x-0">
                {previous && (
                  <div key={`prev-${previous.id}`} data-stage-layer="previous" className="absolute inset-0 overflow-hidden">
                    <img src={previous.image} alt="" aria-hidden="true" className="w-full h-full object-cover will-change-transform" />
                  </div>
                )}
                <div key={`cur-${active.id}`} data-stage-layer="current" className="absolute inset-0 overflow-hidden will-change-[opacity]">
                  <img src={active.image} alt={active.stageName} className="w-full h-full object-cover will-change-transform" />
                </div>
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
