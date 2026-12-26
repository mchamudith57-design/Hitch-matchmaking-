import React, { useMemo, useState } from 'react';
import {
  Ban,
  CheckCircle2,
  Copy,
  Download,
  Flag,
  Heart,
  KeyRound,
  Lock,
  MailCheck,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Search,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Trash2,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CoachPrompt } from '../types';
import { buildSmsUrl, buildWhatsAppUrl, formatIntakeSummary } from '../utils/adminNotify';
import { AdminSidebar } from '../components/AdminSidebar';
import { SafeImage } from '../components/SafeImage';
import { ThemeToggle } from '../components/ThemeToggle';

const SIGNUP_BARS = [
  { day: 'Mon', value: 42 },
  { day: 'Tue', value: 58 },
  { day: 'Wed', value: 51 },
  { day: 'Thu', value: 74 },
  { day: 'Fri', value: 68 },
  { day: 'Sat', value: 92 },
  { day: 'Sun', value: 84 },
];

export function AdminPortalPage() {
  const {
    adminTab,
    adminRole,
    members,
    toggleVerifyMember,
    setMemberStatus,
    deleteMember,
    reports,
    updateReportStatus,
    feedbacks,
    updateFeedbackStatus,
    prompts,
    togglePromptStatus,
    addPrompt,
    transfers,
    adminAlertPhone,
    updateAdminAlertPhone,
    intakeLogs,
    markIntakeSent,
    siteControls,
    updateSiteControls,
    accounts,
    auditLogs,
    showToast,
  } = useApp();

  const isSuperAdmin = adminRole === 'Super Admin';
  const [phoneInput, setPhoneInput] = useState(adminAlertPhone);
  const [siteNameInput, setSiteNameInput] = useState(siteControls.siteName);
  const [taglineInput, setTaglineInput] = useState(siteControls.siteTagline);
  const [discountInput, setDiscountInput] = useState(siteControls.launchDiscountLabel);
  const [announcementInput, setAnnouncementInput] = useState(siteControls.announcementText);
  const [maintenanceInput, setMaintenanceInput] = useState(siteControls.maintenanceMessage);
  const [controlPhoneInput, setControlPhoneInput] = useState(adminAlertPhone);
  const [memberQuery, setMemberQuery] = useState('');
  const [reportFilter, setReportFilter] = useState<'all' | 'Open' | 'Resolved'>('all');
  const [promptFilter, setPromptFilter] = useState<'all' | 'starter' | 'reflection' | 'pacing'>('all');
  const [newPromptOpen, setNewPromptOpen] = useState(false);
  const [pTitle, setPTitle] = useState('');
  const [pCat, setPCat] = useState<CoachPrompt['category']>('starter');
  const [pBody, setPBody] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filteredMembers = useMemo(() => {
    if (!memberQuery.trim()) return members;
    const q = memberQuery.toLowerCase();
    return members.filter((m) => m.name.toLowerCase().includes(q) || m.location.toLowerCase().includes(q));
  }, [members, memberQuery]);

  const filteredReports = useMemo(
    () =>
      reports.filter((r) => {
        if (reportFilter === 'Open') return r.status === 'Open';
        if (reportFilter === 'Resolved') return r.status !== 'Open';
        return true;
      }),
    [reports, reportFilter]
  );

  const filteredPrompts = useMemo(
    () => prompts.filter((p) => promptFilter === 'all' || p.category === promptFilter),
    [prompts, promptFilter]
  );

  const avgRating = useMemo(() => {
    if (feedbacks.length === 0) return '0.0';
    const sum = feedbacks.reduce((acc, f) => acc + f.rating, 0);
    return (sum / feedbacks.length).toFixed(1);
  }, [feedbacks]);

  const pendingApprovals = members.filter((m) => m.memberStatus !== 'Verified');
  const openReportsCount = reports.filter((r) => r.status === 'Open').length;
  const pendingTransfersCount = transfers.filter((t) => t.status === 'Pending').length;

  const handlePublishPrompt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pTitle.trim() || !pBody.trim()) return;
    addPrompt(pTitle.trim(), pCat, pBody.trim());
    setPTitle('');
    setPBody('');
    setNewPromptOpen(false);
  };

  return (
    <div className="min-h-screen w-full p-4 sm:p-6">
      <div className="mx-auto max-w-7xl flex flex-col lg:flex-row gap-6 animate-fade-up">
        <AdminSidebar activeSection="portal" />

        <main className="flex-1 min-w-0 flex flex-col gap-6">
          {/* SUPER ADMIN SITE CONTROLS */}
          {adminTab === 'controls' && (
            <>
              <header className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="inline-flex items-center gap-1.5 pill-gold rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider mb-2">
                    <SlidersHorizontal className="h-3 w-3" />
                    <span>{isSuperAdmin ? 'Super Admin Full Access' : 'Read-Only Access'}</span>
                  </div>
                  <h1 className="font-serif text-4xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                    Site Control Center
                  </h1>
                  <p className="text-sm text-[#5E524C] dark:text-[#C7BDB7]">
                    Govern live security policies, Email OTP enforcement, site copy, maintenance mode, and registered accounts.
                  </p>
                </div>
                <ThemeToggle />
              </header>

              {!isSuperAdmin && (
                <div className="glass-tier-1 rounded-3xl p-5 border border-[#8E4B62]/30 flex items-center gap-3 text-sm text-[#8E4B62] dark:text-[#F1DCE2]">
                  <Lock className="h-5 w-5 shrink-0" />
                  <span>
                    Signed in as <strong>{adminRole}</strong>. Only a <strong>Super Admin</strong> can modify global site controls, Email OTP rules, or maintenance mode.
                  </span>
                </div>
              )}

              {/* Global Toggles */}
              <section className="glass-tier-1 rounded-3xl p-6 flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="font-serif text-2xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                      Security &amp; Availability Switches
                    </h2>
                    <p className="text-xs text-[#5E524C] dark:text-[#C7BDB7]">
                      Changes apply immediately across the client app and admin sign-in flow.
                    </p>
                  </div>
                  <span className="pill-sage rounded-full px-3 py-1 text-[10px] font-semibold">
                    Live Policy
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {[
                    {
                      key: 'requireClientEmailOtp' as const,
                      title: 'Require Client Email OTP',
                      desc: 'Clients must verify a 6-digit email OTP during Sign In and Sign Up.',
                      icon: MailCheck,
                      danger: false,
                    },
                    {
                      key: 'requireAdminEmailOtp' as const,
                      title: 'Require Admin Panel Email OTP',
                      desc: 'Every admin role must pass 6-digit Email OTP verification before entry.',
                      icon: ShieldCheck,
                      danger: false,
                    },
                    {
                      key: 'allowGmailReset' as const,
                      title: 'Allow Gmail Password Reset',
                      desc: 'Enables strong self-service password reset verified via @gmail.com OTP.',
                      icon: KeyRound,
                      danger: false,
                    },
                    {
                      key: 'allowNewSignups' as const,
                      title: 'Allow New Client Sign-Ups',
                      desc: 'Toggle off to temporarily pause new registrations while keeping existing logins.',
                      icon: Users,
                      danger: false,
                    },
                    {
                      key: 'announcementEnabled' as const,
                      title: 'Show Announcement Banner',
                      desc: 'Displays your live announcement strip at the top of the landing page.',
                      icon: Sparkles,
                      danger: false,
                    },
                    {
                      key: 'enableNearbyMap' as const,
                      title: 'Enable Live Nearby Map',
                      desc: 'Allows members to browse approximate nearby areas on Google Maps with live GPS.',
                      icon: MapPin,
                      danger: false,
                    },
                    {
                      key: 'maintenanceMode' as const,
                      title: 'Maintenance Mode',
                      desc: 'Shows a calm maintenance screen to visitors while keeping Admin Sign In open.',
                      icon: ShieldAlert,
                      danger: true,
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    const enabled =
                      item.key === 'enableNearbyMap'
                        ? siteControls.enableNearbyMap !== false
                        : siteControls[item.key];
                    return (
                      <div
                        key={item.key}
                        className={`glass-tier-2 rounded-2xl p-4 flex items-center justify-between gap-4 ${
                          item.danger && enabled ? 'ring-1 ring-[#8E4B62]/50' : ''
                        }`}
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <div
                            className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 ${
                              enabled
                                ? item.danger
                                  ? 'pill-porondam'
                                  : 'pill-sage'
                                : 'bg-[#D9CFC6]/40 dark:bg-white/10 text-[#5E524C] dark:text-[#C7BDB7]'
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                              {item.title}
                            </div>
                            <p className="text-xs text-[#5E524C] dark:text-[#C7BDB7] mt-0.5 leading-relaxed">
                              {item.desc}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={enabled}
                          aria-label={item.title}
                          disabled={!isSuperAdmin}
                          onClick={() => updateSiteControls({ [item.key]: !enabled })}
                          className={`relative h-7 w-12 rounded-full transition shrink-0 ${
                            !isSuperAdmin ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
                          } ${
                            enabled
                              ? item.danger
                                ? 'bg-[#8E4B62]'
                                : 'bg-[#2F5240] dark:bg-[#CFE0D2]'
                              : 'bg-[#C9BEB5] dark:bg-white/20'
                          }`}
                        >
                          <span
                            className={`absolute top-1 left-1 h-5 w-5 rounded-full bg-white dark:bg-[#141715] shadow transition-transform ${
                              enabled ? 'translate-x-5' : 'translate-x-0'
                            }`}
                          />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Editable Branding & Site Text */}
              <section className="glass-tier-1 rounded-3xl p-6 flex flex-col gap-4">
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                    Brand Copy &amp; Live Messages
                  </h2>
                  <p className="text-xs text-[#5E524C] dark:text-[#C7BDB7]">
                    Updates reflect directly on the Hitch landing page and maintenance screen.
                  </p>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!isSuperAdmin) return;
                    updateSiteControls({
                      siteName: siteNameInput.trim() || 'Hitch',
                      siteTagline: taglineInput.trim() || 'Every Moment Matters',
                      launchDiscountLabel: discountInput.trim() || '50% OFF',
                      announcementText: announcementInput.trim(),
                      maintenanceMessage: maintenanceInput.trim(),
                    });
                    if (controlPhoneInput.trim() && controlPhoneInput.trim() !== adminAlertPhone) {
                      updateAdminAlertPhone(controlPhoneInput.trim());
                      setPhoneInput(controlPhoneInput.trim());
                    }
                  }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                >
                  <label className="flex flex-col gap-1">
                    <span className="text-xs font-medium text-[#5E524C] dark:text-[#C7BDB7]">Site Name</span>
                    <input
                      type="text"
                      disabled={!isSuperAdmin}
                      value={siteNameInput}
                      onChange={(e) => setSiteNameInput(e.target.value)}
                      className="glass-input rounded-2xl px-4 py-2.5 text-sm disabled:opacity-60"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="text-xs font-medium text-[#5E524C] dark:text-[#C7BDB7]">Site Tagline</span>
                    <input
                      type="text"
                      disabled={!isSuperAdmin}
                      value={taglineInput}
                      onChange={(e) => setTaglineInput(e.target.value)}
                      className="glass-input rounded-2xl px-4 py-2.5 text-sm disabled:opacity-60"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="text-xs font-medium text-[#5E524C] dark:text-[#C7BDB7]">Launch Discount Label</span>
                    <input
                      type="text"
                      disabled={!isSuperAdmin}
                      value={discountInput}
                      onChange={(e) => setDiscountInput(e.target.value)}
                      className="glass-input rounded-2xl px-4 py-2.5 text-sm disabled:opacity-60"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="text-xs font-medium text-[#5E524C] dark:text-[#C7BDB7]">Admin Notification Phone</span>
                    <input
                      type="tel"
                      disabled={!isSuperAdmin}
                      value={controlPhoneInput}
                      onChange={(e) => setControlPhoneInput(e.target.value)}
                      className="glass-input rounded-2xl px-4 py-2.5 text-sm tabular-nums disabled:opacity-60"
                    />
                  </label>
                  <label className="flex flex-col gap-1 md:col-span-2">
                    <span className="text-xs font-medium text-[#5E524C] dark:text-[#C7BDB7]">Announcement Banner Text</span>
                    <input
                      type="text"
                      disabled={!isSuperAdmin}
                      value={announcementInput}
                      onChange={(e) => setAnnouncementInput(e.target.value)}
                      className="glass-input rounded-2xl px-4 py-2.5 text-sm disabled:opacity-60"
                    />
                  </label>
                  <label className="flex flex-col gap-1 md:col-span-2">
                    <span className="text-xs font-medium text-[#5E524C] dark:text-[#C7BDB7]">Maintenance Mode Message</span>
                    <textarea
                      rows={2}
                      disabled={!isSuperAdmin}
                      value={maintenanceInput}
                      onChange={(e) => setMaintenanceInput(e.target.value)}
                      className="glass-input rounded-2xl px-4 py-2.5 text-sm resize-none disabled:opacity-60"
                    />
                  </label>

                  <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-1">
                    <span className="text-[11px] text-[#5E524C] dark:text-[#C7BDB7]">
                      Demo note: Email OTP codes currently appear inside an in-app Demo Inbox preview. Connect a server-side email service for real Gmail inbox delivery.
                    </span>
                    <button
                      type="submit"
                      disabled={!isSuperAdmin}
                      className="btn-obsidian rounded-full px-6 py-2.5 text-xs font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                    >
                      Save Site Settings
                    </button>
                  </div>
                </form>
              </section>

              {/* Role & Access Matrix */}
              <section className="glass-tier-1 rounded-3xl p-6 flex flex-col gap-4">
                <h2 className="font-serif text-2xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                  Role &amp; Access Matrix
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  {[
                    {
                      role: 'Super Admin',
                      tone: 'pill-gold',
                      perms: [
                        'Full Site Controls & Maintenance Mode',
                        'Email OTP & Password Reset Policies',
                        'Verify, Suspend & Remove Members',
                        'Payments, Safety, Prompts & Audit Logs',
                      ],
                    },
                    {
                      role: 'Moderator',
                      tone: 'pill-sage',
                      perms: [
                        'Review Safety Reports & Warnings',
                        'Verify Member Identity Submissions',
                        'Curate AI Coach Prompts & Feedback',
                        'Site Controls are Read-Only',
                      ],
                    },
                    {
                      role: 'Finance',
                      tone: 'pill-porondam',
                      perms: [
                        'Review Commercial Bank Transfer Slips',
                        'Approve or Reject Plan Activations',
                        'View Customer Login Intake Records',
                        'Site Controls are Read-Only',
                      ],
                    },
                  ].map((tier) => (
                    <div key={tier.role} className="glass-tier-2 rounded-2xl p-4 flex flex-col gap-2.5">
                      <span className={`${tier.tone} w-fit rounded-full px-2.5 py-0.5 text-[10px] font-semibold`}>
                        {tier.role}
                      </span>
                      <ul className="space-y-1.5 text-[#5E524C] dark:text-[#C7BDB7]">
                        {tier.perms.map((p) => (
                          <li key={p} className="flex items-start gap-1.5">
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#2F5240] dark:text-[#CFE0D2] shrink-0 mt-0.5" />
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Registered Client Accounts (never exposes password hashes) */}
              <section className="glass-tier-1 rounded-3xl overflow-hidden">
                <div className="p-6 pb-4 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="font-serif text-2xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                      Registered Client Accounts
                    </h2>
                    <p className="text-xs text-[#5E524C] dark:text-[#C7BDB7]">
                      Passwords are stored as salted SHA-256 hashes only and never displayed here.
                    </p>
                  </div>
                  <span className="pill-sage rounded-full px-3 py-1 text-[11px] font-semibold tabular-nums">
                    {accounts.length} Accounts
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-y border-[#D9CFC6]/60 dark:border-white/10 uppercase tracking-wider text-[#5E524C] dark:text-[#C7BDB7]">
                      <tr>
                        <th className="px-5 py-3 font-semibold">Client</th>
                        <th className="px-5 py-3 font-semibold">Email</th>
                        <th className="px-5 py-3 font-semibold">Phone</th>
                        <th className="px-5 py-3 font-semibold">City</th>
                        <th className="px-5 py-3 font-semibold">Security</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#D9CFC6]/40 dark:divide-white/5">
                      {accounts.map((acc) => (
                        <tr key={acc.id} className="hover:bg-[#EFE3D3]/30 dark:hover:bg-white/5 transition">
                          <td className="px-5 py-3.5 font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                            {acc.fullName}
                          </td>
                          <td className="px-5 py-3.5 text-[#5E524C] dark:text-[#C7BDB7]">{acc.email}</td>
                          <td className="px-5 py-3.5 text-[#5E524C] dark:text-[#C7BDB7] tabular-nums">
                            {acc.phone || '—'}
                          </td>
                          <td className="px-5 py-3.5 text-[#5E524C] dark:text-[#C7BDB7]">{acc.city || '—'}</td>
                          <td className="px-5 py-3.5">
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                                acc.emailVerified ? 'pill-sage' : 'pill-gold'
                              }`}
                            >
                              <MailCheck className="h-3 w-3" />
                              {acc.emailVerified ? 'OTP Verified' : 'Pending'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Security & Admin Audit Log */}
              <section className="glass-tier-1 rounded-3xl p-6 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-2xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                    Security &amp; Admin Audit Log
                  </h2>
                  <span className="text-xs text-[#5E524C] dark:text-[#C7BDB7] tabular-nums">
                    Latest {auditLogs.length} events
                  </span>
                </div>
                <div className="flex flex-col gap-2 max-h-72 overflow-y-auto pr-1">
                  {auditLogs.map((log) => (
                    <div
                      key={log.id}
                      className="glass-tier-2 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs"
                    >
                      <div className="min-w-0">
                        <span className="font-semibold text-[#1E1917] dark:text-[#F7F3EE]">{log.action}</span>
                        <span className="text-[#5E524C] dark:text-[#C7BDB7]"> · {log.detail}</span>
                      </div>
                      <span className="text-[11px] text-[#5E524C] dark:text-[#C7BDB7] whitespace-nowrap">
                        {log.actor} · {log.timestamp}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}

          {/* DASHBOARD */}
          {adminTab === 'dashboard' && (
            <>
              <header className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="font-serif text-4xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                    Operations Overview
                  </h1>
                  <p className="text-sm text-[#5E524C] dark:text-[#C7BDB7]">
                    Real-time community verification, safety, and growth signals.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <ThemeToggle />
                  <button
                    type="button"
                    onClick={() => showToast('Weekly executive summary prepared')}
                    className="btn-obsidian inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Export Report</span>
                  </button>
                </div>
              </header>

              {/* 4 KPI Cards */}
              <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {[
                  { label: 'Active Members', value: '12,480', badge: '+14% mo', tone: 'pill-sage' },
                  { label: 'Verified Profiles', value: '94.2%', badge: 'NIC / ID', tone: 'pill-sage' },
                  { label: 'Open Safety Reports', value: String(openReportsCount), badge: 'Review', tone: 'pill-porondam' },
                  { label: 'Pending Transfers', value: String(pendingTransfersCount), badge: 'ComBank', tone: 'pill-gold' },
                ].map((kpi) => (
                  <article key={kpi.label} className="glass-tier-1 rounded-3xl p-5 flex flex-col gap-2">
                    <span className="text-xs font-medium text-[#5E524C] dark:text-[#C7BDB7]">{kpi.label}</span>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-serif text-4xl font-semibold text-[#1E1917] dark:text-[#F7F3EE] tabular-nums">
                        {kpi.value}
                      </span>
                      <span className={`${kpi.tone} rounded-full px-2.5 py-0.5 text-[10px] font-semibold`}>
                        {kpi.badge}
                      </span>
                    </div>
                  </article>
                ))}
              </section>

              <div className="grid grid-cols-1 xl:grid-cols-5 gap-5">
                {/* 7-Day Daily Signups Bar Chart */}
                <section className="glass-tier-1 rounded-3xl p-6 xl:col-span-3 flex flex-col gap-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="font-serif text-2xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                        Daily Signups (7 Days)
                      </h2>
                      <p className="text-xs text-[#5E524C] dark:text-[#C7BDB7]">469 verified new registrations</p>
                    </div>
                    <span className="pill-sage rounded-full px-3 py-1 text-xs font-semibold">+18.4%</span>
                  </div>
                  <div className="h-48 flex items-end justify-between gap-3 pt-4">
                    {SIGNUP_BARS.map((bar) => (
                      <div key={bar.day} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                        <span className="text-[10px] font-medium text-[#5E524C] dark:text-[#C7BDB7] tabular-nums">
                          {bar.value}
                        </span>
                        <div
                          className="w-full max-w-[44px] rounded-t-xl bg-gradient-to-t from-[#2F5240] to-[#CFE0D2] dark:from-[#2F5240] dark:to-[#D8B67E] transition-all duration-500"
                          style={{ height: `${bar.value}%` }}
                        />
                        <span className="text-[11px] font-medium text-[#5E524C] dark:text-[#C7BDB7]">
                          {bar.day}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Pending Approvals */}
                <section className="glass-tier-1 rounded-3xl p-6 xl:col-span-2 flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif text-2xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                      Pending Approvals
                    </h2>
                    <span className="pill-gold rounded-full px-2.5 py-0.5 text-[11px] font-semibold tabular-nums">
                      {pendingApprovals.length}
                    </span>
                  </div>

                  {pendingApprovals.length === 0 ? (
                    <div className="pill-sage rounded-2xl p-4 text-xs inline-flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>All member verification requests are complete.</span>
                    </div>
                  ) : (
                    pendingApprovals.map((m) => (
                      <div key={m.id} className="glass-tier-2 rounded-2xl p-3.5 flex items-center gap-3">
                        <SafeImage src={m.image} alt={m.name} className="h-11 w-11 rounded-full object-cover shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-semibold text-[#1E1917] dark:text-[#F7F3EE] truncate">
                            {m.name}
                          </div>
                          <div className="text-[11px] text-[#5E524C] dark:text-[#C7BDB7] truncate">
                            {m.location} · NIC pending
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleVerifyMember(m.id)}
                          className="btn-obsidian rounded-full px-3 py-1.5 text-[11px] font-semibold cursor-pointer"
                        >
                          Verify
                        </button>
                      </div>
                    ))
                  )}
                </section>
              </div>
            </>
          )}

          {/* MEMBERS */}
          {adminTab === 'members' && (
            <>
              <header className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="font-serif text-4xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                    Members Directory
                  </h1>
                  <p className="text-sm text-[#5E524C] dark:text-[#C7BDB7]">
                    Review member verification status and active plans.
                  </p>
                </div>
                <ThemeToggle />
              </header>

              <label className="relative block max-w-md">
                <Search className="h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5E524C]" />
                <input
                  type="search"
                  value={memberQuery}
                  onChange={(e) => setMemberQuery(e.target.value)}
                  placeholder="Search member or city..."
                  className="glass-input w-full rounded-full pl-10 pr-4 py-2.5 text-sm"
                />
              </label>

              <section className="glass-tier-1 rounded-3xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-[#D9CFC6]/60 dark:border-white/10 text-xs uppercase tracking-wider text-[#5E524C] dark:text-[#C7BDB7]">
                      <tr>
                        <th className="px-5 py-3.5 font-semibold">Member</th>
                        <th className="px-5 py-3.5 font-semibold">Location</th>
                        <th className="px-5 py-3.5 font-semibold">Plan</th>
                        <th className="px-5 py-3.5 font-semibold">Status</th>
                        <th className="px-5 py-3.5 font-semibold text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#D9CFC6]/40 dark:divide-white/5">
                      {filteredMembers.map((m) => (
                        <tr key={m.id} className="hover:bg-[#EFE3D3]/30 dark:hover:bg-white/5 transition">
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <SafeImage src={m.image} alt={m.name} className="h-10 w-10 rounded-full object-cover" />
                              <div>
                                <div className="font-semibold text-[#1E1917] dark:text-[#F7F3EE]">{m.name}</div>
                                <div className="text-xs text-[#5E524C] dark:text-[#C7BDB7]">{m.profession}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-5 py-4 text-xs text-[#5E524C] dark:text-[#C7BDB7]">{m.location}</td>
                          <td className="px-5 py-4">
                            <span className="pill-gold rounded-full px-2.5 py-0.5 text-[11px] font-semibold">
                              {m.membershipTier}
                            </span>
                          </td>
                          <td className="px-5 py-4">
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                                m.memberStatus === 'Verified'
                                  ? 'pill-sage'
                                  : m.memberStatus === 'Suspended'
                                    ? 'bg-[#8E4B62]/15 text-[#8E4B62] dark:text-[#F1DCE2]'
                                    : 'pill-porondam'
                              }`}
                            >
                              {m.memberStatus === 'Verified' ? (
                                <ShieldCheck className="h-3 w-3" />
                              ) : m.memberStatus === 'Suspended' ? (
                                <Ban className="h-3 w-3" />
                              ) : (
                                <Users className="h-3 w-3" />
                              )}
                              {m.memberStatus}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-right">
                            <div className="inline-flex items-center justify-end gap-1.5 flex-wrap">
                              {m.memberStatus !== 'Verified' && (
                                <button
                                  type="button"
                                  onClick={() => toggleVerifyMember(m.id)}
                                  className="btn-obsidian rounded-full px-3 py-1.5 text-xs font-semibold cursor-pointer"
                                >
                                  Verify
                                </button>
                              )}
                              {isSuperAdmin && (
                                <>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setMemberStatus(
                                        m.id,
                                        m.memberStatus === 'Suspended' ? 'Verified' : 'Suspended'
                                      )
                                    }
                                    className={`rounded-full px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                                      m.memberStatus === 'Suspended' ? 'pill-sage' : 'pill-gold'
                                    }`}
                                  >
                                    {m.memberStatus === 'Suspended' ? 'Restore' : 'Suspend'}
                                  </button>
                                  {confirmDeleteId === m.id ? (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        deleteMember(m.id);
                                        setConfirmDeleteId(null);
                                      }}
                                      className="rounded-full px-3 py-1.5 text-xs font-semibold bg-[#8E4B62] text-white cursor-pointer"
                                    >
                                      Confirm
                                    </button>
                                  ) : (
                                    <button
                                      type="button"
                                      aria-label={`Remove ${m.name}`}
                                      onClick={() => setConfirmDeleteId(m.id)}
                                      className="glass-tier-2 h-8 w-8 rounded-full inline-flex items-center justify-center text-[#8E4B62] dark:text-[#F1DCE2] cursor-pointer"
                                    >
                                      <Trash2 className="h-3.5 w-3.5" />
                                    </button>
                                  )}
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </>
          )}

          {/* CUSTOMER LOGINS / SIGN-UP INTAKE */}
          {adminTab === 'intakes' && (
            <>
              <header className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="font-serif text-4xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                    Customer Logins &amp; Leads
                  </h1>
                  <p className="text-sm text-[#5E524C] dark:text-[#C7BDB7]">
                    Every customer sign-up and sign-in (excluding passwords/OTPs) saved and formatted for{' '}
                    <strong className="tabular-nums text-[#1E1917] dark:text-[#F7F3EE]">{adminAlertPhone}</strong>.
                  </p>
                </div>
                <ThemeToggle />
              </header>

              {/* Admin Alert Phone Settings */}
              <section className="glass-tier-1 rounded-3xl p-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    updateAdminAlertPhone(phoneInput);
                  }}
                  className="flex flex-col sm:flex-row sm:items-end gap-3 flex-1"
                >
                  <label className="flex flex-col gap-1 flex-1 max-w-xs">
                    <span className="text-xs font-medium text-[#5E524C] dark:text-[#C7BDB7] inline-flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5" />
                      Admin Notification Number
                    </span>
                    <input
                      type="tel"
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value)}
                      placeholder="0766547997"
                      className="glass-input rounded-2xl px-4 py-2.5 text-sm tabular-nums"
                    />
                  </label>
                  <button type="submit" className="btn-obsidian rounded-full px-5 py-2.5 text-xs font-semibold cursor-pointer whitespace-nowrap">
                    Save Number
                  </button>
                </form>

                <div className="pill-gold rounded-2xl px-3.5 py-2.5 text-[11px] leading-relaxed max-w-md">
                  Browsers cannot send background SMS/WhatsApp silently. Tap <strong>WhatsApp</strong> or <strong>SMS</strong> below to forward any record directly, or connect an SMS/WhatsApp webhook server-side for automated delivery.
                </div>
              </section>

              <div className="flex flex-col gap-3">
                {intakeLogs.map((log) => (
                  <article key={log.id} className="glass-tier-1 rounded-3xl p-5 flex flex-col gap-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                            log.eventType === 'signup' ? 'pill-sage' : 'pill-gold'
                          }`}
                        >
                          {log.eventType === 'signup' ? 'Sign Up' : 'Sign In'}
                        </span>
                        <h2 className="font-serif text-2xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                          {log.fullName}
                        </h2>
                        <span className="text-xs text-[#5E524C] dark:text-[#C7BDB7]">
                          · {log.authMethod} · {log.timestamp}
                        </span>
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                          log.status === 'Marked Sent' ? 'pill-sage' : 'pill-porondam'
                        }`}
                      >
                        {log.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                      <div className="glass-tier-2 rounded-2xl p-3">
                        <div className="text-[10px] uppercase text-[#5E524C] dark:text-[#C7BDB7]">Email</div>
                        <div className="font-medium text-[#1E1917] dark:text-[#F7F3EE] truncate mt-0.5">
                          {log.email || '—'}
                        </div>
                      </div>
                      <div className="glass-tier-2 rounded-2xl p-3">
                        <div className="text-[10px] uppercase text-[#5E524C] dark:text-[#C7BDB7]">Phone</div>
                        <div className="font-medium text-[#1E1917] dark:text-[#F7F3EE] tabular-nums mt-0.5">
                          {log.phone || '—'}
                        </div>
                      </div>
                      <div className="glass-tier-2 rounded-2xl p-3">
                        <div className="text-[10px] uppercase text-[#5E524C] dark:text-[#C7BDB7]">Location</div>
                        <div className="font-medium text-[#1E1917] dark:text-[#F7F3EE] mt-0.5">
                          {log.city || '—'}
                        </div>
                      </div>
                      <div className="glass-tier-2 rounded-2xl p-3">
                        <div className="text-[10px] uppercase text-[#5E524C] dark:text-[#C7BDB7]">Intention</div>
                        <div className="font-medium text-[#1E1917] dark:text-[#F7F3EE] mt-0.5">
                          {log.intention || '—'}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <span className="text-[11px] text-[#5E524C] dark:text-[#C7BDB7]">
                        Target: <strong className="tabular-nums">{adminAlertPhone}</strong>
                        {log.createdBy ? ` · Created by: ${log.createdBy}` : ''}
                        {typeof log.porondamOptIn === 'boolean'
                          ? ` · Porondam: ${log.porondamOptIn ? 'Yes' : 'No'}`
                          : ''}
                      </span>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={async () => {
                            try {
                              await navigator.clipboard.writeText(formatIntakeSummary(log));
                            } catch {
                              // ignore
                            }
                            showToast('Copied customer summary');
                          }}
                          className="glass-tier-2 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium cursor-pointer"
                        >
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </button>
                        <a
                          href={buildSmsUrl(adminAlertPhone, log)}
                          onClick={() => markIntakeSent(log.id)}
                          className="pill-gold inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold"
                        >
                          <Smartphone className="h-3.5 w-3.5" />
                          <span>SMS</span>
                        </a>
                        <a
                          href={buildWhatsAppUrl(adminAlertPhone, log)}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => markIntakeSent(log.id)}
                          className="pill-sage inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}

          {/* SAFETY REPORTS */}
          {adminTab === 'reports' && (
            <>
              <header className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="font-serif text-4xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                    Safety Reports
                  </h1>
                  <p className="text-sm text-[#5E524C] dark:text-[#C7BDB7]">
                    Includes live reports submitted from Safety Center and Chat.
                  </p>
                </div>
                <ThemeToggle />
              </header>

              <div className="flex items-center gap-2">
                {(['all', 'Open', 'Resolved'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setReportFilter(f)}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold capitalize cursor-pointer ${
                      reportFilter === f ? 'btn-obsidian' : 'glass-tier-2 text-[#5E524C] dark:text-[#C7BDB7]'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>

              <div className="flex flex-col gap-3">
                {filteredReports.map((r) => (
                  <article key={r.id} className="glass-tier-1 rounded-3xl p-5 flex flex-col gap-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Flag className="h-4 w-4 text-[#8E4B62]" />
                        <h2 className="font-serif text-2xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                          {r.reportedMember}
                        </h2>
                        <span className="text-xs text-[#5E524C] dark:text-[#C7BDB7]">· {r.reason}</span>
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                          r.status === 'Open' ? 'pill-porondam' : 'pill-sage'
                        }`}
                      >
                        {r.status}
                      </span>
                    </div>
                    <p className="text-sm text-[#5E524C] dark:text-[#C7BDB7]">{r.details}</p>
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <span className="text-xs text-[#5E524C] dark:text-[#C7BDB7]">
                        Reported by {r.reportedBy} · {r.createdAt}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateReportStatus(r.id, 'Resolved')}
                          className="glass-tier-2 rounded-full px-3 py-1.5 text-xs font-medium cursor-pointer"
                        >
                          Dismiss
                        </button>
                        <button
                          type="button"
                          onClick={() => updateReportStatus(r.id, 'Warned')}
                          className="pill-gold rounded-full px-3 py-1.5 text-xs font-semibold cursor-pointer"
                        >
                          Send Warning
                        </button>
                        <button
                          type="button"
                          onClick={() => updateReportStatus(r.id, 'Suspended')}
                          className="btn-obsidian rounded-full px-3 py-1.5 text-xs font-semibold cursor-pointer"
                        >
                          Suspend
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}

          {/* FEEDBACKS */}
          {adminTab === 'feedbacks' && (
            <>
              <header className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="font-serif text-4xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                    Customer Feedback
                  </h1>
                  <p className="text-sm text-[#5E524C] dark:text-[#C7BDB7]">
                    Includes live notes submitted from member Profile cards.
                  </p>
                </div>
                <ThemeToggle />
              </header>

              <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="glass-tier-1 rounded-3xl p-5">
                  <span className="text-xs text-[#5E524C] dark:text-[#C7BDB7]">Average Rating</span>
                  <div className="font-serif text-4xl font-semibold text-[#1E1917] dark:text-[#F7F3EE] mt-1 tabular-nums">
                    {avgRating} ★
                  </div>
                </div>
                <div className="glass-tier-1 rounded-3xl p-5">
                  <span className="text-xs text-[#5E524C] dark:text-[#C7BDB7]">Total Reviews</span>
                  <div className="font-serif text-4xl font-semibold text-[#1E1917] dark:text-[#F7F3EE] mt-1 tabular-nums">
                    {feedbacks.length}
                  </div>
                </div>
                <div className="glass-tier-1 rounded-3xl p-5">
                  <span className="text-xs text-[#5E524C] dark:text-[#C7BDB7]">Sentiment</span>
                  <div className="mt-2">
                    <span className="pill-sage rounded-full px-3 py-1 text-xs font-semibold">Warm &amp; Positive</span>
                  </div>
                </div>
              </section>

              <div className="flex flex-col gap-3">
                {feedbacks.map((f) => (
                  <article key={f.id} className="glass-tier-1 rounded-3xl p-5 flex flex-col gap-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <SafeImage src={f.avatar} alt={f.author} className="h-10 w-10 rounded-full object-cover" />
                        <div>
                          <h2 className="font-serif text-xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                            {f.author} · {f.category}
                          </h2>
                          <span className="inline-flex items-center gap-1 text-xs text-[#8E4B62] dark:text-[#F1DCE2] tabular-nums">
                            <Heart className="h-3 w-3" fill="currentColor" />
                            {f.rating} ★ · {f.time}
                          </span>
                        </div>
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                          f.status === 'Roadmap'
                            ? 'pill-gold'
                            : f.status === 'New'
                              ? 'pill-porondam'
                              : 'pill-sage'
                        }`}
                      >
                        {f.status}
                      </span>
                    </div>
                    <p className="text-sm text-[#5E524C] dark:text-[#C7BDB7]">&ldquo;{f.comment}&rdquo;</p>
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => updateFeedbackStatus(f.id, 'Roadmap')}
                        className="pill-gold rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer"
                      >
                        Add to Roadmap
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}

          {/* AI COACH PROMPTS */}
          {adminTab === 'prompts' && (
            <>
              <header className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="font-serif text-4xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                    AI Coach Prompts
                  </h1>
                  <p className="text-sm text-[#5E524C] dark:text-[#C7BDB7]">
                    Curate the tone, conversation starters, and guided reflections.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <ThemeToggle />
                  <button
                    type="button"
                    onClick={() => setNewPromptOpen((v) => !v)}
                    className="pill-gold inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                    <span>New Prompt</span>
                  </button>
                </div>
              </header>

              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'all' as const, label: 'All Prompts' },
                  { id: 'starter' as const, label: 'Conversation Starters' },
                  { id: 'reflection' as const, label: 'Guided Reflections' },
                  { id: 'pacing' as const, label: 'Pacing & Boundaries' },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setPromptFilter(f.id)}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer ${
                      promptFilter === f.id ? 'pill-gold' : 'glass-tier-2 text-[#5E524C] dark:text-[#C7BDB7]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {newPromptOpen && (
                <form onSubmit={handlePublishPrompt} className="glass-tier-1 rounded-3xl p-5 flex flex-col gap-3 animate-fade-up">
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif text-2xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                      Create Coach Prompt
                    </h2>
                    <button
                      type="button"
                      onClick={() => setNewPromptOpen(false)}
                      className="text-xs text-[#5E524C] cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={pTitle}
                      onChange={(e) => setPTitle(e.target.value)}
                      placeholder="Prompt title..."
                      className="glass-input rounded-xl px-3.5 py-2.5 text-sm"
                    />
                    <select
                      value={pCat}
                      onChange={(e) => setPCat(e.target.value as CoachPrompt['category'])}
                      className="glass-input rounded-xl px-3.5 py-2.5 text-sm"
                    >
                      <option value="starter">Conversation Starter</option>
                      <option value="reflection">Guided Reflection</option>
                      <option value="pacing">Pacing &amp; Boundaries</option>
                    </select>
                  </div>
                  <textarea
                    rows={2}
                    required
                    value={pBody}
                    onChange={(e) => setPBody(e.target.value)}
                    placeholder="Write warm, unhurried guidance..."
                    className="glass-input rounded-xl px-3.5 py-2.5 text-sm resize-none"
                  />
                  <div className="flex justify-end">
                    <button type="submit" className="btn-obsidian rounded-full px-5 py-2 text-xs font-semibold cursor-pointer">
                      Publish Prompt
                    </button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredPrompts.map((p) => (
                  <article key={p.id} className="glass-tier-1 rounded-3xl p-5 flex flex-col justify-between gap-4">
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="pill-porondam rounded-full px-3 py-1 text-[10px] font-semibold capitalize">
                          {p.category}
                        </span>
                        <button
                          type="button"
                          onClick={() => togglePromptStatus(p.id)}
                          className={`rounded-full px-3 py-1 text-[10px] font-semibold cursor-pointer ${
                            p.active ? 'pill-sage' : 'glass-tier-2 text-[#5E524C] dark:text-[#C7BDB7]'
                          }`}
                        >
                          {p.active ? 'Active' : 'Draft'}
                        </button>
                      </div>
                      <h2 className="font-serif text-2xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                        {p.title}
                      </h2>
                      <p className="text-sm text-[#5E524C] dark:text-[#C7BDB7] leading-relaxed">
                        &ldquo;{p.body}&rdquo;
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-[#D9CFC6]/50 dark:border-white/10 text-xs text-[#5E524C] dark:text-[#C7BDB7]">
                      <span className="inline-flex items-center gap-1">
                        <Sparkles className="h-3.5 w-3.5" />
                        {p.tone} · {p.helpfulPct}
                      </span>
                      <span className="tabular-nums font-medium">{p.uses.toLocaleString()} uses</span>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
