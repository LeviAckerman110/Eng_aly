import React from 'react';
import { ScanStatus, Severity } from '../types';

export const SeverityBadge: React.FC<{ severity: Severity }> = ({ severity }) => {
  const styles: Record<Severity, string> = {
    Critical: 'bg-rose-500/15 text-rose-400 border-rose-500/35',
    High: 'bg-amber-500/15 text-amber-400 border-amber-500/35',
    Medium: 'bg-yellow-400/15 text-yellow-400 border-yellow-400/30',
    Low: 'bg-sky-500/15 text-sky-400 border-sky-500/35',
  };
  return (
    <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${styles[severity]}`}>
      {severity}
    </span>
  );
};

export const StatusBadge: React.FC<{ status: ScanStatus }> = ({ status }) => {
  const styles: Record<ScanStatus, string> = {
    Completed: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/35',
    'In Progress': 'bg-cyan-500/15 text-cyan-400 border-cyan-500/35',
    Failed: 'bg-rose-500/15 text-rose-400 border-rose-500/35',
  };
  return (
    <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${styles[status]}`}>
      {status}
    </span>
  );
};
