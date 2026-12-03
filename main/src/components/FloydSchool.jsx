import React from 'react';
import { useInView } from '../hooks/useInView';
import { BrainCircuit, ShieldCheck, Globe, CircuitBoard, CheckCircle2, ArrowRight } from 'lucide-react';
import { FLOYD_SCHOOL } from '../data/rkpsData';

const ICONS = { ai: BrainCircuit, cyber: ShieldCheck, web: Globe, iot: CircuitBoard };

// Floyd School palette (floydschool.in/school-partnerships): deep indigo-navy base,
// magenta → violet → sky-blue accent gradient.
const FLOYD_BG = 'linear-gradient(135deg, #07092b 0%, #0f154d 50%, #080a33 100%)';
const FLOYD_GRADIENT = 'linear-gradient(90deg, #B854A2 0%, #a855f7 40%, #38bdf8 100%)';
const CARD_ACCENTS = ['#38bdf8', '#B854A2', '#a855f7', '#10b981'];

export default function FloydSchool() {
  const [sectionRef, inView] = useInView();

  return (
    <section
      ref={sectionRef}
      id="floyd-school"
      style={{ background: FLOYD_BG }}
      className={`relative py-16 sm:py-24 text-white overflow-hidden ${inView ? 'sas-in-view' : ''}`}
    >
      {/* Glows + dashed "path" lines, as on the Floyd School site */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-[10%] w-[500px] h-[500px] rounded-full blur-[120px] opacity-25"
          style={{ background: 'radial-gradient(circle, #B854A2 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-0 right-[10%] w-[600px] h-[500px] rounded-full blur-[140px] opacity-20"
          style={{ background: 'radial-gradient(circle, #38bdf8 0%, transparent 70%)' }}
        />
        <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 1440 800" preserveAspectRatio="none" fill="none">
          <path d="M -100 200 C 300 100, 400 500, 800 300 C 1100 150, 1300 600, 1600 400" stroke="#6C63FF" strokeWidth="2" strokeDasharray="6 6" />
          <path d="M 100 600 C 400 400, 600 750, 1100 500 C 1300 350, 1500 700, 1700 550" stroke="#38bdf8" strokeWidth="2" strokeDasharray="8 8" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-5 text-center lg:text-left">
          <p className="sas-reveal-up inline-flex items-center gap-2 text-[11px] sm:text-xs font-black tracking-[0.25em] uppercase text-cyan-400 mb-4">
            <span className="w-8 h-[1.5px]" style={{ background: 'linear-gradient(90deg, transparent, #38bdf8)' }} />
            {FLOYD_SCHOOL.kicker}
          </p>
          <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl tracking-wider uppercase leading-none">
            <span className="text-white">FLOYD SCHOOL </span>
            <span className="floyd-gradient-text">
              OF TECHNOLOGY
            </span>
          </h2>
          <p className="sas-reveal-up mt-4 font-semibold text-base sm:text-lg text-white">
            {FLOYD_SCHOOL.tagline[0]}{' '}
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: FLOYD_GRADIENT }}>
              {FLOYD_SCHOOL.tagline[1]}
            </span>
          </p>
          <p className="sas-reveal-up mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
            {FLOYD_SCHOOL.intro}
          </p>

          <ul className="sas-reveal-up mt-6 flex flex-wrap justify-center lg:justify-start gap-2">
            {FLOYD_SCHOOL.highlights.map((h) => (
              <li
                key={h}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-[11px] sm:text-xs font-bold uppercase tracking-wide text-white/90"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                {h}
              </li>
            ))}
          </ul>

          {FLOYD_SCHOOL.link && (
            <a
              href={FLOYD_SCHOOL.link}
              target="_blank"
              rel="noopener noreferrer"
              className="sas-reveal-up mt-8 inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-slate-950 bg-white hover:bg-slate-100 shadow-[0_4px_20px_rgba(255,255,255,0.22)] transition-all duration-200 active:scale-95"
            >
              Explore Floyd School Programs <ArrowRight className="w-4 h-4" />
            </a>
          )}
        </div>

        <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {FLOYD_SCHOOL.programmes.map((p, i) => {
            const Icon = ICONS[p.icon] || BrainCircuit;
            const accent = CARD_ACCENTS[i % CARD_ACCENTS.length];
            return (
              <li
                key={p.title}
                className="sas-reveal-up relative rounded-2xl bg-white/[0.04] border border-white/10 p-5 sm:p-6 hover:bg-white/[0.08] hover:border-white/25 transition-colors overflow-hidden"
              >
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1" style={{ background: accent }} />
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span
                    className="inline-flex w-11 h-11 items-center justify-center rounded-xl text-white shadow-md"
                    style={{ background: `linear-gradient(135deg, ${accent}, #6C63FF)` }}
                  >
                    <Icon className="w-6 h-6" />
                  </span>
                  {p.status === 'live' ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[10px] font-black uppercase tracking-wider text-emerald-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Live
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-black uppercase tracking-wider text-slate-300">
                      Coming Soon
                    </span>
                  )}
                </div>
                <h3 className="font-bebas text-2xl tracking-wider leading-tight">{p.title}</h3>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-wider" style={{ color: accent }}>
                  {p.duration}
                </p>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">{p.desc}</p>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Photos from campus */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 sm:mt-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
          {FLOYD_SCHOOL.photos.map((ph, i) => (
            <figure
              key={ph.img}
              className={`sas-reveal-up group relative overflow-hidden rounded-2xl border border-white/10 ${
                i === 0 ? 'col-span-2 aspect-[16/9]' : 'aspect-[4/3] md:aspect-auto'
              }`}
            >
              <img
                src={ph.img}
                alt={ph.caption}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07092b]/90 via-transparent to-transparent" />
              <figcaption className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 font-bebas text-base sm:text-xl tracking-wider">
                {ph.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
