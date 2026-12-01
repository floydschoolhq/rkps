import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, FileText, Eye, Download, FolderOpen, ClipboardList, Clock, ShieldCheck } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import { TC_SESSIONS } from '../data/tcData';

const fmtDate = (iso) => {
  if (!iso) return '—';
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
};

const REQUEST_STEPS = [
  { icon: ClipboardList, title: 'Submit an application', desc: 'Parents submit a written TC request at the school office, stating the reason for withdrawal.' },
  { icon: ShieldCheck, title: 'Clear all dues', desc: 'Fee, library and other dues are cleared and verified by the accounts office.' },
  { icon: Clock, title: 'Collect the certificate', desc: 'The TC is issued, countersigned and published here under its academic session.' }
];

export default function TransferCertificatesPage() {
  const [activeSession, setActiveSession] = useState('all');
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const sessions = useMemo(
    () =>
      TC_SESSIONS.filter((s) => activeSession === 'all' || s.session === activeSession).map((s) => ({
        ...s,
        records: q
          ? s.records.filter(
              (r) =>
                r.name.toLowerCase().includes(q) ||
                String(r.admissionNo).toLowerCase().includes(q) ||
                (r.className || '').toLowerCase().includes(q)
            )
          : s.records
      })),
    [activeSession, q]
  );

  const total = TC_SESSIONS.reduce((n, s) => n + s.records.length, 0);

  return (
    <div className="bg-slate-50 text-slate-800 min-h-screen">
      <PageHero
        crumbs={[{ label: 'Downloads' }, { label: 'Transfer Certificates' }]}
        kicker="Official School Records"
        title="Transfer"
        accent="Certificates"
        subtitle="Transfer Certificates issued by Radha Krishna Public School, Ghaziabad, for the sessions 2017–18 to 2024–25. Search by student name, admission number or class."
      >
        <div className="mt-8 max-w-xl relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, admission no. or class"
            aria-label="Search transfer certificates"
            className="w-full pl-11 pr-4 py-3 rounded-full bg-white text-slate-800 text-sm placeholder:text-slate-400 shadow-lg focus:outline-none focus:ring-4 focus:ring-[#faba28]/50"
          />
        </div>
      </PageHero>

      {/* Session filter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="flex flex-wrap items-center gap-2">
          {['all', ...TC_SESSIONS.map((s) => s.session)].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setActiveSession(s)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                activeSession === s
                  ? 'bg-[#0b2a63] text-white border-[#0b2a63] shadow-md'
                  : 'bg-white text-[#0b2a63] border-slate-200 hover:border-[#0b2a63]/40'
              }`}
            >
              {s === 'all' ? 'All Sessions' : `Session ${s.replace('-', '–')}`}
            </button>
          ))}
        </div>
        <p className="mt-3 text-xs text-slate-500 font-medium">
          {total} certificate{total === 1 ? '' : 's'} on record
        </p>
      </section>

      {/* One section per academic session */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {sessions.map(({ session, records }) => (
          <section key={session} id={`tc-${session}`} className="scroll-mt-28">
            <div className="flex items-end justify-between gap-4 mb-4 pb-3 border-b border-slate-200">
              <div>
                <div className="flex items-center gap-2 text-[#a22634] text-xs font-bold uppercase tracking-widest">
                  <FileText className="w-4 h-4" />
                  <span>Academic Session</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b2a63] heading-serif mt-1">
                  TC Issued in {session.replace('-', '–')}
                </h2>
              </div>
              <span className="shrink-0 px-3 py-1 rounded-full bg-[#a22634]/5 text-[#a22634] text-xs font-bold border border-[#a22634]/25">
                {records.length} record{records.length === 1 ? '' : 's'}
              </span>
            </div>

            {records.length === 0 ? (
              <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-8 text-center">
                <FolderOpen className="w-8 h-8 text-slate-300 mx-auto" />
                <p className="mt-2 text-sm font-semibold text-slate-600">
                  {q ? 'No matching certificates in this session.' : 'Certificates for this session will be published soon.'}
                </p>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
                <table className="w-full text-sm min-w-[640px]">
                  <thead className="bg-[#0b2a63] text-white text-left text-xs uppercase tracking-wider">
                    <tr>
                      <th className="px-4 py-3 font-bold w-14">S.No.</th>
                      <th className="px-4 py-3 font-bold">Student Name</th>
                      <th className="px-4 py-3 font-bold">Admission No.</th>
                      <th className="px-4 py-3 font-bold">Class</th>
                      <th className="px-4 py-3 font-bold">Date of Issue</th>
                      <th className="px-4 py-3 font-bold text-right">Certificate</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {records.map((r, i) => (
                      <tr key={`${r.admissionNo}-${i}`} className="hover:bg-slate-50">
                        <td className="px-4 py-3 text-slate-500">{i + 1}</td>
                        <td className="px-4 py-3 font-semibold text-[#0b2a63]">{r.name}</td>
                        <td className="px-4 py-3 font-mono text-xs">{r.admissionNo}</td>
                        <td className="px-4 py-3">{r.className || '—'}</td>
                        <td className="px-4 py-3">{fmtDate(r.issued)}</td>
                        <td className="px-4 py-3 text-right">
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
                                aria-label={`Download TC of ${r.name}`}
                                className="inline-flex items-center px-2.5 py-1.5 rounded-md border border-slate-200 hover:border-[#a22634] hover:text-[#a22634] text-slate-600 transition-colors"
                              >
                                <Download className="w-3.5 h-3.5" />
                              </a>
                            </span>
                          ) : (
                            <span className="text-xs text-slate-400 font-medium">Available at office</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* How to request a TC */}
      <section className="py-14 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b2a63] heading-serif text-center">
            How to Request a Transfer Certificate
          </h2>
          <div className="w-16 h-1 bg-[#a22634] mx-auto mt-3 rounded-full" />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {REQUEST_STEPS.map(({ icon: Icon, title, desc }, i) => (
              <div key={title} className="bg-slate-50 rounded-2xl border border-slate-200 p-6">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-[#0b2a63] text-[#faba28] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="font-bebas text-2xl text-[#a22634] tracking-wider">Step {i + 1}</span>
                </div>
                <h3 className="mt-3 text-base font-bold text-[#0b2a63]">{title}</h3>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/contact"
              className="font-bebas inline-block px-6 py-2.5 rounded-full bg-[#faba28] text-[#0b2a63] text-lg uppercase tracking-wider shadow-lg hover:scale-105 transition-transform"
            >
              Contact the School Office
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
