import React from 'react';
import { UploadCloud, FileSpreadsheet, AlertTriangle, CheckCircle2, History } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLocalStorage } from '../hooks/useLocalStorage';

export default function DataImportAndAudit() {
  const { auditTrail, logAuditEvent } = useAuth();
  const [importBatch, setImportBatch] = useLocalStorage('dsa_mis_import_batch', null);

  const simulateExcelValidation = () => {
    const batch = {
      fileName: 'PU_Society_Members_Fall2026_Batch04.xlsx',
      totalRows: 120,
      validRows: 117,
      errorRows: [
        { row: 14, regNo: '2023-CS-114', error: 'Duplicate membership record in SOC-PUDS (Skipped)' },
        { row: 59, regNo: 'INVALID-99', error: 'Registration number format failed PU regex check' },
        { row: 103, regNo: '2021-BBA-012', error: 'Student status marked Graduated/Inactive in master reference' },
      ],
      committed: false,
    };
    setImportBatch(batch);
    logAuditEvent('EXCEL_IMPORT_VALIDATED', batch.fileName, 'Validated 120 rows: 117 clean, 3 flagged');
  };

  const commitValidRows = () => {
    setImportBatch((prev) => ({ ...prev, committed: true }));
    logAuditEvent(
      'EXCEL_IMPORT_COMMITTED',
      importBatch.fileName,
      `Committed ${importBatch.validRows} validated records; preserved original file provenance in localStorage`
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Validated Data Import Wizard &amp; Immutable Audit Trail</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Excel/CSV reconciliation with duplicate rejection &amp; append-only activity logging (persisted in localStorage)
        </p>
      </div>

      {/* Excel Import Wizard */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <FileSpreadsheet className="w-4 h-4 text-emerald-700" />
              Student &amp; Legacy Record Import Wizard
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Validates registration numbers, detects duplicates, preserves original upload &amp; supports batch rollback.
            </p>
          </div>
          <button
            type="button"
            onClick={simulateExcelValidation}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition"
          >
            <UploadCloud className="w-4 h-4" />
            Upload &amp; Validate Sample XLSX
          </button>
        </div>

        {importBatch && (
          <div className="mt-5 border border-slate-200 rounded-lg p-4 bg-slate-50 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs">
                <span className="font-bold text-slate-900">{importBatch.fileName}</span>
                <span className="ml-3 text-emerald-700 font-semibold">{importBatch.validRows} Valid Rows</span>
                <span className="ml-3 text-rose-700 font-semibold">{importBatch.errorRows.length} Rejected Rows</span>
              </div>
              {!importBatch.committed ? (
                <button
                  type="button"
                  onClick={commitValidRows}
                  className="px-3.5 py-1.5 rounded bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold"
                >
                  Commit {importBatch.validRows} Clean Rows &amp; Download Error Report
                </button>
              ) : (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" /> Batch Committed with Provenance ID
                </span>
              )}
            </div>

            <div className="bg-white border border-rose-200 rounded-lg overflow-hidden">
              <div className="px-3 py-2 bg-rose-50 border-b border-rose-200 text-xs font-bold text-rose-900 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" />
                Row-Level Validation &amp; Duplicate Exceptions
              </div>
              <ul className="divide-y divide-slate-100 text-xs">
                {importBatch.errorRows.map((err) => (
                  <li key={err.row} className="px-3 py-2 flex items-center justify-between">
                    <span>
                      <strong className="font-mono text-slate-800">Row {err.row}</strong> ({err.regNo}): {err.error}
                    </span>
                    <span className="text-[11px] text-rose-700 font-medium">Excluded</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* Append-Only Audit Log */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <History className="w-4 h-4 text-slate-700" />
            Append-Only Institutional Activity &amp; Security Audit Trail
          </h2>
          <p className="text-xs text-slate-500">
            Captures logins, workflow approvals, task reassignments, external portal launches &amp; UDC access events.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase">
                <th className="py-2.5 px-4">Audit ID &amp; Timestamp</th>
                <th className="py-2.5 px-4">Actor &amp; Role</th>
                <th className="py-2.5 px-4">Event Action</th>
                <th className="py-2.5 px-4">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {auditTrail.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50">
                  <td className="py-2.5 px-4 font-mono text-slate-600">
                    <div className="font-semibold text-slate-800">{log.id}</div>
                    <div>{log.timestamp}</div>
                  </td>
                  <td className="py-2.5 px-4 font-medium text-slate-800">{log.actor}</td>
                  <td className="py-2.5 px-4">
                    <span className="px-2 py-0.5 rounded bg-slate-100 border border-slate-300 font-mono text-[11px] font-semibold">
                      {log.action}
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-slate-700">{log.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
