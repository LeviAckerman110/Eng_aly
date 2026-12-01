import React, { useState } from 'react';
import {
  UploadCloud,
  FileArchive,
  Play,
  Terminal,
  CheckCircle2,
  Sparkles,
  AlertCircle,
} from 'lucide-react';
import { Finding, NavPage, ScanRecord } from '../types';
import { generateSimulatedFindingsForApp } from '../data/mockData';

interface UploadPageProps {
  onScanComplete: (newScan: ScanRecord, newFindings: Finding[]) => void;
  onNavigate: (page: NavPage) => void;
}

export const UploadPage: React.FC<UploadPageProps> = ({ onScanComplete, onNavigate }) => {
  const [appName, setAppName] = useState('NovaBank Mobile');
  const [packageName, setPackageName] = useState('com.novabank.app');
  const [versionName, setVersionName] = useState('5.2.0');
  const [selectedFileName, setSelectedFileName] = useState('novabank-v5.2.0-release.apk');
  const [fileSizeMb, setFileSizeMb] = useState(38.4);
  const [validationError, setValidationError] = useState('');

  const [phase, setPhase] = useState<'idle' | 'uploading' | 'scanning' | 'done'>('idle');
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);

  const validateFileMeta = (fileName: string, sizeBytes?: number): boolean => {
    setValidationError('');
    if (!fileName.trim().toLowerCase().endsWith('.apk')) {
      setValidationError('Invalid file format: please select a valid Android package (.apk).');
      return false;
    }
    if (typeof sizeBytes === 'number' && sizeBytes > 250 * 1024 * 1024) {
      setValidationError('File exceeds simulated prototype limit (250 MB max).');
      return false;
    }
    return true;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!validateFileMeta(file.name, file.size)) {
      return;
    }
    setSelectedFileName(file.name);
    const computedMb = Number((file.size / (1024 * 1024)).toFixed(1));
    setFileSizeMb(computedMb > 0 ? computedMb : 24.6);
    const cleanBase = file.name.replace(/\.apk$/i, '').replace(/[-_]+/g, ' ');
    if (cleanBase) {
      setAppName(cleanBase.replace(/\b\w/g, (c) => c.toUpperCase()));
    }
  };

  const useSampleApk = () => {
    setValidationError('');
    setAppName('AeroPay FinTech');
    setPackageName('io.aeropay.wallet');
    setVersionName('2.8.4');
    setSelectedFileName('aeropay-wallet-2.8.4.apk');
    setFileSizeMb(29.3);
    setPhase('idle');
    setProgress(0);
    setLogs([]);
  };

  const startSimulatedPipeline = () => {
    if (phase === 'uploading' || phase === 'scanning') return;
    if (!validateFileMeta(selectedFileName)) return;
    if (!appName.trim() || !packageName.trim()) {
      setValidationError('Please provide both App Name and Package Name before starting scan.');
      return;
    }

    setPhase('uploading');
    setProgress(15);
    setLogs([`[UPLOAD] Receiving ${selectedFileName} (${fileSizeMb} MB) into isolated sandbox...`]);

    setTimeout(() => {
      setProgress(40);
      setPhase('scanning');
      setLogs((prev) => [
        ...prev,
        `[UPLOAD] Upload complete. Queued static analysis job for ${packageName}.`,
        '[STATIC] Parsing AndroidManifest.xml, exported components & intent filters...',
      ]);
    }, 900);

    setTimeout(() => {
      setProgress(70);
      setLogs((prev) => [
        ...prev,
        '[DEX] Inspecting bytecode for hardcoded secrets, insecure TLS & WebView bridges...',
      ]);
    }, 1800);

    setTimeout(() => {
      setProgress(92);
      setLogs((prev) => [
        ...prev,
        '[FORENSICS] Correlating code evidence snippets & OWASP Mobile mappings...',
      ]);
    }, 2600);

    setTimeout(() => {
      const scanId = `SCN-${Math.floor(9050 + Math.random() * 900)}`;
      const generated = generateSimulatedFindingsForApp(scanId, appName, packageName);
      const newScan: ScanRecord = {
        id: scanId,
        appName,
        packageName,
        versionName,
        fileSizeMb,
        scannedAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
        durationSec: 3,
        status: 'Completed',
        riskScore: generated.riskScore,
        counts: generated.counts,
      };
      setProgress(100);
      setPhase('done');
      setLogs((prev) => [
        ...prev,
        `[DONE] Scan ${scanId} finished. Added ${generated.findings.length} simulated findings to workspace.`,
      ]);
      onScanComplete(newScan, generated.findings);
    }, 3300);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">APK Upload & Analysis Pipeline</h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Select an Android APK package and run a simulated upload + static security analysis workflow.
          </p>
        </div>
        <button
          type="button"
          onClick={useSampleApk}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-semibold border border-slate-700 transition self-start"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Load Sample APK
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-[#0D1424] border border-slate-800 p-6 space-y-5">
          <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-700 hover:border-cyan-400/60 rounded-2xl p-6 text-center cursor-pointer bg-[#070B14]/70 transition">
            <UploadCloud className="w-9 h-9 text-cyan-400 mb-2" />
            <span className="text-sm font-semibold text-white">
              Click to choose an .apk file or drag & drop
            </span>
            <span className="text-xs text-slate-400 mt-1">
              Accepts .apk packages • Simulated client-side mock upload flow
            </span>
            <input type="file" accept=".apk" onChange={handleFileChange} className="hidden" />
          </label>

          {validationError && (
            <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-xs text-rose-200 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{validationError}</span>
            </div>
          )}

          <div className="p-3.5 rounded-xl bg-[#070B14] border border-slate-800 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <FileArchive className="w-5 h-5 text-cyan-400 shrink-0" />
              <div className="min-w-0">
                <div className="text-xs font-mono text-white truncate">{selectedFileName}</div>
                <div className="text-[11px] text-slate-400">Size: {fileSizeMb} MB • Validated APK</div>
              </div>
            </div>
            <span className="text-[11px] px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
              Ready
            </span>
          </div>

          <div className="grid sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs text-slate-400 mb-1">App Name</label>
              <input
                type="text"
                value={appName}
                onChange={(e) => setAppName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Version</label>
              <input
                type="text"
                value={versionName}
                onChange={(e) => setVersionName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">Package Name</label>
            <input
              type="text"
              value={packageName}
              onChange={(e) => setPackageName(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#070B14] border border-slate-700 text-sm font-mono text-white"
            />
          </div>

          <button
            type="button"
            onClick={startSimulatedPipeline}
            disabled={phase === 'uploading' || phase === 'scanning'}
            className="w-full py-3 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition disabled:opacity-60"
          >
            <Play className="w-4 h-4" />
            {phase === 'uploading'
              ? 'Uploading APK...'
              : phase === 'scanning'
              ? 'Running Static Scan...'
              : 'Start Scan'}
          </button>
        </div>

        <div className="rounded-2xl bg-[#0D1424] border border-slate-800 p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-white text-base flex items-center gap-2">
                <Terminal className="w-4 h-4 text-cyan-400" />
                Upload Progress & Live Scan Console
              </h2>
              <span className="text-xs font-mono text-cyan-300">{progress}%</span>
            </div>

            <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="rounded-xl bg-[#050811] border border-slate-800 p-4 h-64 overflow-y-auto font-mono text-xs space-y-2">
              {logs.length === 0 ? (
                <div className="text-slate-500">
                  Waiting to start scan. Click &ldquo;Start Scan&rdquo; to run simulated upload and
                  analysis stages.
                </div>
              ) : (
                logs.map((entry, idx) => (
                  <div key={idx} className="text-slate-200 leading-relaxed">
                    {entry}
                  </div>
                ))
              )}
            </div>
          </div>

          {phase === 'done' && (
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-emerald-200 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                Scan completed and added to Dashboard, History & Findings.
              </div>
              <button
                type="button"
                onClick={() => onNavigate('findings')}
                className="px-3 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-bold text-xs"
              >
                Inspect Findings
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
