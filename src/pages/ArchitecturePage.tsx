import React from 'react';
import { FolderTree, CheckSquare, Layers } from 'lucide-react';

export const ArchitecturePage: React.FC = () => {
  const tree = `.github/
├── workflows/
│   └── deploy.yml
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

  const responsibilities = [
    'Project Setup: React + TypeScript structure, organized components/pages, routing/navigation, and API service layer ready for backend integration.',
    'User Pages: Login, Register, sign-in/sign-out state handling, and clear error/success feedback messages.',
    'Dashboard: Total scans, analyzed apps count, total findings, Critical/High/Medium/Low breakdown, and scan status summary.',
    'APK Upload: File selection & display, upload progress state, and scan execution state with live simulation logs.',
    'Scan Findings: Findings list with title, description, severity, evidence artifacts, and detailed forensic drawer + remediation.',
    'Scan History: Past scans list with timestamps, scan status, and run inspection.',
    'Reports: Report summary, preview, and download support — Prepared by Eng. Aly.',
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Frontend Architecture & Deliverables</h1>
        <p className="text-sm text-slate-400 mt-0.5">
          Prepared by Eng. Aly — Aligned with AppSleuth Frontend Developer responsibilities & first deliverable.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-[#0D1424] border border-slate-800 p-5 space-y-3">
          <h2 className="font-bold text-white text-base flex items-center gap-2">
            <FolderTree className="w-4 h-4 text-cyan-400" />
            Web Project Structure
          </h2>
          <pre className="p-4 rounded-xl bg-[#050811] border border-slate-800 text-xs font-mono text-cyan-200 overflow-x-auto leading-relaxed">
            {tree}
          </pre>
        </div>

        <div className="rounded-2xl bg-[#0D1424] border border-slate-800 p-5 space-y-4">
          <h2 className="font-bold text-white text-base flex items-center gap-2">
            <CheckSquare className="w-4 h-4 text-emerald-400" />
            Frontend Responsibilities & Mock Data Workflow
          </h2>
          <ul className="space-y-2.5">
            {responsibilities.map((item, idx) => (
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
              <strong>First Deliverable & Backend Readiness:</strong> Project structure, Login/Register,
              Dashboard, Upload, Findings, History, and Reports run with Mock Data now and can be
              connected to real backend APIs in <code className="font-mono">src/services/api.ts</code>.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
