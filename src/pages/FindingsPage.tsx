import React, { useMemo, useState } from 'react';
import { Search, ChevronRight } from 'lucide-react';
import { Finding, Severity } from '../types';
import { SeverityBadge } from '../components/SeverityBadge';

interface FindingsPageProps {
  findings: Finding[];
  onSelectFinding: (finding: Finding) => void;
}

export const FindingsPage: React.FC<FindingsPageProps> = ({ findings, onSelectFinding }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSeverity, setSelectedSeverity] = useState<'All' | Severity>('All');

  const filtered = useMemo(() => {
    return findings.filter((item) => {
      const matchesSeverity =
        selectedSeverity === 'All' || item.severity === selectedSeverity;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.appName.toLowerCase().includes(q) ||
        item.packageName.toLowerCase().includes(q) ||
        item.owaspMobile.toLowerCase().includes(q) ||
        item.cwe.toLowerCase().includes(q);
      return matchesSeverity && matchesQuery;
    });
  }, [findings, searchQuery, selectedSeverity]);

  const severities: Array<'All' | Severity> = ['All', 'Critical', 'High', 'Medium', 'Low'];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Security Findings & Forensics</h1>
        <p className="text-sm text-slate-400 mt-0.5">
          Select any finding row to inspect code evidence, severity details, and secure remediation.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-3 justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title, app, CWE, or OWASP..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#0D1424] border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-400"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {severities.map((sev) => (
            <button
              key={sev}
              type="button"
              onClick={() => setSelectedSeverity(sev)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                selectedSeverity === sev
                  ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                  : 'bg-[#0D1424] text-slate-300 border-slate-800 hover:border-slate-700'
              }`}
            >
              {sev}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="p-8 rounded-2xl bg-[#0D1424] border border-slate-800 text-center text-sm text-slate-400">
            No findings match the current filter criteria.
          </div>
        ) : (
          filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectFinding(item)}
              className="w-full text-left p-4 rounded-2xl bg-[#0D1424] border border-slate-800 hover:border-cyan-500/45 transition flex items-center justify-between gap-4"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-mono text-cyan-400">{item.id}</span>
                  <SeverityBadge severity={item.severity} />
                  <span className="text-xs text-slate-400">
                    {item.appName} • {item.cwe} • CVSS {item.cvss}
                  </span>
                </div>
                <div className="text-sm font-bold text-white">{item.title}</div>
                <p className="text-xs text-slate-400 line-clamp-1">{item.description}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-500 shrink-0" />
            </button>
          ))
        )}
      </div>
    </div>
  );
};
