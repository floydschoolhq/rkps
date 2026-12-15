import React from 'react';
import { Download, FileText, Eye, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHero from '../components/ui/PageHero';

function SectionHeading({ icon: Icon, kicker, title }) {
  return (
    <div className="mb-5">
      <div className="flex items-center gap-2 text-[#a22634] text-xs font-bold uppercase tracking-widest">
        <Icon className="w-4 h-4" />
        <span>{kicker}</span>
      </div>
      <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b2a63] heading-serif mt-1">{title}</h2>
    </div>
  );
}

export default function DownloadsPage({ onOpenAdmission }) {
  return (
    <div className="bg-slate-50 text-slate-800 min-h-screen">
      <PageHero
        crumbs={[{ label: 'Academics' }, { label: 'Downloads' }]}
        kicker="Academic Guidelines"
        title="Fee"
        accent="Structure"
        subtitle="Fee structure for Radha Krishna Public School."
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        {/* Fee structure (the one downloadable document) */}
        <section id="fee-structure" className="scroll-mt-28">
          <SectionHeading icon={CreditCard} kicker="Session 2027–28" title="Fee Structure" />
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="w-14 h-14 shrink-0 rounded-xl bg-[#a22634]/10 text-[#a22634] flex items-center justify-center">
              <FileText className="w-7 h-7" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-bold text-[#0b2a63] heading-serif">
                Fee Structure 2027–28 (Nursery to Class X)
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                New admission, existing student and transport fees, with payment rules.
              </p>
              <p className="text-xs text-slate-400 mt-2 font-medium">PDF · 75 KB · 1 page</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href="/fee-structure.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 px-4 rounded-xl border border-slate-200 text-[#0b2a63] text-sm font-bold hover:bg-slate-50 transition-colors flex items-center gap-2"
              >
                <Eye className="w-4 h-4" />
                <span>Preview</span>
              </a>
              <a
                href="/fee-structure.pdf"
                download="RKPS_Fee_Structure_2027-28.pdf"
                className="h-11 px-5 rounded-xl bg-[#faba28] hover:brightness-95 text-[#0b2a63] text-sm font-extrabold transition-all flex items-center gap-2 shadow-sm"
              >
                <Download className="w-4 h-4" />
                <span>Download</span>
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* Helpline callout */}
      <section className="py-14 bg-[#0b2a63] text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-black heading-serif mb-3">
            Questions About Fees?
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
              Apply for Admission 2027–28
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
