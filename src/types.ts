export type Severity = 'Critical' | 'High' | 'Medium' | 'Low';
export type ScanStatus = 'Completed' | 'Scanning' | 'Queued' | 'Failed';
export type NavPage =
  | 'dashboard'
  | 'upload'
  | 'findings'
  | 'history'
  | 'reports'
  | 'architecture';

export interface Finding {
  id: string;
  scanId: string;
  appName: string;
  packageName: string;
  title: string;
  severity: Severity;
  cvss: number;
  category: string;
  owaspMobile: string;
  cwe: string;
  description: string;
  impact: string;
  evidence: {
    file: string;
    line: number;
    snippet: string;
    highlightLine: number;
  };
  remediation: string;
  secureCode: string;
}

export interface ScanRecord {
  id: string;
  appName: string;
  packageName: string;
  versionName: string;
  fileSizeMb: number;
  scannedAt: string;
  durationSec: number;
  status: ScanStatus;
  riskScore: number;
  counts: Record<Severity, number>;
}
