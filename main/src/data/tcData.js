// Transfer Certificates issued by RKPS, grouped by academic session (newest first).
//
// To add a TC:
//   1. Put the scanned PDF/image in /public/tc/<session>/ , e.g. /public/tc/2024-25/1234.pdf
//   2. Add an entry to that session's `records`:
//        { name: "Student Name", admissionNo: "1234", className: "X A", issued: "2025-04-12", file: "/tc/2024-25/1234.pdf" }
//      `issued` is YYYY-MM-DD. `file` is optional: leave it out if the scan isn't uploaded yet.
export const TC_SESSIONS = [
  { session: "2024-25", records: [] },
  { session: "2023-24", records: [] },
  { session: "2022-23", records: [] },
  { session: "2021-22", records: [] },
  { session: "2020-21", records: [] },
  { session: "2019-20", records: [] },
  { session: "2018-19", records: [] },
  { session: "2017-18", records: [] }
];
