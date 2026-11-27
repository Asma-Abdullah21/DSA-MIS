import React, { useState } from 'react';
import { ShieldCheck, KeyRound } from 'lucide-react';
import { useAuth, ROLES } from '../context/AuthContext';

export default function LoginMfa() {
  const { setUser, logAuditEvent } = useAuth();
  const [staffId, setStaffId] = useState('director.dsa@pu.edu.pk');
  const [selectedRole, setSelectedRole] = useState(ROLES.DIRECTOR_DSA);
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState('CREDENTIALS');

  const handleCredentialsSubmit = (e) => {
    e.preventDefault();
    setStep('MFA');
  };

  const handleMfaSubmit = (e) => {
    e.preventDefault();
    const roleMap = {
      [ROLES.DIRECTOR_DSA]: {
        id: 'STF-PU-001',
        name: 'Prof. Dr. Shahzad Khan',
        designation: 'Director, Directorate of Students Affairs',
        role: ROLES.DIRECTOR_DSA,
        mfaVerified: true,
        udcMandateActive: true,
      },
      [ROLES.DEPUTY_DIRECTOR]: {
        id: 'STF-PU-004',
        name: 'Dr. Ayesha Siddiqui',
        designation: 'Deputy Director DSA',
        role: ROLES.DEPUTY_DIRECTOR,
        mfaVerified: true,
        udcMandateActive: false,
      },
      [ROLES.DSA_STAFF]: {
        id: 'STF-PU-012',
        name: 'Tariq Mahmood',
        designation: 'Senior Dealing Assistant (Records)',
        role: ROLES.DSA_STAFF,
        mfaVerified: true,
        udcMandateActive: false,
      },
      [ROLES.UDC_SECRETARY]: {
        id: 'STF-PU-009',
        name: 'Adv. Kamran Farooq',
        designation: 'Secretary, University Discipline Committee',
        role: ROLES.UDC_SECRETARY,
        mfaVerified: true,
        udcMandateActive: true,
      },
    };

    const profile = roleMap[selectedRole];
    setUser(profile);
    logAuditEvent(
      'ADMIN_LOGIN_SUCCESS',
      'AuthService',
      `Authenticated ${staffId} (${selectedRole}) with 2FA; session persisted in localStorage`
    );
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border border-slate-200 p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 rounded-xl bg-emerald-700 text-white flex items-center justify-center font-bold text-lg">
            PU
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900">DSA-MIS Staff Portal</h1>
            <p className="text-xs text-slate-500">University of the Punjab, Lahore • LocalStorage Session</p>
          </div>
        </div>

        {step === 'CREDENTIALS' ? (
          <form onSubmit={handleCredentialsSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Official PU Email / Staff ID</label>
              <input
                type="email"
                required
                value={staffId}
                onChange={(e) => setStaffId(e.target.value)}
                className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Administrative Role</label>
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-600 focus:outline-none"
              >
                <option value={ROLES.DIRECTOR_DSA}>Director DSA</option>
                <option value={ROLES.DEPUTY_DIRECTOR}>Deputy Director DSA</option>
                <option value={ROLES.DSA_STAFF}>DSA Case/Records Staff</option>
                <option value={ROLES.UDC_SECRETARY}>UDC Secretary</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
              <input
                type="password"
                required
                defaultValue="••••••••••••"
                className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-600 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-lg text-sm transition"
            >
              Continue to 2FA Verification
            </button>
          </form>
        ) : (
          <form onSubmit={handleMfaSubmit} className="space-y-4">
            <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center gap-2">
              <KeyRound className="w-4 h-4 shrink-0" />
              <span>Enter any 6-digit authenticator code (e.g., 123456). Your session will be saved in localStorage.</span>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Two-Factor Authentication Code</label>
              <input
                type="text"
                maxLength={6}
                required
                placeholder="123456"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-center tracking-widest font-mono text-base focus:ring-2 focus:ring-emerald-600 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-lg text-sm flex items-center justify-center gap-2 transition"
            >
              <ShieldCheck className="w-4 h-4" />
              Verify &amp; Save Session Locally
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
