import React from 'react';
import { Severity, ScanStatus } from '../types';

export const SeverityBadge: React.FC<{ severity: Severity }> = ({ severity }) => {
  const styles: Record<Severity, string> = {
    Critical: 'bg-rose-500/15 text-rose-300 border-rose-500/40',
    High: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
    Medium: 'bg-yellow-400/15 text-yellow-200 border-yellow-400/35',
    Low: 'bg-sky-500/15 text-sky-300 border-sky-500/40',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${styles[severity]}`}
    >
      {severity}
    </span>
  );
};

export const StatusBadge: React.FC<{ status: ScanStatus }> = ({ status }) => {
  const styles: Record<ScanStatus, string> = {
    Completed: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35',
    Scanning: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40',
    Queued: 'bg-slate-700/60 text-slate-300 border-slate-600',
    Failed: 'bg-rose-500/15 text-rose-300 border-rose-500/40',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[status]}`}
    >
      {status}
    </span>
  );
};
