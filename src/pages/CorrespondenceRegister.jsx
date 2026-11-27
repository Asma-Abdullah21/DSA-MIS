import React, { useState } from 'react';
import { FileText, Plus, FolderArchive, CheckCircle2, RotateCcw, Send } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLocalStorage } from '../hooks/useLocalStorage';

const INITIAL_RECORDS = [
  {
    id: 'DSA/2026/IN-1042',
    direction: 'Inward',
    date: '2026-11-16',
    senderOrRecipient: 'Higher Education Commission (HEC), Islamabad',
    subject: 'Invitation for 27th All-Pakistan Inter-University Declamation Contest',
    channel: 'Official Dak / Email',
    classification: 'General Co-Curricular',
    linkedEntity: 'SOC-PUDS',
    almirahRef: 'Almirah-02 / Shelf-A / File-14',
    status: 'Under review',
    outwardRef: null,
  },
  {
    id: 'DSA/2026/IN-1045',
    direction: 'Inward',
    date: '2026-11-17',
    senderOrRecipient: 'Chairman, Department of Computer Science (PUCIT)',
    subject: 'Student Bona Fide & Conduct Verification for International Hackathon',
    channel: 'Hardcopy Dak',
    classification: 'Verification',
    linkedEntity: '2023-CS-114',
    almirahRef: 'Almirah-01 / Shelf-C / File-09',
    status: 'Submitted',
    outwardRef: null,
  },
  {
    id: 'DSA/2026/OUT-0891',
    direction: 'Outward',
    date: '2026-11-15',
    senderOrRecipient: 'Resident Officer-I / Transport Wing, PU',
    subject: 'Requisition of 2 Coasters for PU Adventure Club Study Tour',
    channel: 'Official Dispatch Register',
    classification: 'Logistics',
    linkedEntity: 'PUAC-20261128-01',
    almirahRef: 'Almirah-03 / Shelf-B / File-22',
    status: 'Approved',
    outwardRef: 'DSA/2026/OUT-0891',
  },
];

export default function CorrespondenceRegister() {
  const { hasPermission, logAuditEvent, user } = useAuth();
  const [showNewForm, setShowNewForm] = useState(false);
  const [records, setRecords] = useLocalStorage('dsa_mis_correspondence_records', INITIAL_RECORDS);

  const [newEntry, setNewEntry] = useState({
    senderOrRecipient: '',
    subject: '',
    channel: 'Hardcopy Dak',
    classification: 'General Co-Curricular',
    linkedEntity: '',
    almirahRef: '',
  });

  const handleRegisterInward = (e) => {
    e.preventDefault();
    const nextNum = 1050 + records.length;
    const created = {
      id: `DSA/2026/IN-${nextNum}`,
      direction: 'Inward',
      date: '2026-11-18',
      ...newEntry,
      status: 'Submitted',
      outwardRef: null,
    };
    setRecords((prev) => [created, ...prev]);
    logAuditEvent('INWARD_REGISTERED', created.id, `Registered inward dak from ${created.senderOrRecipient}`);
    setShowNewForm(false);
    setNewEntry({
      senderOrRecipient: '',
      subject: '',
      channel: 'Hardcopy Dak',
      classification: 'General Co-Curricular',
      linkedEntity: '',
      almirahRef: '',
    });
  };

  const transitionStatus = (recordId, nextStatus) => {
    setRecords((prev) =>
      prev.map((rec) => {
        if (rec.id !== recordId) return rec;
        const outwardRef =
          nextStatus === 'Approved' && !rec.outwardRef
            ? `DSA/2026/OUT-${Math.floor(900 + Math.random() * 99)}`
            : rec.outwardRef;
        return { ...rec, status: nextStatus, outwardRef };
      })
    );
    logAuditEvent(
      'CORRESPONDENCE_STATE_CHANGE',
      recordId,
      `Transitioned ${recordId} to "${nextStatus}" by ${user?.name}`
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">DSA E-Office Correspondence Register</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Inward/Outward tracking, official template issuance &amp; hybrid physical almirah indexing (Module A1)
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowNewForm(!showNewForm)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition"
        >
          <Plus className="w-4 h-4" />
          Register Inward Dak
        </button>
      </div>

      {showNewForm && (
        <form
          onSubmit={handleRegisterInward}
          className="bg-white border border-emerald-200 rounded-xl p-5 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <div className="md:col-span-2">
            <h2 className="text-sm font-bold text-slate-900">New Inward Correspondence Intake</h2>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Sender Office / Institution</label>
            <input
              type="text"
              required
              value={newEntry.senderOrRecipient}
              onChange={(e) => setNewEntry({ ...newEntry, senderOrRecipient: e.target.value })}
              placeholder="e.g., Registrar Office / HEC / Society Adviser"
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Physical Almirah / Shelf Ref</label>
            <input
              type="text"
              required
              value={newEntry.almirahRef}
              onChange={(e) => setNewEntry({ ...newEntry, almirahRef: e.target.value })}
              placeholder="e.g., Almirah-02 / Shelf-B / File-19"
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1">Subject</label>
            <input
              type="text"
              required
              value={newEntry.subject}
              onChange={(e) => setNewEntry({ ...newEntry, subject: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Linked Entity (Society / Event / Reg#)</label>
            <input
              type="text"
              value={newEntry.linkedEntity}
              onChange={(e) => setNewEntry({ ...newEntry, linkedEntity: e.target.value })}
              placeholder="SOC-PUDS or 2023-CS-114"
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Channel</label>
            <select
              value={newEntry.channel}
              onChange={(e) => setNewEntry({ ...newEntry, channel: e.target.value })}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            >
              <option>Hardcopy Dak</option>
              <option>Official Email</option>
              <option>Hand-Delivered Application</option>
            </select>
          </div>
          <div className="md:col-span-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowNewForm(false)}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold bg-emerald-700 text-white rounded-lg"
            >
              Generate Immutable Inward ID
            </button>
          </div>
        </form>
      )}

      {/* Correspondence Table */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600 uppercase">
                <th className="py-3 px-4">Immutable Ref</th>
                <th className="py-3 px-4">Sender / Subject</th>
                <th className="py-3 px-4">Hybrid File Location</th>
                <th className="py-3 px-4">Workflow State</th>
                <th className="py-3 px-4 text-right">Routing &amp; Issuance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {records.map((rec) => (
                <tr key={rec.id} className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 align-top">
                    <span className="font-mono text-xs font-bold text-emerald-700 block">{rec.id}</span>
                    <span className="text-[11px] text-slate-500">{rec.date} • {rec.direction}</span>
                    {rec.outwardRef && (
                      <span className="mt-1 inline-block font-mono text-[11px] bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded">
                        Issued: {rec.outwardRef}
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 align-top">
                    <div className="text-xs font-semibold text-slate-900">{rec.senderOrRecipient}</div>
                    <div className="text-xs text-slate-700 mt-0.5">{rec.subject}</div>
                    {rec.linkedEntity && (
                      <span className="mt-1 inline-block text-[11px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                        Linked: {rec.linkedEntity}
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 align-top text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <FolderArchive className="w-3.5 h-3.5 text-slate-400" />
                      {rec.almirahRef}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 align-top">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                        rec.status === 'Approved'
                          ? 'bg-emerald-100 text-emerald-800'
                          : rec.status === 'Returned for correction'
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {rec.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 align-top text-right space-x-1.5">
                    {rec.status !== 'Approved' && (
                      <>
                        <button
                          type="button"
                          onClick={() => transitionStatus(rec.id, 'Returned for correction')}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded border border-slate-300 hover:bg-amber-50 text-xs text-slate-700"
                          title="Return for Correction"
                        >
                          <RotateCcw className="w-3 h-3" />
                          Return
                        </button>
                        {hasPermission('APPROVE_WORKFLOWS') ? (
                          <button
                            type="button"
                            onClick={() => transitionStatus(rec.id, 'Approved')}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold"
                          >
                            <CheckCircle2 className="w-3 h-3" />
                            Approve &amp; Issue
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => transitionStatus(rec.id, 'Under review')}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 text-white text-xs font-semibold"
                          >
                            <Send className="w-3 h-3" />
                            Forward for Approval
                          </button>
                        )}
                      </>
                    )}
                    {rec.status === 'Approved' && (
                      <span className="inline-flex items-center gap-1 text-xs text-emerald-700 font-medium">
                        <FileText className="w-3.5 h-3.5" /> Letterhead PDF Ready
                      </span>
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
