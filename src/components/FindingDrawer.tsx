import React from 'react';
import { X, FileCode, ShieldCheck } from 'lucide-react';
import { Finding } from '../types';
import { SeverityBadge } from './SeverityBadge';

interface FindingDrawerProps {
  finding: Finding | null;
  onClose: () => void;
}

export const FindingDrawer: React.FC<FindingDrawerProps> = ({ finding, onClose }) => {
  if (!finding) return null;
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70">
      <div className="w-full max-w-2xl bg-[#0B1120] text-slate-100 border-l border-slate-800 h-full overflow-y-auto p-6 space-y-5">
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <SeverityBadge severity={finding.severity} />
              <span className="text-xs font-mono text-slate-400">{finding.id}</span>
              <span className="text-xs font-mono text-cyan-400">CVSS {finding.cvss}</span>
            </div>
            <h2 className="text-xl font-bold text-white">{finding.title}</h2>
            <p className="text-xs text-slate-400 mt-1">
              {finding.appName} ({finding.packageName}) • {finding.owaspMobile} • {finding.cwe}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2">
          <h3 className="text-sm font-bold text-cyan-300">Description</h3>
          <p className="text-sm text-slate-300 leading-relaxed">{finding.description}</p>
        </div>

        <div className="space-y-2">
          <h3 className="text-sm font-bold text-amber-300">Security Impact</h3>
          <p className="text-sm text-slate-300 leading-relaxed">{finding.impact}</p>
        </div>

        <div className="space-y-2">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <FileCode className="w-4 h-4 text-cyan-400" />
            Evidence ({finding.evidence.file}:{finding.evidence.highlightLine})
          </h3>
          <pre className="p-4 rounded-xl bg-[#050811] border border-slate-800 text-xs font-mono text-slate-200 overflow-x-auto">
            {finding.evidence.snippet}
          </pre>
        </div>

        <div className="space-y-2">
          <h3 className="text-sm font-bold text-emerald-300 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" />
            Remediation Guidance
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed">{finding.remediation}</p>
          <pre className="p-4 rounded-xl bg-[#050811] border border-emerald-500/25 text-xs font-mono text-emerald-200 overflow-x-auto">
            {finding.secureCode}
          </pre>
        </div>
      </div>
    </div>
  );
};
