import React from 'react';
import { useInView } from '../hooks/useInView';
import { Check, ArrowUpRight } from 'lucide-react';
import { FLOYD_SCHOOL } from '../data/rkpsData';

// Floyd School palette (floydschool.in): indigo -> violet -> magenta.
const FLOYD_GRADIENT = 'linear-gradient(90deg, #4f46e5 0%, #7c3aed 50%, #db2777 100%)';

/**
 * Compact partner strip: one card with a gradient edge, the partner's name and a short note on the
 * left, one campus photo on the right. Kept deliberately small, since this is a partner, not RKPS itself.
 */
export default function FloydSchool() {
  const [sectionRef, inView] = useInView();

  return (
    <section
      ref={sectionRef}
      id="floyd-school"
      className={`relative py-12 sm:py-16 bg-white overflow-hidden ${inView ? 'sas-in-view' : ''}`}
    >
      {/* Two soft colour glows behind the card */}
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
        {/* Gradient edge: a 1.5px gradient wrapper around a white card */}
        <div
          className="sas-reveal-up rounded-[1.75rem] p-[1.5px] shadow-[0_24px_60px_-24px_rgba(79,70,229,0.35)]"
          style={{ background: FLOYD_GRADIENT }}
        >
          <div className="grid md:grid-cols-[1.15fr_1fr] rounded-[calc(1.75rem-1.5px)] bg-white overflow-hidden">
            {/* Text */}
            <div className="p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
              <p className="flex items-center gap-3 text-[10px] sm:text-[11px] font-bold tracking-[0.28em] uppercase">
                <span className="w-8 h-[2px] rounded-full" style={{ background: FLOYD_GRADIENT }} />
                <span className="floyd-gradient-text">{FLOYD_SCHOOL.kicker}</span>
              </p>

              <h2 className="mt-4 font-bebas text-4xl sm:text-5xl lg:text-[3.4rem] tracking-wide uppercase leading-[0.95]">
                <span className="text-[#1e1b4b]">FLOYD SCHOOL </span>
                <span className="floyd-gradient-text">OF TECHNOLOGY</span>
              </h2>

              <p className="mt-4 text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-md">
                {FLOYD_SCHOOL.intro}
              </p>

              <ul className="mt-6 space-y-2.5">
                {FLOYD_SCHOOL.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-3 text-sm font-semibold text-[#1e1b4b]">
                    <span
                      className="w-5 h-5 rounded-full flex items-center justify-center text-white shrink-0"
                      style={{ background: FLOYD_GRADIENT }}
                    >
                      <Check className="w-3 h-3" strokeWidth={3} />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>

              {FLOYD_SCHOOL.link && (
                <a
                  href={FLOYD_SCHOOL.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-8 inline-flex items-center gap-1.5 self-start text-sm font-bold text-[#4f46e5] hover:text-[#db2777] transition-colors duration-300"
                >
                  Visit floydschool.in
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}
            </div>

            {/* Campus photo */}
            <figure className="relative min-h-[240px] sm:min-h-[300px] md:min-h-0 group overflow-hidden">
              <img
                src={FLOYD_SCHOOL.photo.img}
                alt={FLOYD_SCHOOL.photo.caption}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1e1b4b]/60 via-transparent to-transparent" />
              <figcaption className="absolute bottom-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-bold uppercase tracking-wider text-[#1e1b4b] shadow-md">
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: FLOYD_GRADIENT }} />
                {FLOYD_SCHOOL.photo.caption}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
