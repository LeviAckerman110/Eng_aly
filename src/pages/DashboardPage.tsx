import React from 'react';
import {
  Activity,
  Smartphone,
  ShieldAlert,
  CheckCircle2,
  UploadCloud,
  ArrowUpRight,
} from 'lucide-react';
import { Finding, NavPage, ScanRecord } from '../types';
import { SeverityBadge, StatusBadge } from '../components/SeverityBadge';

interface DashboardPageProps {
  scans: ScanRecord[];
  findings: Finding[];
  onNavigate: (page: NavPage) => void;
  onSelectFinding: (finding: Finding) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  scans,
  findings,
  onNavigate,
  onSelectFinding,
}) => {
  const criticalCount = findings.filter((f) => f.severity === 'Critical').length;
  const highCount = findings.filter((f) => f.severity === 'High').length;
  const mediumCount = findings.filter((f) => f.severity === 'Medium').length;
  const lowCount = findings.filter((f) => f.severity === 'Low').length;
  const completedScans = scans.filter((s) => s.status === 'Completed').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Security Overview Dashboard</h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Real-time overview of simulated APK scans, severity distribution, and active findings.
          </p>
        </div>
        <button
          onClick={() => onNavigate('upload')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition shrink-0"
        >
          <UploadCloud className="w-4 h-4" />
          Upload & Scan APK
        </button>
      </div>

      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-[#0D1424] border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Total Scans</span>
            <Activity className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-3xl font-extrabold text-white mt-2">{scans.length}</div>
          <div className="text-xs text-emerald-400 mt-1.5 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {completedScans} completed in session
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#0D1424] border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Analyzed Apps</span>
            <Smartphone className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-3xl font-extrabold text-white mt-2">{scans.length}</div>
          <div className="text-xs text-slate-400 mt-1.5">Android APK packages profiled</div>
        </div>

        <div className="p-5 rounded-2xl bg-[#0D1424] border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Total Findings</span>
            <ShieldAlert className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-3xl font-extrabold text-white mt-2">{findings.length}</div>
          <div className="text-xs text-slate-400 mt-1.5">Across static & manifest checks</div>
        </div>

        <div className="p-5 rounded-2xl bg-[#0D1424] border border-slate-800">
          <div className="text-xs font-medium text-slate-400 mb-2.5">Severity Breakdown</div>
          <div className="grid grid-cols-4 gap-2 text-center">
            <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/30">
              <div className="text-base font-extrabold text-rose-300">{criticalCount}</div>
              <div className="text-[10px] text-rose-200">Crit</div>
            </div>
            <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/30">
              <div className="text-base font-extrabold text-amber-300">{highCount}</div>
              <div className="text-[10px] text-amber-200">High</div>
            </div>
            <div className="p-2 rounded-lg bg-yellow-400/10 border border-yellow-400/25">
              <div className="text-base font-extrabold text-yellow-200">{mediumCount}</div>
              <div className="text-[10px] text-yellow-100">Med</div>
            </div>
            <div className="p-2 rounded-lg bg-sky-500/10 border border-sky-500/30">
              <div className="text-base font-extrabold text-sky-300">{lowCount}</div>
              <div className="text-[10px] text-sky-200">Low</div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Scans & High-Priority Findings */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-[#0D1424] border border-slate-800 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-white text-base">Recent Scan Status Summary</h2>
            <button
              onClick={() => onNavigate('history')}
              className="text-xs text-cyan-400 hover:underline inline-flex items-center gap-1"
            >
              View History <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="space-y-3">
            {scans.slice(0, 4).map((scan) => (
              <div
                key={scan.id}
                className="p-3.5 rounded-xl bg-[#070B14] border border-slate-800/90 flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-sm font-semibold text-white">{scan.appName}</div>
                  <div className="text-xs text-slate-400 font-mono">
                    {scan.packageName} • Risk {scan.riskScore}/100
                  </div>
                </div>
                <StatusBadge status={scan.status} />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-[#0D1424] border border-slate-800 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-white text-base">Priority Findings to Investigate</h2>
            <button
              onClick={() => onNavigate('findings')}
              className="text-xs text-cyan-400 hover:underline inline-flex items-center gap-1"
            >
              All Findings <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="space-y-3">
            {findings.slice(0, 4).map((item) => (
              <button
                key={item.id}
                onClick={() => onSelectFinding(item)}
                className="w-full text-left p-3.5 rounded-xl bg-[#070B14] border border-slate-800/90 hover:border-cyan-500/40 transition flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-white truncate">{item.title}</div>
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
