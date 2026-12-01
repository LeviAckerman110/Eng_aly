import React, { useState } from 'react';
import { FileText, Download, Eye } from 'lucide-react';
import { Finding, ScanRecord } from '../types';
import {
  buildHtmlReport,
  buildMarkdownReport,
  triggerFileDownload,
} from '../utils/reportUtils';

interface ReportsPageProps {
  scans: ScanRecord[];
  findings: Finding[];
}

export const ReportsPage: React.FC<ReportsPageProps> = ({ scans, findings }) => {
  const [previewOpen, setPreviewOpen] = useState(true);

  const mdContent = buildMarkdownReport(scans, findings);
  const htmlContent = buildHtmlReport(scans, findings);

  const handleDownloadMd = () => {
    triggerFileDownload('AppSleuth-Security-Report-Eng-Aly.md', mdContent, 'text/markdown');
  };

  const handleDownloadHtml = () => {
    triggerFileDownload('AppSleuth-Security-Report-Eng-Aly.html', htmlContent, 'text/html');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Security Reports</h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Preview and download simulated assessment reports — Prepared by Eng. Aly.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => setPreviewOpen((v) => !v)}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition"
          >
            <Eye className="w-4 h-4 text-cyan-400" />
            {previewOpen ? 'Hide Preview' : 'Show Preview'}
          </button>
          <button
            type="button"
            onClick={handleDownloadMd}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold border border-slate-700 transition"
          >
            <Download className="w-4 h-4 text-cyan-400" />
            Download .MD
          </button>
          <button
            type="button"
            onClick={handleDownloadHtml}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition"
          >
            <Download className="w-4 h-4" />
            Download .HTML Report
          </button>
        </div>
      </div>

      <div className="rounded-2xl bg-[#0D1424] border border-slate-800 p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <FileText className="w-6 h-6 text-cyan-400" />
          <div>
            <div className="text-sm font-bold text-white">
              AppSleuth Consolidated Security Summary
            </div>
            <div className="text-xs text-slate-400">
              Includes {scans.length} scans and {findings.length} documented findings •{' '}
              <span className="text-cyan-300 font-semibold">Prepared by Eng. Aly</span>
            </div>
          </div>
        </div>
        <span className="text-xs px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-semibold">
          Prepared by Eng. Aly
        </span>
      </div>

      {previewOpen && (
        <div className="rounded-2xl bg-[#050811] border border-slate-800 p-5 overflow-x-auto">
          <pre className="text-xs font-mono text-slate-200 whitespace-pre-wrap leading-relaxed">
            {mdContent}
          </pre>
        </div>
      )}
    </div>
  );
};
