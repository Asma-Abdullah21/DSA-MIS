import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Users,
  Award,
  ShieldAlert,
  UploadCloud,
  Search,
  Lock,
  ShieldCheck,
  LogOut,
  Bell,
  RotateCcw,
} from 'lucide-react';
import { useAuth, ROLES } from '../context/AuthContext';

export default function AdminLayout() {
  const { user, hasPermission, switchDemoRole, setUser, logAuditEvent, resetLocalStorageData } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const navigate = useNavigate();

  const navItems = [
    {
      to: '/dashboard',
      label: 'Director Dashboard & Portals',
      icon: LayoutDashboard,
      visible: hasPermission('VIEW_DIRECTOR_DASHBOARD'),
    },
    {
      to: '/correspondence',
      label: 'E-Office Correspondence',
      icon: FileText,
      visible: hasPermission('MANAGE_CORRESPONDENCE'),
    },
    {
      to: '/societies',
      label: 'Societies & Cabinets',
      icon: Users,
      visible: hasPermission('MANAGE_SOCIETIES'),
    },
    {
      to: '/events-awards',
      label: 'Events & Roll of Honour',
      icon: Award,
      visible: hasPermission('MANAGE_EVENTS_AWARDS'),
    },
    {
      to: '/udc',
      label: 'UDC Case Management',
      icon: ShieldAlert,
      visible: hasPermission('VIEW_UDC_RESTRICTED'),
      restricted: true,
    },
    {
      to: '/import-audit',
      label: 'Data Import & Audit Trail',
      icon: UploadCloud,
      visible: hasPermission('IMPORT_DATA') || hasPermission('VIEW_AUDIT_LOGS'),
    },
  ];

  const handleSearch = (e) => {
    const q = e.target.value;
    setSearchQuery(q);
    if (q.trim().length < 2) {
      setSearchResults([]);
      return;
    }
    // Access-controlled index (excludes confidential UDC case narratives)
    const index = [
      { type: 'Inward Ref', id: 'DSA/2026/IN-1042', title: 'HEC Inter-University Declamation Invitation', route: '/correspondence' },
      { type: 'Event ID', id: 'PUDS-20261124-01', title: 'All-Pakistan Bilingual Declamation Contest', route: '/events-awards' },
      { type: 'Society', id: 'SOC-PUDS', title: 'Punjab University Debating Society', route: '/societies' },
      { type: 'Student Reg', id: '2023-CS-114', title: 'Zainab Tariq (BSCS 7th Sem - Verified)', route: '/societies' },
    ];
    setSearchResults(
      index.filter(
        (item) =>
          item.id.toLowerCase().includes(q.toLowerCase()) ||
          item.title.toLowerCase().includes(q.toLowerCase())
      )
    );
  };

  const handleLogout = () => {
    logAuditEvent('ADMIN_LOGOUT', 'AuthService', `Signed out ${user?.name} and cleared localStorage session`);
    setUser(null);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex text-slate-900">
      {/* Left Navigation Sidebar */}
      <aside className="w-72 bg-slate-900 text-slate-100 flex flex-col shrink-0">
        <div className="p-5 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-emerald-600 flex items-center justify-center font-bold text-white">
              PU
            </div>
            <div>
              <h1 className="font-bold text-sm tracking-wide text-white">DSA-MIS ADMIN</h1>
              <p className="text-xs text-slate-400">University of the Punjab, Lahore</p>
            </div>
          </div>
          <div className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-950/80 border border-emerald-700/60 text-emerald-300 text-xs">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>2FA Verified • LocalStorage Sync</span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto" aria-label="Primary Admin Navigation">
          {navItems
            .filter((item) => item.visible)
            .map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition ${
                      isActive
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`
                  }
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-4 h-4 shrink-0" />
                    {item.label}
                  </span>
                  {item.restricted && (
                    <span className="px-1.5 py-0.5 text-[10px] uppercase tracking-wider bg-rose-900/90 text-rose-200 border border-rose-700 rounded">
                      Restricted
                    </span>
                  )}
                </NavLink>
              );
            })}
        </nav>

        {/* Role Context Switcher & LocalStorage Reset */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/50 space-y-3">
          <div>
            <label htmlFor="role-switcher" className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1.5">
              Active Admin Role (RBAC Preview)
            </label>
            <select
              id="role-switcher"
              value={user?.role}
              onChange={(e) => switchDemoRole(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-md px-2.5 py-1.5 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value={ROLES.DIRECTOR_DSA}>Director DSA (Full + Portals + UDC)</option>
              <option value={ROLES.DEPUTY_DIRECTOR}>Deputy Director (Delegated Ops)</option>
              <option value={ROLES.DSA_STAFF}>DSA Case/Records Staff</option>
              <option value={ROLES.UDC_SECRETARY}>UDC Secretary (Disciplinary Only)</option>
            </select>
          </div>

          <button
            type="button"
            onClick={resetLocalStorageData}
            className="w-full flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded border border-slate-700 hover:bg-slate-800 text-[11px] text-slate-300 transition"
          >
            <RotateCcw className="w-3 h-3" />
            Reset LocalStorage Demo Data
          </button>
        </div>
      </aside>

      {/* Main Content Shell */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between gap-4 sticky top-0 z-20">
          {/* Access-Controlled Search */}
          <div className="relative w-full max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearch}
              placeholder="Search Inward Ref, Event ID, Society, Student Reg#..."
              aria-label="Global access-controlled search"
              className="w-full pl-9 pr-4 py-1.5 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
            />
            {searchResults.length > 0 && (
              <div className="absolute left-0 right-0 mt-1.5 bg-white border border-slate-200 rounded-lg shadow-lg overflow-hidden z-30">
                <div className="px-3 py-1.5 bg-slate-50 border-b border-slate-200 text-[11px] text-slate-500 flex items-center justify-between">
                  <span>Authorized Records Only</span>
                  <span className="inline-flex items-center gap-1">
                    <Lock className="w-3 h-3" /> UDC Narratives Excluded
                  </span>
                </div>
                {searchResults.map((res) => (
                  <button
                    key={res.id}
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSearchResults([]);
                      navigate(res.route);
                    }}
                    className="w-full text-left px-3.5 py-2 hover:bg-emerald-50 flex items-center justify-between text-sm border-b last:border-b-0 border-slate-100"
                  >
                    <div>
                      <span className="font-mono text-xs font-semibold text-emerald-700 mr-2">{res.id}</span>
                      <span className="text-slate-800">{res.title}</span>
                    </div>
                    <span className="text-xs text-slate-400">{res.type}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right User & Alerts Bar */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/correspondence')}
              className="relative p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
              title="Overdue & Deadline Notification Queue"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-600 rounded-full" />
            </button>
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-slate-800">{user?.name}</p>
              <p className="text-xs text-slate-500">{user?.designation}</p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg"
              title="Lock / Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </header>

        <main className="flex-1 p-6 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
