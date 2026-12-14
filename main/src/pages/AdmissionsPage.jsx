import React, { useState } from 'react';
import { ArrowRight, Download, Minus, Phone, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHero from '../components/ui/PageHero';
import AdmissionApplicationForm from '../components/AdmissionApplicationForm';
import admHeroImg from '@assets/photos/students-smiling.webp';

const steps = [
  {
    title: 'Registration',
    desc: 'Fill in the online registration form, or collect the 2027–28 prospectus from the school admissions desk.'
  },
  {
    title: 'Interaction & Assessment',
    desc: 'A friendly interaction for Nursery to UKG, and a simple assessment for Classes I to X.'
  },
  {
    title: 'Document Verification',
    desc: 'Submit the birth certificate, previous report cards, transfer certificate and photographs for checking.'
  },
  {
    title: 'Confirmation',
    desc: 'Receive the admission letter and pay the fee to confirm your child’s seat for session 2027–28.'
  }
];

const eligibility = [
  { grade: 'Nursery', age: '3 to 4 years', cutoff: 'As on 31st March 2027' },
  { grade: 'LKG / UKG', age: '4 to 5 years', cutoff: 'As on 31st March 2027' },
  { grade: 'Class I', age: '5 to 6 years', cutoff: 'As on 31st March 2027' },
  { grade: 'Classes II – X', age: 'As per previous class TC & CBSE norms', cutoff: 'Merit in entrance assessment' }
];

// Monthly composite tuition fee, from the 2027–28 fee structure (fee-structure.pdf).
const tuition = [
  { label: 'Nursery – UKG', fee: '₹3,450' },
  { label: 'Class I – V', fee: '₹3,750' },
  { label: 'Class VI – VIII', fee: '₹4,000' },
  { label: 'Class IX', fee: '₹4,700' },
  { label: 'Class X', fee: '₹5,500' }
];

const documents = [
  'Original birth certificate issued by the Municipal Corporation (Nursery to Class I)',
  'Transfer Certificate (TC) countersigned by the education authority (Class II onwards)',
  'Previous year’s final report card / mark sheet from a recognised school',
  '4 passport-size photographs of the student and 2 of each parent / guardian',
  'Aadhaar card copies of the child and parents',
  'Category certificate (SC / ST / OBC), if applicable'
];

const faqs = [
  {
    q: 'What is the admission procedure for mid-session transfers?',
    a: 'Mid-session admission depends on seats being available in that class. Parents must provide the previous school TC countersigned by the education department and the last term report card.'
  },
  {
    q: 'Is school transport available?',
    a: 'Yes. Transport fees depend on the route (₹2,100 – ₹2,800 per month); see the fee structure for the areas covered. If you need it, choose “Yes” under School Transport in the application form.'
  },
  {
    q: 'Which classes does RKPS offer?',
    a: 'RKPS offers Nursery, LKG and UKG, followed by Classes I to X under the CBSE curriculum. Classes XI and XII are not offered.'
  },
  {
    q: 'Is there any fee concession?',
    a: 'Yes. A 5% discount applies when the whole year’s fee is paid at once, and a 50% tuition concession applies to the third (youngest) sibling. Students with excellent results or achievements in sports or Olympiads may also receive a concession.'
  }
];

/** Left-aligned section heading: small crimson label, large Bebas title, hairline rule underneath. */
function SectionHead({ label, title, light = false, aside }) {
  return (
    <div className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 mb-8 sm:mb-10 border-b ${light ? 'border-white/20' : 'border-slate-300'}`}>
      <div>
        <p className={`text-[11px] font-bold uppercase tracking-[0.22em] ${light ? 'text-[#faba28]' : 'text-[#a22634]'}`}>{label}</p>
        <h2 className={`font-bebas text-4xl sm:text-5xl tracking-wide leading-none mt-2 ${light ? 'text-white' : 'text-[#0b2a63]'}`}>{title}</h2>
      </div>
      {aside}
    </div>
  );
}

export default function AdmissionsPage() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="bg-[#f8f9fa] text-slate-800 min-h-screen">
      <PageHero
        crumbs={[{ label: 'Admissions' }, { label: 'Process & Guidelines' }]}
        kicker="Academic Session 2027–28 • Admissions Open"
        title="Admissions"
        accent="2027–28"
        subtitle="Admissions are open from Nursery to Class X. Here is everything you need: the process, age criteria, fees and documents."
        image={admHeroImg}
      >
        <div className="flex flex-wrap items-center gap-3">
          <a href="#apply-online" className="btn-sas">
            Apply Online Now <ArrowRight className="w-4 h-4" />
          </a>
          <Link to="/contact" className="btn-sas-ghost">Schedule a Campus Visit</Link>
        </div>
      </PageHero>

      {/* 1. Process: four columns split by hairlines, large numerals, no cards */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHead label="How to Apply" title="Four Steps to Admission" />
        {/* Each step hangs off a thin left rule, like a printed prospectus. */}
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-8">
          {steps.map((st, i) => (
            <li
              key={st.title}
              className="pl-5 sm:pl-6 border-l-2 border-slate-200 hover:border-[#a22634] transition-colors duration-300"
            >
              <span className="font-bebas text-6xl leading-none text-[#a22634]">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 font-bebas text-2xl tracking-wide text-[#0b2a63] leading-tight">{st.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-xs">{st.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 2. Age criteria + fees. The home page's stage buttons land on #eligibility. */}
      <section id="eligibility" className="scroll-mt-28 py-16 sm:py-24 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHead label="Eligibility" title="Age Criteria" />
            <table className="w-full text-left">
              <thead>
                <tr className="text-[11px] uppercase tracking-[0.16em] text-slate-500">
                  <th className="pb-3 font-bold">Class</th>
                  <th className="pb-3 font-bold">Age</th>
                  <th className="pb-3 font-bold hidden sm:table-cell">Cut-off</th>
                </tr>
              </thead>
              <tbody>
                {eligibility.map((row) => (
                  <tr key={row.grade} className="border-t border-slate-200 align-top">
                    <td className="py-4 pr-4 font-bold text-[#0b2a63] whitespace-nowrap">{row.grade}</td>
                    <td className="py-4 pr-4 text-sm text-slate-800">
                      {row.age}
                      <span className="block sm:hidden mt-1 text-xs text-slate-500">{row.cutoff}</span>
                    </td>
                    <td className="py-4 text-sm text-slate-500 hidden sm:table-cell">{row.cutoff}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="lg:col-span-5">
            <SectionHead label="Fees 2027–28" title="Monthly Tuition" />
            <dl>
              {tuition.map((t) => (
                <div key={t.label} className="flex items-baseline justify-between gap-4 py-3.5 border-t border-slate-200 first:border-t-0">
                  <dt className="text-sm text-slate-700">{t.label}</dt>
                  <dd className="font-bebas text-2xl tracking-wide text-[#0b2a63] tabular-nums">{t.fee}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 pt-5 border-t border-slate-300 text-sm text-slate-600 leading-relaxed">
              Plus one-time registration (₹1,000) and admission charges. 5% off when the whole year is paid at once.
            </p>
            <a
              href="/fee-structure.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#a22634] hover:text-[#0b2a63] underline underline-offset-4 decoration-[#a22634]/30 hover:decoration-[#0b2a63] transition-colors"
            >
              <Download className="w-4 h-4" /> Full fee structure (PDF)
            </a>
          </div>
        </div>
      </section>

      {/* 3. Documents: plain numbered checklist on navy */}
      <section className="bg-[#071f4c] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <SectionHead
            light
            label="Keep These Ready"
            title="Documents Required"
            aside={<p className="text-sm text-white/70 max-w-sm sm:text-right">Bring self-attested photocopies along with the originals for verification.</p>}
          />
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-14">
            {documents.map((doc, i) => (
              <li key={doc} className="flex gap-5 py-4 border-b border-white/15">
                <span className="font-bebas text-xl text-[#faba28] leading-6 w-6 shrink-0">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-sm sm:text-[15px] text-white/90 leading-6">{doc}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. Online application form, modelled on the school's printed form (parts A–G) */}
      <section id="apply-online" className="scroll-mt-24 py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHead
          label="Session 2027–28 • Nursery to Class X"
          title="Online Application Form"
          aside={<p className="text-sm text-slate-500 max-w-sm sm:text-right">Fields marked <span className="text-[#a22634] font-bold">*</span> are required. It takes about five minutes.</p>}
        />
        <AdmissionApplicationForm />
      </section>

      {/* 5. FAQ: hairline list, plus / minus */}
      <section className="py-16 sm:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHead label="Questions" title="Frequently Asked" />
        <div className="border-b border-slate-300">
          {faqs.map((faq, i) => {
            const open = openFaq === i;
            return (
              <div key={faq.q} className="border-t border-slate-300 first:border-t-0">
                <button
                  onClick={() => setOpenFaq(open ? null : i)}
                  aria-expanded={open}
                  className="w-full text-left py-5 flex items-start justify-between gap-6 cursor-pointer group"
                >
                  <span className={`text-base sm:text-lg font-semibold transition-colors ${open ? 'text-[#a22634]' : 'text-[#0b2a63] group-hover:text-[#a22634]'}`}>
                    {faq.q}
                  </span>
                  {open ? (
                    <Minus className="w-5 h-5 shrink-0 mt-1 text-[#a22634]" />
                  ) : (
                    <Plus className="w-5 h-5 shrink-0 mt-1 text-slate-400 group-hover:text-[#a22634]" />
                  )}
                </button>
                {open && <p className="pb-6 -mt-1 text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">{faq.a}</p>}
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. Closing call to action */}
      <section className="border-t-4 border-[#a22634] bg-[#0b2a63] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <h2 className="font-bebas text-4xl sm:text-5xl tracking-wide leading-none">
              Ready to join <span className="text-[#faba28]">RKPS?</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/75 max-w-xl">
              Fill in the form above, or call the admissions desk and we’ll guide you through every step.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="#apply-online"
              className="inline-flex items-center gap-2 h-12 px-7 bg-[#faba28] hover:bg-white text-[#0b2a63] font-bebas text-xl tracking-wider transition-colors"
            >
              Apply Now <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="tel:9810624925"
              className="inline-flex items-center gap-2 h-12 px-6 border border-white/40 hover:border-white font-bebas text-xl tracking-wider transition-colors"
            >
              <Phone className="w-4 h-4" /> 98106 24925
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
