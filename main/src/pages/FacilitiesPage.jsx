import React, { useState } from 'react';
import { 
  Building2, BookOpen, Trophy, Cpu, Music, ShieldCheck, CheckCircle2, 
  ArrowRight, ArrowUpRight, X, Compass, ChevronRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

import exteriorImg from '@assets/Radha Krishna Public School Exterior.webp';
import slide5Img from '@assets/slides/5.webp';
import libraryImg from '@assets/photos/library.webp';
import classroomImg from '@assets/photos/classroom-senior.webp';
import smartClassImg from '@assets/photos/smart-classroom.webp';
import sportsImg from '@assets/photos/sports-exercise.webp';
import PageHero from '../components/ui/PageHero';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';

const facilityBentoItems = [
  {
    id: 'campus',
    title: 'Main Campus',
    subtitle: 'A green, secure campus with smart classrooms and safe spaces for young learners.',
    tag: 'Main Campus',
    category: 'academic',
    tagColor: 'bg-[#faba28] text-[#0b2a63] font-black',
    image: exteriorImg,
    span: 'lg:col-span-2 lg:row-span-2 min-h-[380px] sm:min-h-[440px] lg:min-h-[500px]',
    icon: Building2,
    badgeFeatures: ['Green Campus', 'Estd. 2004', 'CCTV Secured'],
    details: 'Our main campus in Ghaziabad has classroom blocks, sports grounds, smart classrooms, and labs for students from Nursery to Class X.'
  },
  {
    id: 'library',
    anchorId: 'library',
    title: 'Library',
    subtitle: '20,000+ books, computers with internet, and a quiet reading area.',
    tag: 'Library',
    category: 'library',
    tagColor: 'bg-[#0b2a63] text-white font-bold',
    image: libraryImg,
    span: 'lg:col-span-1 min-h-[230px] sm:min-h-[240px]',
    icon: BookOpen,
    badgeFeatures: ['20,000+ Books', 'Reading Area'],
    details: 'Over 20,000 books, magazines, and reference materials, with computers and internet access for project work and reading.'
  },
  {
    id: 'senior-wing',
    anchorId: 'classrooms',
    title: 'Secondary Wing (Classes IX–X)',
    subtitle: 'Smart classrooms, board exam guidance, and science labs for Classes IX and X.',
    tag: 'Academics',
    category: 'academic',
    tagColor: 'bg-[#a22634] text-white font-bold',
    image: classroomImg,
    span: 'lg:col-span-1 min-h-[230px] sm:min-h-[240px]',
    icon: ShieldCheck,
    isFeatured: true, // Signature amber border from reference design
    badgeFeatures: ['Smart Classrooms', 'Board Exam Prep', 'Experienced Teachers'],
    details: 'Smart classrooms for Classes IX and X with focused CBSE board preparation, regular revision tests, and subject mentoring by experienced faculty.'
  },
  {
    id: 'stem-lab',
    anchorId: 'labs',
    title: 'Robotics & STEM Lab',
    subtitle: 'Robotics kits, coding computers, and hands-on electronics projects.',
    tag: 'STEM',
    category: 'stem',
    tagColor: 'bg-[#0b2a63] text-white font-bold',
    image: smartClassImg,
    span: 'lg:col-span-1 min-h-[240px] sm:min-h-[260px]',
    icon: Cpu,
    badgeFeatures: ['Atal Tinkering Lab', 'Robotics Kits', 'Coding'],
    details: 'A hands-on lab where students build and program projects using Arduino and other electronics kits.'
  },
  {
    id: 'sports',
    anchorId: 'ground',
    title: 'Sports Grounds',
    subtitle: 'Cricket, badminton, basketball, and athletics, with trained sports coaches.',
    tag: 'Sports',
    category: 'sports',
    tagColor: 'bg-[#a22634] text-white font-bold',
    image: sportsImg,
    span: 'lg:col-span-1 min-h-[240px] sm:min-h-[260px]',
    icon: Trophy,
    badgeFeatures: ['Cricket', 'Basketball', 'Trained Coaches'],
    details: 'Cricket practice nets, a basketball court, badminton courts, and track and field training under trained physical education teachers.'
  },
  {
    id: 'arts',
    title: 'Auditorium',
    subtitle: 'A hall for assemblies, plays, and annual functions.',
    tag: 'Performing Arts',
    category: 'arts',
    tagColor: 'bg-[#faba28] text-[#071f4c] font-bold',
    image: slide5Img,
    span: 'lg:col-span-1 min-h-[240px] sm:min-h-[260px]',
    icon: Music,
    badgeFeatures: ['Large Stage', 'Sound System', 'Annual Functions'],
    details: 'A large hall with a stage and sound system, used for plays, classical dance, music performances, and school events.'
  }
];

export default function FacilitiesPage({ onOpenAdmission, onOpenVirtualTour }) {
  const [selectedFacility, setSelectedFacility] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  useBodyScrollLock(!!selectedFacility);

  const filteredItems = activeCategory === 'all' 
    ? facilityBentoItems 
    : facilityBentoItems.filter(item => item.category === activeCategory);

  return (
    <div className="bg-[#f8f9fa] text-slate-800 min-h-screen relative overflow-hidden">
      
      {/* 1. Header Section (Clean Institutional Architecture - No Pill) */}
      <PageHero
        crumbs={[{ label: 'Campus' }, { label: 'Facilities' }]}
        kicker="Campus & Infrastructure"
        title="Campus &"
        accent="Facilities"
        subtitle="Take a look at our classrooms, labs, library, sports grounds, and auditorium."
        image={exteriorImg}
      >
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {['Green Campus', 'Smart Classrooms', 'Sports Grounds'].map((b) => (
            <span key={b} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold uppercase tracking-wider text-white">
              <span className="w-1.5 h-1.5 rotate-45 bg-[#faba28]" />
              {b}
            </span>
          ))}
        </div>
      </PageHero>

      {/* Category filter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 relative z-10">
        {/* Category Filter Chips */}
        <div className="flex flex-wrap items-center gap-2 pt-6">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-[#0b2a63] text-white shadow-md'
                : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 shadow-xs'
            }`}
          >
            All Facilities ({facilityBentoItems.length})
          </button>
          <button
            onClick={() => setActiveCategory('academic')}
            className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              activeCategory === 'academic'
                ? 'bg-[#0b2a63] text-white shadow-md'
                : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 shadow-xs'
            }`}
          >
            Academic Wings
          </button>
          <button
            onClick={() => setActiveCategory('stem')}
            className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              activeCategory === 'stem'
                ? 'bg-[#0b2a63] text-white shadow-md'
                : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 shadow-xs'
            }`}
          >
            STEM &amp; Robotics
          </button>
          <button
            onClick={() => setActiveCategory('sports')}
            className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              activeCategory === 'sports'
                ? 'bg-[#0b2a63] text-white shadow-md'
                : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 shadow-xs'
            }`}
          >
            Sports &amp; Athletics
          </button>
          <button
            onClick={() => setActiveCategory('library')}
            className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              activeCategory === 'library'
                ? 'bg-[#0b2a63] text-white shadow-md'
                : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 shadow-xs'
            }`}
          >
            Central Library
          </button>
          <button
            onClick={() => setActiveCategory('arts')}
            className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              activeCategory === 'arts'
                ? 'bg-[#0b2a63] text-white shadow-md'
                : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 shadow-xs'
            }`}
          >
            Auditorium
          </button>
        </div>
      </section>

      {/* 2. Facilities Bento Grid (Matching Homepage Layout) */}
      <section className="pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredItems.map((item) => {
            return (
              <div
                key={item.id}
                id={item.anchorId || item.id}
                onClick={() => setSelectedFacility(item)}
                className={`group relative rounded-3xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 border ${
                  item.isFeatured ? 'border-[#faba28] ring-2 ring-[#faba28]/50' : 'border-slate-200/80 hover:border-slate-400'
                } ${item.span}`}
              >
                {/* Background Image */}
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                
                {/* Contrast Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#071f4c] via-[#071f4c]/40 to-transparent opacity-90 group-hover:opacity-85 transition-opacity" />

                {/* Top Badge Strip */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                  <span className={`text-[10px] sm:text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm ${item.tagColor}`}>
                    {item.tag}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-white flex items-center justify-center group-hover:rotate-45 group-hover:bg-[#faba28] group-hover:text-[#0b2a63] transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Bottom Content Card */}
                <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white z-10">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="w-1.5 h-4 bg-[#faba28] rounded-full" />
                    <h3 className="text-lg sm:text-xl font-bold heading-serif text-white group-hover:text-[#faba28] transition-colors">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-300 line-clamp-2 font-normal leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── Architectural Section Divider Line & Badge ─── */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-16 relative z-10">
        <div className="relative flex items-center justify-center">
          <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-[#faba28]/80 to-transparent shadow-xs" />
          <div className="absolute px-5 py-2 rounded-full bg-white/95 backdrop-blur-md border border-slate-200 shadow-sm flex items-center gap-2.5 text-xs font-black uppercase tracking-wider text-slate-800 select-none">
            <span className="w-2.5 h-2.5 rounded-full bg-[#faba28] shadow-[0_0_8px_#faba28] animate-pulse" />
            <span className="text-[#0b2a63] font-black">CAMPUS VISITS &amp; TOURS</span>
            <span className="text-slate-300 font-light">|</span>
            <span className="text-[#a22634] font-black flex items-center gap-1.5">
              <span>EXPLORE TODAY</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </div>

      {/* 3. Campus Walkthrough CTA Banner */}
      <section className="pb-16 sm:pb-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-r from-[#071f4c] via-[#0b2a63] to-[#071f4c] text-white p-8 sm:p-12 lg:p-14 text-center relative overflow-hidden shadow-2xl border-t-2 border-t-[#faba28]/70 border-x border-b border-[#0b2a63]/40">
            
            <span className="inline-block text-xs uppercase font-black tracking-widest text-[#faba28] mb-2">
              VISIT RADHA KRISHNA PUBLIC SCHOOL • ESTD. 2004
            </span>

            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black heading-serif mb-4 text-white">
              Visit Our Campus
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto mb-8 font-normal leading-relaxed">
              Book a guided tour with our admissions team to see our classrooms, labs, and sports grounds.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={onOpenAdmission}
                className="font-bebas px-8 py-3.5 rounded-full bg-[#faba28] hover:bg-[#faba28] text-[#0b2a63] text-base sm:text-lg uppercase tracking-wider transition-all shadow-[0_4px_20px_rgba(245,158,11,0.4)] hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-2"
              >
                <span>Apply for Admission 2026–27</span>
                <ArrowRight className="w-4 h-4 text-[#0b2a63]" />
              </button>

              <Link
                to="/contact"
                className="font-bebas px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-base sm:text-lg uppercase tracking-wider transition-all cursor-pointer"
              >
                Schedule Guided Tour
              </Link>

              {onOpenVirtualTour && (
                <button
                  onClick={onOpenVirtualTour}
                  className="font-bebas px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-base sm:text-lg uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Compass className="w-4 h-4 text-[#faba28]" />
                  <span>360° Virtual Tour</span>
                </button>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* Interactive Facility Detail Lightbox Modal */}
      {selectedFacility && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071f4c]/80 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelectedFacility(null)}
        >
          <div 
            className="modal-panel relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 text-[#0b2a63]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Image */}
            <div className="relative h-48 sm:h-72 w-full bg-[#071f4c]">
              <img 
                src={selectedFacility.image} 
                alt={selectedFacility.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071f4c] via-[#071f4c]/30 to-transparent" />
              
              <button 
                onClick={() => setSelectedFacility(null)}
                className="absolute top-3 right-3 w-11 h-11 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center backdrop-blur-md transition-transform hover:scale-110 active:scale-90 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-5 left-6 right-6 text-white">
                <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-2 shadow-sm ${selectedFacility.tagColor}`}>
                  {selectedFacility.tag}
                </span>
                <h3 className="text-xl sm:text-2xl font-black heading-serif text-white">
                  {selectedFacility.title}
                </h3>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-5 bg-slate-50/50">
              <div>
                <h4 className="text-xs font-bold text-[#a22634] uppercase tracking-widest mb-1.5">
                  Facility Overview
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed font-medium">
                  {selectedFacility.details}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2.5">
                  Key Infrastructure Highlights
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedFacility.badgeFeatures.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-slate-200/80 shadow-xs text-xs font-semibold text-slate-800">
                      <CheckCircle2 className="w-4 h-4 text-[#a22634] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                <span className="text-xs text-slate-500 font-medium">
                  Campus tours available Monday to Saturday.
                </span>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    onClick={() => setSelectedFacility(null)}
                    className="font-bebas w-full sm:w-auto px-5 py-2.5 rounded-full border border-slate-300 text-slate-700 hover:bg-slate-100 text-base sm:text-lg uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      setSelectedFacility(null);
                      if (onOpenAdmission) onOpenAdmission();
                    }}
                    className="font-bebas w-full sm:w-auto px-5 py-2.5 rounded-full bg-[#0b2a63] hover:bg-[#faba28] hover:text-[#0b2a63] text-white text-base sm:text-lg uppercase tracking-wider text-center transition-all shadow-md cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>Schedule Campus Visit</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
