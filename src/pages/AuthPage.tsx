import React, { useState } from 'react';
import {
  ShieldCheck,
  Lock,
  Mail,
  User,
  ArrowRight,
  Sparkles,
  Eye,
  EyeOff,
  Languages,
  Sun,
  Moon,
} from 'lucide-react';
import { appSleuthApi } from '../services/api';
import { useAppSettings } from '../i18n';

interface AuthPageProps {
  onAuthenticated: (user: { analystName: string; email: string }) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onAuthenticated }) => {
  const { lang, toggleLang, isRtl, toggleTheme, isDark } = useAppSettings();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('aly.sec@appsleuth.dev');
  const [password, setPassword] = useState('AppSleuth#2026');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const copy =
    lang === 'ar'
      ? {
          subtitle: 'Android Security Analysis & Forensics',
          badge: 'Web UI Prototype • Sprint 01 Mock Simulation',
          heroTitle: 'فحص وتحليل ثغرات ملفات APK بوضوح وأدلة برمجية',
          heroDesc:
            'تجمع AppSleuth بين رفع ملفات APK وفحصها وتحليل الأدلة البرمجية مع متابعة الفحوصات والتنبيهات والتوصيات العلاجية. مبنية بـ React و TypeScript ببيانات تجريبية للعرض والمناقشة.',
          webTitle: 'Web Platform',
          webDesc: 'رفع ملفات APK، تشغيل الفحص، فحص الأدلة البرمجية، وتصدير التقارير.',
          mobTitle: 'Mobile Companion',
          mobDesc: 'متابعة الفحوصات الجارية، مراجعة الثغرات، واستقبال التنبيهات والتقارير.',
          signIn: 'تسجيل الدخول',
          register: 'إنشاء حساب',
          fullNameLabel: 'الاسم الكامل',
          fullNamePlaceholder: 'Eng. Aly',
          emailLabel: 'البريد الإلكتروني',
          passwordLabel: 'كلمة المرور',
          passwordPlaceholder: 'أدخل كلمة المرور',
          errName: 'يرجى إدخال الاسم الكامل (حرفان على الأقل).',
          errEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
          errPass: 'يجب أن تتكون كلمة المرور من 6 أحرف على الأقل.',
          errGeneric: 'حدث خطأ أثناء المحاكاة التجريبية.',
          okLogin: 'تم تسجيل الدخول بنجاح. جارٍ فتح مساحة العمل...',
          okReg: 'تم إنشاء الحساب بنجاح. جارٍ تجهيز مساحة العمل...',
          processing: 'جارٍ المعالجة...',
          loginBtn: 'دخول إلى لوحة التحكم',
          regBtn: 'إنشاء الحساب',
          demoBtn: 'دخول سريع تجريبي (Eng. Aly)',
          footerLeft: 'AppSleuth Web Platform — Simulated Frontend Deliverable',
          preparedBy: 'Prepared by Eng. Aly',
          switchBtn: 'AR / EN',
        }
      : {
          subtitle: 'Android Security Analysis & Forensics',
          badge: 'Web UI Prototype • Sprint 01 Mock Simulation',
          heroTitle: 'Investigate Android APK Vulnerabilities with Clarity & Evidence',
          heroDesc:
            'AppSleuth combines web-based APK submission and forensic investigation with mobile scan tracking, alerts, and actionable remediation guidance. Built with React and TypeScript using realistic simulated data for demonstration and review.',
          webTitle: 'Web Platform',
          webDesc: 'Upload APKs, run scan workflows, inspect code evidence, and export reports.',
          mobTitle: 'Mobile Companion',
          mobDesc:
            'Monitor active scans, review findings, receive alerts, and check reports on mobile.',
          signIn: 'Sign In',
          register: 'Create Account',
          fullNameLabel: 'Full Name',
          fullNamePlaceholder: 'Eng. Aly',
          emailLabel: 'Work Email',
          passwordLabel: 'Password',
          passwordPlaceholder: 'Enter password',
          errName: 'Please enter your full name (at least 2 characters).',
          errEmail: 'Please enter a valid work email address.',
          errPass: 'Password must be at least 6 characters.',
          errGeneric: 'Simulated authentication error occurred.',
          okLogin: 'Authenticated successfully. Redirecting to AppSleuth workspace...',
          okReg: 'Analyst account registered. Initializing workspace...',
          processing: 'Processing...',
          loginBtn: 'Login to Dashboard',
          regBtn: 'Register Account',
          demoBtn: 'Instant Demo Access (Eng. Aly)',
          footerLeft: 'AppSleuth Web Platform — Simulated Frontend Deliverable',
          preparedBy: 'Prepared by Eng. Aly',
          switchBtn: 'AR / EN',
        };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setStatusMsg('');

    if (mode === 'register' && fullName.trim().length < 2) {
      setError(copy.errName);
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError(copy.errEmail);
      return;
    }
    if (!password.trim() || password.trim().length < 6) {
      setError(copy.errPass);
      return;
    }

    setLoading(true);
    try {
      const res =
        mode === 'login'
          ? await appSleuthApi.login(email.trim())
          : await appSleuthApi.register(fullName.trim(), email.trim());
      setStatusMsg(mode === 'login' ? copy.okLogin : copy.okReg);
      setTimeout(() => {
        onAuthenticated({ analystName: res.analystName, email: res.email });
      }, 400);
    } catch {
      setError(copy.errGeneric);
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

  const rootBg = isDark ? 'bg-[#070B14] text-slate-100' : 'bg-slate-100 text-slate-900';
  const cardBg = isDark
    ? 'bg-[#0D1424] border-slate-800'
    : 'bg-white border-slate-200 shadow-lg';
  const inputBg = isDark
    ? 'bg-[#070B14] border-slate-700 text-white'
    : 'bg-slate-50 border-slate-300 text-slate-900';

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className={`min-h-screen ${rootBg} flex flex-col justify-between p-6 transition-colors`}
    >
      <div className="max-w-6xl w-full mx-auto flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-400/40 flex items-center justify-center text-cyan-500">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className={`font-bold text-lg tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
              AppSleuth
            </div>
            <div className="text-xs text-slate-400">{copy.subtitle}</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className={`inline-flex items-center justify-center w-8 h-8 rounded-full border transition ${
              isDark
                ? 'bg-slate-800 hover:bg-slate-700 text-amber-300 border-slate-700'
                : 'bg-white hover:bg-slate-100 text-indigo-700 border-slate-300'
            }`}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={toggleLang}
            className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition ${
              isDark
                ? 'bg-slate-800 hover:bg-slate-700 text-white border-slate-700'
                : 'bg-white hover:bg-slate-100 text-slate-900 border-slate-300'
            }`}
          >
            <Languages className="w-3.5 h-3.5 text-cyan-500" />
            {copy.switchBtn}
          </button>
          <span
            className={`text-xs font-semibold px-3 py-1.5 rounded-full border hidden sm:inline ${
              isDark
                ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30'
                : 'bg-cyan-50 text-cyan-800 border-cyan-300'
            }`}
          >
            {copy.preparedBy}
          </span>
        </div>
      </div>

      <div className="max-w-5xl w-full mx-auto grid lg:grid-cols-2 gap-8 items-center my-8">
        <div className="space-y-5">
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs ${
              isDark
                ? 'bg-slate-800/80 border-slate-700 text-cyan-300'
                : 'bg-white border-slate-200 text-cyan-800'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            {copy.badge}
          </div>
          <h1
            className={`text-3xl sm:text-4xl font-extrabold leading-tight ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
          >
            {copy.heroTitle}
          </h1>
          <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            {copy.heroDesc}
          </p>
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className={`p-3.5 rounded-xl border ${cardBg}`}>
              <div className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {copy.webTitle}
              </div>
              <div className="text-xs text-slate-400 mt-1">{copy.webDesc}</div>
            </div>
            <div className={`p-3.5 rounded-xl border ${cardBg}`}>
              <div className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {copy.mobTitle}
              </div>
              <div className="text-xs text-slate-400 mt-1">{copy.mobDesc}</div>
            </div>
          </div>
        </div>

        <div className={`border rounded-2xl p-6 sm:p-8 shadow-2xl ${cardBg}`}>
          <div
            className={`flex gap-2 p-1 rounded-xl border mb-6 ${
              isDark ? 'bg-[#070B14] border-slate-800' : 'bg-slate-100 border-slate-200'
            }`}
          >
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
                  : 'text-slate-400 hover:text-cyan-500'
              }`}
            >
              {copy.signIn}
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
                  : 'text-slate-400 hover:text-cyan-500'
              }`}
            >
              {copy.register}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5">
                  {copy.fullNameLabel}
                </label>
                <div className="relative">
                  <User
                    className={`w-4 h-4 text-slate-500 absolute top-3 ${
                      isRtl ? 'right-3.5' : 'left-3.5'
                    }`}
                  />
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={copy.fullNamePlaceholder}
                    className={`w-full py-2.5 rounded-xl border text-sm focus:outline-none focus:border-cyan-400 ${inputBg} ${
                      isRtl ? 'pr-10 pl-3.5' : 'pl-10 pr-3.5'
                    }`}
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">
                {copy.emailLabel}
              </label>
              <div className="relative">
                <Mail
                  className={`w-4 h-4 text-slate-500 absolute top-3 ${
                    isRtl ? 'right-3.5' : 'left-3.5'
                  }`}
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="analyst@appsleuth.dev"
                  className={`w-full py-2.5 rounded-xl border text-sm focus:outline-none focus:border-cyan-400 ${inputBg} ${
                      isRtl ? 'pr-10 pl-3.5' : 'pl-10 pr-3.5'
                    }`}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">
                {copy.passwordLabel}
              </label>
              <div className="relative">
                <Lock
                  className={`w-4 h-4 text-slate-500 absolute top-3 ${
                    isRtl ? 'right-3.5' : 'left-3.5'
                  }`}
                />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={copy.passwordPlaceholder}
                  className={`w-full py-2.5 rounded-xl border text-sm focus:outline-none focus:border-cyan-400 ${inputBg} ${
                      isRtl ? 'pr-10 pl-10' : 'pl-10 pr-10'
                    }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className={`text-slate-400 hover:text-cyan-400 absolute top-2.5 p-0.5 transition ${
                    isRtl ? 'left-3' : 'right-3'
                  }`}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-xs text-rose-300">
                {error}
              </div>
            )}

            {statusMsg && (
              <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-xs text-emerald-300">
                {statusMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition disabled:opacity-60"
            >
              <span>
                {loading ? copy.processing : mode === 'login' ? copy.loginBtn : copy.regBtn}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleQuickDemo}
              className={`w-full py-2.5 px-4 rounded-xl font-semibold text-xs border transition ${
                isDark
                  ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300'
              }`}
            >
              {copy.demoBtn}
            </button>
          </form>
        </div>
      </div>

      <footer className="max-w-6xl w-full mx-auto text-center sm:text-start text-xs text-slate-400 border-t border-slate-800/50 pt-4 flex flex-col sm:flex-row justify-between gap-2">
        <span>{copy.footerLeft}</span>
        <span className="font-semibold text-cyan-500">{copy.preparedBy}</span>
      </footer>
    </div>
  );
};
