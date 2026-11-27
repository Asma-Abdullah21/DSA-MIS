import React from 'react';
import {
  ShieldAlert,
  Lock,
  CheckSquare,
  FileWarning,
  FolderArchive,
  Eye,
  Send,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLocalStorage } from '../hooks/useLocalStorage';

const INITIAL_UDC_CASES = [
  {
    caseId: 'UDC-2026-044',
    incidentDate: '2026-11-04',
    forum: 'University Discipline Committee (UDC)',
    codeApplied: 'PU Disciplinary Code v2025 (Escalated from Hostel HV-07)',
    almirahLocation: 'Confidential Vault • Almirah-UDC-01 / Year-2026 / File-044',
    checklist: {
      complaintIntake: true,
      studentRegVerified: true,
      showCauseServed: true,
      writtenReplyOrNonAppearance: true,
      securityOrWardenReport: true,
    },
    agendaStatus: 'Eligible for UDC Agenda',
    registrarDispatch: 'Pending Signed Minutes',
    accusedParties: [
      {
        regNo: '2022-POL-019',
        name: 'Student A (Redacted in General Views)',
        allegation: 'Alleged unauthorized assembly & property damage (Unproven — Under Inquiry)',
        noticeRef: 'UDC/SCN/2026/044-A',
        replyStatus: 'Written Reply Received (12 Nov 2026)',
        draftRecommendation: 'DRAFT RECOMMENDATION: Fine PKR 10,000 & Warning (NOT A FINAL SANCTION)',
      },
      {
        regNo: '2023-SOC-062',
        name: 'Student B (Redacted in General Views)',
        allegation: 'Alleged abetment & hostel rule violation HV-07 (Unproven — Under Inquiry)',
        noticeRef: 'UDC/SCN/2026/044-B',
        replyStatus: '1st Non-Appearance Logged — Final Notice Issued',
        draftRecommendation: 'DRAFT RECOMMENDATION: Deferred pending final appearance',
      },
    ],
  },
  {
    caseId: 'UDC-2026-047',
    incidentDate: '2026-11-11',
    forum: 'Departmental Disciplinary Committee (DV-03 Referral)',
    codeApplied: 'Departmental Code DV-03 (14-Day Escalation Rule Active)',
    almirahLocation: 'Confidential Vault • Almirah-UDC-01 / Year-2026 / File-047',
    checklist: {
      complaintIntake: true,
      studentRegVerified: true,
      showCauseServed: true,
      writtenReplyOrNonAppearance: false,
      securityOrWardenReport: false,
    },
    agendaStatus: 'Blocked (Incomplete Minimum-Document Checklist)',
    registrarDispatch: 'Not Applicable',
    accusedParties: [
      {
        regNo: '2024-CHM-105',
        name: 'Student C (Redacted in General Views)',
        allegation: 'Alleged examination/lab misconduct referral',
        noticeRef: 'UDC/SCN/2026/047-A',
        replyStatus: 'Awaiting Reply (Deadline: 21 Nov 2026)',
        draftRecommendation: 'DRAFT: Pending Committee Hearing',
      },
    ],
  },
];

export default function UdcWorkspace() {
  const { hasPermission, logAuditEvent } = useAuth();
  const [selectedCaseId, setSelectedCaseId] = useLocalStorage('dsa_mis_udc_selected_case', 'UDC-2026-044');
  const [cases, setCases] = useLocalStorage('dsa_mis_udc_cases', INITIAL_UDC_CASES);

  if (!hasPermission('VIEW_UDC_RESTRICTED')) {
    return (
      <div className="bg-rose-50 border border-rose-200 rounded-xl p-8 text-center max-w-lg mx-auto mt-12">
        <Lock className="w-10 h-10 text-rose-700 mx-auto mb-3" />
        <h2 className="text-lg font-bold text-rose-950">Restricted UDC Workspace</h2>
        <p className="text-xs text-rose-800 mt-1">
          Access denied under least-privilege policy. Only the UDC Secretary and formally mandated members may view disciplinary records.
        </p>
      </div>
    );
  }

  const activeCase = cases.find((c) => c.caseId === selectedCaseId) || cases[0];
  const checklistComplete = Object.values(activeCase.checklist).every(Boolean);

  const handleInspectEvidence = (caseId) => {
    logAuditEvent(
      'UDC_CONFIDENTIAL_RECORD_ACCESSED',
      caseId,
      `Accessed restricted case dossier, notices & physical retrieval index for ${caseId}`
    );
    alert(`Audit entry recorded in localStorage: Restricted evidence bundle for ${caseId} unlocked for current UDC session.`);
  };

  const handleRegistrarDispatch = (caseId) => {
    setCases((prev) =>
      prev.map((c) =>
        c.caseId === caseId
          ? { ...c, registrarDispatch: `Dispatched to Registrar Office (Ref: REG/NOTIF/${caseId})` }
          : c
      )
    );
    logAuditEvent('UDC_REGISTRAR_DISPATCH', caseId, `Dispatched signed UDC proceedings for ${caseId} to Registrar Office`);
  };

  return (
    <div className="space-y-6">
      {/* Confidentiality Banner */}
      <div className="bg-rose-950 text-rose-50 rounded-xl p-4 border border-rose-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <ShieldAlert className="w-6 h-6 text-rose-300 shrink-0" />
          <div>
            <h1 className="text-base font-bold">University Discipline Committee (UDC) — Restricted Case Administration</h1>
            <p className="text-xs text-rose-200">
              Confidential Case-Administration System (Not an Automated Decision Engine). All views, downloads &amp; addenda are permanently audited.
            </p>
          </div>
        </div>
        <span className="px-2.5 py-1 rounded bg-rose-900 border border-rose-700 text-[11px] font-mono">
          Need-to-Know Mandate Active
        </span>
      </div>

      {/* Case Selector Tabs */}
      <div className="flex flex-wrap gap-2">
        {cases.map((c) => (
          <button
            key={c.caseId}
            type="button"
            onClick={() => setSelectedCaseId(c.caseId)}
            className={`px-4 py-2 rounded-lg text-xs font-bold border transition ${
              c.caseId === activeCase.caseId
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
            }`}
          >
            {c.caseId} • {c.forum.split(' ')[0]}
          </button>
        ))}
      </div>

      {/* Case Dossier Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Multi-Student Incident & Safeguards */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-slate-200">
              <div>
                <span className="font-mono text-xs font-bold text-rose-700">{activeCase.caseId}</span>
                <h2 className="text-base font-bold text-slate-900 mt-0.5">{activeCase.forum}</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Incident Date: {activeCase.incidentDate} • Rule Basis: {activeCase.codeApplied}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleInspectEvidence(activeCase.caseId)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold"
              >
                <Eye className="w-3.5 h-3.5" />
                View Evidence Inventory (Logged)
              </button>
            </div>

            <div className="mt-3 p-2.5 rounded bg-slate-50 border border-slate-200 text-xs text-slate-700 flex items-center gap-2">
              <FolderArchive className="w-4 h-4 text-slate-500 shrink-0" />
              <span><strong>Physical Retrieval Register:</strong> {activeCase.almirahLocation}</span>
            </div>

            {/* Multi-Student Accused Parties */}
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mt-5 mb-3">
              Student-Specific Allegations, Show-Cause Notices &amp; Draft Proceedings (D1 / D3)
            </h3>

            <div className="space-y-3">
              {activeCase.accusedParties.map((party) => (
                <div key={party.regNo} className="border border-slate-200 rounded-lg p-4 bg-slate-50/50 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-mono text-xs font-bold text-slate-900 mr-2">{party.regNo}</span>
                      <span className="text-xs font-semibold text-slate-700">{party.name}</span>
                    </div>
                    <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-white border border-slate-300 text-slate-700">
                      Notice: {party.noticeRef}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700">{party.allegation}</p>
                  <div className="text-xs text-slate-600">
                    <strong>Service &amp; Reply Status:</strong> {party.replyStatus}
                  </div>
                  <div className="p-2 rounded bg-amber-50 border border-amber-300 text-amber-950 text-[11px] font-semibold flex items-center gap-1.5">
                    <FileWarning className="w-4 h-4 text-amber-700 shrink-0" />
                    <span>{party.draftRecommendation}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Col: Minimum-Document Checklist Gate & Registrar Dispatch */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-emerald-700" />
              UDC Agenda Readiness Gate
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 mb-4">
              Cases cannot be placed on the UDC meeting agenda unless all baseline documents are verified.
            </p>

            <ul className="space-y-2.5 text-xs">
              {[
                { key: 'complaintIntake', label: 'Signed Complaint / Source Intake Form' },
                { key: 'studentRegVerified', label: 'Student Reg#, Dept & Semester Verified' },
                { key: 'showCauseServed', label: 'Show-Cause Notice & Service Proof' },
                { key: 'writtenReplyOrNonAppearance', label: 'Written Reply or Non-Appearance Note' },
                { key: 'securityOrWardenReport', label: 'Security / Warden / Video Inventory' },
              ].map((item) => {
                const passed = activeCase.checklist[item.key];
                return (
                  <li key={item.key} className="flex items-center justify-between p-2 rounded bg-slate-50 border border-slate-200">
                    <span className="text-slate-700">{item.label}</span>
                    <span
                      className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                        passed ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {passed ? 'Verified' : 'Missing'}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-200 space-y-3">
            <div
              className={`p-3 rounded-lg text-xs font-semibold ${
                checklistComplete
                  ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                  : 'bg-rose-50 text-rose-900 border border-rose-200'
              }`}
            >
              Agenda Gate: {activeCase.agendaStatus}
            </div>

            <div className="text-xs text-slate-600">
              <strong>Registrar Office Status:</strong> {activeCase.registrarDispatch}
            </div>

            {checklistComplete && (
              <button
                type="button"
                onClick={() => handleRegistrarDispatch(activeCase.caseId)}
                className="w-full py-2.5 px-4 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center justify-center gap-2 transition"
              >
                <Send className="w-3.5 h-3.5" />
                Record Signed Proceedings &amp; Registrar Dispatch
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
