import React, { useState } from 'react';
import {
  LayoutDashboard,
  UploadCloud,
  ShieldAlert,
  History,
  FileText,
  FolderTree,
  ShieldCheck,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { Finding, NavPage, ScanRecord } from './types';
import { INITIAL_FINDINGS, INITIAL_SCANS } from './data/mockData';
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';
import { UploadPage } from './pages/UploadPage';
import { FindingsPage } from './pages/FindingsPage';
import { HistoryPage } from './pages/HistoryPage';
import { ReportsPage } from './pages/ReportsPage';
import { ArchitecturePage } from './pages/ArchitecturePage';
import { FindingDrawer } from './components/FindingDrawer';

export default function App() {
  const [user, setUser] = useState<{ analystName: string; email: string } | null>(null);
  const [activePage, setActivePage] = useState<NavPage>('dashboard');
  const [scans, setScans] = useState<ScanRecord[]>(INITIAL_SCANS);
  const [findings, setFindings] = useState<Finding[]>(INITIAL_FINDINGS);
  const [selectedFinding, setSelectedFinding] = useState<Finding | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (!user) {
    return <AuthPage onAuthenticated={(authedUser) => setUser(authedUser)} />;
  }

  const handleScanComplete = (newScan: ScanRecord, newFindings: Finding[]) => {
    setScans((prev) => [newScan, ...prev]);
    setFindings((prev) => [...newFindings, ...prev]);
  };

  const navItems: Array<{ id: NavPage; label: string; icon: React.ReactNode; badge?: number }> = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'upload', label: 'APK Upload', icon: <UploadCloud className="w-4 h-4" /> },
    {
      id: 'findings',
      label: 'Findings',
      icon: <ShieldAlert className="w-4 h-4" />,
      badge: findings.length,
    },
    { id: 'history', label: 'Scan History', icon: <History className="w-4 h-4" /> },
    { id: 'reports', label: 'Reports', icon: <FileText className="w-4 h-4" /> },
    { id: 'architecture', label: 'Architecture', icon: <FolderTree className="w-4 h-4" /> },
  ];

  const handleSelectNav = (page: NavPage) => {
    setActivePage(page);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#070B14] text-slate-100 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col justify-between bg-[#0B1120] border-r border-slate-800 p-4">
        <div className="space-y-6">
          <div className="px-2 pt-1">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-400/40 flex items-center justify-center text-cyan-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-base text-white tracking-tight">AppSleuth</div>
                <div className="text-[11px] text-cyan-300 font-semibold">Prepared by Eng. Aly</div>
              </div>
            </div>
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const active = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectNav(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                    active
                      ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/35'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    {item.icon}
                    {item.label}
                  </span>
                  {typeof item.badge === 'number' && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-200">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-3 rounded-xl bg-[#070B14] border border-slate-800 space-y-2.5">
          <div className="text-xs">
            <div className="font-semibold text-white">{user.analystName}</div>
            <div className="text-slate-400 truncate">{user.email}</div>
          </div>
          <button
            type="button"
            onClick={() => setUser(null)}
            className="w-full py-1.5 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 flex items-center justify-center gap-1.5 transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Drawer Nav */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex bg-black/70">
          <div className="w-64 bg-[#0B1120] border-r border-slate-800 p-4 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white">AppSleuth</span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="space-y-1">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectNav(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium ${
                      activePage === item.id
                        ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/35'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      {item.icon}
                      {item.label}
                    </span>
                  </button>
                ))}
              </nav>
            </div>
            <button
              type="button"
              onClick={() => setUser(null)}
              className="w-full py-2 rounded-lg bg-slate-800 text-xs text-slate-300"
            >
              Sign Out
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 border-b border-slate-800/90 bg-[#0B1120]/80 backdrop-blur px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="text-xs font-mono text-slate-400 hidden sm:inline">
              MOCK ENVIRONMENT • CLIENT SIMULATION
            </span>
          </div>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
            Prepared by Eng. Aly
          </span>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto">
          {activePage === 'dashboard' && (
            <DashboardPage
              scans={scans}
              findings={findings}
              onNavigate={setActivePage}
              onSelectFinding={(f) => setSelectedFinding(f)}
            />
          )}
          {activePage === 'upload' && (
            <UploadPage onScanComplete={handleScanComplete} onNavigate={setActivePage} />
          )}
          {activePage === 'findings' && (
            <FindingsPage
              findings={findings}
              onSelectFinding={(f) => setSelectedFinding(f)}
            />
          )}
          {activePage === 'history' && (
            <HistoryPage
              scans={scans}
              findings={findings}
              onSelectFinding={(f) => setSelectedFinding(f)}
            />
          )}
          {activePage === 'reports' && <ReportsPage scans={scans} findings={findings} />}
          {activePage === 'architecture' && <ArchitecturePage />}
        </main>
      </div>

      <FindingDrawer finding={selectedFinding} onClose={() => setSelectedFinding(null)} />
    </div>
  );
}
