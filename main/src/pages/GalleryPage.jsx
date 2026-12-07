import React, { useCallback, useEffect, useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { Link } from 'react-router-dom';
import AccordionGallery from '../components/AccordionGallery';
import { CAMPUS_STORIES } from '../data/rkpsData';
import studentsSmilingImg from '@assets/photos/students-smiling.webp';
import PageHero from '../components/ui/PageHero';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap';

// Real RKPS photos from /public/photo. Add new ones to CAMPUS_STORIES (src/data/rkpsData.js).
const galleryPhotos = CAMPUS_STORIES.map((story, i) => ({
  id: i + 1,
  title: story.title,
  image: story.img,
  desc: story.tag,
  // Real pixel size, so the wall can lay photos out at their natural shape before they load.
  ratio: story.w && story.h ? story.h / story.w : 9 / 16
}));

const storyImg = (n) => `/photo/story-${String(n).padStart(2, '0')}.jpeg`;

const featuredAccordionItems = [
  { image: storyImg(8), label: 'On Stage', alt: 'Students in costume on the cultural stage', link: '#gallery-grid' },
  { image: storyImg(17), label: 'Early Years', alt: 'Pre-primary students celebrating Yellow Day', link: '#gallery-grid' },
  { image: storyImg(27), label: 'Champions', alt: 'Sports team with their coach and teacher', link: '#gallery-grid' },
  { image: storyImg(32), label: 'Science Exhibition', alt: 'Students presenting science models', link: '#gallery-grid' },
  { image: storyImg(30), label: 'Investiture', alt: 'Student council investiture ceremony', link: '#gallery-grid' },
  { image: storyImg(19), label: 'Playtime', alt: 'Students cheering on the playground', link: '#gallery-grid' }
];

/**
 * One photo in the wall, unveiled when it scrolls into view (and has loaded):
 *   1. a navy curtain sweeps up and away;
 *   2. the photo settles from a zoom, and a soft light sheen glides across it once.
 * Only transform and opacity animate, which keeps it smooth. `delay` staggers the columns.
 *
 * Each tile has the photo's own shape. Tiles may grow a little taller (see PhotoWall) so the
 * columns end level; the photo then fills the tile with a slight crop, never stretched.
 */
function GalleryTile({ photo, index, delay, onOpen }) {
  const ref = useRef(null);
  const imgRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const shown = inView && loaded;

  useEffect(() => {
    if (imgRef.current?.complete) setLoaded(true);
    const node = ref.current;
    if (!node) return;
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.15 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  const after = (ms) => ({ transitionDelay: shown ? `${delay + ms}ms` : '0ms' });
  const curtainEase = 'ease-[cubic-bezier(0.83,0,0.17,1)]';

  return (
    <button
      ref={ref}
      type="button"
      onClick={() => onOpen(index)}
      aria-label={`Open photo: ${photo.title}`}
      style={after(0)}
      className={`group relative block w-full overflow-hidden rounded-2xl bg-[#0b2a63] cursor-pointer text-left grow shrink-0 basis-auto
        shadow-[0_12px_32px_-16px_rgba(7,31,76,0.5)] hover:shadow-[0_26px_50px_-18px_rgba(7,31,76,0.65)]
        focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#faba28]
        transition-[opacity,transform] duration-700 ease-out
        ${shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
    >
      {/* Sizer: gives the tile the photo's natural shape */}
      <span aria-hidden="true" className="block w-full" style={{ paddingTop: `${photo.ratio * 100}%` }} />

      {/* Photo: settles from a zoom as the curtains lift; zooms gently again on hover */}
      <span
        style={after(250)}
        className={`absolute inset-0 overflow-hidden transition-transform duration-[1700ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${shown ? 'scale-100' : 'scale-[1.35]'}`}
      >
        <img
          ref={imgRef}
          src={photo.image}
          alt={photo.title}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
          className="w-full h-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]"
        />
      </span>

      {/* Light sheen: one soft diagonal glint across the photo once it is uncovered */}
      <span aria-hidden="true" className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
        <span
          style={after(900)}
          className={`absolute inset-y-[-20%] left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-[1300ms] ease-out ${
            shown ? 'translate-x-[420%]' : '-translate-x-[160%]'
          }`}
        />
      </span>

      {/* Curtain: navy panel that sweeps up and away */}
      <span
        aria-hidden="true"
        style={after(0)}
        className={`absolute inset-0 z-30 bg-gradient-to-br from-[#0b2a63] via-[#0a2557] to-[#071f4c] transition-transform duration-[1050ms] ${curtainEase} ${
          shown ? '-translate-y-[102%]' : 'translate-y-0'
        }`}
      />

      {/* Hover: navy shade rises, a gold rule draws in, and the title slides up */}
      <span className="absolute inset-0 z-10 bg-gradient-to-t from-[#071f4c]/90 via-[#071f4c]/20 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-500" />
      <span className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 transition-all duration-500 ease-out">
        <span className="block h-[2px] w-0 group-hover:w-10 group-focus-visible:w-10 bg-[#faba28] mb-2 transition-[width] duration-700 delay-100" />
        <span className="block font-bebas text-xl sm:text-2xl tracking-wide text-white leading-none">{photo.title}</span>
        <span className="block mt-1 text-[11px] font-medium text-white/75">{photo.desc}</span>
      </span>
      <span className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/90 text-[#0b2a63] flex items-center justify-center scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-500 shadow-lg">
        <Expand className="w-4 h-4" />
      </span>
    </button>
  );
}

/** 3 columns from tablets up, 2 on phones (3 photos side by side is too small on a phone). */
function useColumnCount() {
  const query = '(min-width: 768px)';
  const [cols, setCols] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia(query).matches ? 3 : 2
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setCols(mq.matches ? 3 : 2);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return cols;
}

/**
 * The photo wall, at natural photo sizes. Each photo goes into whichever column is shortest so far,
 * so the columns come out nearly even; the small difference left is shared out across that
 * column's tiles (each grows a few pixels), so all columns end on exactly the same line.
 * With 3 columns the middle one starts a little lower and glides up into line as you scroll; it
 * reaches 0 exactly when the bottom of the wall comes into view, so the columns end level.
 */
function PhotoWall({ photos, onOpen }) {
  const cols = useColumnCount();
  const wallRef = useRef(null);

  const columns = Array.from({ length: cols }, () => []);
  const heights = new Array(cols).fill(0);
  photos.forEach((photo, i) => {
    const c = heights.indexOf(Math.min(...heights));
    columns[c].push({ photo, i });
    heights[c] += photo.ratio;
  });

  useEffect(() => {
    const wall = wallRef.current;
    if (!wall || cols !== 3 || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const middle = wall.querySelectorAll('[data-col]')[1];
      gsap.fromTo(
        middle,
        { y: 110 },
        { y: 0, ease: 'none', scrollTrigger: { trigger: wall, start: 'top bottom', end: 'bottom bottom', scrub: 0.6 } }
      );
    }, wall);
    // Tiles have fixed shapes, so the layout is final once fonts are in; measure then.
    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => ctx.revert();
  }, [cols]);

  return (
    <div ref={wallRef} className={`grid ${cols === 3 ? 'grid-cols-3 gap-5' : 'grid-cols-2 gap-3'}`}>
      {columns.map((col, c) => (
        <div key={c} data-col className={`flex flex-col ${cols === 3 ? 'gap-5' : 'gap-3'}`}>
          {col.map(({ photo, i }) => (
            <GalleryTile key={photo.id} photo={photo} index={i} delay={c * 140} onOpen={onOpen} />
          ))}
        </div>
      ))}
    </div>
  );
}

export default function GalleryPage({ onOpenAdmission }) {
  // Index of the photo open in the viewer, or null when it is closed.
  const [openIdx, setOpenIdx] = useState(null);
  const [slideDir, setSlideDir] = useState(1);
  useBodyScrollLock(openIdx !== null);
  const selectedPhoto = openIdx !== null ? galleryPhotos[openIdx] : null;
  const total = galleryPhotos.length;

  const close = useCallback(() => setOpenIdx(null), []);
  const step = useCallback(
    (d) => {
      setSlideDir(d);
      setOpenIdx((i) => (i === null ? i : (i + d + total) % total));
    },
    [total]
  );

  // Keyboard: arrows move between photos, Escape closes.
  useEffect(() => {
    if (openIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openIdx, step, close]);

  // Touch: swipe left or right on phones.
  const touchX = useRef(null);
  const onTouchStart = (e) => { touchX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    touchX.current = null;
  };

  return (
    <div className="bg-slate-50 text-slate-800 min-h-screen">
      
      {/* 1. Page header (shared homepage-style hero) */}
      <PageHero
        crumbs={[{ label: 'Campus' }, { label: 'Gallery' }]}
        kicker="Campus Memories & Moments"
        title="Photo &"
        accent="Media Gallery"
        subtitle="Photos of everyday school life, science activities, sports, and celebrations at Radha Krishna Public School."
        image={studentsSmilingImg}
        photoShape="aspect-[4/3]"
      />

      {/* 2. Interactive Accordion Showcase (No Outline Frame) */}
      <section className="py-10 max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="w-full">
          <AccordionGallery
            items={featuredAccordionItems}
            defaultIndex={0}
            expandRatio={0.54}
            trigger="hover"
            accentColor="#faba28"
            overlayColor="#0b2a63"
            textColor="#ffffff"
            grayscale={false}
            height={520}
            gap={12}
            radius={20}
            tilt={5}
            parallax={0.35}
            duration={0.6}
            showLabels={true}
          />
        </div>
      </section>

      {/* 3. Photo wall: 3 columns, each photo unveiled on scroll, middle column in parallax */}
      <section id="gallery-grid" className="scroll-mt-28 py-10 sm:py-14 max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="flex items-center gap-3 text-[11px] font-bold tracking-[0.28em] uppercase text-[#a22634]">
              <span className="w-8 h-[2px] bg-[#faba28]" />
              Life at RKPS
            </p>
            <h2 className="mt-3 font-bebas text-4xl sm:text-5xl tracking-wide text-[#0b2a63] leading-none">
              Every Moment, <span className="text-[#a22634]">Captured</span>
            </h2>
          </div>
          <p className="hidden sm:block font-bebas text-2xl tracking-wider text-slate-400 shrink-0">
            {total} Photos
          </p>
        </div>

        <PhotoWall photos={galleryPhotos} onOpen={setOpenIdx} />
      </section>

      {/* 4. Full-screen photo viewer: arrows, keyboard and swipe move between photos */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          className="fixed inset-0 z-50 bg-[#040f26]/95 backdrop-blur-md flex flex-col animate-fadeIn"
          onClick={close}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {/* Top bar: counter + close */}
          <div className="flex items-center justify-between px-4 sm:px-8 pt-4 sm:pt-6 text-white" onClick={(e) => e.stopPropagation()}>
            <span className="font-bebas text-xl tracking-widest">
              <span className="text-[#faba28]">{String(openIdx + 1).padStart(2, '0')}</span>
              <span className="text-white/40"> / {String(total).padStart(2, '0')}</span>
            </span>
            <button
              onClick={close}
              className="w-11 h-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-[#a22634] text-white transition-colors cursor-pointer"
              aria-label="Close photo"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Photo */}
          <div className="relative flex-1 flex items-center justify-center px-4 sm:px-24 py-4 min-h-0">
            <img
              key={selectedPhoto.id}
              src={selectedPhoto.image}
              alt={selectedPhoto.title}
              onClick={(e) => e.stopPropagation()}
              className={`max-h-full max-w-full object-contain rounded-xl shadow-2xl ${slideDir > 0 ? 'gallery-in-right' : 'gallery-in-left'}`}
            />

            <button
              onClick={(e) => { e.stopPropagation(); step(-1); }}
              className="hidden sm:flex absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 items-center justify-center rounded-full bg-white/10 hover:bg-[#faba28] hover:text-[#0b2a63] text-white transition-colors cursor-pointer"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); step(1); }}
              className="hidden sm:flex absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 items-center justify-center rounded-full bg-white/10 hover:bg-[#faba28] hover:text-[#0b2a63] text-white transition-colors cursor-pointer"
              aria-label="Next photo"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Caption */}
          <div key={`cap-${selectedPhoto.id}`} className="animate-sas-slide-up text-center px-6 pb-6 sm:pb-8" onClick={(e) => e.stopPropagation()}>
            <h2 className="font-bebas text-2xl sm:text-3xl tracking-wide text-white leading-none">{selectedPhoto.title}</h2>
            <p className="mt-1.5 text-xs sm:text-sm text-white/60">{selectedPhoto.desc}</p>
            <p className="sm:hidden mt-3 text-[11px] text-white/40">Swipe to see more</p>
          </div>
        </div>
      )}

      {/* 5. Campus Visit Callout */}
      <section className="py-14 bg-gradient-to-r from-[#0b2a63] via-[#0b2a63] to-[#0b2a63] text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-black heading-serif mb-3">
            Want to See Our Campus in Person?
          </h2>
          <p className="text-xs sm:text-sm text-slate-200 max-w-2xl mx-auto mb-6 font-medium">
            Schedule a personalized campus tour with our admissions coordinators to experience our classes, laboratories, and sports grounds firsthand.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={onOpenAdmission}
              className="font-bebas px-6 py-2.5 rounded-full bg-[#faba28] hover:bg-[#faba28] text-[#0b2a63] text-base sm:text-lg uppercase tracking-wider transition-all shadow-lg hover:scale-105 cursor-pointer"
            >
              Apply for Admission 2026–27
            </button>
            <Link
              to="/contact"
              className="font-bebas px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-base sm:text-lg uppercase tracking-wider transition-all cursor-pointer"
            >
              Book Physical Campus Tour
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
