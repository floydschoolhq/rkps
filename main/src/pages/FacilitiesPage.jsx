import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Expand, Phone, X } from 'lucide-react';

import exteriorImg from '@assets/Radha Krishna Public School Exterior.webp';
import schoolBuildingImg from '@assets/photos/school-building.webp';
import playAreaImg from '@assets/photos/play-area.webp';
import classroomSeniorImg from '@assets/photos/classroom-senior.webp';
import smartClassImg from '@assets/photos/smart-classroom.webp';
import teacherGuidanceImg from '@assets/photos/teacher-guidance.webp';
import libraryImg from '@assets/photos/library.webp';
import sportsExerciseImg from '@assets/photos/sports-exercise.webp';
import auditoriumImg from '@assets/photos/stage-performance.webp';
import PageHero from '../components/ui/PageHero';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { gsap, prefersReducedMotion, splitWords, SAS_EASE } from '../lib/gsap';

/*
 * One row per facility: a fixed-size photo block (one large photo + two small) and two lines of text.
 * The ids are linked from the menu, search and What's New (classrooms, library, labs, ground).
 * Photo `pos` keeps the subject in frame when a portrait photo is cropped into a landscape slot.
 */
const facilities = [
  {
    id: 'campus',
    name: 'Main Campus',
    line: 'Nursery to Class X on one secure campus in Ghaziabad.',
    tags: ['CCTV secured', 'Play area', 'Estd. 2004'],
    photos: [
      { src: exteriorImg, alt: 'Radha Krishna Public School building' },
      { src: schoolBuildingImg, alt: 'Front of the school building', pos: 'object-top' },
      { src: playAreaImg, alt: 'Children on the merry-go-round in the play area' }
    ]
  },
  {
    id: 'classrooms',
    name: 'Smart Classrooms',
    line: 'Smart boards in class, and focused board prep for IX–X.',
    tags: ['Smart boards', 'Revision tests', 'Board prep'],
    photos: [
      { src: classroomSeniorImg, alt: 'Senior students writing in class' },
      { src: smartClassImg, alt: 'Animated lesson on the classroom smart board', pos: 'object-top' },
      { src: teacherGuidanceImg, alt: 'Teacher helping students at their desks', pos: 'object-[center_70%]' }
    ]
  },
  {
    id: 'library',
    name: 'Library',
    line: 'Over 20,000 books and a quiet place to read.',
    tags: ['20,000+ books', 'Reading area', 'Internet access'],
    photos: [
      { src: '/photo/story-21.jpeg', alt: 'Students reading in the library' },
      { src: libraryImg, alt: 'Library shelves and issue desk' },
      { src: '/photo/story-23.jpeg', alt: 'Students at work in the library' }
    ]
  },
  {
    id: 'labs',
    name: 'Computer & Science Labs',
    line: 'Hands-on computing, and science models students build themselves.',
    tags: ['Computer lab', 'Science models', 'Exhibitions'],
    photos: [
      { src: '/photo/story-20.jpeg', alt: 'Students at work in the computer lab' },
      { src: '/photo/story-15.jpeg', alt: 'Students presenting science models' },
      { src: '/photo/story-32.jpeg', alt: 'Students explaining a project at the exhibition' }
    ]
  },
  {
    id: 'ground',
    name: 'Sports Grounds',
    line: 'Cricket, basketball, badminton and athletics, coached by PE teachers.',
    tags: ['Cricket nets', 'Basketball', 'Athletics'],
    photos: [
      { src: '/photo/story-19.jpeg', alt: 'Young students playing outdoors' },
      { src: sportsExerciseImg, alt: 'Warm-up exercises on the lawn' },
      { src: '/photo/story-27.jpeg', alt: 'The school football team in kit' }
    ]
  },
  {
    id: 'auditorium',
    name: 'Auditorium',
    line: 'A stage for assemblies, plays, dance and the annual function.',
    tags: ['Stage', 'Sound system', 'Annual function'],
    photos: [
      { src: auditoriumImg, alt: 'Students in costume on stage' },
      { src: '/photo/story-26.jpeg', alt: 'Costumed performance at a school event' },
      { src: '/photo/story-11.jpeg', alt: 'Little ones in costume with their teachers' }
    ]
  }
];

// Two moving photo rows near the end of the page (photos not already used above).
const ph = (n, label) => ({ src: `/photo/story-${n}.jpeg`, label });
const stripTop = [
  ph('01', 'Drawing competition'),
  ph('17', 'Yellow Day in pre-primary'),
  ph('03', 'Certificate day'),
  ph('12', 'Nature exhibition'),
  ph('18', 'Learning numbers'),
  ph('07', 'Class activity'),
  ph('13', 'Project display')
];
const stripBottom = [
  ph('30', 'Investiture ceremony'),
  ph('22', 'Traditional dress day'),
  ph('09', 'Festival costumes'),
  ph('29', 'Class outing'),
  ph('24', 'Celebration in the courtyard'),
  ph('25', 'Dress-up day'),
  ph('06', 'Juniors with their certificates'),
  ph('28', 'Decorated for a festival')
];

const heroFacts = [
  { value: '6', label: 'Facilities' },
  { value: '20,000+', label: 'Library books' },
  { value: '13', label: 'Classes, Nursery–X' },
  { value: '2004', label: 'Established' }
];

/** Desktop header panel: three overlapping photos. Each tile is revealed by PageHero's photo animation. */
function HeroCollage() {
  const tile = 'absolute overflow-hidden shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]';
  return (
    <div className="relative h-[470px] ml-auto max-w-[520px]">
      <div data-hero="photo" className={`${tile} right-0 top-0 w-[80%] h-[76%] rounded-3xl rounded-tl-[100px] border-4 border-white/15`}>
        <img src={exteriorImg} alt="" className="w-full h-full object-cover" />
        <span className="absolute right-4 top-4 bg-[#faba28] text-[#0b2a63] font-bebas text-lg tracking-wider px-4 py-1 rounded-full shadow-lg">
          Ghaziabad Campus
        </span>
      </div>
      <div data-hero="photo" className={`${tile} left-0 bottom-4 w-[48%] aspect-[4/3] rounded-2xl border-4 border-[#071f4c]`}>
        <img src="/photo/story-21.jpeg" alt="" className="w-full h-full object-cover" />
      </div>
      <div data-hero="photo" className={`${tile} right-4 bottom-0 w-[40%] aspect-square rounded-2xl rounded-br-[60px] border-4 border-[#071f4c]`}>
        <img src={auditoriumImg} alt="" className="w-full h-full object-cover" />
      </div>
    </div>
  );
}

/** One endlessly scrolling row; the list is doubled so the loop is seamless. Pauses on hover. */
function PhotoRow({ photos, reverse = false }) {
  return (
    <div className={reverse ? 'animate-marquee animate-marquee-reverse' : 'animate-marquee'}>
      {[...photos, ...photos].map((p, i) => (
        <figure
          key={i}
          className={`group relative h-36 sm:h-48 mr-3 shrink-0 overflow-hidden rounded-xl bg-[#0b2a63] ${
            i % 3 === 1 ? 'w-44 sm:w-56' : 'w-60 sm:w-80'
          }`}
        >
          <img
            src={p.src}
            alt=""
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <figcaption className="absolute inset-x-0 bottom-0 px-3 py-2.5 bg-gradient-to-t from-[#040f26]/90 to-transparent text-xs font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {p.label}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function Photo({ p, className = '', main = false, onOpen }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Enlarge photo: ${p.alt}`}
      data-photo={main ? 'main' : 'thumb'}
      className={`relative overflow-hidden rounded-xl bg-slate-200 group cursor-zoom-in focus:outline-none focus-visible:ring-4 focus-visible:ring-[#faba28] ${className}`}
    >
      <img
        src={p.src}
        alt={p.alt}
        loading="lazy"
        className={`absolute inset-0 w-full h-full object-cover ${p.pos || ''} transition-transform duration-700 ease-out group-hover:scale-105`}
      />
      {/* Caption + enlarge hint, shown on hover / keyboard focus */}
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3 sm:p-4 bg-gradient-to-t from-[#071f4c]/85 to-transparent text-left text-white opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-300">
        <span className={`font-semibold leading-snug ${main ? 'text-sm' : 'text-xs'}`}>{p.alt}</span>
        <Expand className="w-4 h-4 shrink-0 text-[#faba28]" />
      </span>
    </button>
  );
}

/** Full-screen viewer for one facility's photos: arrows, keyboard and Esc. */
function Lightbox({ facility, index, onClose, onStep }) {
  useBodyScrollLock(true);
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onStep(1);
      if (e.key === 'ArrowLeft') onStep(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, onStep]);

  const p = facility.photos[index];
  const total = facility.photos.length;
  const arrow =
    'hidden sm:flex absolute top-1/2 -translate-y-1/2 w-12 h-12 items-center justify-center rounded-full bg-white/10 hover:bg-[#faba28] hover:text-[#0b2a63] text-white transition-colors cursor-pointer';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${facility.name} photos`}
      className="fixed inset-0 z-50 bg-[#040f26]/95 backdrop-blur-md flex flex-col animate-fadeIn"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-4 sm:px-8 pt-4 sm:pt-6 text-white" onClick={(e) => e.stopPropagation()}>
        <p className="font-bebas text-2xl tracking-wide">
          {facility.name} <span className="text-white/40 text-xl">{index + 1} / {total}</span>
        </p>
        <button
          onClick={onClose}
          className="w-11 h-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-[#a22634] text-white transition-colors cursor-pointer"
          aria-label="Close photo"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="relative flex-1 flex items-center justify-center px-4 sm:px-24 py-4 min-h-0">
        <img
          key={p.src}
          src={p.src}
          alt={p.alt}
          onClick={(e) => { e.stopPropagation(); onStep(1); }}
          className="max-h-full max-w-full object-contain rounded-xl shadow-2xl animate-fadeIn cursor-pointer"
        />
        <button onClick={(e) => { e.stopPropagation(); onStep(-1); }} className={`${arrow} left-6`} aria-label="Previous photo">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button onClick={(e) => { e.stopPropagation(); onStep(1); }} className={`${arrow} right-6`} aria-label="Next photo">
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      <p className="text-center text-sm text-white/80 px-4 pb-6">{p.alt}</p>
    </div>
  );
}

function FacilityRow({ f, index, onOpen }) {
  const flip = index % 2 === 1;
  const [main, a, b] = f.photos;
  return (
    <section
      id={f.id}
      data-fac={flip ? 'right' : 'left'}
      className={`scroll-mt-28 py-14 sm:py-20 ${flip ? 'bg-white border-y border-slate-200' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
        {/* Photo block: fixed height on desktop, fixed ratios on mobile, so every row is the same size. */}
        <div className={`lg:col-span-8 grid grid-cols-2 lg:grid-cols-3 lg:grid-rows-2 gap-2 sm:gap-3 lg:h-[440px] ${flip ? 'lg:order-2' : ''}`}>
          <Photo p={main} main onOpen={() => onOpen(0)} className="col-span-2 lg:row-span-2 aspect-[16/10] lg:aspect-auto" />
          <Photo p={a} onOpen={() => onOpen(1)} className="aspect-square lg:aspect-auto" />
          <Photo p={b} onOpen={() => onOpen(2)} className="aspect-square lg:aspect-auto" />
        </div>

        <div className="lg:col-span-4">
          <h2 data-fac-title className="font-bebas text-4xl sm:text-5xl tracking-wide leading-[0.95] text-[#0b2a63]">
            {f.name}
          </h2>
          <span data-fac-rule className="block mt-4 h-[3px] w-14 bg-[#faba28]" />
          <p data-fac-text className="mt-4 text-[15px] sm:text-base text-slate-600 leading-relaxed">{f.line}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {f.tags.map((t) => (
              <li
                key={t}
                data-fac-tag
                className="px-3 py-1.5 border border-slate-300 text-xs font-bold uppercase tracking-wider text-[#0b2a63]"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default function FacilitiesPage({ onOpenAdmission, onOpenVisit }) {
  const rowsRef = useRef(null);
  const [viewer, setViewer] = useState(null); // { fi: facility index, pi: photo index }
  const closeViewer = useCallback(() => setViewer(null), []);
  const stepViewer = useCallback(
    (d) => setViewer((v) => v && { ...v, pi: (v.pi + d + facilities[v.fi].photos.length) % facilities[v.fi].photos.length }),
    []
  );

  // Scroll animation for each row: the big photo wipes open from its outer edge while
  // zooming out, the small photos rise in, then the title, rule, line and tags follow.
  useLayoutEffect(() => {
    const root = rowsRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      root.querySelectorAll('[data-fac]').forEach((row) => {
        const fromRight = row.dataset.fac === 'right';
        const main = row.querySelector('[data-photo="main"]');
        const split = splitWords(row.querySelector('[data-fac-title]'));

        const tl = gsap.timeline({
          defaults: { ease: SAS_EASE },
          scrollTrigger: { trigger: row, start: 'top 72%', once: true }
        });

        tl.from(main, {
          clipPath: fromRight ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)',
          duration: 1.1,
          ease: 'expo.inOut',
          clearProps: 'clipPath'
        })
          .from(main.querySelector('img'), { scale: 1.3, duration: 1.5, ease: 'expo.out', clearProps: 'transform' }, 0)
          .from(
            row.querySelectorAll('[data-photo="thumb"]'),
            { autoAlpha: 0, y: 60, duration: 0.9, stagger: 0.12, clearProps: 'all' },
            0.35
          )
          .from(split.words, { yPercent: 110, duration: 0.8, ease: 'power4.out', stagger: 0.06 }, 0.4)
          .from(row.querySelector('[data-fac-rule]'), { scaleX: 0, transformOrigin: 'left center', duration: 0.6 }, 0.6)
          .from(row.querySelector('[data-fac-text]'), { autoAlpha: 0, y: 20, duration: 0.6 }, 0.7)
          .from(row.querySelectorAll('[data-fac-tag]'), { autoAlpha: 0, y: 14, duration: 0.45, stagger: 0.07 }, 0.8);
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-[#f8f9fa] text-slate-800 min-h-screen overflow-x-hidden">
      <PageHero
        crumbs={[{ label: 'Campus' }, { label: 'Facilities' }]}
        kicker="Campus & Infrastructure"
        title="Campus &"
        accent="Facilities"
        subtitle="Everything your child uses in a school day, in pictures."
        image={exteriorImg}
        media={<HeroCollage />}
      >
        <div className="flex flex-wrap items-center gap-3">
          <button onClick={onOpenVisit} className="btn-sas">
            Book a Campus Visit <ArrowRight className="w-4 h-4" />
          </button>
          <a href="#campus" className="btn-sas-ghost">
            Take the Tour
          </a>
        </div>

        {/* Key facts, all taken from the facility rows below */}
        <dl className="mt-10 grid grid-cols-2 sm:grid-cols-4 max-w-2xl border-t border-white/15">
          {heroFacts.map((f) => (
            <div key={f.label} className="pt-4 pr-4 sm:border-r border-white/15 last:border-r-0 sm:pl-4 sm:first:pl-0">
              <dt className="sr-only">{f.label}</dt>
              <dd className="font-bebas text-3xl sm:text-4xl leading-none text-[#faba28]">{f.value}</dd>
              <dd className="mt-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white/60">{f.label}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      {/* Contents: each entry jumps to its row. */}
      <nav aria-label="Facilities on this page" className="bg-white border-b border-slate-200">
        <ol className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex overflow-x-auto">
          {facilities.map((f) => (
            <li key={f.id} className="shrink-0">
              <a
                href={`#${f.id}`}
                className="block px-4 first:pl-0 py-4 text-sm font-semibold text-slate-600 hover:text-[#a22634] transition-colors whitespace-nowrap border-b-2 border-transparent hover:border-[#a22634]"
              >
                {f.name}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* A plain div, not a section, so the hero's generic fade-in leaves these rows to their own animation. */}
      <div ref={rowsRef}>
        {facilities.map((f, i) => (
          <FacilityRow key={f.id} f={f} index={i} onOpen={(pi) => setViewer({ fi: i, pi })} />
        ))}
      </div>

      {/* Life on campus: two photo rows drifting in opposite directions, faded at the edges. */}
      <section className="py-12 sm:py-14 bg-[#071f4c] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#faba28]">Around the campus</p>
            <h2 className="font-bebas text-4xl sm:text-5xl tracking-wide leading-none mt-2 text-white">
              A Normal Week at <span className="text-[#faba28]">RKPS</span>
            </h2>
          </div>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 text-sm font-bold text-white/80 hover:text-[#faba28] transition-colors group"
          >
            See the full gallery <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div
          className="space-y-3"
          style={{
            maskImage: 'linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)'
          }}
        >
          <PhotoRow photos={stripTop} />
          <PhotoRow photos={stripBottom} reverse />
        </div>
      </section>

      {/* Closing call to action, same band as the Admissions page */}
      <section className="border-t-4 border-[#a22634] bg-[#0b2a63] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <h2 className="font-bebas text-3xl sm:text-4xl tracking-wide leading-none">
              See it for <span className="text-[#faba28]">yourself</span>
            </h2>
            <p className="mt-1.5 text-sm text-white/75 max-w-xl">
              Visit Monday to Saturday and we’ll show you round.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={onOpenVisit}
              className="inline-flex items-center gap-2 h-11 px-6 bg-[#faba28] hover:bg-white text-[#0b2a63] font-bebas text-xl tracking-wider transition-colors cursor-pointer"
            >
              Book a Visit <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onOpenAdmission}
              className="inline-flex items-center gap-2 h-11 px-5 border border-white/40 hover:border-white font-bebas text-xl tracking-wider transition-colors cursor-pointer"
            >
              Apply for 2027–28
            </button>
            <a
              href="tel:9810624925"
              className="inline-flex items-center gap-2 h-11 px-2 font-bebas text-xl tracking-wider text-white/80 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4" /> 98106 24925
            </a>
          </div>
        </div>
      </section>

      {viewer && (
        <Lightbox facility={facilities[viewer.fi]} index={viewer.pi} onClose={closeViewer} onStep={stepViewer} />
      )}
    </div>
  );
}
