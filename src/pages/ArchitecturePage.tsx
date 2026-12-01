import React from 'react';
import { FolderTree, CheckSquare, Layers } from 'lucide-react';

export const ArchitecturePage: React.FC = () => {
  const tree = `appsleuth-web/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── index.css
    ├── types.ts
    ├── data/
    │   └── mockData.ts
    ├── services/
    │   └── api.ts
    ├── utils/
    │   └── reportUtils.ts
    ├── components/
    │   ├── SeverityBadge.tsx
    │   └── FindingDrawer.tsx
    └── pages/
        ├── AuthPage.tsx
        ├── DashboardPage.tsx
        ├── UploadPage.tsx
        ├── FindingsPage.tsx
        ├── HistoryPage.tsx
        ├── ReportsPage.tsx
        └── ArchitecturePage.tsx`;

  const deliverables = [
    'React + TypeScript project structure with modular pages, components, types, and mock API layer',
    'Login & Register views with simulated auth states, validation feedback, and quick demo access',
    'Dashboard displaying total scans, analyzed apps, findings count, and Critical/High/Medium/Low split',
    'APK Upload & Scan flow showing selected file info, upload/scan progress, and live simulation logs',
    'Findings list with search/severity filtering and slide-over forensic detail drawer + code fixes',
    'Scan History table with run inspection and Reports view with Markdown & HTML export (Prepared by Eng. Aly)',
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Frontend Architecture & Deliverables</h1>
        <p className="text-sm text-slate-400 mt-0.5">
          Prepared by Eng. Aly — Reference structure for academic review and backend API integration.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-[#0D1424] border border-slate-800 p-5 space-y-3">
          <h2 className="font-bold text-white text-base flex items-center gap-2">
            <FolderTree className="w-4 h-4 text-cyan-400" />
            Project Folder Structure
          </h2>
          <pre className="p-4 rounded-xl bg-[#050811] border border-slate-800 text-xs font-mono text-cyan-200 overflow-x-auto leading-relaxed">
            {tree}
          </pre>
        </div>

        <div className="rounded-2xl bg-[#0D1424] border border-slate-800 p-5 space-y-4">
          <h2 className="font-bold text-white text-base flex items-center gap-2">
            <CheckSquare className="w-4 h-4 text-emerald-400" />
            Frontend Responsibilities & First Deliverable Checklist
          </h2>
          <ul className="space-y-2.5">
            {deliverables.map((item, idx) => (
              <li
                key={idx}
                className="p-3 rounded-xl bg-[#070B14] border border-slate-800 text-xs text-slate-200 flex items-start gap-2.5"
              >
                <span className="w-5 h-5 rounded-full bg-cyan-500/15 text-cyan-300 font-bold flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>

          <div className="p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-xs text-cyan-200 flex items-start gap-2.5">
            <Layers className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <strong>Backend Readiness:</strong> Mock calls in{' '}
              <code className="font-mono">src/services/api.ts</code> can be replaced with real REST
              endpoints once the backend team publishes API specifications.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
