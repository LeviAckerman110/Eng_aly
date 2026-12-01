import React from 'react';
import {
  Activity,
  Smartphone,
  ShieldAlert,
  CheckCircle2,
  UploadCloud,
  ArrowUpRight,
  BarChart3,
} from 'lucide-react';
import { Finding, NavPage, ScanRecord } from '../types';
import { SeverityBadge, StatusBadge } from '../components/SeverityBadge';
import { useAppSettings } from '../i18n';

interface DashboardPageProps {
  analystName?: string;
  scans: ScanRecord[];
  findings: Finding[];
  onNavigate: (page: NavPage) => void;
  onSelectFinding: (finding: Finding) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  analystName = 'Eng. Aly',
  scans,
  findings,
  onNavigate,
  onSelectFinding,
}) => {
  const { lang, isDark } = useAppSettings();
  const isAr = lang === 'ar';

  const criticalCount = findings.filter((f) => f.severity === 'Critical').length;
  const highCount = findings.filter((f) => f.severity === 'High').length;
  const mediumCount = findings.filter((f) => f.severity === 'Medium').length;
  const lowCount = findings.filter((f) => f.severity === 'Low').length;
  const completedScans = scans.filter((s) => s.status === 'Completed').length;

  const chartItems = [
    { label: 'Critical', count: criticalCount, barClass: 'bg-rose-500', textClass: 'text-rose-400' },
    { label: 'High', count: highCount, barClass: 'bg-amber-500', textClass: 'text-amber-400' },
    { label: 'Medium', count: mediumCount, barClass: 'bg-yellow-400', textClass: 'text-yellow-400' },
    { label: 'Low', count: lowCount, barClass: 'bg-sky-500', textClass: 'text-sky-400' },
  ];
  const maxSeverityCount = Math.max(1, ...chartItems.map((i) => i.count));

  const cardClass = isDark
    ? 'bg-[#0D1424] border-slate-800 text-white'
    : 'bg-white border-slate-200 text-slate-900 shadow-xs';
  const innerClass = isDark
    ? 'bg-[#070B14] border-slate-800/90'
    : 'bg-slate-50 border-slate-200';
  const headingColor = isDark ? 'text-white' : 'text-slate-900';

  return (
    <div className="space-y-6">
      <div
        className={`rounded-2xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
          isDark
            ? 'bg-gradient-to-r from-[#0D1424] via-[#101A30] to-[#0D1424] border-slate-800'
            : 'bg-white border-slate-200 shadow-xs'
        }`}
      >
        <div>
          <div className="text-xs font-semibold text-cyan-500 uppercase tracking-wider">
            {isAr ? `Welcome back, ${analystName}` : `Welcome back, ${analystName}`}
          </div>
          <h1 className={`text-2xl font-bold mt-0.5 ${headingColor}`}>
            {isAr ? 'لوحة تحكم AppSleuth الأمنية' : 'AppSleuth Security Dashboard'}
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            {isAr
              ? 'نظرة عامة تجريبية على فحوصات APK ومخطط الخطورة وأحدث الفحوصات والثغرات.'
              : 'Simulated APK security overview, severity chart, recent scans, and latest findings.'}
          </p>
        </div>
        <button
          onClick={() => onNavigate('upload')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition shrink-0"
        >
          <UploadCloud className="w-4 h-4" />
          {isAr ? 'رفع وفحص APK' : 'Upload & Scan APK'}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className={`p-5 rounded-2xl border ${cardClass}`}>
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>{isAr ? 'إجمالي الفحوصات' : 'Total Scans'}</span>
            <Activity className="w-4 h-4 text-cyan-500" />
          </div>
          <div className={`text-3xl font-extrabold mt-2 ${headingColor}`}>{scans.length}</div>
          <div className="text-xs text-emerald-500 mt-1.5 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {isAr ? `${completedScans} completed` : `${completedScans} completed in session`}
          </div>
        </div>

        <div className={`p-5 rounded-2xl border ${cardClass}`}>
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>{isAr ? 'التطبيقات المحللة' : 'Analyzed Apps'}</span>
            <Smartphone className="w-4 h-4 text-indigo-500" />
          </div>
          <div className={`text-3xl font-extrabold mt-2 ${headingColor}`}>{scans.length}</div>
          <div className="text-xs text-slate-400 mt-1.5">
            {isAr ? 'APK packages profiled' : 'Android APK packages profiled'}
          </div>
        </div>

        <div className={`p-5 rounded-2xl border ${cardClass}`}>
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>{isAr ? 'إجمالي الثغرات' : 'Total Findings'}</span>
            <ShieldAlert className="w-4 h-4 text-amber-500" />
          </div>
          <div className={`text-3xl font-extrabold mt-2 ${headingColor}`}>{findings.length}</div>
          <div className="text-xs text-slate-400 mt-1.5">
            {isAr ? 'Static & manifest checks' : 'Across static & manifest checks'}
          </div>
        </div>

        <div className={`p-5 rounded-2xl border ${cardClass}`}>
          <div className="text-xs font-medium text-slate-400 mb-2.5">
            {isAr ? 'توزيع الخطورة' : 'Severity Breakdown'}
          </div>
          <div className="grid grid-cols-4 gap-2 text-center">
            <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/30">
              <div className="text-base font-extrabold text-rose-400">{criticalCount}</div>
              <div className="text-[10px] text-slate-400">Critical</div>
            </div>
            <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/30">
              <div className="text-base font-extrabold text-amber-400">{highCount}</div>
              <div className="text-[10px] text-slate-400">High</div>
            </div>
            <div className="p-2 rounded-lg bg-yellow-400/10 border border-yellow-400/25">
              <div className="text-base font-extrabold text-yellow-400">{mediumCount}</div>
              <div className="text-[10px] text-slate-400">Medium</div>
            </div>
            <div className="p-2 rounded-lg bg-sky-500/10 border border-sky-500/30">
              <div className="text-base font-extrabold text-sky-400">{lowCount}</div>
              <div className="text-[10px] text-slate-400">Low</div>
            </div>
          </div>
        </div>
      </div>

      <div className={`rounded-2xl border p-5 space-y-4 ${cardClass}`}>
        <div className="flex items-center justify-between">
          <h2 className={`font-bold text-base flex items-center gap-2 ${headingColor}`}>
            <BarChart3 className="w-4 h-4 text-cyan-500" />
            {isAr ? 'مخطط توزيع الخطورة (Severity Chart)' : 'Findings Severity Distribution Chart'}
          </h2>
          <span className="text-xs text-slate-400">
            {isAr ? `Total: ${findings.length}` : `Total: ${findings.length} findings`}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          {chartItems.map((item) => {
            const pct = Math.max(12, Math.round((item.count / maxSeverityCount) * 100));
            return (
              <div key={item.label} className={`p-3.5 rounded-xl border space-y-2 ${innerClass}`}>
                <div className="flex items-center justify-between text-xs">
                  <span className={`font-semibold ${item.textClass}`}>{item.label}</span>
                  <span className={`font-bold ${headingColor}`}>{item.count}</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-slate-700/30 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${item.barClass} transition-all duration-300`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className={`rounded-2xl border p-5 space-y-4 ${cardClass}`}>
          <div className="flex items-center justify-between">
            <h2 className={`font-bold text-base ${headingColor}`}>
              {isAr ? 'أحدث الفحوصات' : 'Recent Scans'}
            </h2>
            <button
              onClick={() => onNavigate('history')}
              className="text-xs text-cyan-500 hover:underline inline-flex items-center gap-1"
            >
              {isAr ? 'عرض السجل' : 'View History'} <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="space-y-3">
            {scans.slice(0, 4).map((scan) => (
              <div
                key={scan.id}
                className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 ${innerClass}`}
              >
                <div>
                  <div className={`text-sm font-semibold ${headingColor}`}>{scan.appName}</div>
                  <div className="text-xs text-slate-400 font-mono">
                    {scan.packageName} • Risk {scan.riskScore}/100
                  </div>
                </div>
                <StatusBadge status={scan.status} />
              </div>
            ))}
          </div>
        </div>

        <div className={`rounded-2xl border p-5 space-y-4 ${cardClass}`}>
          <div className="flex items-center justify-between">
            <h2 className={`font-bold text-base ${headingColor}`}>
              {isAr ? 'أحدث الثغرات' : 'Latest Findings'}
            </h2>
            <button
              onClick={() => onNavigate('findings')}
              className="text-xs text-cyan-500 hover:underline inline-flex items-center gap-1"
            >
              {isAr ? 'كل الثغرات' : 'All Findings'} <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="space-y-3">
            {findings.slice(0, 4).map((item) => (
              <button
                key={item.id}
                onClick={() => onSelectFinding(item)}
                className={`w-full text-left p-3.5 rounded-xl border hover:border-cyan-500/40 transition flex items-center justify-between gap-3 ${innerClass}`}
              >
                <div className="min-w-0">
                  <div className={`text-sm font-semibold truncate ${headingColor}`}>{item.title}</div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    {item.appName} • {item.owaspMobile}
                  </div>
                </div>
                <SeverityBadge severity={item.severity} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
