import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { STUDENT_TESTIMONIALS } from '../data/rkpsData';
import { prefersReducedMotion } from '../lib/gsap';
import { playWithSound } from '../lib/playWithSound';

const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/**
 * One 9:16 reel. The active card plays (sound on by default) with its own controls;
 * side cards show the poster and become active when tapped.
 */
function VideoCard({ item, active, playing, muted, setMuted, volume = 1, time, shouldPlay, videoRef, onTogglePlay, onToggleMute, onEnded, onSelect, noun = 'student story' }) {
  const localRef = useRef(null);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (localRef.current) localRef.current.muted = muted;
  }, [muted]);

  useEffect(() => {
    if (localRef.current) localRef.current.volume = volume;
  }, [volume, item.video]);

  // Start the active reel from the top whenever it becomes active and is on screen; stop the others.
  useEffect(() => {
    const vid = localRef.current;
    if (!vid) return;
    if (active && shouldPlay) {
      playWithSound(vid, muted, setMuted);
    } else {
      vid.pause();
      if (!active) vid.currentTime = 0;
    }
  }, [active, shouldPlay, item.video]);

  const goFullscreen = (e) => {
    e.stopPropagation();
    const vid = localRef.current;
    if (!vid) return;
    if (vid.requestFullscreen) vid.requestFullscreen();
    else if (vid.webkitEnterFullscreen) vid.webkitEnterFullscreen(); // iPhone Safari
  };

  return (
    <div
      role={active ? undefined : 'button'}
      tabIndex={active ? undefined : 0}
      aria-label={active ? undefined : `Play ${noun} ${item.title || item.id}`}
      onClick={active ? onTogglePlay : onSelect}
      onKeyDown={(e) => {
        if (!active && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onSelect();
        }
      }}
      className="relative w-full aspect-[9/16] overflow-hidden rounded-2xl bg-black/40 border-4 border-white/10 shadow-2xl cursor-pointer select-none"
    >
      {active && (
        <div className="absolute top-0 inset-x-0 h-1 bg-white/20 z-20">
          <div
            className="h-full bg-[#faba28] transition-[width] duration-150"
            style={{ width: duration > 0 ? `${(time / duration) * 100}%` : '0%' }}
          />
        </div>
      )}

      <video
        ref={(el) => {
          localRef.current = el;
          videoRef?.(el);
        }}
        // No poster image (parent reviews): start at 0.1 s so the first frame shows as the preview.
        src={item.poster ? item.video : `${item.video}#t=0.1`}
        poster={item.poster}
        muted={muted}
        playsInline
        // Side cards only need their poster; don't pull the video over mobile data.
        preload={active || !item.poster ? 'metadata' : 'none'}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onEnded={active ? onEnded : undefined}
        className="w-full h-full object-cover"
      />

      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />

      {!active && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/30 pointer-events-none">
          <span className="w-14 h-14 rounded-full bg-[#a22634]/90 text-white flex items-center justify-center ring-8 ring-white/15">
            <Play className="w-6 h-6 translate-x-0.5" fill="currentColor" />
          </span>
        </div>
      )}

      {/* Video controls pinned to the bottom of the card. */}
      <div className="absolute bottom-0 inset-x-0 z-20 flex flex-col pointer-events-none">
      {/* Name plate (parent reviews): gold rule, role as a gold eyebrow, name in white. */}
      {item.title && (
        <div className="px-4 pb-1 text-left">
          <span className="block w-8 h-[2px] bg-[#faba28] mb-2" />
          {item.role && (
            <div className="text-[10px] font-semibold uppercase tracking-[0.18em] leading-snug text-[#faba28]">{item.role}</div>
          )}
          <div className="mt-1 font-bebas text-2xl text-white tracking-wide leading-none drop-shadow-md">{item.title}</div>
        </div>
      )}
      {active && (
        <div className="px-3 flex items-center justify-between text-white pointer-events-auto">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onTogglePlay();
              }}
              aria-label={playing ? 'Pause video' : 'Play video'}
              className="w-11 h-11 rounded-full flex items-center justify-center hover:text-[#faba28] cursor-pointer"
            >
              {playing ? <Pause className="w-5 h-5" fill="currentColor" /> : <Play className="w-5 h-5" fill="currentColor" />}
            </button>
            <span className="font-mono text-[11px] text-white/75 tabular-nums">
              {fmt(time)}
              {duration > 0 && ` / ${fmt(duration)}`}
            </span>
          </div>
          <div className="flex items-center">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleMute();
              }}
              data-video-mute
              aria-label={muted ? 'Unmute video' : 'Mute video'}
              className="w-11 h-11 rounded-full flex items-center justify-center hover:text-[#faba28] cursor-pointer"
            >
              {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5 text-[#faba28]" />}
            </button>
            <button
              type="button"
              onClick={goFullscreen}
              aria-label="Full screen"
              className="w-11 h-11 rounded-full flex items-center justify-center hover:text-[#faba28] cursor-pointer"
            >
              <Maximize className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      <div className="pb-2" />
      </div>
    </div>
  );
}

/**
 * "What's your story?" student video carousel: the centre reel plays, the neighbours peek in
 * on md+ and are tappable. Swipe on touch screens, arrows everywhere. Plays only while on screen.
 */
export default function StudentTestimonials({
  className = '',
  items = STUDENT_TESTIMONIALS,
  eyebrow = 'Real Stories',
  label = 'Student video stories',
  noun = 'student story',
  light = false, // light page background (parent reviews): darker eyebrow, arrows and dots
  volume = 1 // playback volume, 0–1
}) {
  const len = items.length;
  const [activeIndex, setActiveIndex] = useState(Math.min(1, len - 1));
  const [playing, setPlaying] = useState(false);
  // Sound on by default (falls back to muted until the first click/tap if the browser blocks it).
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [inView, setInView] = useState(false);

  const rootRef = useRef(null);
  const activeVideo = useRef(null);
  const touch = useRef(null);
  const swiped = useRef(false);

  const goNext = useCallback(() => setActiveIndex((i) => (i + 1) % len), [len]);
  const goPrev = useCallback(() => setActiveIndex((i) => (i - 1 + len) % len), [len]);

  // Only autoplay while the carousel is actually visible (saves data and battery on phones).
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Track play state and progress of whichever reel is active.
  useEffect(() => {
    const vid = activeVideo.current;
    setTime(0);
    if (!vid) return;
    const onTime = () => setTime(vid.currentTime);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    vid.addEventListener('timeupdate', onTime);
    vid.addEventListener('play', onPlay);
    vid.addEventListener('pause', onPause);
    setPlaying(!vid.paused);
    return () => {
      vid.removeEventListener('timeupdate', onTime);
      vid.removeEventListener('play', onPlay);
      vid.removeEventListener('pause', onPause);
    };
  }, [activeIndex]);

  if (!len) return null;

  const togglePlay = () => {
    const vid = activeVideo.current;
    if (!vid) return;
    if (vid.paused) vid.play().catch(() => {});
    else vid.pause();
  };

  const onTouchStart = (e) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
    swiped.current = false;
  };
  const onTouchEnd = (e) => {
    if (!touch.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touch.current.x;
    const dy = t.clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      swiped.current = true;
      (dx < 0 ? goNext : goPrev)();
    }
  };
  // The tap the browser fires after a swipe must not also pause/select a card.
  const onClickCapture = (e) => {
    if (swiped.current) {
      swiped.current = false;
      e.stopPropagation();
      e.preventDefault();
    }
  };

  const active = items[activeIndex];
  const prevIndex = (activeIndex - 1 + len) % len;
  const nextIndex = (activeIndex + 1) % len;
  const autoplay = inView && !prefersReducedMotion();

  const shared = { muted, setMuted, volume, noun, time: 0, playing: false, shouldPlay: false, onToggleMute: () => setMuted((m) => !m) };

  return (
    <div ref={rootRef} className={className} role="region" aria-roledescription="carousel" aria-label={label}>
      {eyebrow && (
        <p className={`text-[11px] font-extrabold tracking-[0.25em] uppercase ${light ? 'text-[#a22634]' : 'text-[#faba28]'}`}>{eyebrow}</p>
      )}

      <div
        className="mt-6 flex items-center justify-center gap-4 md:gap-6 touch-pan-y"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onClickCapture={onClickCapture}
      >
        {len > 1 && (
          <div className="hidden md:block w-44 lg:w-52 short:w-28 opacity-60 hover:opacity-90 transition-opacity duration-300">
            <VideoCard {...shared} item={items[prevIndex]} active={false} onSelect={goPrev} />
          </div>
        )}

        <div className="w-full max-w-[288px] sm:max-w-[320px] short:max-w-[190px] z-10">
          <VideoCard
            {...shared}
            item={active}
            active
            playing={playing}
            time={time}
            shouldPlay={autoplay}
            videoRef={(el) => (activeVideo.current = el)}
            onTogglePlay={togglePlay}
            onEnded={goNext}
          />
        </div>

        {len > 2 && (
          <div className="hidden md:block w-44 lg:w-52 short:w-28 opacity-60 hover:opacity-90 transition-opacity duration-300">
            <VideoCard {...shared} item={items[nextIndex]} active={false} onSelect={goNext} />
          </div>
        )}
      </div>

      {/* Quote (only when the student has given one) */}
      {active.quote && (
        <div key={activeIndex} className="animate-sas-slide-up max-w-xl mx-auto mt-8 px-4 text-center">
          <p className={`text-base md:text-lg italic leading-relaxed ${light ? 'text-slate-600' : 'text-white/80'}`}>"{active.quote}"</p>
        </div>
      )}

      {len > 1 && (
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={goPrev}
            aria-label={`Previous ${noun}`}
            className={`w-11 h-11 rounded-full hover:bg-[#a22634] hover:text-white border hover:border-[#a22634] ${
              light ? 'bg-white text-[#0b2a63] border-slate-300' : 'bg-white/10 text-white border-white/25'
            } flex items-center justify-center transition-all duration-300 cursor-pointer`}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            {items.map((t, i) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-label={`Show ${noun} ${t.title || t.id}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  i === activeIndex
                    ? `w-7 ${light ? 'bg-[#a22634]' : 'bg-[#faba28]'}`
                    : `w-2 ${light ? 'bg-slate-300 hover:bg-slate-400' : 'bg-white/35 hover:bg-white/60'}`
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={goNext}
            aria-label={`Next ${noun}`}
            className="w-11 h-11 rounded-full bg-[#a22634] hover:bg-[#7a1f2b] text-white flex items-center justify-center transition-all duration-300 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
