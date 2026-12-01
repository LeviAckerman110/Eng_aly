import React, { useState } from 'react';
import { X, ShieldAlert, FileCode, CheckCircle2, Copy, Check } from 'lucide-react';
import { Finding } from '../types';
import { SeverityBadge } from './SeverityBadge';

interface FindingDrawerProps {
  finding: Finding | null;
  onClose: () => void;
}

export const FindingDrawer: React.FC<FindingDrawerProps> = ({ finding, onClose }) => {
  const [copiedFix, setCopiedFix] = useState(false);

  if (!finding) return null;

  const handleCopyFix = () => {
    navigator.clipboard.writeText(finding.secureCode);
    setCopiedFix(true);
    setTimeout(() => setCopiedFix(false), 1800);
  };

  const snippetLines = finding.evidence.snippet.split('\n');

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs">
      <div className="w-full max-w-2xl bg-[#0B1120] border-l border-slate-800 h-full overflow-y-auto p-6 space-y-6">
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 border border-cyan-500/30 px-2 py-0.5 rounded">
                {finding.id}
              </span>
              <SeverityBadge severity={finding.severity} />
              <span className="text-xs text-slate-400">CVSS {finding.cvss}</span>
            </div>
            <h2 className="text-lg font-bold text-white leading-snug">{finding.title}</h2>
            <p className="text-xs text-slate-400">
              {finding.appName} (<span className="font-mono">{finding.packageName}</span>) •{' '}
              {finding.owaspMobile} • {finding.cwe}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
            aria-label="Close details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-rose-400" />
            Vulnerability Description & Impact
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed">{finding.description}</p>
          <div className="p-3.5 rounded-xl bg-rose-950/25 border border-rose-500/25 text-xs text-rose-200 leading-relaxed">
            <strong className="text-rose-300">Security Impact: </strong>
            {finding.impact}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-semibold text-slate-200 text-sm flex items-center gap-2">
              <FileCode className="w-4 h-4 text-cyan-400" />
              Evidence Artifact
            </span>
            <span className="font-mono text-cyan-300">
              {finding.evidence.file} (Line {finding.evidence.line})
            </span>
          </div>
          <div className="rounded-xl bg-[#050811] border border-slate-800 overflow-x-auto p-3 text-xs font-mono">
            {snippetLines.map((lineText, index) => {
              const lineNum = finding.evidence.line + index;
              const isHighlighted = lineNum === finding.evidence.highlightLine;
              return (
                <div
                  key={lineNum}
                  className={`flex items-start px-2 py-0.5 rounded ${
                    isHighlighted
                      ? 'bg-rose-500/20 border-l-2 border-rose-400 text-rose-100'
                      : 'text-slate-300'
                  }`}
                >
                  <span className="w-8 select-none text-slate-500 shrink-0">{lineNum}</span>
                  <span className="whitespace-pre">{lineText}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-2.5">
          <h3 className="text-sm font-semibold text-emerald-300 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            Recommended Remediation
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed">{finding.remediation}</p>
          <div className="rounded-xl bg-[#050811] border border-emerald-500/25 overflow-hidden">
            <div className="flex items-center justify-between px-3.5 py-2 bg-emerald-950/25 border-b border-emerald-500/20">
              <span className="text-xs font-medium text-emerald-300">Secure Patch Example</span>
              <button
                onClick={handleCopyFix}
                className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white px-2 py-1 rounded bg-slate-800/80 transition"
              >
                {copiedFix ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedFix ? 'Copied' : 'Copy Code'}
              </button>
            </div>
            <pre className="p-3.5 text-xs font-mono text-emerald-100 overflow-x-auto">
              <code>{finding.secureCode}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
