import React, { useState } from 'react';
import { ExternalLink, ShieldAlert, Info, Lock, CheckCircle2, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function ExternalPortalsWidget() {
  const { hasPermission, logAuditEvent } = useAuth();
  const [launchNotice, setLaunchNotice] = useState(null);

  if (!hasPermission('ACCESS_EXTERNAL_PORTALS')) {
    return null;
  }

  const handlePortalLaunch = (portalName, url) => {
    logAuditEvent(
      'EXTERNAL_PORTAL_LAUNCH',
      portalName,
      `Authorized officer launched native portal (${url || 'Access Instructions'}) via Director Dashboard`
    );
    setLaunchNotice(`Audit logged: Opening ${portalName} in a separate authenticated browser session.`);
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section aria-labelledby="external-portals-heading" className="bg-white border border-slate-200 rounded-xl shadow-sm p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200">
        <div>
          <h2 id="external-portals-heading" className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Lock className="w-4 h-4 text-emerald-700" />
            External Systems Monitoring &amp; Authorized Access (Director Scope Only)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Read-only monitoring &amp; native sign-in launch. Tender awards, bid submissions, and bill approvals remain exclusively in source systems.
          </p>
        </div>
        <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-800 border border-amber-200">
          Zero Credential Storage • Provider MFA Enforced
        </span>
      </div>

      {launchNotice && (
        <div className="mt-3 px-3.5 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center justify-between">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            {launchNotice}
          </span>
          <button type="button" onClick={() => setLaunchNotice(null)} className="underline font-medium">
            Dismiss
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-4">
        {/* A3.1 Punjab E-Procurement Portal (EPADS) */}
        <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/70 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                  Gov. of Punjab • PPRA
                </span>
                <h3 className="text-base font-bold text-slate-900">Punjab E-Procurement / EPADS</h3>
              </div>
              <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-slate-200 text-slate-700">
                Status: Manually updated
              </span>
            </div>

            <div className="mt-3 p-3 rounded bg-white border border-slate-200 text-xs text-slate-600 space-y-1.5">
              <p className="flex items-start gap-1.5">
                <Info className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Embedding Policy Fallback:</strong> EPADS enforces strict <code>X-Frame-Options</code> / CSP headers and OTP/CAPTCHA authentication. Direct iframe embedding is disabled to preserve portal security.
                </span>
              </p>
              <p className="text-slate-500 pl-5">
                <strong>Scope:</strong> DSA Procuring-Agency Role Only • <strong>Last Verified Check:</strong> 18 Nov 2026, 10:30 AM
              </p>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between gap-3">
            <span className="text-[11px] text-slate-500 font-mono truncate">https://punjab.eprocure.gov.pk/</span>
            <button
              type="button"
              onClick={() => handlePortalLaunch('Punjab E-Procurement (EPADS)', 'https://punjab.eprocure.gov.pk/')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold shrink-0 transition"
            >
              Launch Official EPADS
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* A3.2 University of the Punjab Bill Management System */}
        <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/70 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-700">
                  PU IT / Treasurer Office
                </span>
                <h3 className="text-base font-bold text-slate-900">PU Bill Management System</h3>
              </div>
              <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-amber-100 text-amber-800">
                Feed: Not available
              </span>
            </div>

            <div className="mt-3 p-3 rounded bg-white border border-slate-200 text-xs text-slate-600 space-y-1.5">
              <p className="flex items-start gap-1.5">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Connector Awaiting IT/Finance Sign-Off:</strong> Official internal endpoint URL, read-only bill feed schema, and DSA departmental scope are pending PU IT/Finance confirmation.
                </span>
              </p>
              <p className="text-slate-500 pl-5">
                <strong>Guardrail:</strong> Read-only view of DSA bills only; no bill creation, approval, or payment execution in DSA-MIS.
              </p>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between gap-3">
            <span className="text-[11px] text-slate-500">Connector ID: EXT-PU-BMS-02</span>
            <button
              type="button"
              onClick={() => handlePortalLaunch('PU Bill Management System', null)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold shrink-0 transition"
            >
              View Access Instructions
              <ShieldAlert className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
