import { Finding, ScanRecord } from '../types';
import { INITIAL_FINDINGS, INITIAL_SCANS } from '../data/mockData';

// Simulated API client ready to swap with real REST endpoints (e.g. VITE_API_BASE_URL)
export const appSleuthApi = {
  async login(email: string): Promise<{ token: string; analystName: string; email: string }> {
    await new Promise((r) => setTimeout(r, 450));
    return {
      token: 'mock_jwt_appsleuth_eng_aly_session',
      analystName: 'Eng. Aly',
      email,
    };
  },

  async register(
    fullName: string,
    email: string
  ): Promise<{ token: string; analystName: string; email: string }> {
    await new Promise((r) => setTimeout(r, 550));
    return {
      token: 'mock_jwt_appsleuth_new_analyst_session',
      analystName: fullName || 'Security Analyst',
      email,
    };
  },

  async getScans(): Promise<ScanRecord[]> {
    return INITIAL_SCANS;
  },

  async getFindings(): Promise<Finding[]> {
    return INITIAL_FINDINGS;
  },
};
