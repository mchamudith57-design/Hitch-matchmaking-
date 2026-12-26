import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/mockData';
import { CustomerIntakeLog } from '../types';
import {
  generateOtpCode,
  hashPassword,
  isGmailAddress,
  validateStrongPassword,
} from '../utils/authCrypto';
import { buildSmsUrl, buildWhatsAppUrl, formatIntakeSummary } from '../utils/adminNotify';
import { MobileAppShell } from '../components/MobileAppShell';
import { SafeImage } from '../components/SafeImage';
import { ThemeToggle } from '../components/ThemeToggle';

type AuthView = 'signin' | 'signup' | 'reset';

interface OtpChallenge {
  purpose: 'signin' | 'signup' | 'reset';
  email: string;
  code: string;
  expiresAt: number;
  attemptsLeft: number;
  resendAt: number;
}

export function LoginPage() {
  const {
    navigate,
    routeSub,
    showToast,
    user,
    updateUser,
    customLogoUrl,
    adminAlertPhone,
    recordCustomerIntake,
    markIntakeSent,
    siteControls,
    accounts,
    registerAccount,
    updateAccountPassword,
    appendAuditLog,
  } = useApp();

  const [view, setView] = useState<AuthView>(routeSub === 'signup' ? 'signup' : 'signin');
  const [authMethod, setAuthMethod] = useState<'email' | 'phone'>('email');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  // Lockout protection (5 failed attempts -> 30s lock)
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockUntil, setLockUntil] = useState(0);
  const [nowTick, setNowTick] = useState(Date.now());

  // Sign In fields
  const [email, setEmail] = useState('claire.bennett@gmail.com');
  const [phone, setPhone] = useState('+94 77 458 2910');
  const [password, setPassword] = useState('');

  // Sign Up fields
  const [fullName, setFullName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPhone, setSignupPhone] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupConfirm, setSignupConfirm] = useState('');
  const [intention, setIntention] = useState('Marriage-minded');
  const [createdBy, setCreatedBy] = useState('Myself');
  const [city, setCity] = useState('Colombo');
  const [culture, setCulture] = useState('Sri Lankan · Sinhala & English');
  const [porondamOptIn, setPorondamOptIn] = useState(true);

  // Gmail Password Reset fields
  const [resetGmail, setResetGmail] = useState('');
  const [resetPassword, setResetPassword] = useState('');
  const [resetConfirm, setResetConfirm] = useState('');
  const [resetSuccess, setResetSuccess] = useState(false);

  // Active OTP Step
  const [otpChallenge, setOtpChallenge] = useState<OtpChallenge | null>(null);
  const [otpInput, setOtpInput] = useState('');
  const [pendingSignupHash, setPendingSignupHash] = useState('');

  // Confirmation card after saving details
  const [savedLog, setSavedLog] = useState<CustomerIntakeLog | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setNowTick(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const isLocked = lockUntil > nowTick;
  const lockSeconds = Math.max(0, Math.ceil((lockUntil - nowTick) / 1000));
  const otpExpiresIn = otpChallenge ? Math.max(0, Math.ceil((otpChallenge.expiresAt - nowTick) / 1000)) : 0;
  const resendWait = otpChallenge ? Math.max(0, Math.ceil((otpChallenge.resendAt - nowTick) / 1000)) : 0;

  const signupPwCheck = validateStrongPassword(signupPassword);
  const resetPwCheck = validateStrongPassword(resetPassword);

  const issueOtp = (purpose: OtpChallenge['purpose'], targetEmail: string) => {
    const code = generateOtpCode();
    setOtpChallenge({
      purpose,
      email: targetEmail.trim().toLowerCase(),
      code,
      expiresAt: Date.now() + 5 * 60 * 1000,
      attemptsLeft: 3,
      resendAt: Date.now() + 30 * 1000,
    });
    setOtpInput('');
    setError('');
    showToast(`6-digit Email OTP issued for ${targetEmail}`, 'gold');
  };

  const finalizeSignIn = (targetEmail: string, method: CustomerIntakeLog['authMethod']) => {
    const matched = accounts.find((a) => a.email === targetEmail.trim().toLowerCase());
    if (matched) {
      updateUser({
        name: matched.fullName,
        intent: matched.intention,
        location: `${matched.city}, Sri Lanka`,
        porondamMatchesOnly: matched.porondamOptIn,
      });
    }
    const log = recordCustomerIntake({
      eventType: 'signin',
      authMethod: method,
      fullName: matched?.fullName || user.name,
      email: method === 'Phone OTP' ? '' : targetEmail.trim(),
      phone: method === 'Phone OTP' ? phone.trim() : matched?.phone || '',
      intention: matched?.intention || user.intent,
      city: matched?.city || user.location,
    });
    appendAuditLog(matched?.fullName || targetEmail, 'Client Sign In Verified', `${method}${siteControls.requireClientEmailOtp ? ' + Email OTP' : ''}`);
    setOtpChallenge(null);
    setPassword('');
    setSavedLog(log);
    showToast(`Verified & logged for admin (${adminAlertPhone})`, 'sage');
  };

  const finalizeSignUp = () => {
    const cleanName = fullName.trim() || user.name;
    const cleanEmail = signupEmail.trim().toLowerCase();
    registerAccount({
      fullName: cleanName,
      email: cleanEmail,
      phone: signupPhone.trim(),
      passwordHash: pendingSignupHash,
      intention,
      city,
      createdBy,
      culture: culture.trim(),
      porondamOptIn,
      emailVerified: true,
    });
    updateUser({
      name: cleanName,
      intent: intention,
      location: `${city}, Sri Lanka`,
      porondamMatchesOnly: porondamOptIn,
    });
    const log = recordCustomerIntake({
      eventType: 'signup',
      authMethod: 'Email',
      fullName: cleanName,
      email: cleanEmail,
      phone: signupPhone.trim(),
      intention,
      createdBy,
      city,
      culture: culture.trim(),
      porondamOptIn,
    });
    setOtpChallenge(null);
    setSignupPassword('');
    setSignupConfirm('');
    setPendingSignupHash('');
    setSavedLog(log);
    showToast(`Account created & queued for admin (${adminAlertPhone})`, 'sage');
  };

  const handleSignInSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (isLocked) {
      setError(`Too many attempts. Please wait ${lockSeconds}s.`);
      return;
    }

    if (authMethod === 'phone') {
      if (siteControls.requireClientEmailOtp) {
        issueOtp('signin', email.trim() || 'claire.bennett@gmail.com');
      } else {
        finalizeSignIn(phone.trim(), 'Phone OTP');
      }
      return;
    }

    const normalized = email.trim().toLowerCase();
    const matched = accounts.find((a) => a.email === normalized);
    const pwHash = await hashPassword(password);

    if (matched && matched.passwordHash !== pwHash) {
      const nextFails = failedAttempts + 1;
      setFailedAttempts(nextFails);
      if (nextFails >= 5) {
        setLockUntil(Date.now() + 30 * 1000);
        setFailedAttempts(0);
        setError('Account temporarily locked for 30s after 5 failed attempts.');
      } else {
        setError(`Incorrect password (${5 - nextFails} attempts left). Demo: Hitch@2026`);
      }
      return;
    }

    if (!matched && !validateStrongPassword(password).valid) {
      setError('Demo account not found. Use claire.bennett@gmail.com (Hitch@2026) or create a verified account.');
      return;
    }

    setFailedAttempts(0);
    if (siteControls.requireClientEmailOtp) {
      issueOtp('signin', normalized);
    } else {
      finalizeSignIn(normalized, 'Email');
    }
  };

  const handleSignUpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!siteControls.allowNewSignups) {
      setError('New sign-ups are currently paused by the Super Admin.');
      return;
    }
    if (!signupPwCheck.valid) {
      setError('Please meet all 5 strong password requirements below.');
      return;
    }
    if (signupPassword !== signupConfirm) {
      setError('Passwords do not match.');
      return;
    }
    const hash = await hashPassword(signupPassword);
    setPendingSignupHash(hash);
    if (siteControls.requireClientEmailOtp) {
      issueOtp('signup', signupEmail);
    } else {
      registerAccount({
        fullName: fullName.trim() || user.name,
        email: signupEmail.trim().toLowerCase(),
        phone: signupPhone.trim(),
        passwordHash: hash,
        intention,
        city,
        createdBy,
        culture: culture.trim(),
        porondamOptIn,
        emailVerified: false,
      });
      const log = recordCustomerIntake({
        eventType: 'signup',
        authMethod: 'Email',
        fullName: fullName.trim() || user.name,
        email: signupEmail.trim().toLowerCase(),
        phone: signupPhone.trim(),
        intention,
        createdBy,
        city,
        culture: culture.trim(),
        porondamOptIn,
      });
      setSavedLog(log);
    }
  };

  const handleResetRequestOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!siteControls.allowGmailReset) {
      setError('Password resets are currently paused by the Super Admin.');
      return;
    }
    if (!isGmailAddress(resetGmail)) {
      setError('Please enter a valid @gmail.com address for Gmail password reset.');
      return;
    }
    issueOtp('reset', resetGmail);
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpChallenge) return;
    setError('');

    if (Date.now() > otpChallenge.expiresAt) {
      setError('This OTP code has expired. Tap Resend Code for a new one.');
      return;
    }
    if (otpInput.trim() !== otpChallenge.code) {
      const left = otpChallenge.attemptsLeft - 1;
      if (left <= 0) {
        setOtpChallenge(null);
        setError('Maximum OTP attempts reached. Please start again.');
      } else {
        setOtpChallenge({ ...otpChallenge, attemptsLeft: left });
        setError(`Invalid OTP code. ${left} attempt${left === 1 ? '' : 's'} remaining.`);
      }
      return;
    }

    if (otpChallenge.purpose === 'signin') {
      finalizeSignIn(otpChallenge.email, authMethod === 'phone' ? 'Phone OTP' : 'Email');
      return;
    }
    if (otpChallenge.purpose === 'signup') {
      finalizeSignUp();
      return;
    }
    // Purpose: reset password via Gmail OTP
    if (!resetPwCheck.valid) {
      setError('Please enter a new strong password meeting all 5 requirements.');
      return;
    }
    if (resetPassword !== resetConfirm) {
      setError('New passwords do not match.');
      return;
    }
    const newHash = await hashPassword(resetPassword);
    updateAccountPassword(otpChallenge.email, newHash);
    setOtpChallenge(null);
    setResetSuccess(true);
    setEmail(otpChallenge.email);
    setResetPassword('');
    setResetConfirm('');
    showToast('Password reset successfully via Gmail OTP!', 'sage');
  };

  const handleCopySummary = async () => {
    if (!savedLog) return;
    try {
      await navigator.clipboard.writeText(formatIntakeSummary(savedLog));
    } catch {
      // ignore
    }
    setCopied(true);
    showToast('Customer details summary copied', 'gold');
    setTimeout(() => setCopied(false), 2000);
  };

  const renderStrengthChecklist = (check: ReturnType<typeof validateStrongPassword>) => (
    <div className="glass-tier-2 rounded-2xl p-2.5 flex flex-col gap-1.5">
      <div className="flex items-center justify-between text-[10px]">
        <span className="font-medium text-[#5E524C] dark:text-[#C7BDB7]">Password strength</span>
        <span
          className={`font-semibold ${
            check.valid ? 'text-[#2F5240] dark:text-[#CFE0D2]' : 'text-[#8E4B62] dark:text-[#F1DCE2]'
          }`}
        >
          {check.label} ({check.score}/5)
        </span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-[#EFE3D3] dark:bg-white/10 overflow-hidden">
        <div
          className={`h-full transition-all duration-300 ${
            check.valid
              ? 'bg-[#2F5240] dark:bg-[#CFE0D2]'
              : check.score >= 3
                ? 'bg-[#D8B67E]'
                : 'bg-[#8E4B62]'
          }`}
          style={{ width: `${(check.score / 5) * 100}%` }}
        />
      </div>
      <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 text-[10px] text-[#5E524C] dark:text-[#C7BDB7]">
        {[
          [check.minLength, '8+ characters'],
          [check.hasUpper, 'Uppercase (A-Z)'],
          [check.hasLower, 'Lowercase (a-z)'],
          [check.hasNumber, 'Number (0-9)'],
          [check.hasSymbol, 'Symbol (!@#$...)'],
        ].map(([ok, lbl]) => (
          <span
            key={lbl as string}
            className={`inline-flex items-center gap-1 ${ok ? 'text-[#2F5240] dark:text-[#CFE0D2] font-medium' : ''}`}
          >
            <Check className={`h-2.5 w-2.5 ${ok ? 'opacity-100' : 'opacity-25'}`} />
            {lbl as string}
          </span>
        ))}
      </div>
    </div>
  );

  return (
    <MobileAppShell hideBottomNav fullHeight>
      <div className="relative flex-1 rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/60 dark:border-white/10 min-h-[740px] flex flex-col">
        <SafeImage
          src={IMAGES.loginBg}
          alt="Romantic couple dancing overlooking the ocean"
          className="absolute inset-0 h-full w-full object-cover object-[center_58%] opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1E1917]/20 via-[#F7F3EE]/42 to-[#F7F3EE]/94 dark:via-[#12100F]/62 dark:to-[#12100F]/96" />

        {/* Header */}
        <div className="relative z-10 flex items-center justify-between p-5">
          <button
            type="button"
            onClick={() => {
              if (otpChallenge) {
                setOtpChallenge(null);
              } else if (view === 'reset') {
                setView('signin');
                setResetSuccess(false);
              } else {
                navigate('splash');
              }
            }}
            aria-label="Back"
            className="glass-tier-2 h-9 w-9 rounded-full flex items-center justify-center text-[#1E1917] dark:text-[#F7F3EE] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div className="inline-flex items-center gap-2 glass-tier-2 rounded-full px-3.5 py-1.5">
            <SafeImage src={customLogoUrl || IMAGES.logo} alt="Hitch" className="h-4 w-4 object-contain" />
            <span className="font-serif text-sm font-semibold tracking-widest text-[#1E1917] dark:text-[#F7F3EE]">
              {siteControls.siteName.toUpperCase()}
            </span>
          </div>
          <ThemeToggle compact />
        </div>

        <div className="relative z-10 mt-auto p-4 sm:p-5">
          {/* SAVED CONFIRMATION CARD */}
          {savedLog ? (
            <div className="glass-tier-1 rounded-3xl p-5 sm:p-6 flex flex-col gap-4 animate-fade-up">
              <div className="flex items-start gap-3">
                <div className="h-11 w-11 rounded-2xl pill-sage flex items-center justify-center shrink-0">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <h1 className="font-serif text-2xl font-semibold text-[#1E1917] dark:text-[#F7F3EE] leading-tight">
                    Verified &amp; saved for admin
                  </h1>
                  <p className="text-xs text-[#5E524C] dark:text-[#C7BDB7] mt-0.5">
                    Logged in Admin Portal and formatted for{' '}
                    <strong className="tabular-nums text-[#1E1917] dark:text-[#F7F3EE]">{adminAlertPhone}</strong>.
                  </p>
                </div>
              </div>

              <div className="glass-tier-2 rounded-2xl p-3.5 text-xs space-y-1.5 text-[#1E1917] dark:text-[#F7F3EE]">
                <div className="flex justify-between gap-2">
                  <span className="text-[#5E524C] dark:text-[#C7BDB7]">Event</span>
                  <span className="font-semibold capitalize">{savedLog.eventType} ({savedLog.authMethod})</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#5E524C] dark:text-[#C7BDB7]">Name</span>
                  <span className="font-semibold">{savedLog.fullName}</span>
                </div>
                {savedLog.email && (
                  <div className="flex justify-between gap-2">
                    <span className="text-[#5E524C] dark:text-[#C7BDB7]">Email</span>
                    <span className="font-medium truncate">{savedLog.email}</span>
                  </div>
                )}
                {savedLog.phone && (
                  <div className="flex justify-between gap-2">
                    <span className="text-[#5E524C] dark:text-[#C7BDB7]">Phone</span>
                    <span className="font-medium tabular-nums">{savedLog.phone}</span>
                  </div>
                )}
                <div className="pt-1.5 border-t border-[#D9CFC6]/60 dark:border-white/10 text-[10px] text-[#5E524C] dark:text-[#C7BDB7]">
                  Passwords (hashed with SHA-256) and OTP codes are never logged or forwarded.
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={buildWhatsAppUrl(adminAlertPhone, savedLog)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => markIntakeSent(savedLog.id)}
                  className="pill-sage inline-flex items-center justify-center gap-1.5 rounded-full py-2.5 px-3 text-xs font-semibold hover:brightness-95 transition"
                >
                  <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>WhatsApp Admin</span>
                </a>
                <a
                  href={buildSmsUrl(adminAlertPhone, savedLog)}
                  onClick={() => markIntakeSent(savedLog.id)}
                  className="pill-gold inline-flex items-center justify-center gap-1.5 rounded-full py-2.5 px-3 text-xs font-semibold hover:brightness-95 transition"
                >
                  <Smartphone className="h-3.5 w-3.5 shrink-0" />
                  <span>SMS {adminAlertPhone}</span>
                </a>
              </div>

              <button
                type="button"
                onClick={handleCopySummary}
                className="glass-tier-2 w-full inline-flex items-center justify-center gap-1.5 rounded-full py-2 text-xs font-medium text-[#1E1917] dark:text-[#F7F3EE] cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied summary' : 'Copy Full Summary'}</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('discover')}
                className="btn-obsidian w-full inline-flex items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold cursor-pointer"
              >
                <span>Continue to Discover</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ) : otpChallenge ? (
            /* EMAIL OTP VERIFICATION STEP (Sign In, Sign Up, or Gmail Reset) */
            <form onSubmit={handleVerifyOtp} className="glass-tier-1 rounded-3xl p-5 sm:p-6 flex flex-col gap-3.5 animate-fade-up">
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-2xl pill-sage flex items-center justify-center shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h1 className="font-serif text-2xl font-semibold text-[#1E1917] dark:text-[#F7F3EE] leading-tight">
                    {otpChallenge.purpose === 'reset' ? 'Verify Gmail OTP' : 'Email OTP Verification'}
                  </h1>
                  <p className="text-xs text-[#5E524C] dark:text-[#C7BDB7] mt-0.5 truncate">
                    Code sent to <strong>{otpChallenge.email}</strong>
                  </p>
                </div>
              </div>

              {/* Demo Email Inbox Preview (Honest browser preview) */}
              <div className="pill-gold rounded-2xl px-3.5 py-2.5 text-[11px] leading-relaxed">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold">Demo Inbox Preview</span>
                  <span className="tabular-nums font-bold tracking-[0.2em] text-sm">{otpChallenge.code}</span>
                </div>
                <span className="opacity-85 block mt-0.5">
                  Real Gmail delivery requires connecting SMTP/Resend server-side. Expires in{' '}
                  <strong className="tabular-nums">
                    {Math.floor(otpExpiresIn / 60)}:{String(otpExpiresIn % 60).padStart(2, '0')}
                  </strong>
                  .
                </span>
              </div>

              <label className="flex flex-col gap-1">
                <span className="text-[11px] font-medium text-[#5E524C] dark:text-[#C7BDB7]">
                  6-Digit Email Code ({otpChallenge.attemptsLeft} tries left)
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

              {otpChallenge.purpose === 'reset' && (
                <>
                  <label className="flex flex-col gap-1">
                    <span className="text-[11px] font-medium text-[#5E524C] dark:text-[#C7BDB7]">New Strong Password</span>
                    <input
                      type={showPass ? 'text' : 'password'}
                      required
                      value={resetPassword}
                      onChange={(e) => setResetPassword(e.target.value)}
                      placeholder="Create a strong password"
                      className="glass-input rounded-2xl px-3.5 py-2 text-sm"
                    />
                  </label>
                  {renderStrengthChecklist(resetPwCheck)}
                  <label className="flex flex-col gap-1">
                    <span className="text-[11px] font-medium text-[#5E524C] dark:text-[#C7BDB7]">Confirm New Password</span>
                    <input
                      type={showPass ? 'text' : 'password'}
                      required
                      value={resetConfirm}
                      onChange={(e) => setResetConfirm(e.target.value)}
                      placeholder="Repeat new password"
                      className="glass-input rounded-2xl px-3.5 py-2 text-sm"
                    />
                  </label>
                </>
              )}

              {error && <div className="pill-porondam rounded-2xl px-3.5 py-2 text-xs">{error}</div>}

              <button type="submit" className="btn-obsidian w-full rounded-full py-3 text-sm font-semibold cursor-pointer">
                {otpChallenge.purpose === 'reset' ? 'Verify OTP & Reset Password' : 'Verify Code & Continue'}
              </button>

              <div className="flex items-center justify-between text-[11px] text-[#5E524C] dark:text-[#C7BDB7]">
                <button
                  type="button"
                  disabled={resendWait > 0}
                  onClick={() => issueOtp(otpChallenge.purpose, otpChallenge.email)}
                  className="inline-flex items-center gap-1 font-medium text-[#2F5240] dark:text-[#CFE0D2] disabled:opacity-50 cursor-pointer"
                >
                  <RefreshCw className="h-3 w-3" />
                  <span>{resendWait > 0 ? `Resend in ${resendWait}s` : 'Resend OTP'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setOtpChallenge(null)}
                  className="hover:underline cursor-pointer"
                >
                  Change email
                </button>
              </div>
            </form>
          ) : view === 'reset' ? (
            /* GMAIL PASSWORD RESET REQUEST */
            <div className="glass-tier-1 rounded-3xl p-5 sm:p-6 flex flex-col gap-4 animate-fade-up">
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-2xl pill-gold flex items-center justify-center shrink-0">
                  <KeyRound className="h-5 w-5" />
                </div>
                <div>
                  <h1 className="font-serif text-2xl font-semibold text-[#1E1917] dark:text-[#F7F3EE] leading-tight">
                    Reset with Gmail
                  </h1>
                  <p className="text-xs text-[#5E524C] dark:text-[#C7BDB7] mt-0.5">
                    We will send a 6-digit OTP to your verified Gmail address.
                  </p>
                </div>
              </div>

              {resetSuccess ? (
                <div className="flex flex-col gap-3">
                  <div className="pill-sage rounded-2xl px-4 py-3 text-xs leading-relaxed">
                    Your password has been securely updated using Gmail OTP verification. Sign in with your new password now.
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setResetSuccess(false);
                      setView('signin');
                    }}
                    className="btn-obsidian w-full rounded-full py-3 text-sm font-semibold cursor-pointer"
                  >
                    Return to Sign In
                  </button>
                </div>
              ) : (
                <form onSubmit={handleResetRequestOtp} className="flex flex-col gap-3">
                  <label className="flex flex-col gap-1">
                    <span className="text-[11px] font-medium text-[#5E524C] dark:text-[#C7BDB7]">Gmail Address</span>
                    <input
                      type="email"
                      required
                      value={resetGmail}
                      onChange={(e) => setResetGmail(e.target.value)}
                      placeholder="yourname@gmail.com"
                      className="glass-input rounded-2xl px-3.5 py-2.5 text-sm"
                    />
                  </label>
                  {error && <div className="pill-porondam rounded-2xl px-3.5 py-2 text-xs">{error}</div>}
                  <button type="submit" className="btn-obsidian w-full rounded-full py-3 text-sm font-semibold cursor-pointer">
                    Send Reset OTP to Gmail
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setError('');
                      setView('signin');
                    }}
                    className="glass-tier-2 w-full rounded-full py-2 text-xs font-medium cursor-pointer"
                  >
                    Back to Sign In
                  </button>
                </form>
              )}
            </div>
          ) : (
            /* MAIN SIGN IN / CREATE ACCOUNT CARD */
            <div className="glass-tier-1 rounded-3xl p-5 sm:p-6 flex flex-col gap-3.5">
              <div className="grid grid-cols-2 gap-1 rounded-full bg-[#EFE3D3]/60 dark:bg-white/5 p-1">
                <button
                  type="button"
                  onClick={() => {
                    setView('signin');
                    setError('');
                  }}
                  className={`rounded-full py-2 text-xs font-semibold transition cursor-pointer ${
                    view === 'signin' ? 'btn-obsidian' : 'text-[#5E524C] dark:text-[#C7BDB7]'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setView('signup');
                    setError('');
                  }}
                  className={`rounded-full py-2 text-xs font-semibold transition cursor-pointer ${
                    view === 'signup' ? 'btn-obsidian' : 'text-[#5E524C] dark:text-[#C7BDB7]'
                  }`}
                >
                  Create Account
                </button>
              </div>

              <div>
                <h1 className="font-serif text-3xl font-semibold text-[#1E1917] dark:text-[#F7F3EE] leading-tight">
                  {view === 'signin' ? 'Welcome back' : 'Begin intentionally'}
                </h1>
                <p className="text-xs text-[#5E524C] dark:text-[#C7BDB7] mt-0.5 flex items-center gap-1.5">
                  <Lock className="h-3 w-3 text-[#2F5240] dark:text-[#CFE0D2]" />
                  <span>
                    {siteControls.requireClientEmailOtp
                      ? 'Protected by strong password + Email OTP'
                      : 'Strong password verification enabled'}
                  </span>
                </p>
              </div>

              {view === 'signin' ? (
                <form onSubmit={handleSignInSubmit} className="flex flex-col gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setAuthMethod('email')}
                      className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-full py-1.5 text-xs font-medium cursor-pointer transition ${
                        authMethod === 'email' ? 'pill-sage' : 'glass-tier-2 text-[#5E524C] dark:text-[#C7BDB7]'
                      }`}
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Email + OTP</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setAuthMethod('phone')}
                      className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-full py-1.5 text-xs font-medium cursor-pointer transition ${
                        authMethod === 'phone' ? 'pill-sage' : 'glass-tier-2 text-[#5E524C] dark:text-[#C7BDB7]'
                      }`}
                    >
                      <Phone className="h-3.5 w-3.5" />
                      <span>Phone</span>
                    </button>
                  </div>

                  {authMethod === 'email' ? (
                    <>
                      <label className="flex flex-col gap-1">
                        <span className="text-[11px] font-medium text-[#5E524C] dark:text-[#C7BDB7]">Email / Gmail</span>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="glass-input rounded-2xl px-3.5 py-2.5 text-sm"
                        />
                      </label>
                      <label className="flex flex-col gap-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-medium text-[#5E524C] dark:text-[#C7BDB7]">Password</span>
                          {siteControls.allowGmailReset && (
                            <button
                              type="button"
                              onClick={() => {
                                setError('');
                                setResetGmail(isGmailAddress(email) ? email : '');
                                setView('reset');
                              }}
                              className="text-[11px] font-semibold text-[#2F5240] dark:text-[#CFE0D2] cursor-pointer hover:underline"
                            >
                              Forgot? Reset via Gmail
                            </button>
                          )}
                        </div>
                        <div className="relative">
                          <input
                            type={showPass ? 'text' : 'password'}
                            required
                            placeholder="Enter password (Demo: Hitch@2026)"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="glass-input w-full rounded-2xl pl-3.5 pr-10 py-2.5 text-sm"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPass((v) => !v)}
                            aria-label={showPass ? 'Hide password' : 'Show password'}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5E524C] dark:text-[#C7BDB7] cursor-pointer"
                          >
                            {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </button>
                        </div>
                      </label>
                    </>
                  ) : (
                    <label className="flex flex-col gap-1">
                      <span className="text-[11px] font-medium text-[#5E524C] dark:text-[#C7BDB7]">Mobile Number</span>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="glass-input rounded-2xl px-3.5 py-2.5 text-sm tabular-nums"
                      />
                    </label>
                  )}

                  {error && <div className="pill-porondam rounded-2xl px-3.5 py-2 text-xs">{error}</div>}

                  <button
                    type="submit"
                    disabled={isLocked}
                    className="btn-obsidian w-full rounded-full py-3 text-sm font-semibold mt-0.5 cursor-pointer disabled:opacity-55"
                  >
                    {isLocked
                      ? `Locked (${lockSeconds}s)`
                      : siteControls.requireClientEmailOtp
                        ? 'Continue to Email OTP'
                        : 'Sign In Securely'}
                  </button>
                </form>
              ) : !siteControls.allowNewSignups ? (
                <div className="pill-gold rounded-2xl p-4 text-xs leading-relaxed text-center">
                  New client registrations are temporarily paused by the Super Admin. Please check back soon.
                </div>
              ) : (
                <form onSubmit={handleSignUpSubmit} className="flex flex-col gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="glass-input rounded-2xl px-3.5 py-2 text-sm"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="email"
                      required
                      placeholder="Gmail / Email"
                      value={signupEmail}
                      onChange={(e) => setSignupEmail(e.target.value)}
                      className="glass-input rounded-2xl px-3 py-2 text-xs"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="+94 77 000 0000"
                      value={signupPhone}
                      onChange={(e) => setSignupPhone(e.target.value)}
                      className="glass-input rounded-2xl px-3 py-2 text-xs tabular-nums"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type={showPass ? 'text' : 'password'}
                      required
                      placeholder="Strong password"
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      className="glass-input rounded-2xl px-3 py-2 text-xs"
                    />
                    <input
                      type={showPass ? 'text' : 'password'}
                      required
                      placeholder="Confirm password"
                      value={signupConfirm}
                      onChange={(e) => setSignupConfirm(e.target.value)}
                      className="glass-input rounded-2xl px-3 py-2 text-xs"
                    />
                  </div>
                  {signupPassword && renderStrengthChecklist(signupPwCheck)}
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={intention}
                      onChange={(e) => setIntention(e.target.value)}
                      className="glass-input rounded-2xl px-3 py-2 text-xs"
                    >
                      <option>Marriage-minded</option>
                      <option>Meaningful dating</option>
                    </select>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="glass-input rounded-2xl px-3 py-2 text-xs"
                    >
                      <option>Colombo</option>
                      <option>Kandy</option>
                      <option>Galle</option>
                      <option>London</option>
                      <option>Melbourne</option>
                      <option>Toronto</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={createdBy}
                      onChange={(e) => setCreatedBy(e.target.value)}
                      className="glass-input rounded-2xl px-3 py-2 text-xs"
                    >
                      <option>Myself</option>
                      <option>Parent</option>
                      <option>Family</option>
                    </select>
                    <input
                      type="text"
                      value={culture}
                      onChange={(e) => setCulture(e.target.value)}
                      className="glass-input rounded-2xl px-3 py-2 text-xs"
                    />
                  </div>
                  <label className="flex items-center gap-2 rounded-2xl glass-tier-2 px-3 py-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={porondamOptIn}
                      onChange={(e) => setPorondamOptIn(e.target.checked)}
                      className="accent-[#2F5240]"
                    />
                    <Sparkles className="h-3.5 w-3.5 text-[#8E4B62] dark:text-[#F1DCE2] shrink-0" />
                    <span className="text-[11px] text-[#5E524C] dark:text-[#C7BDB7]">
                      Opt-in Porondam matching (private)
                    </span>
                  </label>

                  {error && <div className="pill-porondam rounded-2xl px-3.5 py-2 text-xs">{error}</div>}

                  <button
                    type="submit"
                    className="btn-obsidian w-full rounded-full py-2.5 text-sm font-semibold mt-0.5 cursor-pointer"
                  >
                    {siteControls.requireClientEmailOtp ? 'Send Email OTP & Register' : 'Create Verified Profile'}
                  </button>
                </form>
              )}

              <div className="flex items-center justify-center gap-1.5 text-[10px] text-[#5E524C] dark:text-[#C7BDB7] text-center">
                <ShieldCheck className="h-3.5 w-3.5 text-[#2F5240] dark:text-[#CFE0D2] shrink-0" />
                <span>Concierge alerts ({adminAlertPhone}) exclude passwords &amp; OTP codes.</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </MobileAppShell>
  );
}
