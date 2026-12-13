import React, { useState } from 'react';
import {
  Download, FileText, CalendarDays, BookOpen, Search, Eye, CreditCard, ArrowRight, X
} from 'lucide-react';
import { Link } from 'react-router-dom';
import feeStructurePdf from '@assets/SCAN_20261009_082427092.pdf';
import PageHero from '../components/ui/PageHero';

const curriculumDownloads = [
  {
    id: 'curr-3',
    title: 'Secondary (Class IX & X) CBSE Curriculum',
    grade: 'Class 9 & 10',
    subjects: 'English Language & Literature, Hindi Course A, Mathematics (Standard/Basic), Science, Social Science, IT',
    desc: 'Annual syllabus, internal assessment split, periodic tests and portfolio work.'
  },
  {
    id: 'curr-4',
    title: 'Middle Wing (Class VI to VIII) Academic Plan',
    grade: 'Class 6 – 8',
    subjects: 'English, Hindi, Sanskrit, Mathematics, Integrated Science, Social Science, Computer Science',
    desc: 'Competency-based learning modules aligned with CBSE guidelines.'
  },
  {
    id: 'curr-5',
    title: 'Primary Wing (Class I to V) Curriculum Guide',
    grade: 'Class 1 – 5',
    subjects: 'Foundational Literacy, Numeracy, EVS, General Awareness, Visual Arts, Music & Physical Fitness',
    desc: 'Activity-based curriculum focused on language, numeracy and creative expression.'
  },
  {
    id: 'curr-6',
    title: 'Foundational Stage (Nursery, LKG, UKG) Framework',
    grade: 'Nursery – UKG',
    subjects: 'Phonics, Sensory Discovery, Motor Development, Play Activities, Social Readiness',
    desc: 'Play-based early learning following early childhood education standards.'
  }
];

const datesheetDownloads = [
  {
    id: 'date-1',
    title: 'Board Examination Schedule (Class X)',
    category: 'CBSE Board',
    session: '2025–26',
    period: 'February – April 2026',
    timing: '10:30 AM – 1:30 PM'
  },
  {
    id: 'date-2',
    title: 'Annual Final Term Examinations (Class IX)',
    category: 'Internal',
    session: '2025–26',
    period: 'February – March 2026',
    timing: '9:00 AM – 12:15 PM'
  },
  {
    id: 'date-3',
    title: 'Periodic Test Schedule (Class I to VIII)',
    category: 'Periodic Test',
    session: '2025–26',
    period: 'Dec 2025 – Jan 2026',
    timing: '8:30 AM – 11:30 AM'
  },
  {
    id: 'date-5',
    title: 'Academic Calendar & Holidays List',
    category: 'Calendar',
    session: '2026–27',
    period: 'Full academic session',
    timing: 'Term breaks, PTMs & vacations'
  }
];

const TABS = [
  { id: 'all', label: 'All', icon: FileText },
  { id: 'fee', label: 'Fee Structure', icon: CreditCard },
  { id: 'curriculum', label: 'Curriculum', icon: BookOpen },
  { id: 'datesheet', label: 'Datesheets', icon: CalendarDays }
];

function SectionHeading({ icon: Icon, kicker, title, count }) {
  return (
    <div className="flex items-end justify-between gap-4 mb-5">
      <div>
        <div className="flex items-center gap-2 text-[#a22634] text-xs font-bold uppercase tracking-widest">
          <Icon className="w-4 h-4" />
          <span>{kicker}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b2a63] heading-serif mt-1">{title}</h2>
      </div>
      {count != null && (
        <span className="text-xs font-semibold text-slate-500 shrink-0">
          {count} {count === 1 ? 'document' : 'documents'}
        </span>
      )}
    </div>
  );
}

function RequestLink() {
  return (
    <Link
      to="/contact"
      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0b2a63] hover:text-[#a22634] transition-colors whitespace-nowrap group"
    >
      <span>Request a copy</span>
      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
    </Link>
  );
}

export default function DownloadsPage({ onOpenAdmission }) {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const q = searchQuery.trim().toLowerCase();
  const matches = (...fields) => !q || fields.some((f) => f.toLowerCase().includes(q));

  const filteredCurriculum = curriculumDownloads.filter((c) => matches(c.title, c.subjects, c.grade));
  const filteredDatesheets = datesheetDownloads.filter((d) => matches(d.title, d.category, d.period));
  const feeMatches = matches('fee structure fees tuition payment 2026–27');

  const show = (tab) => activeTab === 'all' || activeTab === tab;
  const showFee = show('fee') && feeMatches;
  const showCurriculum = show('curriculum') && filteredCurriculum.length > 0;
  const showDatesheets = show('datesheet') && filteredDatesheets.length > 0;
  const nothingFound = !showFee && !showCurriculum && !showDatesheets;

  const counts = {
    all: curriculumDownloads.length + datesheetDownloads.length + 1,
    fee: 1,
    curriculum: curriculumDownloads.length,
    datesheet: datesheetDownloads.length
  };

  return (
    <div className="bg-slate-50 text-slate-800 min-h-screen">
      <PageHero
        crumbs={[{ label: 'Academics' }, { label: 'Downloads' }]}
        kicker="Academic Guidelines & Schedules"
        title="Curriculum &"
        accent="Datesheets"
        subtitle="Fee structure, CBSE syllabi, examination schedules and the academic calendar for Radha Krishna Public School."
      />

      {/* Toolbar: category tabs + search */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-7 relative z-20">
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-2 flex flex-col md:flex-row md:items-center gap-2">
          <div role="tablist" aria-label="Document categories" className="flex gap-1 overflow-x-auto">
            {TABS.map(({ id, label, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(id)}
                  className={`flex items-center gap-2 h-10 px-4 rounded-xl text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    active ? 'bg-[#0b2a63] text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-[#0b2a63]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                  <span className={`text-[11px] font-bold ${active ? 'text-[#faba28]' : 'text-slate-400'}`}>
                    {counts[id]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative md:ml-auto md:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              placeholder="Search class, subject or exam"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-10 pr-9 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1d4fa8] focus:bg-white transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-slate-400 hover:text-[#0b2a63] hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        {/* Fee structure (featured, the one downloadable document) */}
        {showFee && (
          <section id="fee-structure" className="scroll-mt-28">
            <SectionHeading icon={CreditCard} kicker="Session 2026–27" title="Fee Structure" />
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-5">
              <div className="w-14 h-14 shrink-0 rounded-xl bg-[#a22634]/10 text-[#a22634] flex items-center justify-center">
                <FileText className="w-7 h-7" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-bold text-[#0b2a63] heading-serif">
                  Fee Structure 2026–27 (Nursery to Class X)
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Official fee schedule with payment timelines and admission charges.
                </p>
                <p className="text-xs text-slate-400 mt-2 font-medium">PDF · 526 KB · Scanned circular</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={feeStructurePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-4 rounded-xl border border-slate-200 text-[#0b2a63] text-sm font-bold hover:bg-slate-50 transition-colors flex items-center gap-2"
                >
                  <Eye className="w-4 h-4" />
                  <span>Preview</span>
                </a>
                <a
                  href={feeStructurePdf}
                  download="RKPS_Fee_Structure_2026-27.pdf"
                  className="h-11 px-5 rounded-xl bg-[#faba28] hover:brightness-95 text-[#0b2a63] text-sm font-extrabold transition-all flex items-center gap-2 shadow-sm"
                >
                  <Download className="w-4 h-4" />
                  <span>Download</span>
                </a>
              </div>
            </div>
          </section>
        )}

        {/* Curriculum */}
        {showCurriculum && (
          <section id="curriculum" className="scroll-mt-28">
            <SectionHeading
              icon={BookOpen}
              kicker="CBSE · Session 2026–27"
              title="Curriculum & Syllabi"
              count={filteredCurriculum.length}
            />
            <ul className="bg-white rounded-2xl border border-slate-200 shadow-sm divide-y divide-slate-100 overflow-hidden">
              {filteredCurriculum.map((item) => (
                <li key={item.id} className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start gap-4 hover:bg-slate-50/60 transition-colors">
                  <span className="sm:w-32 shrink-0 text-xs font-bold uppercase tracking-wider text-[#0b2a63] sm:pt-1">
                    {item.grade}
                  </span>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-bold text-[#0b2a63]">{item.title}</h3>
                    <p className="text-sm text-slate-600 mt-1">{item.desc}</p>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                      <span className="font-semibold text-slate-700">Subjects:</span> {item.subjects}
                    </p>
                  </div>
                  <div className="shrink-0 sm:pt-1">
                    <RequestLink />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Datesheets */}
        {showDatesheets && (
          <section id="datesheet" className="scroll-mt-28">
            <SectionHeading
              icon={CalendarDays}
              kicker="Examination Schedules"
              title="Datesheets & Calendar"
              count={filteredDatesheets.length}
            />
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              {/* Column headers (desktop) */}
              <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3 bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <span className="col-span-5">Schedule</span>
                <span className="col-span-3">Period</span>
                <span className="col-span-2">Timing</span>
                <span className="col-span-2 text-right">Copy</span>
              </div>
              <ul className="divide-y divide-slate-100">
                {filteredDatesheets.map((item) => (
                  <li
                    key={item.id}
                    className="px-5 sm:px-6 py-4 grid grid-cols-1 md:grid-cols-12 gap-1.5 md:gap-4 md:items-center hover:bg-slate-50/60 transition-colors"
                  >
                    <div className="md:col-span-5">
                      <h3 className="text-sm sm:text-base font-bold text-[#0b2a63]">{item.title}</h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {item.category} · Session {item.session}
                      </p>
                    </div>
                    <span className="md:col-span-3 text-sm text-slate-700">{item.period}</span>
                    <span className="md:col-span-2 text-sm text-slate-500">{item.timing}</span>
                    <div className="md:col-span-2 md:text-right pt-1 md:pt-0">
                      <RequestLink />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {nothingFound && (
          <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-slate-300">
            <Search className="w-8 h-8 mx-auto text-slate-300" />
            <p className="mt-3 text-sm font-semibold text-slate-700">No documents match “{searchQuery}”.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveTab('all');
              }}
              className="mt-3 text-sm font-bold text-[#a22634] hover:underline cursor-pointer"
            >
              Clear search
            </button>
          </div>
        )}
      </div>

      {/* Helpline callout */}
      <section className="py-14 bg-[#0b2a63] text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-black heading-serif mb-3">
            Questions About Syllabi or Datesheets?
          </h2>
          <p className="text-sm text-slate-200 max-w-xl mx-auto mb-6">
            Our academic coordinators and examination desk are available during school hours (8:00 AM – 3:00 PM).
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/contact"
              className="font-bebas px-6 py-2.5 rounded-full bg-[#faba28] text-[#0b2a63] text-lg uppercase tracking-wider transition-all shadow-lg hover:scale-105 cursor-pointer"
            >
              Contact Examination Desk
            </Link>
            <button
              onClick={onOpenAdmission}
              className="font-bebas px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-lg uppercase tracking-wider transition-all cursor-pointer"
            >
              Apply for Admission 2026–27
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
