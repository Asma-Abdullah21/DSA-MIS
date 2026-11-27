import React, { createContext, useContext, useCallback, useEffect } from 'react';
import axiosClient from '../api/axiosClient';
import { useLocalStorage } from '../hooks/useLocalStorage';

const AuthContext = createContext(null);

export const ROLES = {
  DIRECTOR_DSA: 'DIRECTOR_DSA',
  DEPUTY_DIRECTOR: 'DEPUTY_DIRECTOR',
  DSA_STAFF: 'DSA_STAFF',
  UDC_SECRETARY: 'UDC_SECRETARY',
  IT_ADMIN: 'IT_ADMIN',
};

const ROLE_PERMISSIONS = {
  [ROLES.DIRECTOR_DSA]: [
    'VIEW_DIRECTOR_DASHBOARD',
    'APPROVE_WORKFLOWS',
    'REASSIGN_TASKS',
    'ACCESS_EXTERNAL_PORTALS',
    'MANAGE_CORRESPONDENCE',
    'MANAGE_SOCIETIES',
    'APPROVE_CABINET_SCORING',
    'MANAGE_EVENTS_AWARDS',
    'APPROVE_ROLL_OF_HONOUR',
    'VIEW_UDC_RESTRICTED',
    'VIEW_AUDIT_LOGS',
    'IMPORT_DATA',
  ],
  [ROLES.DEPUTY_DIRECTOR]: [
    'VIEW_DIRECTOR_DASHBOARD',
    'APPROVE_WORKFLOWS',
    'REASSIGN_TASKS',
    'MANAGE_CORRESPONDENCE',
    'MANAGE_SOCIETIES',
    'MANAGE_EVENTS_AWARDS',
    'IMPORT_DATA',
  ],
  [ROLES.DSA_STAFF]: [
    'MANAGE_CORRESPONDENCE',
    'MANAGE_SOCIETIES',
    'MANAGE_EVENTS_AWARDS',
    'IMPORT_DATA',
  ],
  [ROLES.UDC_SECRETARY]: [
    'VIEW_UDC_RESTRICTED',
    'MANAGE_UDC_CASES',
    'DISPATCH_REGISTRAR',
  ],
  [ROLES.IT_ADMIN]: [
    'VIEW_AUDIT_LOGS',
    'IMPORT_DATA',
  ],
};

const DEFAULT_USER = {
  id: 'STF-PU-001',
  name: 'Dr. Shahzeb Khan',
  designation: 'Director, Directorate of Students Affairs',
  role: ROLES.DIRECTOR_DSA,
  mfaVerified: true,
  udcMandateActive: true,
};

const DEFAULT_AUDIT_TRAIL = [
  {
    id: 'AUD-2026-9941',
    timestamp: '2026-11-18 19:15:04',
    actor: 'Dr. Shahzeb Khan (DIRECTOR_DSA)',
    action: 'SESSION_MFA_VERIFIED',
    entity: 'AuthService',
    details: '2FA hardware/OTP token verified from PU Campus IP (Persisted in localStorage)',
  },
];

export const AuthProvider = ({ children }) => {
  const [user, setUserState] = useLocalStorage('dsa_mis_admin_user', DEFAULT_USER);
  const [auditTrail, setAuditTrail] = useLocalStorage('dsa_mis_audit_trail', DEFAULT_AUDIT_TRAIL);

  useEffect(() => {
    if (user && user.mfaVerified && !window.localStorage.getItem('dsa_access_token')) {
      window.localStorage.setItem('dsa_access_token', `local-dsa-token-${user.id}`);
    }
  }, [user]);

  const setUser = useCallback(
    (nextUser) => {
      if (nextUser) {
        window.localStorage.setItem('dsa_access_token', `local-dsa-token-${nextUser.id}`);
      } else {
        window.localStorage.removeItem('dsa_access_token');
      }
      setUserState(nextUser);
    },
    [setUserState]
  );

  const hasPermission = useCallback(
    (permission) => {
      if (!user || !user.mfaVerified) return false;
      const perms = ROLE_PERMISSIONS[user.role] || [];
      return perms.includes(permission);
    },
    [user]
  );

  const logAuditEvent = useCallback(
    async (action, entity, details) => {
      const entry = {
        id: `AUD-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
        actor: user ? `${user.name} (${user.role})` : 'System / Unauthenticated',
        action,
        entity,
        details,
      };
      setAuditTrail((prev) => [entry, ...prev]);
      try {
        await axiosClient.post('/audit-logs', entry);
      } catch {
        // Silently retain localStorage buffer in standalone frontend mode
      }
    },
    [user, setAuditTrail]
  );

  const switchDemoRole = (newRole) => {
    const roleProfiles = {
      [ROLES.DIRECTOR_DSA]: {
        id: 'STF-PU-001',
        name: 'Dr. Shahzeb Khan',
        designation: 'Director DSA',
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
    setUser(roleProfiles[newRole]);
    logAuditEvent('ROLE_CONTEXT_SWITCH', 'RBAC', `Switched active workspace to ${newRole} (saved to localStorage)`);
  };

  const resetLocalStorageData = () => {
    Object.keys(window.localStorage)
      .filter((k) => k.startsWith('dsa_'))
      .forEach((k) => window.localStorage.removeItem(k));
    window.location.reload();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        hasPermission,
        logAuditEvent,
        auditTrail,
        switchDemoRole,
        resetLocalStorageData,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
