import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Finding, Severity } from '../types';
import { SeverityBadge } from '../components/SeverityBadge';

interface FindingsPageProps {
  findings: Finding[];
  onSelectFinding: (finding: Finding) => void;
}

export const FindingsPage: React.FC<FindingsPageProps> = ({ findings, onSelectFinding }) => {
  const [query, setQuery] = useState('');
  const [severity, setSeverity] = useState<'All' | Severity>('All');

  const filtered = useMemo(() => {
    return findings.filter((f) => {
      const matchesSev = severity === 'All' || f.severity === severity;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        f.title.toLowerCase().includes(q) ||
        f.appName.toLowerCase().includes(q) ||
        f.owaspMobile.toLowerCase().includes(q) ||
        f.cwe.toLowerCase().includes(q);
      return matchesSev && matchesQuery;
    });
  }, [findings, query, severity]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Security Findings</h1>
        <p className="text-sm text-slate-400 mt-0.5">
          Filter detected vulnerabilities by severity, OWASP Mobile category, or search keywords.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search findings, apps, CWE, OWASP..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0D1424] border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-400"
          />
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {(['All', 'Critical', 'High', 'Medium', 'Low'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setSeverity(lvl)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                severity === lvl
                  ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                  : 'bg-[#0D1424] text-slate-300 border-slate-800 hover:border-slate-700'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectFinding(item)}
            className="w-full text-left p-4 rounded-2xl bg-[#0D1424] border border-slate-800 hover:border-cyan-500/40 transition flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-mono text-slate-400">{item.id}</span>
                <span className="text-sm font-bold text-white">{item.title}</span>
              </div>
              <div className="text-xs text-slate-400">
                {item.appName} ({item.packageName}) • {item.owaspMobile} • {item.cwe}
              </div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-xs font-mono text-cyan-400">CVSS {item.cvss}</span>
              <SeverityBadge severity={item.severity} />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
