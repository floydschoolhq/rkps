import React from 'react';
import { Quote, CheckCircle2, Mail, ArrowRight, ChevronRight, Award, ShieldCheck, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import principalImg from '@assets/photos/principal-rupa-tyagi.webp';
import PageHero from '../components/ui/PageHero';

export default function PrincipalsDeskPage({ onOpenAdmission }) {
  return (
    <div className="bg-slate-100/70 text-slate-800 min-h-screen">
      
      {/* 1. Page header (shared homepage-style hero) */}
      <PageHero
        crumbs={[{ label: 'Leadership' }, { label: "Principal's Desk" }]}
        kicker="Office of the Principal"
        title="From the"
        accent="Principal's Desk"
        subtitle="A message from our Principal on how we teach, guide, and care for every child at RKPS."
        image={principalImg}
      />

      {/* 2. Main Address Showcase */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left: Principal Card & Credentials Dossier */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#0b2a63]" />

              <div className="relative rounded-2xl overflow-hidden aspect-square bg-[#0b2a63] mb-6 shadow-md border border-slate-200/80">
                <img
                  src={principalImg}
                  alt="Dr. Rupa Rani Tyagi"
                  className="w-full h-full object-cover object-[50%_70%]"
                />
              </div>

              <div className="text-center space-y-1">
                <span className="text-[11px] font-bold text-[#a22634] uppercase tracking-widest block mb-1">
                  Academic Head
                </span>
                <h2 className="text-2xl font-black text-[#0b2a63] heading-serif">
                  Dr. Rupa Rani Tyagi
                </h2>
                <p className="text-xs font-semibold text-slate-600">
                  Principal, Radha Krishna Public School
                </p>
                <p className="text-xs text-slate-500 font-medium pt-1">
                  M.A., B.Ed., Ph.D. (English) • 22+ Years of Teaching Experience
                </p>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-100 space-y-3 text-xs text-slate-700 font-medium">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#a22634] shrink-0" />
                  <span>Leads CBSE teaching and assessment at RKPS</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#a22634] shrink-0" />
                  <span>Encourages hands-on, activity-based learning</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#a22634] shrink-0" />
                  <span>Guides students and parents one-to-one</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-100">
                <Link
                  to="/contact"
                  className="font-bebas w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#0b2a63] hover:bg-[#a22634] text-white text-base sm:text-lg uppercase tracking-wider transition-all shadow-md text-center"
                >
                  <Mail className="w-4 h-4 text-[#faba28]" />
                  <span>Meet the Principal</span>
                </Link>
              </div>
            </div>

            {/* Quote Callout (Ivory Stationery Card) */}
            <div className="bg-[#f8f9fa] rounded-2xl p-6 border border-[#a22634]/80 shadow-xs relative">
              <Quote className="w-8 h-8 text-[#a22634]/30 absolute top-4 right-4" />
              <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed italic relative z-10">
                “Every child who comes to RKPS has something special. Our job is to help them find it and grow into confident, caring people.”
              </p>
            </div>
          </div>

          {/* Right: Full Principal's Letter (Editorial Stationery) */}
          <div className="lg:col-span-7 bg-[#f8f9fa] rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-xl space-y-6 relative overflow-hidden">
            {/* Subtle Watermark Seal */}
            <div className="absolute right-6 bottom-6 w-64 h-64 opacity-[0.03] pointer-events-none select-none">
              <img src="/photo/logo.jpg" alt="Watermark" className="w-full h-full object-contain grayscale" />
            </div>

            {/* Letterhead Header */}
            <div className="border-b border-slate-200 pb-5">
              <div className="flex items-center justify-between gap-4 mb-2">
                <div className="flex items-center gap-3">
                  <img src="/photo/logo.jpg" alt="RKPS" className="w-10 h-10 rounded-full object-contain border border-slate-300" />
                  <div>
                    <h3 className="text-xs font-black tracking-wider text-[#0b2a63] uppercase">Radha Krishna Public School</h3>
                    <p className="text-[10px] text-slate-500 font-medium">Affiliated to CBSE, New Delhi • Affiliation No. 2132212 / 2130572</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest bg-white px-2.5 py-1 rounded border border-slate-200">
                  PRINCIPAL'S MESSAGE
                </span>
              </div>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b2a63] heading-serif">
                Dear Parents and Students,
              </h2>
            </div>

            <div className="w-12 h-0.5 bg-[#a22634]" />

            <div className="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed font-normal">
              <p>
                I am happy to welcome you to Radha Krishna Public School. The world is changing fast, but the purpose of a good education stays the same: to help every child discover their strengths and use them well.
              </p>
              <p>
                At RKPS, we want children to understand, not just memorise. Our CBSE teaching builds clear thinking, good English and Hindi, an interest in science, and teamwork. Students are encouraged to ask questions, and mistakes are treated as part of learning.
              </p>
              <p>
                We also care about how our students feel and behave. We want them to do well in their board exams and Olympiads, and also to be kind, honest, and able to handle difficulties calmly.
              </p>
              <p>
                To our parents: thank you for trusting us with your children. School and home work best together, and our doors are always open. To our students: dream big, work hard, and keep asking questions.
              </p>
            </div>

            {/* Signature Block */}
            <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-base font-bold text-[#0b2a63] heading-serif">
                  Dr. Rupa Rani Tyagi
                </p>
                <p className="text-xs text-slate-500 font-medium">
                  Principal, Radha Krishna Public School, Ghaziabad
                </p>
                <p className="text-xs text-slate-500 font-medium">
                  M.A., B.Ed., Ph.D. (English)
                </p>
              </div>

              <button
                onClick={onOpenAdmission}
                className="font-bebas inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0b2a63] hover:bg-[#faba28] hover:text-[#0b2a63] text-white text-base sm:text-lg uppercase tracking-wider transition-all shadow-md cursor-pointer"
              >
                <span>Apply for Admission</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}

