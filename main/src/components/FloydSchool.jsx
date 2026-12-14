import React, { useState } from 'react';
import { useInView } from '../hooks/useInView';
import { ArrowUpRight, Users, Lightbulb, Rocket } from 'lucide-react';
import { FLOYD_SCHOOL } from '../data/rkpsData';

// Floyd School palette (floydschool.in): indigo -> violet -> magenta.
const FLOYD_GRADIENT = 'linear-gradient(90deg, #4f46e5 0%, #7c3aed 50%, #db2777 100%)';
const FLOYD_GRADIENT_CARD = 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 55%, #db2777 100%)';
const STEP_ICONS = [Users, Lightbulb, Rocket];
const EASE = 'ease-[cubic-bezier(0.22,1,0.36,1)]';

/**
 * Floyd School partner section: header, then expanding step cards.
 * Desktop: a row of cards; the active one grows wide and shows its text, the rest stay narrow with a
 * vertical title. Mobile: the cards stack as an accordion. Hover, focus or click opens a card.
 */
export default function FloydSchool() {
  const [sectionRef, inView] = useInView();
  const [active, setActive] = useState(0);
  const steps = FLOYD_SCHOOL.steps;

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

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="sas-reveal-up grid gap-5 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <div>
            <p className="flex items-center gap-3 text-[10px] sm:text-[11px] font-bold tracking-[0.28em] uppercase">
              <span className="w-8 h-[2px] rounded-full" style={{ background: FLOYD_GRADIENT }} />
              <span className="floyd-gradient-text">{FLOYD_SCHOOL.kicker}</span>
            </p>
            <h2 className="mt-4 font-bebas text-4xl sm:text-5xl lg:text-[3.4rem] tracking-wide uppercase leading-[0.95]">
              <span className="text-[#1e1b4b]">FLOYD SCHOOL </span>
              <span className="floyd-gradient-text">OF TECHNOLOGY</span>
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
                className="group mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#4f46e5] hover:text-[#db2777] transition-colors duration-300"
              >
                Visit floydschool.in
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            )}
          </div>
        </div>

        {/* Expanding step cards */}
        <div className="sas-reveal-up mt-10 flex flex-col gap-3 lg:flex-row lg:h-[360px]">
          {steps.map((step, i) => {
            const isActive = i === active;
            const Icon = STEP_ICONS[i % STEP_ICONS.length];
            const num = String(i + 1).padStart(2, '0');

            return (
              <button
                key={step.title}
                type="button"
                aria-expanded={isActive}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                style={{ flexGrow: isActive ? 3.4 : 1 }}
                className={`group relative text-left rounded-3xl overflow-hidden border lg:basis-0 lg:min-w-0
                  transition-[flex-grow,border-color,box-shadow] duration-700 ${EASE} motion-reduce:transition-none
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7c3aed] focus-visible:ring-offset-2
                  ${isActive
                    ? 'border-transparent shadow-[0_24px_60px_-24px_rgba(79,70,229,0.55)]'
                    : 'border-indigo-100 bg-indigo-50/60 hover:border-indigo-300'}`}
              >
                {/* Gradient fill, faded in on the active card */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-700 ${EASE} motion-reduce:transition-none ${isActive ? 'opacity-100' : 'opacity-0'}`}
                  style={{ background: FLOYD_GRADIENT_CARD }}
                />
                {/* Big faint number watermark on the active card */}
                <span
                  aria-hidden="true"
                  className={`hidden lg:block absolute -right-4 -bottom-10 font-bebas text-[13rem] leading-none text-white/10 select-none transition-opacity duration-700 ${isActive ? 'opacity-100 delay-200' : 'opacity-0'}`}
                >
                  {num}
                </span>

                <span className="relative flex h-full flex-col p-6 lg:p-7">
                  {/* Number + icon */}
                  <span className="flex items-center justify-between gap-3">
                    <span
                      className={`font-bebas text-4xl lg:text-5xl leading-none tracking-wide transition-colors duration-500 ${isActive ? 'text-white' : 'floyd-gradient-text'}`}
                    >
                      {num}
                    </span>
                    <span
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors duration-500
                        ${isActive ? 'bg-white/20 text-white' : 'bg-white text-[#7c3aed] shadow-sm'}`}
                    >
                      <Icon className="w-5 h-5" strokeWidth={2.2} />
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
                      <span className="overflow-hidden">
                        <span
                          className={`block pt-3 text-sm sm:text-[15px] leading-relaxed text-white/90 lg:w-[26rem]
                            transition-[opacity,transform] duration-500 motion-reduce:transition-none
                            ${isActive ? 'opacity-100 translate-y-0 lg:delay-300' : 'opacity-0 translate-y-3'}`}
                        >
                          {step.body}
                        </span>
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
