import React, { useState } from 'react';
import { ArrowRight, Download, Minus, Phone, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHero from '../components/ui/PageHero';
import AdmissionApplicationForm from '../components/AdmissionApplicationForm';
import admHeroImg from '@assets/photos/trophy-winners.webp';

// Age is counted as on 31st March 2027 (shown once in the table header).
const eligibility = [
  { grade: 'Nursery', age: '3 – 4 years', basis: 'Informal interaction' },
  { grade: 'LKG / UKG', age: '4 – 5 years', basis: 'Informal interaction' },
  { grade: 'Class I', age: '5 – 6 years', basis: 'Simple assessment' },
  { grade: 'Classes II – X', age: 'As per previous class TC & CBSE norms', basis: 'Entrance assessment (merit)' }
];

const quickFacts = [
  { label: 'Session', value: '2027–28' },
  { label: 'Classes', value: 'Nursery – X' },
  { label: 'Board', value: 'CBSE' },
  { label: 'Registration', value: '₹1,000' }
];

const jumpLinks = [
  { label: 'Apply Online', href: '#apply-online' },
  { label: 'Age Criteria', href: '#eligibility' },
  { label: 'Fees', href: '#fees' },
  { label: 'Documents', href: '#documents' },
  { label: 'FAQ', href: '#faq' }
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
  { title: 'Birth Certificate', detail: 'Original, issued by the Municipal Corporation.', applies: 'Nursery – Class I' },
  { title: 'Transfer Certificate (TC)', detail: 'Countersigned by the education authority.', applies: 'Class II onwards' },
  { title: 'Previous Report Card', detail: 'Last year’s final report card / mark sheet from a recognised school.', applies: 'Transferring students' },
  { title: 'Photographs', detail: '4 passport-size photos of the student and 2 of each parent / guardian.', applies: 'All applicants' },
  { title: 'Aadhaar Cards', detail: 'Copies for the child and both parents.', applies: 'All applicants' },
  { title: 'Category Certificate', detail: 'SC / ST / OBC certificate.', applies: 'If applicable' }
];

const feeNotes = [
  'One-time registration fee of ₹1,000, plus admission charges.',
  '5% discount when the whole year’s fee is paid at once.',
  '50% tuition concession for the third (youngest) sibling.',
  'School transport is optional: ₹2,100 – ₹2,800 per month by route.'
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
        widePhoto
        photoShape="aspect-[4/3] w-full"
        photoPosition="object-[50%_45%]"
      >
        <div className="flex flex-wrap items-center gap-3">
          <a href="#apply-online" className="btn-sas">
            Apply Online Now <ArrowRight className="w-4 h-4" />
          </a>
          <Link to="/contact" className="btn-sas-ghost">Schedule a Campus Visit</Link>
        </div>
      </PageHero>

      {/* At a glance: key facts + in-page jump links */}
      <nav aria-label="Admissions page sections" className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-3">
            {quickFacts.map((f) => (
              <div key={f.label} className="sm:border-l sm:first:border-l-0 sm:pl-8 sm:first:pl-0 border-slate-200">
                <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">{f.label}</dt>
                <dd className="font-bebas text-2xl tracking-wide text-[#0b2a63] leading-none mt-1">{f.value}</dd>
              </div>
            ))}
          </dl>
          <ul className="flex flex-wrap gap-2">
            {jumpLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="inline-block px-3.5 py-1.5 rounded-full border border-slate-300 text-xs font-semibold text-slate-700 hover:border-[#a22634] hover:text-[#a22634] transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Online application form first, as on the school's live online-admission page (parts A–G) */}
      <section id="apply-online" className="scroll-mt-24 py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHead
          label="Session 2027–28 • Nursery to Class X"
          title="Online Application Form"
          aside={<p className="text-sm text-slate-500 max-w-sm sm:text-right">Fields marked <span className="text-[#a22634] font-bold">*</span> are required. It takes about five minutes.</p>}
        />
        <AdmissionApplicationForm />
      </section>

      {/* 2. Age criteria + fees. The home page's stage buttons land on #eligibility. */}
      <section id="eligibility" className="scroll-mt-28 py-16 sm:py-24 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHead label="Eligibility" title="Age Criteria" />
            <table className="w-full text-left">
              <caption className="sr-only">Age criteria and admission basis for each class, session 2027–28</caption>
              <thead>
                <tr className="text-[11px] uppercase tracking-[0.16em] text-slate-500">
                  <th scope="col" className="pb-3 pr-4 font-bold">Class</th>
                  <th scope="col" className="pb-3 pr-4 font-bold">
                    Age <span className="normal-case tracking-normal font-medium text-slate-400">(as on 31 Mar 2027)</span>
                  </th>
                  <th scope="col" className="pb-3 font-bold hidden sm:table-cell">Admission Basis</th>
                </tr>
              </thead>
              <tbody>
                {eligibility.map((row) => (
                  <tr key={row.grade} className="border-t border-slate-200 align-top hover:bg-slate-50 transition-colors">
                    <th scope="row" className="py-4 pr-4 font-bold text-[#0b2a63] whitespace-nowrap">{row.grade}</th>
                    <td className="py-4 pr-4 text-[15px] text-slate-800">
                      {row.age}
                      <span className="block sm:hidden mt-1 text-xs text-slate-500">{row.basis}</span>
                    </td>
                    <td className="py-4 text-sm text-slate-600 hidden sm:table-cell">{row.basis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div id="fees" className="lg:col-span-5 scroll-mt-28">
            <SectionHead label="Fees 2027–28" title="Monthly Tuition" />
            <dl>
              <div className="flex justify-between gap-4 pb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">
                <dt>Class</dt>
                <dd>Per month</dd>
              </div>
              {tuition.map((t) => (
                <div key={t.label} className="flex items-baseline justify-between gap-4 py-3.5 border-t border-slate-200">
                  <dt className="text-[15px] font-semibold text-slate-800">{t.label}</dt>
                  <dd className="font-bebas text-2xl tracking-wide text-[#0b2a63] tabular-nums">{t.fee}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-5 pt-5 border-t border-slate-300 space-y-2">
              {feeNotes.map((note) => (
                <li key={note} className="flex gap-3 text-sm text-slate-600 leading-relaxed">
                  <span aria-hidden="true" className="mt-2 w-1.5 h-1.5 rounded-full bg-[#a22634] shrink-0" />
                  {note}
                </li>
              ))}
            </ul>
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
      <section id="documents" className="scroll-mt-28 bg-[#071f4c] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <SectionHead
            light
            label="Keep These Ready"
            title="Documents Required"
            aside={<p className="text-sm text-white/70 max-w-sm sm:text-right">Bring self-attested photocopies along with the originals for verification.</p>}
          />
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-14">
            {documents.map((doc, i) => (
              <li key={doc.title} className="flex gap-5 py-5 border-b border-white/15">
                <span className="font-bebas text-2xl text-[#faba28] leading-6 w-7 shrink-0">{String(i + 1).padStart(2, '0')}</span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="text-base font-bold text-white leading-6">{doc.title}</h3>
                    <span className="text-[10px] font-bold uppercase tracking-[0.14em] px-2 py-0.5 rounded-full bg-white/10 text-[#faba28]">
                      {doc.applies}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-white/70 leading-relaxed">{doc.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. FAQ: hairline list, plus / minus */}
      <section id="faq" className="scroll-mt-28 py-16 sm:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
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
              Fill in the online form, or call the admissions desk and we’ll guide you through every step.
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
