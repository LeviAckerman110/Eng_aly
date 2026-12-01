import React from 'react';
import { Finding, ScanRecord } from '../types';
import { StatusBadge } from '../components/SeverityBadge';

interface HistoryPageProps {
  scans: ScanRecord[];
  findings: Finding[];
  onSelectFinding: (finding: Finding) => void;
}

export const HistoryPage: React.FC<HistoryPageProps> = ({ scans, findings, onSelectFinding }) => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Scan History</h1>
        <p className="text-sm text-slate-400 mt-0.5">
          Historical APK scan runs and quick access to associated findings.
        </p>
      </div>

      <div className="rounded-2xl bg-[#0D1424] border border-slate-800 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-800 text-xs text-slate-400 uppercase">
            <tr>
              <th className="py-3.5 px-4">Scan ID</th>
              <th className="py-3.5 px-4">Application</th>
              <th className="py-3.5 px-4">Version</th>
              <th className="py-3.5 px-4">Risk Score</th>
              <th className="py-3.5 px-4">Scanned At</th>
              <th className="py-3.5 px-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80">
            {scans.map((s) => {
              const linked = findings.find((f) => f.scanId === s.id);
              return (
                <tr
                  key={s.id}
                  onClick={() => linked && onSelectFinding(linked)}
                  className="hover:bg-slate-800/40 cursor-pointer transition"
                >
                  <td className="py-3.5 px-4 font-mono text-xs text-cyan-400">{s.id}</td>
                  <td className="py-3.5 px-4">
                    <div className="font-semibold text-white">{s.appName}</div>
                    <div className="text-xs font-mono text-slate-400">{s.packageName}</div>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-300">{s.versionName}</td>
                  <td className="py-3.5 px-4 font-bold text-white">{s.riskScore}/100</td>
                  <td className="py-3.5 px-4 text-xs text-slate-400">{s.scannedAt}</td>
                  <td className="py-3.5 px-4">
                    <StatusBadge status={s.status} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
