import React, { useState } from 'react';
import { Clock, FileSearch } from 'lucide-react';
import { Finding, ScanRecord } from '../types';
import { StatusBadge } from '../components/SeverityBadge';

interface HistoryPageProps {
  scans: ScanRecord[];
  findings: Finding[];
  onSelectFinding: (finding: Finding) => void;
}

export const HistoryPage: React.FC<HistoryPageProps> = ({
  scans,
  findings,
  onSelectFinding,
}) => {
  const [selectedScanId, setSelectedScanId] = useState<string>(scans[0]?.id ?? '');

  const selectedScan = scans.find((s) => s.id === selectedScanId) ?? scans[0];
  const scanFindings = selectedScan
    ? findings.filter((f) => f.scanId === selectedScan.id)
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Scan History</h1>
        <p className="text-sm text-slate-400 mt-0.5">
          Review past APK scan runs, timestamps, statuses, and associated findings.
        </p>
      </div>

      <div className="rounded-2xl bg-[#0D1424] border border-slate-800 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800 text-xs text-slate-400 uppercase">
              <th className="py-3.5 px-4">Scan ID</th>
              <th className="py-3.5 px-4">Application</th>
              <th className="py-3.5 px-4">Timestamp</th>
              <th className="py-3.5 px-4">Risk Score</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80 text-sm">
            {scans.map((scan) => (
              <tr
                key={scan.id}
                className={`transition ${
                  selectedScan?.id === scan.id ? 'bg-cyan-500/5' : 'hover:bg-slate-800/30'
                }`}
              >
                <td className="py-3.5 px-4 font-mono text-xs text-cyan-400">{scan.id}</td>
                <td className="py-3.5 px-4">
                  <div className="font-semibold text-white">{scan.appName}</div>
                  <div className="text-xs font-mono text-slate-400">
                    {scan.packageName} (v{scan.versionName})
                  </div>
                </td>
                <td className="py-3.5 px-4 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-500" />
                    {scan.scannedAt}
                  </span>
                </td>
                <td className="py-3.5 px-4 font-bold text-white">{scan.riskScore}/100</td>
                <td className="py-3.5 px-4">
                  <StatusBadge status={scan.status} />
                </td>
                <td className="py-3.5 px-4">
                  <button
                    type="button"
                    onClick={() => setSelectedScanId(scan.id)}
                    className="text-xs font-semibold text-cyan-400 hover:underline"
                  >
                    Inspect Run
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedScan && (
        <div className="rounded-2xl bg-[#0D1424] border border-slate-800 p-5 space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="font-bold text-white text-base flex items-center gap-2">
              <FileSearch className="w-4 h-4 text-cyan-400" />
              Run Details: {selectedScan.appName} ({selectedScan.id})
            </h2>
            <span className="text-xs text-slate-400">
              Size: {selectedScan.fileSizeMb} MB • Duration: {selectedScan.durationSec}s
            </span>
          </div>

          {scanFindings.length === 0 ? (
            <p className="text-xs text-slate-400">
              Additional findings for this run are available in the main Findings tab.
            </p>
          ) : (
            <div className="space-y-2">
              {scanFindings.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => onSelectFinding(f)}
                  className="w-full text-left p-3 rounded-xl bg-[#070B14] border border-slate-800 hover:border-cyan-500/40 flex items-center justify-between text-xs"
                >
                  <span className="font-semibold text-white">{f.title}</span>
                  <span className="text-cyan-400 font-semibold">{f.severity}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
