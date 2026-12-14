import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Clock,
  Award,
  Users,
  Heart,
  Sparkles,
  Building2,
  BookOpen,
  Microscope,
  Trophy,
  Calendar,
  CheckCircle2,
  ShieldCheck,
  Shield,
  Volume2,
  VolumeX
} from 'lucide-react';
import { WHY_CHOOSE_TABS } from '../data/rkpsData';
import { useInView } from '../hooks/useInView';
import { useOnScreen } from '../hooks/useOnScreen';
import CountUp from './CountUp';

const IMAGE_SLIDE_MS = 3000;
// Slides with several photos (Community, Campus, Students) swap photos at this pace.
const PHOTO_SWAP_MS = 3500;

const iconMap = {
  GraduationCap,
  Clock,
  Award,
  Users,
  Heart,
  Sparkles,
  Building2,
  BookOpen,
  Microscope,
  Trophy,
  Calendar,
  CheckCircle2,
  ShieldCheck,
  Shield
};

// User gestures that let a browser play sound.
const GESTURES = ['pointerdown', 'keydown', 'touchstart'];

export default function WhyChooseRkps() {
  const [sectionRef, inView] = useInView();
  const [activeTabIdx, setActiveTabIdx] = useState(0);

  const prevTab = () => {
    setActiveTabIdx((prev) => (prev - 1 + WHY_CHOOSE_TABS.length) % WHY_CHOOSE_TABS.length);
  };

  const nextTab = () => {
    setActiveTabIdx((prev) => (prev + 1) % WHY_CHOOSE_TABS.length);
  };

  const active = WHY_CHOOSE_TABS[activeTabIdx];
  // Sound on by default. If the browser blocks autoplay with sound, the effect below falls back to
  // muted and turns the sound back on at the visitor's first click, tap or key press.
  const [videoMuted, setVideoMuted] = useState(false);

  // Auto-advance: photo slides move on after 3 seconds; video slides advance when the video ends
  // (see onEnded below).
  useEffect(() => {
    if (!inView || active.video) return;
    const t = setTimeout(nextTab, active.slideMs || IMAGE_SLIDE_MS);
    return () => clearTimeout(t);
  }, [activeTabIdx, inView, active.video]);

  // Photo rotation inside a slide: starts from the first photo on every slide change.
  // The count is tied to the slide it belongs to, so a new slide never flashes another slide's photo.
  const [photo, setPhoto] = useState({ tab: 0, idx: 0 });
  const photoIdx = photo.tab === activeTabIdx ? photo.idx : 0;
  useEffect(() => {
    if (!inView || !active.images || active.images.length < 2) return;
    const count = active.images.length;
    const tab = activeTabIdx;
    const t = setInterval(
      () => setPhoto((p) => ({ tab, idx: p.tab === tab ? (p.idx + 1) % count : 1 % count })),
      PHOTO_SWAP_MS
    );
    return () => {
      clearInterval(t);
      setPhoto({ tab: -1, idx: 0 }); // next visit to this slide starts again from its first photo
    };
  }, [activeTabIdx, inView]);

  // Play the principal's video while this section is on screen; pause it when scrolled away and
  // resume when the visitor scrolls back. (inView only flips once, so a separate observer tracks it.)
  const videoRef = useRef(null);
  const unmuteArmed = useRef(false);
  const onScreen = useOnScreen(sectionRef, 0.25);
  useEffect(() => {
    const el = videoRef.current;
    if (!el || !active.video) return;
    if (onScreen && inView) {
      el.muted = videoMuted;
      el.play().catch(() => {
        // Browser blocked sound: play muted for now, then unmute on the first user gesture.
        el.muted = true;
        setVideoMuted(true);
        el.play().catch(() => {});
        if (unmuteArmed.current) return;
        unmuteArmed.current = true;
        const unmute = (e) => {
          GESTURES.forEach((g) => document.removeEventListener(g, unmute, true));
          unmuteArmed.current = false;
          // A press on the speaker button is handled by its own click toggle.
          if (e.target.closest?.('[data-video-mute]')) return;
          el.muted = false;
          setVideoMuted(false);
        };
        GESTURES.forEach((g) => document.addEventListener(g, unmute, true));
      });
    } else {
      el.pause();
    }
  }, [onScreen, inView, activeTabIdx, active.video]);

  return (
    <section
      ref={sectionRef}
      className={`pt-16 pb-8 sm:pt-24 sm:pb-12 lg:pt-24 lg:pb-16 bg-[#071f4c] text-white relative z-20 overflow-visible ${inView ? 'sas-in-view' : ''
        }`}
      id="why-choose"
    >
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
        {/* Header Block (SAS .panel-2 slide-up entrance) */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
          <h2 className="sas-reveal-up font-bebas text-5xl sm:text-6xl tracking-wider uppercase leading-none">
            <span className="text-white">REASONS TO </span>
            <span className="text-[#faba28]">SOAR WITH US</span>
          </h2>
          <p
            style={{ transitionDelay: '150ms' }}
            className="sas-reveal-up mt-4 text-sm sm:text-base text-white/80 leading-relaxed font-normal"
          >
            At Radha Krishna Public School, children get good teaching, personal attention, and plenty of activities.
            Here is what makes RKPS a school parents trust.
          </p>

        </div>

        {/* Dynamic Tab Content (SAS .panel-2 overlapping card: native section + 40% over below section) */}
        <div
          style={{ transitionDelay: '320ms' }}
          className="sas-reveal-up grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-center bg-[#0b2a63] border border-white/10 rounded-3xl p-6 sm:p-8 lg:px-12 lg:py-8 xl:px-16 relative z-20 translate-y-40 sm:translate-y-56 lg:translate-y-48 -mb-40 sm:-mb-56 lg:-mb-48 shadow-[0_40px_80px_-20px_rgba(7,31,76,0.6)]"
        >
          {/* Solid blue abstract backdrop (opaque so the light section below never shows through).
              Clipped in its own layer so the overflowing photo card isn't cut off. */}
          <div aria-hidden="true" className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none z-0">
            <div className="absolute inset-0 bg-gradient-to-br from-[#0e3478] via-[#0b2a63] to-[#061a40]" />
            <div className="absolute -top-32 -right-24 w-[28rem] h-[28rem] rounded-full bg-[#1d4fa8]/40 blur-3xl" />
            <div className="absolute -bottom-40 left-1/4 w-[26rem] h-[26rem] rounded-full bg-[#a22634]/20 blur-3xl" />
            <div className="absolute top-1/3 right-1/4 w-56 h-56 rounded-full bg-[#faba28]/10 blur-3xl" />
            <svg className="absolute -top-24 -right-24 w-[26rem] h-[26rem] text-white/[0.07]" viewBox="0 0 400 400" fill="none">
              {[60, 100, 140, 180].map((r) => (
                <circle key={r} cx="200" cy="200" r={r} stroke="currentColor" strokeWidth="1.5" />
              ))}
            </svg>
            <svg className="absolute bottom-0 right-0 w-2/3 h-2/3 text-white/[0.05]" viewBox="0 0 400 400" preserveAspectRatio="none" fill="none">
              {Array.from({ length: 12 }, (_, i) => (
                <line key={i} x1={i * 40 - 80} y1="400" x2={i * 40 + 120} y2="0" stroke="currentColor" strokeWidth="1" />
              ))}
            </svg>
          </div>

          {/* Left Column: Overlapping Photo Card Positioned Relative & Animated from Bottom */}
          <div key={`img-${active.id}`} className={`${active.video ? 'lg:col-span-7' : 'lg:col-span-5 xl:col-span-6'} relative z-30 flex justify-center lg:justify-start animate-sas-overlap-rise`}>
            <div
              className={`relative w-full lg:max-w-none -mt-8 sm:-mt-10 lg:-ml-16 xl:-ml-20 overflow-hidden shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] border-4 border-white/20 group ${
                active.video
                  ? // Landscape (16:9) video: a plain rectangle at every size so the whole frame shows.
                    'aspect-video lg:-my-6 lg:w-[calc(100%+4rem)] xl:w-[calc(100%+5rem)] rounded-2xl bg-black'
                  : active.wide
                  ? // Landscape photo (4:3): whole picture shows, no side cropping.
                    'max-w-xl aspect-[4/3] rounded-3xl'
                  : 'max-w-xl aspect-[4/5] sm:aspect-[1/1] lg:aspect-auto lg:h-[540px] xl:h-[600px] lg:-my-14 rounded-3xl lg:rounded-r-[120px]'
              }`}
            >
              {active.video ? (
                <video
                  // Large file: only fetched once this section is on screen. No poster photo: video only.
                  src={inView ? active.video : undefined}
                  poster={active.image}
                  onEnded={nextTab}
                  onError={nextTab}
                  muted={videoMuted}
                  ref={(el) => {
                    videoRef.current = el;
                    if (el) {
                      el.muted = videoMuted; // React's `muted` prop alone can block iOS autoplay
                      el.volume = 0.7; // principal's video plays at 70% volume
                    }
                  }}
                  playsInline
                  preload="auto"
                  aria-label={active.title}
                  className="w-full h-full object-contain"
                />
              ) : (
                (active.images || [active.image]).map((img, i) => {
                  // Photos are stacked and crossfade; only the current one is visible. An entry may be
                  // { src, contain: true }: that photo is shown whole (zoomed out) in the same frame,
                  // over a blurred copy of itself so the frame stays filled.
                  const src = typeof img === 'string' ? img : img.src;
                  const contain = typeof img === 'object' && img.contain;
                  const shown = i === photoIdx;
                  return (
                    <div
                      key={src}
                      aria-hidden={shown ? undefined : true}
                      className={`absolute inset-0 transition-opacity duration-700 ease-sas ${shown ? 'opacity-100' : 'opacity-0'}`}
                    >
                      {contain && (
                        <img src={src} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-70" />
                      )}
                      <img
                        src={src}
                        alt={shown ? active.title : ''}
                        style={{ objectPosition: active.imagePosition || '50% 50%' }}
                        className={`absolute inset-0 w-full h-full ${contain ? 'object-contain' : 'object-cover'} transition-transform duration-700 ease-sas ${
                          active.wide || contain ? '' : 'group-hover:scale-105'
                        }`}
                      />
                    </div>
                  );
                })
              )}

              {active.video && (
                <button
                  type="button"
                  data-video-mute
                  onClick={() => setVideoMuted((m) => !m)}
                  aria-label={videoMuted ? 'Unmute video' : 'Mute video'}
                  className="absolute top-3 right-3 sm:top-auto sm:bottom-4 sm:right-4 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/50 hover:bg-[#a22634] text-white flex items-center justify-center backdrop-blur-md border border-white/30 transition-colors duration-300 cursor-pointer"
                >
                  {videoMuted ? <VolumeX className="w-4 h-4 sm:w-5 sm:h-5" /> : <Volume2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#faba28]" />}
                </button>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />

              {/* Name plate for the Director / Principal tabs: no box, just a soft shade at the foot of the
                  video with a short gold rule, the role as a small gold eyebrow and the name in white. */}
              {active.person && (
                <div className="absolute inset-x-0 bottom-0 z-10 pointer-events-none bg-gradient-to-t from-black/75 via-black/30 to-transparent pt-10 sm:pt-20 pb-3 sm:pb-6 pl-4 sm:pl-7 pr-4 sm:pr-20">
                  <div className="animate-sas-slide-up">
                    <span className="block w-8 h-[2px] bg-[#faba28] mb-1.5 sm:mb-2.5" />
                    <div className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.28em] text-[#faba28]">
                      {active.person.role}
                    </div>
                    <div className="mt-1 font-bebas text-2xl sm:text-3xl text-white tracking-wide leading-none drop-shadow-md">
                      {active.person.name}
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* Right Column: Content + 4 Circular Line-Icon Stat Cards + In-Card Navigation */}
          <div key={`txt-${active.id}`} className={`${active.video ? 'lg:col-span-5' : 'lg:col-span-7 xl:col-span-6'} relative z-10 flex flex-col justify-center lg:pl-4 animate-sas-slide-up`}>
            <span className="text-xs sm:text-sm font-extrabold tracking-[0.2em] text-[#faba28] uppercase">
              {active.kicker}
            </span>

            <h3 className="font-bebas text-4xl sm:text-5xl xl:text-[3.5rem] text-white tracking-wide uppercase leading-tight mt-1">
              {active.title}
            </h3>

            <p className="mt-3 text-sm sm:text-base text-white/85 leading-relaxed font-normal max-w-3xl">
              {active.desc}
            </p>

            {/* 4 Circular Line-Icon Stat Cards */}
            <div className="mt-6 sm:mt-7 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
              {active.stats.map((st, i) => {
                const IconComponent = iconMap[st.icon] || Award;
                return (
                  <div
                    key={i}
                    // Phones show only the first two stats so the card stays short and tidy.
                    className={`${i >= 2 ? 'hidden sm:flex' : 'flex'} flex-col items-center sm:items-start text-center sm:text-left group`}
                  >
                    <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white/90 group-hover:border-[#faba28] group-hover:text-[#faba28] group-hover:scale-110 transition-all duration-400 ease-sas mb-3 bg-white/5">
                      <IconComponent className="w-5 h-5" />
                    </div>

                    <CountUp
                      key={`${active.id}-${i}`}
                      value={st.num}
                      className="font-bebas text-3xl sm:text-4xl text-[#faba28] tracking-wider leading-none tabular-nums"
                    />

                    <span className="mt-1 text-xs text-white/75 leading-snug text-balance">
                      {st.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* In-Card Bottom Navigation Strip (SAS Signature Style) */}
            <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-end">
              <div className="flex gap-2">
                <button
                  onClick={prevTab}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#a22634] text-white flex items-center justify-center border border-white/25 hover:border-[#a22634] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
                  aria-label="Previous"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextTab}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#a22634] text-white flex items-center justify-center border border-white/25 hover:border-[#a22634] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
                  aria-label="Next"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
