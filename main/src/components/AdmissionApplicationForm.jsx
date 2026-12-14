import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SCHOOL_INFO } from '../data/rkpsData';

/*
 * Online admission form, laid out like the school's printed application:
 * lettered parts (A–G) with the part name on the left and its fields on the right.
 * There is no backend yet, so submitting opens the parent's email app with
 * every answer filled in, addressed to the school office.
 */

const CLASSES = ['Nursery', 'LKG', 'UKG', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

// Age rule shown under the date of birth, so parents can check before applying.
const AGE_NOTE = {
  Nursery: '3 to 4 years as on 31st March 2027',
  LKG: '4 to 5 years as on 31st March 2027',
  UKG: '4 to 5 years as on 31st March 2027',
  I: '5 to 6 years as on 31st March 2027'
};

const EMPTY = {
  cls: '', childName: '', aadhaar: '', dob: '', gender: '', firstBorn: '',
  motherName: '', motherQual: '', motherJob: '', motherOffice: '', motherOfficeTel: '', motherMobile: '', motherEmail: '',
  fatherName: '', fatherQual: '', fatherJob: '', fatherOffice: '', fatherOfficeTel: '', fatherMobile: '', fatherEmail: '',
  address: '', distance: '',
  sibling: '', siblingName: '', siblingAdmNo: '', siblingClass: '',
  alumni: '', fatherAlumni: false, fatherFrom: '', fatherTo: '', fatherAdmNo: '',
  motherAlumni: false, motherFrom: '', motherTo: '', motherAdmNo: '',
  transport: ''
};

const inputCls =
  'w-full h-11 px-3 bg-white border border-slate-300 text-[15px] text-slate-900 placeholder:text-slate-400 ' +
  'focus:outline-none focus:border-[#0b2a63] focus:ring-1 focus:ring-[#0b2a63] transition-colors';

function Field({ label, required, hint, className = '', children }) {
  return (
    <label className={`block ${className}`}>
      <span className="block text-[13px] font-semibold text-slate-700 mb-1.5">
        {label}
        {required && <span className="text-[#a22634]"> *</span>}
      </span>
      {children}
      {hint && <span className="block mt-1.5 text-xs text-slate-500">{hint}</span>}
    </label>
  );
}

function Choice({ name, value, onChange, options, legend, required }) {
  return (
    <fieldset>
      <legend className="block text-[13px] font-semibold text-slate-700 mb-2">
        {legend}
        {required && <span className="text-[#a22634]"> *</span>}
      </legend>
      <div className="flex flex-wrap gap-x-6 gap-y-2">
        {options.map((opt) => (
          <label key={opt} className="inline-flex items-center gap-2 text-[15px] text-slate-800 cursor-pointer">
            <input
              type="radio"
              name={name}
              value={opt}
              checked={value === opt}
              onChange={() => onChange(opt)}
              required={required}
              className="w-4 h-4 accent-[#a22634]"
            />
            {opt}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** One lettered part of the form. */
function Part({ letter, title, note, children }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 py-10 border-t border-slate-200 first:border-t-0 first:pt-0">
      <div className="lg:col-span-3">
        <div className="flex items-baseline gap-3 lg:block">
          <span className="font-bebas text-4xl leading-none text-[#a22634]">{letter}</span>
          <h3 className="font-bebas text-2xl tracking-wide text-[#0b2a63] leading-tight lg:mt-1">{title}</h3>
        </div>
        {note && <p className="mt-2 text-sm text-slate-500 leading-relaxed max-w-xs">{note}</p>}
      </div>
      <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">{children}</div>
    </div>
  );
}

function ParentFields({ who, f, set, required }) {
  const k = (s) => `${who}${s}`;
  const W = who === 'father' ? 'Father' : 'Mother';
  return (
    <>
      <Field label={`${W}'s Name`} required={required} className="sm:col-span-2">
        <input className={inputCls} value={f[k('Name')]} onChange={set(k('Name'))} required={required} />
      </Field>
      <Field label="Qualification">
        <input className={inputCls} value={f[k('Qual')]} onChange={set(k('Qual'))} />
      </Field>
      <Field label="Occupation / Designation">
        <input className={inputCls} value={f[k('Job')]} onChange={set(k('Job'))} />
      </Field>
      <Field label="Office Address" className="sm:col-span-2">
        <input className={inputCls} value={f[k('Office')]} onChange={set(k('Office'))} />
      </Field>
      <Field label="Office Tel. No.">
        <input type="tel" className={inputCls} value={f[k('OfficeTel')]} onChange={set(k('OfficeTel'))} />
      </Field>
      <Field label="Mobile" required={required}>
        <input
          type="tel"
          inputMode="numeric"
          pattern="[0-9+ ]{10,14}"
          title="10-digit mobile number"
          className={inputCls}
          value={f[k('Mobile')]}
          onChange={set(k('Mobile'))}
          required={required}
        />
      </Field>
      <Field label="Email" required={required} className="sm:col-span-2">
        <input type="email" className={inputCls} value={f[k('Email')]} onChange={set(k('Email'))} required={required} />
      </Field>
    </>
  );
}

function buildEmail(f) {
  const line = (label, v) => (v ? `${label}: ${v}\n` : '');
  const yes = (v) => (v ? 'Yes' : 'No');
  let b = 'ONLINE ADMISSION APPLICATION — SESSION 2027–28\n\n';
  b += 'A. STUDENT\n' + line('Class applied for', f.cls) + line('Name of the child', f.childName) +
    line('Aadhaar number', f.aadhaar) + line('Date of birth', f.dob) + line('Gender', f.gender) +
    line('First born', f.firstBorn);
  b += '\nB. MOTHER\n' + line('Name', f.motherName) + line('Qualification', f.motherQual) +
    line('Occupation', f.motherJob) + line('Office address', f.motherOffice) +
    line('Office tel.', f.motherOfficeTel) + line('Mobile', f.motherMobile) + line('Email', f.motherEmail);
  b += '\nC. FATHER\n' + line('Name', f.fatherName) + line('Qualification', f.fatherQual) +
    line('Occupation', f.fatherJob) + line('Office address', f.fatherOffice) +
    line('Office tel.', f.fatherOfficeTel) + line('Mobile', f.fatherMobile) + line('Email', f.fatherEmail);
  b += '\nD. RESIDENCE\n' + line('Address', f.address) + line('Distance from school', f.distance);
  b += '\nE. SIBLING IN RKPS: ' + (f.sibling || 'No') + '\n';
  if (f.sibling === 'Yes') {
    b += line('Name', f.siblingName) + line('Admission no.', f.siblingAdmNo) + line('Class', f.siblingClass);
  }
  b += '\nF. PARENT ALUMNI: ' + (f.alumni || 'No') + '\n';
  if (f.alumni === 'Yes') {
    b += `Father: ${yes(f.fatherAlumni)}` + (f.fatherAlumni ? ` (${f.fatherFrom}–${f.fatherTo}, Adm. no. ${f.fatherAdmNo})` : '') + '\n';
    b += `Mother: ${yes(f.motherAlumni)}` + (f.motherAlumni ? ` (${f.motherFrom}–${f.motherTo}, Adm. no. ${f.motherAdmNo})` : '') + '\n';
  }
  b += '\nG. SCHOOL TRANSPORT REQUIRED: ' + (f.transport || 'Not stated') + '\n';
  return b;
}

export default function AdmissionApplicationForm() {
  const [f, setF] = useState(EMPTY);
  const [sent, setSent] = useState(false);

  const set = (key) => (e) => {
    const v = e && e.target ? (e.target.type === 'checkbox' ? e.target.checked : e.target.value) : e;
    setF((prev) => ({ ...prev, [key]: v }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Admission Application 2027–28: ${f.childName} (Class ${f.cls})`);
    const body = encodeURIComponent(buildEmail(f));
    window.location.href = `mailto:${SCHOOL_INFO.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="border-l-4 border-[#a22634] bg-white px-6 sm:px-8 py-8 max-w-2xl">
        <h3 className="font-bebas text-3xl tracking-wide text-[#0b2a63]">One more step: press Send</h3>
        <p className="mt-3 text-[15px] text-slate-600 leading-relaxed">
          Your email app should now be open with the application filled in, addressed to{' '}
          <span className="font-semibold text-slate-800">{SCHOOL_INFO.email}</span>. The application reaches the
          school only after you send that email. If nothing opened, call the admissions desk on{' '}
          <a href="tel:9810624925" className="font-semibold text-[#a22634] underline underline-offset-4">98106 24925</a>.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 text-sm font-bold text-[#0b2a63] underline underline-offset-4 hover:text-[#a22634]"
        >
          Back to the form
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-slate-200 px-5 sm:px-8 lg:px-10 py-10">
      <Part letter="A" title="Student Information">
        <Field label="Apply for Class" required>
          <select className={inputCls} value={f.cls} onChange={set('cls')} required>
            <option value="" disabled>Select class</option>
            {CLASSES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </Field>
        <Field label="Name of the Child" required>
          <input className={inputCls} value={f.childName} onChange={set('childName')} required />
        </Field>
        <Field label="Aadhaar Number" required>
          <input
            className={`${inputCls} tabular-nums`}
            inputMode="numeric"
            pattern="[0-9 ]{12,14}"
            maxLength={14}
            title="12-digit Aadhaar number"
            placeholder="0000 0000 0000"
            value={f.aadhaar}
            onChange={set('aadhaar')}
            required
          />
        </Field>
        <Field
          label="Date of Birth"
          required
          hint={AGE_NOTE[f.cls] ? `For ${f.cls}: ${AGE_NOTE[f.cls]}` : f.cls ? 'As per previous class TC and CBSE norms' : null}
        >
          <input type="date" className={inputCls} value={f.dob} onChange={set('dob')} required />
        </Field>
        <Choice legend="Gender" name="gender" value={f.gender} onChange={set('gender')} options={['Male', 'Female', 'Other']} />
        <Choice legend="Whether First Born" name="firstBorn" value={f.firstBorn} onChange={set('firstBorn')} options={['Yes', 'No']} />
      </Part>

      <Part letter="B" title="Mother's Information">
        <ParentFields who="mother" f={f} set={set} />
      </Part>

      <Part letter="C" title="Father's Information">
        <ParentFields who="father" f={f} set={set} required />
      </Part>

      <Part letter="D" title="Residence">
        <Field label="Residential Address" className="sm:col-span-2">
          <textarea rows={3} className={`${inputCls} h-auto py-2.5 resize-y`} value={f.address} onChange={set('address')} />
        </Field>
        <Field label="Distance from the School" hint="Approximate, in km">
          <input className={inputCls} value={f.distance} onChange={set('distance')} />
        </Field>
      </Part>

      <Part letter="E" title="Sibling in RKPS" note="Real brother or sister now studying at Radha Krishna Public School, Ghaziabad.">
        <div className="sm:col-span-2">
          <Choice legend="Does the child have a sibling here?" name="sibling" value={f.sibling} onChange={set('sibling')} options={['Yes', 'No']} />
        </div>
        {f.sibling === 'Yes' && (
          <>
            <Field label="Sibling's Name" className="sm:col-span-2">
              <input className={inputCls} value={f.siblingName} onChange={set('siblingName')} />
            </Field>
            <Field label="Admission No.">
              <input className={inputCls} value={f.siblingAdmNo} onChange={set('siblingAdmNo')} />
            </Field>
            <Field label="Class">
              <input className={inputCls} value={f.siblingClass} onChange={set('siblingClass')} />
            </Field>
          </>
        )}
      </Part>

      <Part letter="F" title="Parent Alumni">
        <div className="sm:col-span-2">
          <Choice legend="Is either parent an alumnus of this school?" name="alumni" value={f.alumni} onChange={set('alumni')} options={['Yes', 'No']} />
        </div>
        {f.alumni === 'Yes' &&
          ['father', 'mother'].map((p) => (
            <div key={p} className="sm:col-span-2 border-t border-slate-200 pt-5">
              <label className="inline-flex items-center gap-2 text-[15px] font-semibold text-slate-800 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 accent-[#a22634]" checked={f[`${p}Alumni`]} onChange={set(`${p}Alumni`)} />
                {p === 'father' ? 'Father' : 'Mother'} studied at RKPS
              </label>
              {f[`${p}Alumni`] && (
                <div className="mt-4 grid grid-cols-3 gap-4">
                  <Field label="From (year)">
                    <input className={inputCls} inputMode="numeric" maxLength={4} value={f[`${p}From`]} onChange={set(`${p}From`)} />
                  </Field>
                  <Field label="To (year)">
                    <input className={inputCls} inputMode="numeric" maxLength={4} value={f[`${p}To`]} onChange={set(`${p}To`)} />
                  </Field>
                  <Field label="Admission No.">
                    <input className={inputCls} value={f[`${p}AdmNo`]} onChange={set(`${p}AdmNo`)} />
                  </Field>
                </div>
              )}
            </div>
          ))}
      </Part>

      <Part letter="G" title="School Transport">
        <div className="sm:col-span-2">
          <Choice legend="Is school transport required?" name="transport" value={f.transport} onChange={set('transport')} options={['Yes', 'No']} />
        </div>
      </Part>

      <div className="pt-8 border-t border-slate-300 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <p className="text-sm text-slate-500 leading-relaxed max-w-xl">
          Shortlisted candidates will be asked to bring all the documents listed above, with the child's and
          parents' photographs. All information is kept confidential and is not shared without your consent.
        </p>
        <button
          type="submit"
          className="shrink-0 inline-flex items-center justify-center gap-2 h-12 px-8 bg-[#a22634] hover:bg-[#0b2a63] text-white font-bebas text-xl tracking-wider transition-colors cursor-pointer"
        >
          Submit Application <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
}
