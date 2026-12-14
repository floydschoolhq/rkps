import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import directorImg from '@assets/photos/director.webp';
import principalImg from '@assets/photos/principal-rupa-tyagi.webp';
import PageHero from '../components/ui/PageHero';
import visionHeroImg from '@assets/photos/teacher-guidance.webp';

const STATEMENTS = [
  {
    label: 'Our Vision',
    text: 'To be a school where every child discovers their strengths and grows into a confident, honest, and caring citizen.',
    points: [
      'Clear understanding of concepts through CBSE teaching',
      'A lifelong habit of learning and curiosity',
      'Pride in our culture, with modern skills',
    ],
  },
  {
    label: 'Our Mission',
    text: 'To give every child good, caring education through dedicated teachers, well-equipped labs, good sports facilities, and a school culture where every child is respected.',
    points: [
      'Personal attention for every student',
      'Modern STEM, robotics, and computer labs',
      'Good character and love for the nation',
    ],
  },
];

const LEADERS = [
  {
    name: 'Mr. Satish Yadav',
    role: 'Founder & Managing Director',
    img: directorImg,
    imgPos: 'object-top',
    quote: 'Good education turns curiosity into purpose. At RKPS, we prepare children for life, not just for exams.',
    to: '/directors-desk',
    cta: "Read the Director's message",
  },
  {
    name: 'Dr. Rupa Rani Tyagi',
    role: 'Principal & Academic Head',
    img: principalImg,
    imgPos: 'object-[50%_70%]',
    quote: 'Real learning lasts long after exams. We help every child believe in themselves.',
    to: '/principals-desk',
    cta: "Read the Principal's message",
  },
];

const VALUES = [
  { title: 'Inquiry & Critical Thinking', desc: 'Encouraging students to ask questions, try things out, and understand rather than memorise.' },
  { title: 'Honesty & Good Values', desc: 'Teaching honesty, humility, and doing the right thing, at school and in life.' },
  { title: 'Global Outlook, Indian Roots', desc: 'Pride in Indian culture and values, with the skills children need for today’s world.' },
  { title: 'Empathy & Inclusivity', desc: 'A caring school where every child is respected and feels they belong.' },
  { title: 'Doing Our Best', desc: 'Encouraging every child to do their best in studies, arts, sports, and competitions.' },
  { title: 'Teamwork & Leadership', desc: 'Building teamwork, confidence in speaking, and the habit of helping others.' },
];

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#071f4c]';

export default function VisionMissionPage({ onOpenAdmission }) {
  return (
    <div className="bg-white text-slate-800 min-h-screen">
      <PageHero
        crumbs={[{ label: 'About RKPS' }, { label: 'Vision & Mission' }]}
        kicker="Our Values"
        title="Vision &"
        accent="Mission"
        subtitle="“विद्या ददाति विनयं” — Knowledge brings humility. Building strong minds and good character since 2004."
        image={visionHeroImg}
        photoShape="aspect-[4/3] max-h-[340px]"
      />

      {/* Vision and Mission: two plain statements side by side, divided by a rule. */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-0 lg:divide-x lg:divide-slate-200">
          {STATEMENTS.map((s, i) => (
            <article key={s.label} className={i === 0 ? 'lg:pr-16' : 'lg:pl-16'}>
              <h2 className="flex items-center gap-3 font-bebas text-4xl sm:text-5xl uppercase tracking-wider text-[#071f4c] leading-none">
                <span aria-hidden="true" className="h-1 w-10 rounded-full bg-[#faba28]" />
                {s.label}
              </h2>
              <p className="mt-6 text-xl sm:text-2xl font-semibold text-[#0b2a63] leading-snug">
                {s.text}
              </p>
              <ul className="mt-6 space-y-2.5 text-base text-slate-700">
                {s.points.map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#a22634]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Core values: minimal numbered list on a soft background, hairline rules between rows. */}
      <section aria-labelledby="values-heading" className="bg-slate-50 border-y border-slate-200 py-10 sm:py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            id="values-heading"
            className="flex items-center gap-3 font-bebas text-4xl sm:text-5xl uppercase tracking-wider text-[#071f4c] leading-none"
          >
            <span aria-hidden="true" className="h-1 w-10 rounded-full bg-[#faba28]" />
            Our 6 core values
          </h2>

          <ol className="mt-6 border-b border-slate-200">
            {VALUES.map((v, i) => (
              <li
                key={v.title}
                className="grid grid-cols-[3rem_1fr] md:grid-cols-[4rem_minmax(0,5fr)_minmax(0,7fr)] gap-x-4 md:gap-x-8 gap-y-1 border-t border-slate-200 py-3.5 sm:py-4"
              >
                <span aria-hidden="true" className="font-bebas text-2xl leading-7 text-[#a22634]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="text-lg sm:text-xl font-semibold leading-7 text-[#071f4c]">{v.title}</h3>
                <p className="col-start-2 md:col-start-auto text-base text-slate-600 leading-relaxed md:leading-7">
                  {v.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Leadership: photo, name, one quote, link to the full message. */}
      <section aria-labelledby="leaders-heading" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <h2
          id="leaders-heading"
          className="flex items-center gap-3 font-bebas text-4xl sm:text-5xl uppercase tracking-wider text-[#071f4c] leading-none"
        >
          <span aria-hidden="true" className="h-1 w-10 rounded-full bg-[#faba28]" />
          The people who lead RKPS
        </h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
          {LEADERS.map((l) => (
            <figure key={l.name} className="grid grid-cols-1 sm:grid-cols-[13rem_1fr] gap-6 items-center">
              <img
                src={l.img}
                alt={l.name}
                loading="lazy"
                className={`w-52 h-60 sm:w-full sm:h-64 object-cover rounded-lg ${l.imgPos}`}
              />
              <div>
                <blockquote className="text-lg sm:text-xl text-[#0b2a63] leading-snug font-medium">
                  “{l.quote}”
                </blockquote>
                <figcaption className="mt-5">
                  <span className="block text-lg font-bold text-[#071f4c]">{l.name}</span>
                  <span className="block text-sm font-semibold uppercase tracking-wider text-[#a22634]">{l.role}</span>
                </figcaption>
                <Link
                  to={l.to}
                  className={`mt-4 inline-flex items-center gap-1.5 font-semibold text-[#0b2a63] underline underline-offset-4 decoration-2 decoration-[#faba28] hover:text-[#a22634] ${focusRing}`}
                >
                  {l.cta}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </figure>
          ))}
        </div>
      </section>

      {/* Closing call to action: same blue band as the Facilities and Admissions pages. */}
      <section className="border-t-4 border-[#a22634] bg-[#0b2a63] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <h2 className="font-bebas text-3xl sm:text-4xl tracking-wide leading-none">
              See it for <span className="text-[#faba28]">yourself</span>
            </h2>
            <p className="mt-1.5 text-sm text-white/75 max-w-xl">
              Admissions are open for session 2027–28. Visit us and see how your child can learn and grow at RKPS.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenAdmission}
              className="inline-flex items-center gap-2 h-11 px-6 bg-[#faba28] hover:bg-white text-[#0b2a63] font-bebas text-xl tracking-wider transition-colors cursor-pointer"
            >
              Apply for 2027–28 <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 h-11 px-5 border border-white/40 hover:border-white font-bebas text-xl tracking-wider transition-colors"
            >
              Schedule a Campus Visit
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
