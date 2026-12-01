import React from 'react';
import { Download } from 'lucide-react';
import { Finding, ScanRecord } from '../types';
import { downloadJsonReport } from '../utils/reportUtils';

interface ReportsPageProps {
  scans: ScanRecord[];
  findings: Finding[];
}

export const ReportsPage: React.FC<ReportsPageProps> = ({ scans, findings }) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Security Reports</h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Export simulated JSON assessment summaries for stakeholder review.
          </p>
        </div>
        <button
          type="button"
          onClick={() => downloadJsonReport(scans, findings)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition self-start"
        >
          <Download className="w-4 h-4" />
          Export JSON Report
        </button>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-[#0D1424] border border-slate-800">
          <div className="text-xs text-slate-400">Included Scans</div>
          <div className="text-2xl font-extrabold text-white mt-1">{scans.length}</div>
        </div>
        <div className="p-5 rounded-2xl bg-[#0D1424] border border-slate-800">
          <div className="text-xs text-slate-400">Included Findings</div>
          <div className="text-2xl font-extrabold text-white mt-1">{findings.length}</div>
        </div>
        <div className="p-5 rounded-2xl bg-[#0D1424] border border-slate-800">
          <div className="text-xs text-slate-400">Prepared By</div>
          <div className="text-lg font-bold text-cyan-400 mt-1">Eng. Aly</div>
        </div>
      </div>
    </div>
  );
};
