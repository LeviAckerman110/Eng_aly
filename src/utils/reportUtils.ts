import { Finding, ScanRecord } from '../types';

export function downloadJsonReport(scans: ScanRecord[], findings: Finding[]) {
  const payload = {
    generatedAt: new Date().toISOString(),
    preparedBy: 'Eng. Aly',
    summary: {
      totalScans: scans.length,
      totalFindings: findings.length,
    },
    scans,
    findings,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'appsleuth-sprint01-report.json';
  a.click();
  URL.revokeObjectURL(url);
}
