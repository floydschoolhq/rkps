import React from 'react';
import { useInView } from '../hooks/useInView';
import { Code2, Cpu, Bot, MonitorSmartphone, ArrowRight } from 'lucide-react';
import { FLOYD_SCHOOL } from '../data/rkpsData';

const ICONS = { code: Code2, ai: Cpu, robotics: Bot, digital: MonitorSmartphone };

export default function FloydSchool() {
  const [sectionRef, inView] = useInView();

  return (
    <section
      ref={sectionRef}
      id="floyd-school"
      className={`relative py-16 sm:py-24 bg-[#071f4c] text-white overflow-hidden ${inView ? 'sas-in-view' : ''}`}
    >
      {/* Decorative grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />
      <div aria-hidden="true" className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#faba28]/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-5 text-center lg:text-left">
          <p className="sas-reveal-up font-bebas tracking-[0.2em] text-[#faba28] text-base sm:text-lg mb-3">
            {FLOYD_SCHOOL.kicker}
          </p>
          <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl tracking-wider uppercase leading-none">
            <span className="text-white">FLOYD SCHOOL </span>
            <span className="text-[#faba28]">OF TECHNOLOGY</span>
          </h2>
          <p className="sas-reveal-up mt-5 text-base sm:text-lg text-white/80 leading-relaxed max-w-xl mx-auto lg:mx-0">
            {FLOYD_SCHOOL.intro}
          </p>
          {FLOYD_SCHOOL.link && (
            <a
              href={FLOYD_SCHOOL.link}
              target="_blank"
              rel="noopener noreferrer"
              className="sas-reveal-up mt-8 inline-flex items-center gap-2 bg-[#a22634] hover:bg-[#8a1f2c] text-white font-bebas tracking-wider text-lg px-6 py-3 rounded-full transition-colors"
            >
              Learn More <ArrowRight className="w-5 h-5" />
            </a>
          )}
        </div>

        <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {FLOYD_SCHOOL.programmes.map((p) => {
            const Icon = ICONS[p.icon] || Code2;
            return (
              <li
                key={p.title}
                className="sas-reveal-up group rounded-2xl bg-white/5 border border-white/10 p-5 sm:p-6 hover:bg-white/10 hover:border-[#faba28]/50 transition-colors"
              >
                <span className="inline-flex w-11 h-11 items-center justify-center rounded-xl bg-[#faba28] text-[#071f4c] mb-4">
                  <Icon className="w-6 h-6" />
                </span>
                <h3 className="font-bebas text-2xl tracking-wider">{p.title}</h3>
                <p className="mt-1.5 text-sm sm:text-base text-white/70 leading-relaxed">{p.desc}</p>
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
              <div className="absolute inset-0 bg-gradient-to-t from-[#071f4c]/85 via-transparent to-transparent" />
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
