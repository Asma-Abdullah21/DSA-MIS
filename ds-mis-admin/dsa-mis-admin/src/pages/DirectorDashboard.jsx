import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Clock,
  AlertTriangle,
  CheckSquare,
  FileCheck,
  Users,
  Calendar,
  ArrowUpRight,
  RefreshCw,
} from 'lucide-react';
import ExternalPortalsWidget from '../components/ExternalPortalsWidget';
import { useAuth } from '../context/AuthContext';
import { useLocalStorage } from '../hooks/useLocalStorage';

const INITIAL_OFFICER_TASKS = [
  {
    id: 'TSK-2026-411',
    ref: 'DSA/2026/IN-1038',
    subject: 'Transport & Per-Diem Requisition — All-Pakistan Debating Championship',
    officer: 'Dr. Ayesha Siddiqui (Deputy Director)',
    ageDays: 6,
    dueDate: '2026-11-16',
    delayReason: 'Awaiting verified host invitation annexure from PUDS',
    status: 'Overdue',
  },
  {
    id: 'TSK-2026-419',
    ref: 'DSA/2026/IN-1042',
    subject: 'Cabinet Election Schedule Scrutiny — Dramatic Club',
    officer: 'Tariq Mahmood (Dealing Assistant)',
    ageDays: 3,
    dueDate: '2026-11-20',
    delayReason: 'Faculty adviser endorsement pending',
    status: 'Under review',
  },
  {
    id: 'TSK-2026-425',
    ref: 'DSA/2026/IN-1049',
    subject: 'Roll of Honour Merit Verification — Session 2025-26',
    officer: 'Dr. Ayesha Siddiqui (Deputy Director)',
    ageDays: 2,
    dueDate: '2026-11-22',
    delayReason: 'Cross-checking sports vs co-curricular exclusion rule',
    status: 'Awaiting Approval',
  },
];

const INITIAL_CHECKLIST = [
  { id: 1, text: 'Morning inward dak register reconciled with physical almirah index', done: true },
  { id: 2, text: 'Approaching 48-hour event & travel requisitions flagged to Deputy Director', done: true },
  { id: 3, text: 'Registrar Office dispatch acknowledgments verified for closed files', done: false },
  { id: 4, text: 'Society weekly progress defaulters list compiled for Thursday brief', done: false },
];

export default function DirectorDashboard() {
  const navigate = useNavigate();
  const { hasPermission, logAuditEvent } = useAuth();

  const [officerTasks, setOfficerTasks] = useLocalStorage('dsa_mis_officer_tasks', INITIAL_OFFICER_TASKS);
  const [checklist, setChecklist] = useLocalStorage('dsa_mis_secretary_checklist', INITIAL_CHECKLIST);

  const [reassignTarget, setReassignTarget] = useState(null);
  const [newOfficer, setNewOfficer] = useState('');
  const [reassignReason, setReassignReason] = useState('');

  const kpis = [
    { label: 'Awaiting My Approval', value: 7, sub: '3 Correspondence • 4 Events', route: '/correspondence', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
    { label: 'Overdue Matters', value: 4, sub: 'Avg aging: 5.2 days', route: '/correspondence', color: 'text-rose-700 bg-rose-50 border-rose-200' },
    { label: 'Active Societies', value: 18, sub: '2 Cabinets expiring soon', route: '/societies', color: 'text-sky-700 bg-sky-50 border-sky-200' },
    { label: 'Pending Event Closures', value: 5, sub: 'Receipts/certificates due', route: '/events-awards', color: 'text-amber-700 bg-amber-50 border-amber-200' },
  ];

  const handleReassignSubmit = (e) => {
    e.preventDefault();
    if (!reassignTarget || !newOfficer || !reassignReason) return;

    setOfficerTasks((prev) =>
      prev.map((t) => (t.id === reassignTarget.id ? { ...t, officer: newOfficer, delayReason: `Reassigned: ${reassignReason}` } : t))
    );
    logAuditEvent(
      'TASK_REASSIGNED',
      reassignTarget.id,
      `Reassigned ${reassignTarget.ref} from ${reassignTarget.officer} to ${newOfficer}. Reason: ${reassignReason}`
    );
    setReassignTarget(null);
    setNewOfficer('');
    setReassignReason('');
  };

  return (
    <div className="space-y-6">
      {/* Top Brief Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Director’s Actionable Dashboard</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Daily Office Brief • Wednesday, 18 November 2026 • Note: Confidential UDC allegations are isolated from general KPIs.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 font-medium">
            Awaiting External Office: <strong>6</strong>
          </span>
          <span className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 font-medium">
            Closed This Week: <strong>23</strong>
          </span>
        </div>
      </div>

      {/* Drill-Down KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <button
            key={kpi.label}
            type="button"
            onClick={() => navigate(kpi.route)}
            className="text-left bg-white border border-slate-200 hover:border-emerald-500 rounded-xl p-4 shadow-sm transition group"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">{kpi.label}</span>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600" />
            </div>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="text-2xl font-bold text-slate-900">{kpi.value}</span>
              <span className={`px-2 py-0.5 rounded text-[11px] font-medium border ${kpi.color}`}>
                Drill down
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-2">{kpi.sub}</p>
          </button>
        ))}
      </div>

      {/* Section A3: External Portals (EPADS & PU Bill Management) */}
      <ExternalPortalsWidget />

      {/* Task Aging & Secretary Compliance Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Overdue & Aging Tracker */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Clock className="w-4 h-4 text-rose-600" />
                Task Aging &amp; Officer Workload Queue
              </h2>
              <p className="text-xs text-slate-500">Track bottlenecks and reassign files with mandatory audit entries</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600 uppercase">
                  <th className="py-3 px-4">File Ref &amp; Subject</th>
                  <th className="py-3 px-4">Assigned Officer</th>
                  <th className="py-3 px-4">Aging</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {officerTasks.map((task) => (
                  <tr key={task.id} className="hover:bg-slate-50/80">
                    <td className="py-3 px-4">
                      <div className="font-mono text-xs font-semibold text-emerald-700">{task.ref}</div>
                      <div className="font-medium text-slate-800 text-xs mt-0.5">{task.subject}</div>
                      <div className="text-[11px] text-slate-500 mt-1 flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3 text-amber-600 shrink-0" />
                        {task.delayReason}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-700">{task.officer}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold ${
                          task.ageDays >= 5
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {task.ageDays} days
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      {hasPermission('REASSIGN_TASKS') && (
                        <button
                          type="button"
                          onClick={() => setReassignTarget(task)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-300 hover:bg-slate-100 text-xs font-medium text-slate-700"
                        >
                          <RefreshCw className="w-3 h-3" />
                          Reassign
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Secretary Compliance Checklist */}
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-5">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <CheckSquare className="w-4 h-4 text-emerald-700" />
            Secretary Compliance Checklist
          </h2>
          <p className="text-xs text-slate-500 mt-0.5 mb-4">Daily office administration verification (saved locally)</p>

          <ul className="space-y-3">
            {checklist.map((item) => (
              <li key={item.id} className="flex items-start gap-2.5 text-xs">
                <input
                  id={`chk-${item.id}`}
                  type="checkbox"
                  checked={item.done}
                  onChange={() =>
                    setChecklist((prev) =>
                      prev.map((c) => (c.id === item.id ? { ...c, done: !c.done } : c))
                    )
                  }
                  className="mt-0.5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                />
                <label
                  htmlFor={`chk-${item.id}`}
                  className={`cursor-pointer ${item.done ? 'line-through text-slate-400' : 'text-slate-700'}`}
                >
                  {item.text}
                </label>
              </li>
            ))}
          </ul>

          <div className="mt-6 pt-4 border-t border-slate-200 text-xs text-slate-500 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5"><FileCheck className="w-3.5 h-3.5 text-emerald-600" /> Pending Approvals</span>
              <strong className="text-slate-800">7</strong>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5 text-sky-600" /> Cabinet Terms Expiring</span>
              <strong className="text-slate-800">2</strong>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-amber-600" /> Events Next 7 Days</span>
              <strong className="text-slate-800">4</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Audited Reassignment Modal */}
      {reassignTarget && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center p-4 z-50">
          <form
            onSubmit={handleReassignSubmit}
            className="bg-white rounded-xl max-w-md w-full p-6 border border-slate-200 shadow-xl space-y-4"
          >
            <h3 className="text-base font-bold text-slate-900">Reassign Task ({reassignTarget.ref})</h3>
            <p className="text-xs text-slate-600">{reassignTarget.subject}</p>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Target Officer</label>
              <select
                required
                value={newOfficer}
                onChange={(e) => setNewOfficer(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
              >
                <option value="">Select authorized DSA officer...</option>
                <option value="Dr. Ayesha Siddiqui (Deputy Director)">Dr. Ayesha Siddiqui (Deputy Director)</option>
                <option value="Mian Usman Khalid (Assistant Director)">Mian Usman Khalid (Assistant Director)</option>
                <option value="Tariq Mahmood (Dealing Assistant)">Tariq Mahmood (Dealing Assistant)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Mandatory Audit Reason</label>
              <textarea
                required
                rows={2}
                value={reassignReason}
                onChange={(e) => setReassignReason(e.target.value)}
                placeholder="State reason for file movement log..."
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setReassignTarget(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-xs font-semibold bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg"
              >
                Confirm &amp; Log Movement
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
