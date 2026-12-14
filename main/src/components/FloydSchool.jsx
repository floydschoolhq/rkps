import React, { useEffect, useRef, useState } from 'react';
import { useInView } from '../hooks/useInView';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap';
import { ArrowUpRight } from 'lucide-react';
import { FLOYD_SCHOOL } from '../data/rkpsData';

// Floyd School palette (floydschool.in): indigo -> violet -> magenta.
// Active card: one deep indigo, with a soft same-hue sheen so it doesn't look flat.
const FLOYD_CARD_COLOR = '#3f2fbf';
const FLOYD_CARD_SHEEN = 'radial-gradient(120% 90% at 0% 0%, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 55%)';
const EASE = 'ease-[cubic-bezier(0.22,1,0.36,1)]';

const STEP_MEDIA_STYLES = {
  photo: {
    wrap: 'block w-full max-w-[380px] aspect-[16/9] rounded-2xl overflow-hidden border-2 border-white/40 shadow-[0_20px_45px_rgba(20,12,70,0.5)] lg:bottom-7 lg:right-7 lg:w-[270px] xl:w-[340px] lg:h-[240px] xl:h-[290px] lg:aspect-auto',
    img: 'w-full h-full object-cover',
    glow: false,
  },
  cutout: {
    wrap: 'w-80 h-60 flex items-center justify-center lg:bottom-5 lg:right-5 lg:w-[270px] xl:w-[360px] lg:h-[250px] xl:h-[320px] lg:items-end',
    img: 'w-full h-full object-contain drop-shadow-[0_18px_28px_rgba(15,10,45,0.5)]',
    glow: true,
  },
};

/**
 * Floyd School partner section: header, then expanding step cards.
 * Desktop: a row of cards; the active one grows wide and shows its text, the rest stay narrow with a
 * vertical title. Mobile: the cards stack as an accordion. Hover, focus or click opens a card.
 */
export default function FloydSchool() {
  const [sectionRef, inView] = useInView();
  const [active, setActive] = useState(0);
  const steps = FLOYD_SCHOOL.steps;
  const watermarkRef = useRef(null);
  const watermarkDriftRef = useRef(null);

  // Background logo watermark, same motion as the RKPS crest in CorePillars: slides in from the left
  // and eases to a stop, then drifts gently up while the section scrolls past.
  useEffect(() => {
    const mark = watermarkRef.current;
    const drift = watermarkDriftRef.current;
    if (!mark || !drift || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true }).fromTo(
        mark,
        { xPercent: -120, autoAlpha: 0 },
        { xPercent: 0, autoAlpha: 1, duration: 1.6, ease: 'power3.out', immediateRender: true }
      );

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 75%',
        onEnter: () => tl.restart(),
        onLeaveBack: () => tl.reverse()
      });

      gsap.fromTo(
        drift,
        { y: 60 },
        {
          y: -60,
          ease: 'none',
          scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: 1 }
        }
      );
    });

    return () => ctx.revert();
  }, [sectionRef]);

  return (
    <section
      ref={sectionRef}
      id="floyd-school"
      className={`relative py-12 sm:py-16 bg-white overflow-hidden ${inView ? 'sas-in-view' : ''}`}
    >
      {/* Two soft colour glows behind the section */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-[10%] -translate-y-1/2 w-[420px] h-[420px] rounded-full blur-[110px]"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.16) 0%, transparent 70%)' }}
        />
        <div
          className="absolute top-1/2 right-[8%] -translate-y-1/2 w-[420px] h-[420px] rounded-full blur-[110px]"
          style={{ background: 'radial-gradient(circle, rgba(219,39,119,0.13) 0%, transparent 70%)' }}
        />
      </div>

      {/* Floyd logo watermark in the left background. The logo file is white, so it is used as a mask
          and filled with a soft dusty blue that stays visible without drawing the eye. */}
      {FLOYD_SCHOOL.logo && (
        <div className="absolute left-4 sm:left-16 top-[22%] -translate-y-1/2 w-[640px] sm:w-[900px] opacity-[0.22] pointer-events-none">
          <div ref={watermarkDriftRef} className="w-full will-change-transform">
            <div ref={watermarkRef} aria-hidden="true" className="relative w-full aspect-[12/1] will-change-transform">
              {/* Whole wordmark in dusty blue, then a black copy clipped to just "FLOYD" (left ~44%) */}
              {[
                { color: '#7d93ad', clip: undefined },
                { color: '#000000', clip: 'inset(0 56% 0 0)' },
              ].map(({ color, clip }) => (
                <div
                  key={color}
                  className="absolute inset-0"
                  style={{
                    backgroundColor: color,
                    clipPath: clip,
                    WebkitMaskImage: `url(${FLOYD_SCHOOL.logo})`,
                    maskImage: `url(${FLOYD_SCHOOL.logo})`,
                    WebkitMaskSize: 'contain',
                    maskSize: 'contain',
                    WebkitMaskRepeat: 'no-repeat',
                    maskRepeat: 'no-repeat',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="sas-reveal-up grid gap-5 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <div>
            {FLOYD_SCHOOL.logo && (
              <div className="mb-4 inline-flex items-center rounded-xl bg-[#1e1b4b] px-4 py-2.5 shadow-sm">
                <img
                  src={FLOYD_SCHOOL.logo}
                  alt="Floyd School"
                  className="h-3.5 sm:h-4 w-auto object-contain"
                />
              </div>
            )}
            <h2 className="font-bebas text-5xl sm:text-6xl lg:text-[4.25rem] tracking-[0.02em] uppercase leading-[0.9]">
              <span className="block text-[#1e1b4b]">Floyd School</span>
              <span className="block floyd-gradient-text">of Technology</span>
            </h2>
          </div>

          <div>
            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-md">
              {FLOYD_SCHOOL.intro}
            </p>
            {FLOYD_SCHOOL.link && (
              <a
                href={FLOYD_SCHOOL.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-5 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-[#eef0ff] pl-4 pr-1.5 py-1.5 text-sm font-bold text-[#3f2fbf]
                  transition-colors duration-300 hover:bg-[#3f2fbf] hover:border-[#3f2fbf] hover:text-white
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7c3aed] focus-visible:ring-offset-2"
              >
                Visit floydschool.in
                <span className="w-7 h-7 rounded-full flex items-center justify-center bg-[#3f2fbf] text-white transition-colors duration-300 group-hover:bg-white group-hover:text-[#3f2fbf]">
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            )}
          </div>
        </div>

        {/* Expanding step cards */}
        <div className="sas-reveal-up mt-10 flex flex-col gap-3 lg:flex-row lg:h-[400px] xl:h-[420px]">
          {steps.map((step, i) => {
            const isActive = i === active;
            const num = String(i + 1).padStart(2, '0');
            const media = STEP_MEDIA_STYLES[step.imageKind] || STEP_MEDIA_STYLES.photo;

            return (
              <button
                key={step.title}
                type="button"
                aria-expanded={isActive}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                style={{ flexGrow: isActive ? 4 : 1 }}
                className={`group relative text-left rounded-3xl overflow-hidden border lg:basis-0 lg:min-w-0
                  transition-[flex-grow,border-color,box-shadow] duration-700 ${EASE} motion-reduce:transition-none
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7c3aed] focus-visible:ring-offset-2
                  ${isActive
                    ? 'border-transparent shadow-[0_28px_60px_-22px_rgba(63,47,191,0.6)]'
                    : 'border-indigo-200 bg-[#eef0ff] hover:border-indigo-400 hover:bg-[#e6e8ff]'}`}
              >
                {/* Solid fill, faded in on the active card */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-700 ${EASE} motion-reduce:transition-none ${isActive ? 'opacity-100' : 'opacity-0'}`}
                  style={{ backgroundColor: FLOYD_CARD_COLOR, backgroundImage: FLOYD_CARD_SHEEN }}
                />
                {/* Big faint number watermark on the active card */}
                <span
                  aria-hidden="true"
                  className={`hidden lg:block absolute -right-4 -bottom-10 font-bebas text-[13rem] leading-none text-white/[0.08] select-none transition-opacity duration-700 ${isActive ? 'opacity-100 delay-200' : 'opacity-0'}`}
                >
                  {num}
                </span>

                <span className="relative flex h-full flex-col p-6 lg:p-7">
                  {/* Step number */}
                  <span className="relative z-10 flex items-center">
                    <span
                      className={`font-bebas text-4xl lg:text-5xl leading-none tracking-wide transition-colors duration-500 ${isActive ? 'text-white' : 'floyd-gradient-text'}`}
                    >
                      {num}
                    </span>
                  </span>

                  {/* Vertical title on narrow (inactive) desktop cards */}
                  <span
                    aria-hidden="true"
                    className={`hidden lg:block absolute left-7 bottom-7 [writing-mode:vertical-rl] rotate-180 whitespace-nowrap font-bebas text-[1.75rem] tracking-wide text-[#1e1b4b]
                      transition-opacity duration-300 ${isActive ? 'opacity-0' : 'opacity-100 delay-300'}`}
                  >
                    {step.title}
                  </span>

                  {/* Title + body: always titled on mobile, revealed on desktop when active */}
                  <span className="mt-5 lg:mt-auto block">
                    <span
                      className={`block font-bebas text-3xl sm:text-4xl tracking-wide leading-none lg:whitespace-nowrap
                        lg:transition-[opacity,transform] lg:duration-500 motion-reduce:transition-none
                        ${isActive
                          ? 'text-white lg:opacity-100 lg:translate-y-0 lg:delay-200'
                          : 'text-[#1e1b4b] lg:opacity-0 lg:translate-y-4'}`}
                    >
                      {step.title}
                    </span>
                    <span
                      className={`grid transition-[grid-template-rows] duration-500 ${EASE} motion-reduce:transition-none lg:grid-rows-[1fr]
                        ${isActive ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                    >
                      <span className="overflow-hidden lg:overflow-visible">
                        <span
                          className={`block pt-3 text-sm sm:text-[15px] leading-relaxed text-white lg:w-[18rem] xl:w-[20rem]
                            transition-[opacity,transform] duration-500 motion-reduce:transition-none
                            ${isActive ? 'opacity-100 translate-y-0 lg:delay-300' : 'opacity-0 translate-y-3'}`}
                        >
                          {step.body}
                        </span>
                        {step.image && (
                          <span
                            aria-hidden="true"
                            className={`relative mt-5 mx-auto pointer-events-none select-none lg:mt-0 lg:mx-0 lg:absolute
                              transition-[opacity,transform] duration-500 ${EASE} motion-reduce:transition-none
                              ${media.wrap}
                              ${isActive ? 'opacity-100 scale-100 translate-y-0 lg:delay-200' : 'opacity-0 scale-95 translate-y-3'}`}
                          >
                            {media.glow && (
                              <span
                                className="absolute inset-4 rounded-full blur-2xl"
                                style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.22) 0%, transparent 72%)' }}
                              />
                            )}
                            <img
                              src={step.image}
                              alt=""
                              loading="lazy"
                              style={step.imagePosition ? { objectPosition: step.imagePosition } : undefined}
                              className={`relative ${media.img}`}
                            />
                          </span>
                        )}
                      </span>
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
