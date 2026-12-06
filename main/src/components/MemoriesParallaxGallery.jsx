import React, { useLayoutEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';

// Staggered opposing vertical travel kept inside [-36%, -4%] across 12-tile tracks so 100svh stays covered edge-to-edge.
const COLUMN_PARALLAX = [
  { from: -36, to: -4, staticOffset: '-mt-6' },
  { from: -4, to: -36, staticOffset: '-mt-16' },
  { from: -32, to: -4, staticOffset: '-mt-4' },
  { from: -6, to: -34, staticOffset: '-mt-12' },
];

export default function MemoriesParallaxGallery({
  items = [],
  eyebrow = 'THE JOURNEY SO FAR',
  title = 'MEMORIES OF RKPS',
  darkSurface = true,
  ctaTo = '/gallery',
  ctaLabel = 'Explore Full Gallery',
}) {
  const containerRef = useRef(null);
  const columnRefs = useRef([]);

  const columns = useMemo(() => {
    const cols = [[], [], [], []];
    items.forEach((item, idx) => {
      cols[idx % 4].push(item);
    });
    // Ensure >= 12 cards per column so 100svh viewports have zero top/bottom gaps while scrubbing
    return cols.map((col) => {
      if (col.length === 0 || col.length >= 12) return col;
      const padded = [...col];
      while (padded.length < 12) {
        padded.push(...col.slice(0, 12 - padded.length));
      }
      return padded;
    });
  }, [items]);

  useLayoutEffect(() => {
    const root = containerRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      columnRefs.current.forEach((colEl, idx) => {
        if (!colEl) return;
        const motion = COLUMN_PARALLAX[idx % COLUMN_PARALLAX.length];
        gsap.fromTo(
          colEl,
          { yPercent: motion.from },
          {
            yPercent: motion.to,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, [columns]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-screen h-svh min-h-[600px] overflow-hidden border-t border-white/10 ${
        darkSurface ? 'bg-[#031333]' : 'bg-black'
      }`}
    >
      {/* 4-Column Staggered Grid with Hairline Dividers */}
      <div className="grid grid-cols-2 lg:grid-cols-4 w-full h-full divide-x divide-white/10">
        {columns.map((colItems, colIdx) => {
          const motion = COLUMN_PARALLAX[colIdx];
          return (
            <div
              key={colIdx}
              className={`relative h-full overflow-hidden px-2.5 sm:px-4 ${
                colIdx >= 2 ? 'hidden lg:block' : ''
              }`}
            >
              <div
                ref={(el) => {
                  columnRefs.current[colIdx] = el;
                }}
                className={`flex flex-col gap-4 sm:gap-6 will-change-transform ${
                  prefersReducedMotion() ? motion.staticOffset : ''
                }`}
              >
                {colItems.map((story, itemIdx) => (
                  <Link
                    key={`${colIdx}-${itemIdx}`}
                    to={ctaTo}
                    className="group relative block aspect-[4/3] rounded-lg overflow-hidden bg-black/40 border border-white/10 shadow-xl"
                  >
                    <img
                      src={story.img}
                      alt={story.title}
                      loading="lazy"
                      className="w-full h-full object-cover opacity-75 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 ease-sas"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <span className="absolute bottom-2.5 left-3 right-3 text-left font-bebas text-sm sm:text-base tracking-wide uppercase text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 truncate">
                      {story.title}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Radial Vignette Overlay for High-Contrast Centered Typography */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 pointer-events-none z-10 ${
          darkSurface
            ? 'bg-[radial-gradient(ellipse_at_center,rgba(5,32,81,0.86)_0%,rgba(5,32,81,0.45)_45%,rgba(3,19,51,0.72)_100%)]'
            : 'bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.82)_0%,rgba(0,0,0,0.38)_48%,rgba(0,0,0,0.72)_100%)]'
        }`}
      />

      {/* Centered Overlay Copy */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4 pointer-events-none">
        <span className="text-[11px] sm:text-xs font-extrabold tracking-[0.28em] uppercase text-[#faba28] mb-2 drop-shadow">
          {eyebrow}
        </span>

        <h3 className="font-bebas text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-white tracking-wider uppercase leading-[0.92] drop-shadow-[0_8px_32px_rgba(0,0,0,0.65)] max-w-4xl">
          {title}
        </h3>

        {ctaTo && (
          <Link
            to={ctaTo}
            className="pointer-events-auto mt-6 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/10 hover:bg-[#a22634] text-white border border-white/30 hover:border-[#a22634] backdrop-blur-md font-bebas text-base sm:text-lg tracking-wider uppercase transition-all duration-300 hover:scale-105 shadow-lg"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>
    </div>
  );
}

