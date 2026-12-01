import React, { useState } from 'react';
import { ShieldCheck, Lock, Mail, User, ArrowRight, Sparkles } from 'lucide-react';
import { appSleuthApi } from '../services/api';

interface AuthPageProps {
  onAuthenticated: (user: { analystName: string; email: string }) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onAuthenticated }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('aly.sec@appsleuth.dev');
  const [password, setPassword] = useState('••••••••••••');
  const [error, setError] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setStatusMsg('');

    if (!email.trim() || !password.trim() || (mode === 'register' && !fullName.trim())) {
      setError('Please complete all required authentication fields.');
      return;
    }

    setLoading(true);
    try {
      const res =
        mode === 'login'
          ? await appSleuthApi.login(email.trim())
          : await appSleuthApi.register(fullName.trim(), email.trim());
      setStatusMsg(
        mode === 'login'
          ? 'Authenticated successfully. Redirecting to AppSleuth workspace...'
          : 'Analyst account registered. Initializing workspace...'
      );
      setTimeout(() => {
        onAuthenticated({ analystName: res.analystName, email: res.email });
      }, 400);
    } catch {
      setError('Simulated authentication error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemo = () => {
    onAuthenticated({
      analystName: 'Eng. Aly',
      email: 'aly.sec@appsleuth.dev',
    });
  };

  return (
    <div className="min-h-screen bg-[#070B14] text-slate-100 flex flex-col justify-between p-6">
      <div className="max-w-6xl w-full mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-400/40 flex items-center justify-center text-cyan-400">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="font-bold text-lg tracking-tight text-white">AppSleuth</div>
            <div className="text-xs text-slate-400">Android Security Analysis & Forensics</div>
          </div>
        </div>
        <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
          Prepared by Eng. Aly
        </span>
      </div>

      <div className="max-w-5xl w-full mx-auto grid lg:grid-cols-2 gap-8 items-center my-8">
        <div className="space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-xs text-cyan-300">
            <Sparkles className="w-3.5 h-3.5" />
            Frontend Prototype • Simulated Security Pipeline
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            Investigate Android APK Vulnerabilities with Clarity & Evidence
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            AppSleuth combines web-based APK submission and forensic investigation with mobile scan
            tracking, alerts, and actionable remediation guidance. Built with React and TypeScript
            using realistic simulated data for demonstration and review.
          </p>
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="p-3.5 rounded-xl bg-[#0D1424] border border-slate-800">
              <div className="text-sm font-semibold text-white">Web Platform</div>
              <div className="text-xs text-slate-400 mt-1">
                Upload APKs, run scan workflows, inspect code evidence, and export reports.
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#0D1424] border border-slate-800">
              <div className="text-sm font-semibold text-white">Mobile Companion</div>
              <div className="text-xs text-slate-400 mt-1">
                Monitor active scans, review findings, receive alerts, and check reports on mobile.
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#0D1424] border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl">
          <div className="flex gap-2 p-1 rounded-xl bg-[#070B14] border border-slate-800 mb-6">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
                setStatusMsg('');
              }}
              className={`flex-1 py-2 rounded-lg text-sm font-semibold transition ${
                mode === 'login'
                  ? 'bg-cyan-500 text-slate-950'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError('');
                setStatusMsg('');
              }}
              className={`flex-1 py-2 rounded-lg text-sm font-semibold transition ${
                mode === 'register'
                  ? 'bg-cyan-500 text-slate-950'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Create Account
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Eng. Aly"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Work Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="analyst@appsleuth.dev"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#070B14] border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-xs text-rose-200">
                {error}
              </div>
            )}

            {statusMsg && (
              <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-xs text-emerald-200">
                {statusMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition disabled:opacity-60"
            >
              <span>{loading ? 'Processing...' : mode === 'login' ? 'Login to Dashboard' : 'Register Account'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleQuickDemo}
              className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition"
            >
              Instant Demo Access (Eng. Aly)
            </button>
          </form>
        </div>
      </div>

      <footer className="max-w-6xl w-full mx-auto text-center sm:text-left text-xs text-slate-400 border-t border-slate-800/80 pt-4 flex flex-col sm:flex-row justify-between gap-2">
        <span>AppSleuth Web Platform — Simulated Frontend Deliverable</span>
        <span className="font-semibold text-cyan-300">Prepared by Eng. Aly</span>
      </footer>
    </div>
  );
};
