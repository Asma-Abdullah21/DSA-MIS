import React from 'react';
import { Calendar, Award, CheckCircle2, AlertCircle, FileSpreadsheet } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLocalStorage } from '../hooks/useLocalStorage';

const INITIAL_ACHIEVEMENTS = [
  {
    id: 'ACH-2026-301',
    studentReg: '2023-CS-114',
    studentName: 'Zainab Tariq',
    eventId: 'PUDS-20261014-02',
    competition: 'National English Parliamentary Debates',
    domain: 'Co-Curricular (Eligible for DSA Roll of Honour)',
    position: '1st Position (Best Speaker)',
    claimStatus: 'Verified',
    rollOfHonourPoints: 50,
  },
  {
    id: 'ACH-2026-308',
    studentReg: '2022-BBA-088',
    studentName: 'Omar Farooq',
    eventId: 'EXT-SPRT-019',
    competition: 'HEC Inter-Varsity Athletics Championship',
    domain: 'Sports (Excluded from Co-Curricular Roll of Honour)',
    position: 'Gold Medal (400m)',
    claimStatus: 'Verified',
    rollOfHonourPoints: 0,
  },
  {
    id: 'ACH-2026-315',
    studentReg: '2023-ENG-041',
    studentName: 'Amna Bashir',
    eventId: 'PUDS-20261014-02',
    competition: 'National English Parliamentary Debates',
    domain: 'Co-Curricular (Eligible for DSA Roll of Honour)',
    position: '2nd Position',
    claimStatus: 'Disputed / Duplicate Check',
    rollOfHonourPoints: 40,
  },
];

export default function EventsAndRollOfHonour() {
  const { hasPermission, logAuditEvent } = useAuth();
  const [achievements, setAchievements] = useLocalStorage('dsa_mis_achievements', INITIAL_ACHIEVEMENTS);

  const events = [
    {
      eventId: 'PUDS-20261124-01',
      title: '27th All-Pakistan Bilingual Declamation Contest',
      host: 'HEC / GCU Lahore',
      preEvent: {
        proposedTeam: '3 Speakers + 1 Adviser',
        requestedBudget: 'PKR 45,000 (Travel & Registration)',
        approvalStatus: 'Approved',
      },
      postEvent: {
        status: 'Awaiting Post-Event Closure',
        actualParticipation: 'Pending host certificate upload',
        expenseReconciliation: 'Unreconciled advance',
      },
    },
    {
      eventId: 'PUAC-20261102-01',
      title: 'National Youth Leadership & Trekking Camp — Nathia Gali',
      host: 'Higher Education Department Punjab',
      preEvent: {
        proposedTeam: '18 Students + 2 Faculty Advisers',
        requestedBudget: 'PKR 160,000 (Coaster & Stay)',
        approvalStatus: 'Approved',
      },
      postEvent: {
        status: 'Closed & Reconciled',
        actualParticipation: '17 Attended (1 Medical Substitution Logged)',
        expenseReconciliation: 'PKR 154,200 Verified • PKR 5,800 Refunded',
      },
    },
  ];

  const verifyClaim = (achId, studentName) => {
    setAchievements((prev) =>
      prev.map((a) => (a.id === achId ? { ...a, claimStatus: 'Verified' } : a))
    );
    logAuditEvent('ACHIEVEMENT_VERIFIED', achId, `Verified achievement claim for ${studentName}`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Events Lifecycle &amp; Student Achievement Ledger</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Pre-event vs. post-event reconciliation &amp; deduplicated Roll of Honour merit governance (Module C)
        </p>
      </div>

      {/* C1: Two-Stage Event Lifecycle */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-emerald-700" />
            Event Intake &amp; Post-Event Closure Reconciliation
          </h2>
        </div>

        <div className="divide-y divide-slate-200">
          {events.map((ev) => (
            <div key={ev.eventId} className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
              <div className="lg:col-span-4">
                <span className="font-mono text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                  {ev.eventId}
                </span>
                <h3 className="text-sm font-bold text-slate-900 mt-1.5">{ev.title}</h3>
                <p className="text-xs text-slate-500 mt-0.5">Host: {ev.host}</p>
              </div>

              <div className="lg:col-span-4 bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs space-y-1">
                <div className="font-semibold text-slate-700 uppercase text-[11px]">Stage 1: Pre-Event Intake</div>
                <div><strong>Proposed:</strong> {ev.preEvent.proposedTeam}</div>
                <div><strong>Requisition:</strong> {ev.preEvent.requestedBudget}</div>
                <div className="text-emerald-700 font-semibold">Status: {ev.preEvent.approvalStatus}</div>
              </div>

              <div className="lg:col-span-4 bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs space-y-1">
                <div className="font-semibold text-slate-700 uppercase text-[11px]">Stage 2: Post-Event Closure</div>
                <div><strong>Participation:</strong> {ev.postEvent.actualParticipation}</div>
                <div><strong>Accounts:</strong> {ev.postEvent.expenseReconciliation}</div>
                <div
                  className={`font-semibold ${
                    ev.postEvent.status.includes('Closed') ? 'text-emerald-700' : 'text-amber-700'
                  }`}
                >
                  Status: {ev.postEvent.status}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* C2: Deduplicated Achievement Ledger & Roll of Honour */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Award className="w-4 h-4 text-emerald-700" />
              Deduplicated Achievement Ledger &amp; Roll of Honour Merit Sheet
            </h2>
            <p className="text-xs text-slate-500">
              Policy Enforcement: Co-curricular distinctions are scored separately from PU Directorate of Sports awards.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium">
            <FileSpreadsheet className="w-3.5 h-3.5" /> Explainable Merit Policy v2026.1
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600 uppercase">
                <th className="py-3 px-4">Student &amp; Event Link</th>
                <th className="py-3 px-4">Distinction &amp; Policy Domain</th>
                <th className="py-3 px-4">Roll of Honour Score</th>
                <th className="py-3 px-4">Verification State</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {achievements.map((ach) => (
                <tr key={ach.id} className="hover:bg-slate-50">
                  <td className="py-3.5 px-4">
                    <div className="font-semibold text-xs text-slate-900">{ach.studentName}</div>
                    <div className="font-mono text-[11px] text-emerald-700">{ach.studentReg} • {ach.eventId}</div>
                  </td>
                  <td className="py-3.5 px-4 text-xs">
                    <div className="font-medium text-slate-800">{ach.competition} — {ach.position}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{ach.domain}</div>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs font-bold text-slate-800">
                    {ach.rollOfHonourPoints > 0 ? `${ach.rollOfHonourPoints} pts` : 'N/A (Sports)'}
                  </td>
                  <td className="py-3.5 px-4">
                    {ach.claimStatus === 'Verified' ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
                        <CheckCircle2 className="w-3 h-3" /> Verified
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">
                        <AlertCircle className="w-3 h-3" /> {ach.claimStatus}
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    {ach.claimStatus !== 'Verified' && hasPermission('APPROVE_ROLL_OF_HONOUR') && (
                      <button
                        type="button"
                        onClick={() => verifyClaim(ach.id, ach.studentName)}
                        className="px-3 py-1 rounded bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold"
                      >
                        Resolve &amp; Verify
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
