import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth, ROLES } from './context/AuthContext';
import AdminLayout from './components/AdminLayout';
import LoginMfa from './pages/LoginMfa';
import DirectorDashboard from './pages/DirectorDashboard';
import CorrespondenceRegister from './pages/CorrespondenceRegister';
import SocietyGovernance from './pages/SocietyGovernance';
import EventsAndRollOfHonour from './pages/EventsAndRollOfHonour';
import UdcWorkspace from './pages/UdcWorkspace';
import DataImportAndAudit from './pages/DataImportAndAudit';

function ProtectedAdminRoutes() {
  const { user } = useAuth();

  if (!user || !user.mfaVerified) {
    return <LoginMfa />;
  }

  // Default landing page based on least-privilege role
  const defaultRoute =
    user.role === ROLES.UDC_SECRETARY
      ? '/udc'
      : user.role === ROLES.DSA_STAFF
      ? '/correspondence'
      : '/dashboard';

  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route path="/dashboard" element={<DirectorDashboard />} />
        <Route path="/correspondence" element={<CorrespondenceRegister />} />
        <Route path="/societies" element={<SocietyGovernance />} />
        <Route path="/events-awards" element={<EventsAndRollOfHonour />} />
        <Route path="/udc" element={<UdcWorkspace />} />
        <Route path="/import-audit" element={<DataImportAndAudit />} />
        <Route path="*" element={<Navigate to={defaultRoute} replace />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ProtectedAdminRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
