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
  Languages,
  Sun,
  Moon,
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
import { AppSettingsProvider, useAppSettings } from './i18n';

function AppShell() {
  const { lang, toggleLang, isRtl, toggleTheme, isDark } = useAppSettings();
  const [user, setUser] = useState<{ analystName: string; email: string } | null>(null);
  const [activePage, setActivePage] = useState<NavPage>('dashboard');
  const [scans, setScans] = useState<ScanRecord[]>(INITIAL_SCANS);
  const [findings, setFindings] = useState<Finding[]>(INITIAL_FINDINGS);
  const [selectedFinding, setSelectedFinding] = useState<Finding | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = {
    appName: 'AppSleuth',
    preparedBy: 'Prepared by Eng. Aly',
    mockEnv:
      lang === 'ar'
        ? 'بيئة محاكاة تجريبية • عرض واجهة أمامية'
        : 'MOCK ENVIRONMENT • CLIENT SIMULATION',
    signOut: lang === 'ar' ? 'تسجيل الخروج' : 'Sign Out',
    dashboard: lang === 'ar' ? 'لوحة التحكم' : 'Dashboard',
    upload: lang === 'ar' ? 'رفع ملف APK' : 'APK Upload',
    findings: lang === 'ar' ? 'نتائج الفحص' : 'Findings',
    history: lang === 'ar' ? 'سجل الفحوصات' : 'Scan History',
    reports: lang === 'ar' ? 'التقارير' : 'Reports',
    architecture: lang === 'ar' ? 'الهيكل والتسليم' : 'Architecture',
    switchLabel: 'AR / EN',
    themeTitle: isDark
      ? lang === 'ar'
        ? 'الوضع الليلي (اضغط للوضع النهاري)'
        : 'Dark Mode (Click for Light)'
      : lang === 'ar'
      ? 'الوضع النهاري (اضغط للوضع الليلي)'
      : 'Light Mode (Click for Dark)',
  };

  if (!user) {
    return <AuthPage onAuthenticated={(authedUser) => setUser(authedUser)} />;
  }

  const handleScanComplete = (newScan: ScanRecord, newFindings: Finding[]) => {
    setScans((prev) => [newScan, ...prev]);
    setFindings((prev) => [...newFindings, ...prev]);
  };

  const navItems: Array<{ id: NavPage; label: string; icon: React.ReactNode; badge?: number }> = [
    { id: 'dashboard', label: t.dashboard, icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'upload', label: t.upload, icon: <UploadCloud className="w-4 h-4" /> },
    {
      id: 'findings',
      label: t.findings,
      icon: <ShieldAlert className="w-4 h-4" />,
      badge: findings.length,
    },
    { id: 'history', label: t.history, icon: <History className="w-4 h-4" /> },
    { id: 'reports', label: t.reports, icon: <FileText className="w-4 h-4" /> },
    { id: 'architecture', label: t.architecture, icon: <FolderTree className="w-4 h-4" /> },
  ];

  const handleSelectNav = (page: NavPage) => {
    setActivePage(page);
    setMobileMenuOpen(false);
  };

  const borderSide = isRtl ? 'border-l' : 'border-r';

  const pageBg = isDark ? 'bg-[#070B14] text-slate-100' : 'bg-slate-100 text-slate-900';
  const railBg = isDark
    ? 'bg-[#0B1120] border-slate-800'
    : 'bg-white border-slate-200 shadow-xs';
  const subCardBg = isDark
    ? 'bg-[#070B14] border-slate-800'
    : 'bg-slate-50 border-slate-200';
  const navInactive = isDark
    ? 'text-slate-400 hover:text-white hover:bg-slate-800/60'
    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100';
  const navActive = isDark
    ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/35'
    : 'bg-cyan-500/15 text-cyan-800 border border-cyan-500/40';
  const headerBg = isDark
    ? 'border-slate-800/90 bg-[#0B1120]/85'
    : 'border-slate-200 bg-white/90';

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className={`min-h-screen ${pageBg} flex transition-colors`}>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex w-64 shrink-0 flex-col justify-between ${railBg} ${borderSide} p-4 transition-colors`}
      >
        <div className="space-y-6">
          <div className="px-2 pt-1">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-400/40 flex items-center justify-center text-cyan-500">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div
                  className={`font-bold text-base tracking-tight ${
                    isDark ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {t.appName}
                </div>
                <div
                  className={`text-[11px] font-semibold ${
                    isDark ? 'text-cyan-300' : 'text-cyan-700'
                  }`}
                >
                  {t.preparedBy}
                </div>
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
                    active ? navActive : navInactive
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    {item.icon}
                    {item.label}
                  </span>
                  {typeof item.badge === 'number' && (
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        isDark ? 'bg-slate-800 text-slate-200' : 'bg-slate-200 text-slate-800'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className={`p-3 rounded-xl ${subCardBg} border space-y-2.5`}>
          <div className="text-xs">
            <div className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {user.analystName}
            </div>
            <div className="text-slate-400 truncate">{user.email}</div>
          </div>
          <button
            type="button"
            onClick={() => setUser(null)}
            className={`w-full py-1.5 px-3 rounded-lg text-xs flex items-center justify-center gap-1.5 transition ${
              isDark
                ? 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                : 'bg-slate-200 hover:bg-slate-300 text-slate-800'
            }`}
          >
            <LogOut className="w-3.5 h-3.5" />
            {t.signOut}
          </button>
        </div>
      </aside>

      {/* Mobile Drawer Nav */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex bg-black/70">
          <div
            className={`w-64 ${railBg} ${borderSide} p-4 flex flex-col justify-between transition-colors`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {t.appName}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-cyan-400"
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
                      activePage === item.id ? navActive : navInactive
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
              className={`w-full py-2 rounded-lg text-xs ${
                isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-200 text-slate-800'
              }`}
            >
              {t.signOut}
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header
          className={`h-14 border-b ${headerBg} backdrop-blur px-4 sm:px-6 flex items-center justify-between gap-2 transition-colors`}
        >
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-cyan-400"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="text-xs font-mono text-slate-400 hidden sm:inline">{t.mockEnv}</span>
          </div>

          <div className="flex items-center gap-2">
            {/* Sun / Moon Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              title={t.themeTitle}
              aria-label={t.themeTitle}
              className={`inline-flex items-center justify-center w-8 h-8 rounded-full border transition ${
                isDark
                  ? 'bg-slate-800 hover:bg-slate-700 text-amber-300 border-slate-700'
                  : 'bg-slate-100 hover:bg-slate-200 text-indigo-700 border-slate-300'
              }`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* AR / EN Toggle */}
            <button
              type="button"
              onClick={toggleLang}
              className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border transition ${
                isDark
                  ? 'bg-slate-800 hover:bg-slate-700 text-white border-slate-700'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-900 border-slate-300'
              }`}
            >
              <Languages className="w-3.5 h-3.5 text-cyan-500" />
              {t.switchLabel}
            </button>

            <span
              className={`text-xs font-semibold px-3 py-1 rounded-full border hidden sm:inline ${
                isDark
                  ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30'
                  : 'bg-cyan-50 text-cyan-800 border-cyan-300'
              }`}
            >
              {t.preparedBy}
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto">
          {activePage === 'dashboard' && (
            <DashboardPage
              analystName={user.analystName}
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

export default function App() {
  return (
    <AppSettingsProvider>
      <AppShell />
    </AppSettingsProvider>
  );
}
