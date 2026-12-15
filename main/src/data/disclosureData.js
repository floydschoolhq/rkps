// CBSE Mandatory Public Disclosure (Appendix IX of the CBSE Affiliation Bye-Laws 2018).
// The section and row layout follows the format CBSE prescribes.
//
// Values marked PENDING still need the school's official figures.
//   - Text rows: replace `value`.
//   - Document rows: put the PDF in /public/disclosure/ and set `file`, e.g. "/disclosure/affiliation-letter.pdf".
//     A document row without `file` shows "To be uploaded".
import { SCHOOL_INFO } from './rkpsData';

export const PENDING = 'To be updated';

export const DISCLOSURE_UPDATED = '2026-11-30';

export const SARAS_DISCLOSURE_FILE =
  '/imp%20docs/MandatoryDisclosureDetailsSARAS7-081026082802.0session2026-27-081026082802.pdf';

export const GENERAL_INFO = [
  { label: 'Name of the School', value: SCHOOL_INFO.name },
  { label: 'Affiliation No. (if applicable)', value: '2132212 / 2130572' },
  { label: 'School Code (if applicable)', value: '60883' },
  { label: 'Complete Address with Pin Code', value: SCHOOL_INFO.campusAddresses[0].address },
  { label: 'Principal Name', value: SCHOOL_INFO.principal },
  { label: 'Principal Qualification', value: 'MA BED PhD' },
  { label: 'School Email ID', value: SCHOOL_INFO.email, href: `mailto:${SCHOOL_INFO.email}` },
  { label: 'Contact Details (Landline / Mobile)', value: SCHOOL_INFO.phones.join(', ') }
];

export const DOCUMENTS = [
  { label: 'Copies of Societies / Trust / Company Registration / Renewal Certificate, as applicable', file: '/imp%20docs/society.jpeg' },
  { label: 'Copy of No Objection Certificate (NOC) / NOC Exemption Undertaking', file: '/imp%20docs/NOCOFRKPS-081026070534.pdf' },
  { label: 'Copies of Recognition Certificate under RTE Act, 2009, and its renewal if applicable', file: '/imp%20docs/RecognizationLetter-091026035944.pdf' },
  { label: 'Copy of Valid Building Safety Certificate as per the National Building Code', file: '/imp%20docs/Buildingsafetycertificate-081026033607.pdf' },
  { label: 'Copy of Valid Fire Safety Certificate issued by the Competent Authority', file: '/imp%20docs/branches.pdf' },
  { label: 'Copies of Valid Water, Health and Sanitation Certificates', file: '/imp%20docs/WaterTesting-081026033713.pdf' },
  { label: 'Certified Statement on Total Built-Up Area (Authorised Architect Certificate)', file: '/imp%20docs/built%20upa%20rea.pdf' }
];

export const ACADEMIC_DOCUMENTS = [
  { label: 'Fee Structure of the School', file: '/imp%20docs/fee%20structure.jpeg' },
  { label: 'Fee Structure 2026–27 (Spreadsheet)', file: '/imp%20docs/16.%20FEES%20SRUCTURE%202026-27.xlsx' },
  { label: 'Annual Academic Calendar' },
  { label: 'List of School Management Committee (SMC)', file: '/imp%20docs/list%20of%20managing%20comitee.jpeg' },
  { label: 'School Safety Committee (Parent & Teacher Membership 2026–27)', file: '/imp%20docs/safety%20comitee.jpeg' }
];

// Class X board results. Add one row per year, newest first.
export const RESULTS_CLASS_X = [
  { year: '2026', registered: '50', passed: '48', percentage: '96%', remarks: 'NA' },
  { year: '2025', registered: PENDING, passed: PENDING, percentage: '100%', remarks: '' },
  { year: '2024', registered: PENDING, passed: PENDING, percentage: '100%', remarks: '' },
  { year: '2023', registered: PENDING, passed: PENDING, percentage: '100%', remarks: '' }
];

export const STAFF = [
  { label: 'Principal', value: SCHOOL_INFO.principal },
  { label: 'Total No. of Teachers', value: '32' },
  { label: '— PGT', value: '0' },
  { label: '— TGT', value: '14' },
  { label: '— PRT', value: '15' },
  { label: 'Teachers Section Ratio', value: '1:2' },
  { label: 'Details of Special Educator', value: '1' },
  { label: 'Details of Counsellor and Wellness Teacher', value: '1' }
];

export const INFRASTRUCTURE = [
  { label: 'Total Campus Area of the School (in sq. mtr.)', value: '4172' },
  { label: 'No. and Size of the Classrooms (in sq. mtr.)', value: '30 & 52' },
  { label: 'No. and Size of Laboratories including Computer Labs (in sq. mtr.)', value: '4 & 56' },
  { label: 'Internet Facility (Y/N)', value: 'Y' },
  { label: 'No. of Girls Toilets', value: '14' },
  { label: 'No. of Boys Toilets', value: '14' },
  {
    label: 'Link of YouTube Video of the Inspection of School covering the Infrastructure',
    value: 'https://www.youtube.com/watch?v=mee3Afu_Z_k',
    href: 'https://www.youtube.com/watch?v=mee3Afu_Z_k'
  }
];
