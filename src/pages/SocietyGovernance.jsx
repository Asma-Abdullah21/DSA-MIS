import React from 'react';
import { Users, History, AlertTriangle, CheckCircle2, Award } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLocalStorage } from '../hooks/useLocalStorage';

const INITIAL_APPLICANTS = [
  {
    id: 'APP-2026-081',
    regNo: '2023-CS-114',
    name: 'Zainab Tariq',
    dept: 'PUCIT (BSCS 7th)',
    post: 'General Secretary — PU Dramatic Club',
    criteriaBreakdown: { priorService: 25, distinctions: 28, academicStanding: 20, interview: 21 },
    flag: null,
    status: 'Shortlisted',
  },
  {
    id: 'APP-2026-094',
    regNo: '2022-LAW-049',
    name: 'Ahsan Raza',
    dept: 'University Law College (LLB 9th)',
    post: 'President — PU Dramatic Club',
    criteriaBreakdown: { priorService: 30, distinctions: 22, academicStanding: 18, interview: 19 },
    flag: 'Conflict of Interest Check: Incumbent office-bearer in SOC-PUDS (Dual-office rule review)',
    status: 'Flagged for Review',
  },
  {
    id: 'APP-2026-102',
    regNo: '2024-BBA-201',
    name: 'Mahnoor Khalid',
    dept: 'IBIT (BBA 5th)',
    post: 'Joint Secretary — PU Dramatic Club',
    criteriaBreakdown: { priorService: 15, distinctions: 20, academicStanding: 19, interview: 0 },
    flag: 'Missing Evidence: Inter-university host certificate unverified',
    status: 'Incomplete Evidence',
  },
];

export default function SocietyGovernance() {
  const { hasPermission, logAuditEvent } = useAuth();
  const [selectedTerm, setSelectedTerm] = useLocalStorage('dsa_mis_selected_term', '2026-27 (Active)');
  const [applicants, setApplicants] = useLocalStorage('dsa_mis_society_applicants', INITIAL_APPLICANTS);

  const societies = [
    {
      code: 'SOC-PUDS',
      name: 'Punjab University Debating Society',
      adviser: 'Dr. Salman Qureshi (Institute of English Studies)',
      focalPerson: 'Mian Usman Khalid (AD DSA)',
      activeMembers: 142,
      cabinets: {
        '2026-27 (Active)': { president: 'Hamza Tariq (LLB 9th)', generalSecretary: 'Eman Fatima (BS Econ 7th)', notifiedOn: '2026-10-05' },
        '2025-26 (Archived)': { president: 'Bilal Asghar (MPhil PolSci)', generalSecretary: 'Sana Javed (BBA Hons)', notifiedOn: '2025-10-12' },
      },
    },
    {
      code: 'SOC-PUDC',
      name: 'Punjab University Dramatic Club',
      adviser: 'Prof. Nadia Rasheed (College of Art & Design)',
      focalPerson: 'Dr. Ayesha Siddiqui (DD DSA)',
      activeMembers: 96,
      cabinets: {
        '2026-27 (Active)': { president: 'Recruitment Open', generalSecretary: 'Recruitment Open', notifiedOn: 'Pending Selection' },
        '2025-26 (Archived)': { president: 'Usman Ghani (BFA)', generalSecretary: 'Hira Naveed (BS Media)', notifiedOn: '2025-10-18' },
      },
    },
  ];

  const approveAppointment = (appId, candidateName) => {
    setApplicants((prev) =>
      prev.map((a) => (a.id === appId ? { ...a, status: 'Approved for Notification' } : a))
    );
    logAuditEvent('CABINET_APPOINTMENT_APPROVED', appId, `Approved cabinet appointment for ${candidateName}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">University-Level Societies &amp; Cabinet Recruitment</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Master register with non-destructive historic cabinet archives &amp; auditable weighted scoring (Module B)
          </p>
        </div>
        <div className="flex items-center gap-2">
          <History className="w-4 h-4 text-slate-500" />
          <label htmlFor="cabinet-term" className="text-xs font-semibold text-slate-700">
            Cabinet Term View:
          </label>
          <select
            id="cabinet-term"
            value={selectedTerm}
            onChange={(e) => setSelectedTerm(e.target.value)}
            className="bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs font-medium"
          >
            <option value="2026-27 (Active)">2026-27 (Active Term)</option>
            <option value="2025-26 (Archived)">2025-26 (Archived Term)</option>
          </select>
        </div>
      </div>

      {/* Society Master Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {societies.map((soc) => {
          const cab = soc.cabinets[selectedTerm];
          return (
            <div key={soc.code} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                  {soc.code}
                </span>
                <span className="text-xs text-slate-500 flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" /> {soc.activeMembers} Verified Members
                </span>
              </div>
              <h2 className="text-base font-bold text-slate-900 mt-2">{soc.name}</h2>
              <p className="text-xs text-slate-600 mt-1">
                <strong>Faculty Adviser:</strong> {soc.adviser}
              </p>
              <p className="text-xs text-slate-600">
                <strong>DSA Focal Person:</strong> {soc.focalPerson}
              </p>

              <div className="mt-4 p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-500">Term Snapshot ({selectedTerm}):</span>
                  <span className="font-medium text-slate-700">{cab.notifiedOn}</span>
                </div>
                <div><strong>President:</strong> {cab.president}</div>
                <div><strong>General Secretary:</strong> {cab.generalSecretary}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Weighted Cabinet Application Shortlisting */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Award className="w-4 h-4 text-emerald-700" />
              Cabinet Applications — Weighted Criterion Audit &amp; Conflict Flags
            </h2>
            <p className="text-xs text-slate-500">
              Weights (DSA-Approved Rubric): Prior Service (30) + Distinctions (30) + Academic Standing (20) + Interview (20)
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600 uppercase">
                <th className="py-3 px-4">Verified Applicant</th>
                <th className="py-3 px-4">Applied Position</th>
                <th className="py-3 px-4">Per-Criterion Score Breakdown</th>
                <th className="py-3 px-4">Compliance / Flags</th>
                <th className="py-3 px-4 text-right">Decision</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {applicants.map((app) => {
                const c = app.criteriaBreakdown;
                const total = c.priorService + c.distinctions + c.academicStanding + c.interview;
                return (
                  <tr key={app.id} className="hover:bg-slate-50">
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-xs text-slate-900">{app.name}</div>
                      <div className="font-mono text-[11px] text-emerald-700">{app.regNo}</div>
                      <div className="text-[11px] text-slate-500">{app.dept}</div>
                    </td>
                    <td className="py-3.5 px-4 text-xs font-medium text-slate-800">{app.post}</td>
                    <td className="py-3.5 px-4 text-xs">
                      <div className="font-bold text-slate-900">Total: {total} / 100</div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        Service: {c.priorService} • Awards: {c.distinctions} • Acad: {c.academicStanding} • Intv: {c.interview}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-xs">
                      {app.flag ? (
                        <span className="inline-flex items-start gap-1.5 text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded">
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                          <span>{app.flag}</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Verified &amp; Clear
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {app.status === 'Approved for Notification' ? (
                        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
                          Notified
                        </span>
                      ) : hasPermission('APPROVE_CABINET_SCORING') && !app.flag ? (
                        <button
                          type="button"
                          onClick={() => approveAppointment(app.id, app.name)}
                          className="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold"
                        >
                          Approve Appointment
                        </button>
                      ) : (
                        <span className="text-xs text-slate-500">{app.status}</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
