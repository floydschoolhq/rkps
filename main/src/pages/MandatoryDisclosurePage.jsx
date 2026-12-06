import React from 'react';
import { Eye, Download, ShieldCheck } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import {
  PENDING,
  DISCLOSURE_UPDATED,
  GENERAL_INFO,
  DOCUMENTS,
  ACADEMIC_DOCUMENTS,
  RESULTS_CLASS_X,
  STAFF,
  INFRASTRUCTURE
} from '../data/disclosureData';

const SECTIONS = [
  { id: 'general', letter: 'A', title: 'General Information' },
  { id: 'documents', letter: 'B', title: 'Documents and Information' },
  { id: 'academics', letter: 'C', title: 'Result and Academics' },
  { id: 'staff', letter: 'D', title: 'Staff (Teaching)' },
  { id: 'infrastructure', letter: 'E', title: 'School Infrastructure' }
];

const th = 'px-4 py-3 font-bold text-left';
const td = 'px-4 py-3 align-top';

function SectionHeading({ letter, title }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className="w-10 h-10 rounded-lg bg-[#a22634] text-white font-bebas text-2xl flex items-center justify-center shrink-0">
        {letter}
      </span>
      <h2 className="text-xl sm:text-2xl font-extrabold text-[#0b2a63] heading-serif">{title}</h2>
    </div>
  );
}

function Table({ head, children }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
      <table className="w-full text-sm min-w-[560px]">
        <thead className="bg-[#0b2a63] text-white text-xs uppercase tracking-wider">
          <tr>
            {head.map((h, i) => (
              <th key={h} className={`${th} ${i === 0 ? 'w-16' : ''}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">{children}</tbody>
      </table>
    </div>
  );
}

function Value({ value, href }) {
  if (value === PENDING) return <span className="text-slate-400 italic">{PENDING}</span>;
  if (href) return <a href={href} className="text-[#0b2a63] font-semibold hover:text-[#a22634] underline-offset-2 hover:underline">{value}</a>;
  return <span className="font-semibold text-slate-800">{value}</span>;
}

function InfoTable({ rows }) {
  return (
    <Table head={['S.No.', 'Information', 'Details']}>
      {rows.map((r, i) => (
        <tr key={r.label} className="hover:bg-slate-50">
          <td className={`${td} text-slate-500`}>{i + 1}</td>
          <td className={`${td} text-slate-700`}>{r.label}</td>
          <td className={td}><Value {...r} /></td>
        </tr>
      ))}
    </Table>
  );
}

function DocTable({ rows }) {
  return (
    <Table head={['S.No.', 'Documents / Information', 'Links']}>
      {rows.map((r, i) => (
        <tr key={r.label} className="hover:bg-slate-50">
          <td className={`${td} text-slate-500`}>{i + 1}</td>
          <td className={`${td} text-slate-700`}>{r.label}</td>
          <td className={`${td} whitespace-nowrap`}>
            {r.file ? (
              <span className="inline-flex gap-2">
                <a
                  href={r.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-[#0b2a63] hover:bg-[#a22634] text-white text-xs font-bold transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" /> View
                </a>
                <a
                  href={r.file}
                  download
                  aria-label={`Download: ${r.label}`}
                  className="inline-flex items-center px-2.5 py-1.5 rounded-md border border-slate-200 hover:border-[#a22634] hover:text-[#a22634] text-slate-600 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                </a>
              </span>
            ) : (
              <span className="text-xs text-slate-400 italic">To be uploaded</span>
            )}
          </td>
        </tr>
      ))}
    </Table>
  );
}

export default function MandatoryDisclosurePage() {
  const updated = new Date(DISCLOSURE_UPDATED).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="bg-slate-50 text-slate-800 min-h-screen">
      <PageHero
        crumbs={[{ label: 'About Us' }, { label: 'School Information & Disclosures' }]}
        kicker="CBSE Mandatory Public Disclosure · Appendix IX"
        title="School Information &"
        accent="Disclosures"
        subtitle="Information and documents published by Radha Krishna Public School, Ghaziabad, in the format prescribed by the Central Board of Secondary Education."
      >
        <div className="flex flex-wrap gap-2">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="px-4 py-2 rounded-full text-xs font-bold bg-white/10 hover:bg-[#faba28] hover:text-[#0b2a63] text-white border border-white/20 transition-colors"
            >
              {s.letter}. {s.title}
            </a>
          ))}
        </div>
      </PageHero>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        <p className="flex items-center gap-2 text-xs text-slate-500 font-medium">
          <ShieldCheck className="w-4 h-4 text-[#a22634]" />
          Last updated: {updated}
        </p>

        <section id="general" className="scroll-mt-28">
          <SectionHeading {...SECTIONS[0]} />
          <InfoTable rows={GENERAL_INFO} />
        </section>

        <section id="documents" className="scroll-mt-28">
          <SectionHeading {...SECTIONS[1]} />
          <DocTable rows={DOCUMENTS} />
          <p className="mt-3 text-xs text-slate-500 leading-relaxed">
            Note: The school needs to upload self-attested copies of the above documents, signed by the Chairman / Manager /
            Secretary and Principal. If any document is found to be not genuine, the Board may take action as per norms.
          </p>
        </section>

        <section id="academics" className="scroll-mt-28 space-y-8">
          <div>
            <SectionHeading {...SECTIONS[2]} />
            <DocTable rows={ACADEMIC_DOCUMENTS} />
          </div>

          <div>
            <h3 className="text-lg font-bold text-[#0b2a63] mb-3">Result — Class X</h3>
            <Table head={['S.No.', 'Year', 'No. of Registered Students', 'No. of Students Passed', 'Pass Percentage', 'Remarks']}>
              {RESULTS_CLASS_X.map((r, i) => (
                <tr key={r.year} className="hover:bg-slate-50">
                  <td className={`${td} text-slate-500`}>{i + 1}</td>
                  <td className={`${td} font-semibold text-[#0b2a63]`}>{r.year}</td>
                  <td className={td}><Value value={r.registered} /></td>
                  <td className={td}><Value value={r.passed} /></td>
                  <td className={td}><Value value={r.percentage} /></td>
                  <td className={`${td} text-slate-600`}>{r.remarks || '—'}</td>
                </tr>
              ))}
            </Table>
          </div>
        </section>

        <section id="staff" className="scroll-mt-28">
          <SectionHeading {...SECTIONS[3]} />
          <InfoTable rows={STAFF} />
        </section>

        <section id="infrastructure" className="scroll-mt-28">
          <SectionHeading {...SECTIONS[4]} />
          <InfoTable rows={INFRASTRUCTURE} />
        </section>
      </div>
    </div>
  );
}
