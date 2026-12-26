import React, { useEffect, useState } from 'react';
import { ArrowLeft, Eye, EyeOff, KeyRound, Mail, RefreshCw, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/mockData';
import { generateOtpCode } from '../utils/authCrypto';
import { SafeImage } from '../components/SafeImage';
import { ThemeToggle } from '../components/ThemeToggle';

const ROLE_CREDS = {
  'Super Admin': { email: 'admin@hitch.lk', pass: 'HitchAdmin@2026' },
  Moderator: { email: 'mod@hitch.lk', pass: 'HitchMod@2026' },
  Finance: { email: 'finance@hitch.lk', pass: 'HitchPay@2026' },
} as const;

type RoleKey = keyof typeof ROLE_CREDS;

export function AdminLoginPage() {
  const { navigate, setAdminRole, setAdminTab, showToast, siteControls, appendAuditLog } = useApp();

  const [role, setRole] = useState<RoleKey>('Super Admin');
  const [email, setEmail] = useState<string>(ROLE_CREDS['Super Admin'].email);
  const [password, setPassword] = useState<string>(ROLE_CREDS['Super Admin'].pass);
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  // Admin Email OTP step
  const [otpCode, setOtpCode] = useState<string | null>(null);
  const [otpInput, setOtpInput] = useState('');
  const [otpExpiresAt, setOtpExpiresAt] = useState(0);
  const [resendAt, setResendAt] = useState(0);
  const [attemptsLeft, setAttemptsLeft] = useState(3);
  const [nowTick, setNowTick] = useState(Date.now());

  useEffect(() => {
    const id = setInterval(() => setNowTick(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const otpExpiresIn = Math.max(0, Math.ceil((otpExpiresAt - nowTick) / 1000));
  const resendWait = Math.max(0, Math.ceil((resendAt - nowTick) / 1000));

  const handleSelectRole = (next: RoleKey) => {
    setRole(next);
    setEmail(ROLE_CREDS[next].email);
    setPassword(ROLE_CREDS[next].pass);
    setError('');
    setOtpCode(null);
  };

  const issueAdminOtp = () => {
    const code = generateOtpCode();
    setOtpCode(code);
    setOtpInput('');
    setOtpExpiresAt(Date.now() + 5 * 60 * 1000);
    setResendAt(Date.now() + 30 * 1000);
    setAttemptsLeft(3);
    setError('');
    showToast(`Admin Email OTP sent to ${email}`, 'gold');
  };

  const completeLogin = () => {
    setAdminRole(role);
    appendAuditLog(role, 'Admin Panel Sign In', `${email}${siteControls.requireAdminEmailOtp ? ' (Email OTP Verified)' : ''}`);
    showToast(`Signed in as ${role}`);
    if (role === 'Finance') {
      navigate('admin-payments');
    } else if (role === 'Super Admin') {
      setAdminTab('controls');
      navigate('admin', 'controls');
    } else {
      setAdminTab('dashboard');
      navigate('admin', 'dashboard');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const expected = ROLE_CREDS[role];
    if (email.trim().toLowerCase() !== expected.email || password !== expected.pass) {
      setError(`Invalid credentials for ${role}. Use Demo Fill below.`);
      return;
    }
    setError('');
    if (siteControls.requireAdminEmailOtp) {
      issueAdminOtp();
    } else {
      completeLogin();
    }
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpCode) return;
    if (Date.now() > otpExpiresAt) {
      setError('Admin OTP expired. Tap Resend OTP.');
      return;
    }
    if (otpInput.trim() !== otpCode) {
      const next = attemptsLeft - 1;
      if (next <= 0) {
        setOtpCode(null);
        setError('Maximum attempts reached. Please sign in again.');
      } else {
        setAttemptsLeft(next);
        setError(`Invalid code. ${next} attempt${next === 1 ? '' : 's'} left.`);
      }
      return;
    }
    completeLogin();
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md flex flex-col gap-4 animate-fade-up">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate('landing')}
            className="glass-tier-2 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium text-[#1E1917] dark:text-[#F7F3EE] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Hitch</span>
          </button>
          <ThemeToggle compact />
        </div>

        <div className="glass-tier-1 rounded-[2.25rem] p-6 sm:p-8 flex flex-col gap-5">
          <div className="flex flex-col items-center text-center gap-2">
            <div className="h-14 w-14 rounded-2xl glass-tier-2 p-2 flex items-center justify-center">
              <SafeImage src={IMAGES.logo} alt="Hitch" className="h-full w-full object-contain" />
            </div>
            <h1 className="font-serif text-3xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
              Admin Operations
            </h1>
            <p className="text-xs text-[#5E524C] dark:text-[#C7BDB7]">
              {otpCode
                ? `Step 2: Email OTP Verification (${role})`
                : 'Super Admin, Moderator & Finance access'}
            </p>
          </div>

          {otpCode ? (
            <form onSubmit={handleVerifyOtp} className="flex flex-col gap-4 animate-fade-up">
              <div className="pill-gold rounded-2xl p-3.5 text-xs leading-relaxed">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <Mail className="h-3.5 w-3.5" />
                    Demo Admin Inbox
                  </span>
                  <span className="text-base font-bold tracking-[0.2em] tabular-nums">{otpCode}</span>
                </div>
                <span className="block mt-1 text-[11px] opacity-85">
                  Expires in{' '}
                  <strong className="tabular-nums">
                    {Math.floor(otpExpiresIn / 60)}:{String(otpExpiresIn % 60).padStart(2, '0')}
                  </strong>
                  . Real email delivery requires server-side SMTP.
                </span>
              </div>

              <label className="flex flex-col gap-1">
                <span className="text-xs font-medium text-[#5E524C] dark:text-[#C7BDB7]">
                  Enter 6-digit Admin OTP ({attemptsLeft} tries left)
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  required
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="000000"
                  className="glass-input rounded-2xl px-4 py-3 text-center text-xl font-semibold tracking-[0.35em] tabular-nums"
                />
              </label>

              {error && <div className="pill-porondam rounded-2xl px-3.5 py-2 text-xs">{error}</div>}

              <button type="submit" className="btn-obsidian w-full rounded-full py-3 text-sm font-semibold cursor-pointer">
                Verify OTP &amp; Enter Portal
              </button>

              <div className="flex items-center justify-between text-xs text-[#5E524C] dark:text-[#C7BDB7]">
                <button
                  type="button"
                  disabled={resendWait > 0}
                  onClick={issueAdminOtp}
                  className="inline-flex items-center gap-1 font-medium text-[#2F5240] dark:text-[#CFE0D2] disabled:opacity-50 cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>{resendWait > 0 ? `Resend in ${resendWait}s` : 'Resend OTP'}</span>
                </button>
                <button type="button" onClick={() => setOtpCode(null)} className="hover:underline cursor-pointer">
                  Back
                </button>
              </div>
            </form>
          ) : (
            <>
              <div className="grid grid-cols-3 gap-1.5 glass-tier-2 rounded-full p-1">
                {(Object.keys(ROLE_CREDS) as RoleKey[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => handleSelectRole(r)}
                    className={`rounded-full py-2 text-[11px] font-semibold transition cursor-pointer whitespace-nowrap ${
                      role === r ? 'btn-obsidian' : 'text-[#5E524C] dark:text-[#C7BDB7]'
                    }`}
                  >
                    {r === 'Super Admin' ? 'Super' : r}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-[#5E524C] dark:text-[#C7BDB7]">Work Email</span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="glass-input rounded-2xl px-4 py-2.5 text-sm"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[#5E524C] dark:text-[#C7BDB7]">Passcode</span>
                    <button
                      type="button"
                      onClick={() => handleSelectRole(role)}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#2F5240] dark:text-[#CFE0D2] cursor-pointer"
                    >
                      <KeyRound className="h-3 w-3" />
                      <span>Demo Fill</span>
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      type={showPass ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="glass-input w-full rounded-2xl pl-4 pr-10 py-2.5 text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass((v) => !v)}
                      aria-label={showPass ? 'Hide passcode' : 'Show passcode'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5E524C] dark:text-[#C7BDB7] cursor-pointer"
                    >
                      {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </label>

                {error && (
                  <div className="pill-porondam rounded-2xl px-3.5 py-2 text-xs">{error}</div>
                )}

                <button
                  type="submit"
                  className="btn-obsidian w-full rounded-full py-3 text-sm font-semibold cursor-pointer mt-1"
                >
                  {siteControls.requireAdminEmailOtp ? `Verify Email OTP (${role})` : `Sign In as ${role}`}
                </button>
              </form>
            </>
          )}

          <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#5E524C] dark:text-[#C7BDB7]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#2F5240] dark:text-[#CFE0D2]" />
            <span>Demo: {ROLE_CREDS[role].email} · {ROLE_CREDS[role].pass}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
