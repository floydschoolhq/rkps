import React from 'react';
import { useInView } from '../hooks/useInView';
import { CheckCircle2, ArrowRight, Users, School } from 'lucide-react';
import { FLOYD_SCHOOL } from '../data/rkpsData';

// Floyd School palette (floydschool.in/school-partnerships) on white: indigo → violet → magenta as the
// signature gradient, with sky, amber and emerald as supporting accents.
const FLOYD_GRADIENT = 'linear-gradient(90deg, #4f46e5 0%, #7c3aed 50%, #B854A2 100%)';
const BUTTON_GRADIENT = 'linear-gradient(90deg, #4f46e5 0%, #7c3aed 50%, #db2777 100%)';

// One tint per highlight pill: [background, border, text, icon].
const PILL_TONES = [
  ['#eef2ff', '#c7d2fe', '#3730a3', '#4f46e5'], // indigo
  ['#fdf2f8', '#fbcfe8', '#9d174d', '#db2777'], // pink
  ['#f0f9ff', '#bae6fd', '#075985', '#0284c7'], // sky
  ['#fffbeb', '#fde68a', '#92400e', '#d97706'], // amber
  ['#ecfdf5', '#a7f3d0', '#065f46', '#059669'], // emerald
];
const CAPTION_COLORS = ['#4f46e5', '#db2777', '#0284c7'];

export default function FloydSchool() {
  const [sectionRef, inView] = useInView();

  return (
    <section
      ref={sectionRef}
      id="floyd-school"
      className={`relative py-16 sm:py-24 bg-white text-slate-900 overflow-hidden ${inView ? 'sas-in-view' : ''}`}
    >
      {/* Gradient hairline on top */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1" style={{ background: BUTTON_GRADIENT }} />

      {/* Multicolour glows + faint dot grid */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div
          className="absolute -top-28 -left-28 w-[520px] h-[520px] rounded-full blur-[100px]"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.20) 0%, transparent 70%)' }}
        />
        <div
          className="absolute top-1/3 left-1/3 w-[360px] h-[360px] rounded-full blur-[100px]"
          style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.14) 0%, transparent 70%)' }}
        />
        <div
          className="absolute -bottom-28 -right-28 w-[520px] h-[520px] rounded-full blur-[100px]"
          style={{ background: 'radial-gradient(circle, rgba(219,39,119,0.16) 0%, transparent 70%)' }}
        />
        <div
          className="absolute top-10 right-1/4 w-[260px] h-[260px] rounded-full blur-[90px]"
          style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.12) 0%, transparent 70%)' }}
        />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: 'radial-gradient(circle, #1e1b4b 1px, transparent 1px)', backgroundSize: '24px 24px' }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* Text */}
        <div className="lg:col-span-5 text-center lg:text-left">
          <p
            className="sas-reveal-up inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] sm:text-[11px] font-black tracking-[0.2em] uppercase text-white shadow-md shadow-indigo-500/20 mb-5"
            style={{ background: FLOYD_GRADIENT }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            {FLOYD_SCHOOL.kicker}
          </p>
          <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl tracking-wider uppercase leading-none">
            <span className="text-[#1e1b4b]">FLOYD SCHOOL </span>
            <span className="floyd-gradient-text">OF TECHNOLOGY</span>
          </h2>
          <p className="sas-reveal-up mt-4 font-semibold text-base sm:text-lg text-[#1e1b4b]">
            {FLOYD_SCHOOL.tagline[0]}{' '}
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: BUTTON_GRADIENT }}>
              {FLOYD_SCHOOL.tagline[1]}
            </span>
          </p>
          <p className="sas-reveal-up mt-4 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
            {FLOYD_SCHOOL.intro}
          </p>

          <ul className="sas-reveal-up mt-6 flex flex-wrap justify-center lg:justify-start gap-2">
            {FLOYD_SCHOOL.highlights.map((h, i) => {
              const [bg, border, text, icon] = PILL_TONES[i % PILL_TONES.length];
              return (
                <li
                  key={h}
                  style={{ background: bg, borderColor: border, color: text }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11px] sm:text-xs font-bold uppercase tracking-wide shadow-sm"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" style={{ color: icon }} />
                  {h}
                </li>
              );
            })}
          </ul>

          {FLOYD_SCHOOL.link && (
            <a
              href={FLOYD_SCHOOL.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{ backgroundImage: BUTTON_GRADIENT, backgroundSize: '200% 100%' }}
              className="sas-reveal-up mt-8 inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-white shadow-lg shadow-fuchsia-500/25 hover:shadow-xl hover:shadow-indigo-500/30 hover:[background-position:100%_0] transition-all duration-500 active:scale-95 group"
            >
              Explore Floyd School Programs
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          )}
        </div>

        {/* Photos from campus, on a colourful gradient frame */}
        <div className="lg:col-span-7 relative">
          <div
            aria-hidden="true"
            className="absolute -inset-3 sm:-inset-5 rounded-[2rem] opacity-25 blur-2xl"
            style={{ background: 'linear-gradient(135deg, #4f46e5, #38bdf8 35%, #db2777 70%, #f59e0b)' }}
          />

          <div className="relative grid grid-cols-2 gap-3 sm:gap-4">
            {FLOYD_SCHOOL.photos.map((ph, i) => (
              <figure
                key={ph.img}
                className={`sas-reveal-up group relative overflow-hidden rounded-2xl ring-4 ring-white shadow-[0_14px_34px_-12px_rgba(30,27,75,0.35)] ${
                  i === 0 ? 'col-span-2 aspect-[16/8]' : 'aspect-[4/3]'
                }`}
              >
                <img
                  src={ph.img}
                  alt={ph.caption}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1e1b4b]/70 via-transparent to-transparent" />
                <figcaption
                  className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 px-3 py-1 rounded-full text-white font-bebas text-sm sm:text-lg tracking-wider shadow-md"
                  style={{ background: CAPTION_COLORS[i % CAPTION_COLORS.length] }}
                >
                  {ph.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Floating stat badges (figures as published on floydschool.in) */}
          <div className="hidden sm:flex absolute -top-5 right-4 lg:-right-4 items-center gap-2.5 bg-white rounded-2xl px-4 py-2.5 shadow-xl border border-pink-100">
            <span className="w-9 h-9 rounded-xl flex items-center justify-center text-white" style={{ background: 'linear-gradient(135deg, #db2777, #B854A2)' }}>
              <Users className="w-5 h-5" />
            </span>
            <div className="leading-tight">
              <div className="font-black text-lg text-[#9d174d]">1,000+</div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Students Reached</div>
            </div>
          </div>
          <div className="hidden sm:flex absolute -bottom-5 left-4 lg:-left-6 items-center gap-2.5 bg-white rounded-2xl px-4 py-2.5 shadow-xl border border-indigo-100">
            <span className="w-9 h-9 rounded-xl flex items-center justify-center text-white" style={{ background: 'linear-gradient(135deg, #4f46e5, #38bdf8)' }}>
              <School className="w-5 h-5" />
            </span>
            <div className="leading-tight">
              <div className="font-black text-lg text-[#3730a3]">50+</div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">School Partners</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
