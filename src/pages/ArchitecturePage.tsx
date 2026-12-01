import React from 'react';

export const ArchitecturePage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Architecture & Sprint 01 Overview</h1>
        <p className="text-sm text-slate-400 mt-0.5">
          Client-side React + TypeScript prototype hosted on GitHub Pages • Prepared by Eng. Aly
        </p>
      </div>
      <div className="p-5 rounded-2xl bg-[#0D1424] border border-slate-800 space-y-2 text-sm text-slate-300">
        <p>• Frontend stack: React 18, TypeScript, Vite, Tailwind CSS, and Lucide icons.</p>
        <p>• Supports AR / EN localization with RTL/LTR direction switching and Sun / Moon theme toggle.</p>
        <p>• Uses simulated scan records and mock findings for rapid Sprint 01 review.</p>
      </div>
    </div>
  );
};
