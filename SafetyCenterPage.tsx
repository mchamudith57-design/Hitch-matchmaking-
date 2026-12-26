import React, { useState } from 'react';
import {
  Camera,
  CheckCircle2,
  IdCard,
  Phone,
  ShieldAlert,
  ShieldCheck,
  MessageSquareWarning,
  PhoneCall,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MobileAppShell } from '../components/MobileAppShell';
import { ThemeToggle } from '../components/ThemeToggle';

export function SafetyCenterPage() {
  const { submitSafetyReport, user } = useApp();

  const [hideDistance, setHideDistance] = useState(true);
  const [requireVerified, setRequireVerified] = useState(true);
  const [whoCanMessage, setWhoCanMessage] = useState('Mutual Matches Only');
  const [reportedName, setReportedName] = useState('');
  const [reason, setReason] = useState('External financial solicitation');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportedName.trim() || !details.trim()) return;
    submitSafetyReport({
      reportedMember: reportedName.trim(),
      reportedBy: user.name,
      reason,
      details: details.trim(),
    });
    setReportedName('');
    setDetails('');
    setSubmitted(true);
  };

  return (
    <MobileAppShell>
      <div className="flex flex-col gap-4 animate-fade-up">
        <header className="flex items-center justify-between gap-2 px-1">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-serif text-3xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                Safety Center
              </h1>
              <span className="pill-sage inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold">
                <ShieldCheck className="h-3 w-3" />
                Protected
              </span>
            </div>
            <p className="text-xs text-[#5E524C] dark:text-[#C7BDB7]">
              Trust tools, verification &amp; confidential support
            </p>
          </div>
          <ThemeToggle compact />
        </header>

        {/* Financial Warning Banner */}
        <div className="pill-gold rounded-3xl p-4 flex items-start gap-3">
          <ShieldAlert className="h-5 w-5 shrink-0 mt-0.5" />
          <div className="text-xs leading-relaxed">
            <strong className="block font-semibold mb-0.5">Never share financial information</strong>
            Hitch staff and verified members will never ask for bank OTPs, transfers, or personal ID copies in chat.
          </div>
        </div>

        {/* 3-Card Verification Status Grid */}
        <section className="grid grid-cols-3 gap-2.5">
          {[
            { icon: Phone, label: 'Phone OTP', status: 'Verified' },
            { icon: IdCard, label: 'NIC / ID', status: 'Verified' },
            { icon: Camera, label: 'Live Photo', status: 'Verified' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="glass-tier-1 rounded-3xl p-3.5 flex flex-col items-center text-center gap-1.5">
                <div className="h-9 w-9 rounded-2xl pill-sage flex items-center justify-center">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="text-xs font-semibold text-[#1E1917] dark:text-[#F7F3EE]">{item.label}</div>
                <div className="inline-flex items-center gap-1 text-[10px] font-medium text-[#2F5240] dark:text-[#CFE0D2]">
                  <CheckCircle2 className="h-3 w-3" />
                  <span>{item.status}</span>
                </div>
              </div>
            );
          })}
        </section>

        {/* Privacy & Account Security */}
        <section className="glass-tier-1 rounded-3xl p-5 flex flex-col gap-3.5">
          <h2 className="font-serif text-2xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
            Privacy &amp; Account Security
          </h2>

          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-sm font-medium text-[#1E1917] dark:text-[#F7F3EE]">Hide exact distance</div>
              <div className="text-xs text-[#5E524C] dark:text-[#C7BDB7]">Show city or region only</div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={hideDistance}
              onClick={() => setHideDistance((v) => !v)}
              className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full p-0.5 transition cursor-pointer ${
                hideDistance ? 'bg-[#2F5240] dark:bg-[#CFE0D2]' : 'bg-[#D9CFC6] dark:bg-white/20'
              }`}
            >
              <span
                className={`h-6 w-6 rounded-full bg-white dark:bg-[#12100F] shadow transition-transform ${
                  hideDistance ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-sm font-medium text-[#1E1917] dark:text-[#F7F3EE]">Verified matches only</div>
              <div className="text-xs text-[#5E524C] dark:text-[#C7BDB7]">Filter out unverified inquiries</div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={requireVerified}
              onClick={() => setRequireVerified((v) => !v)}
              className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full p-0.5 transition cursor-pointer ${
                requireVerified ? 'bg-[#2F5240] dark:bg-[#CFE0D2]' : 'bg-[#D9CFC6] dark:bg-white/20'
              }`}
            >
              <span
                className={`h-6 w-6 rounded-full bg-white dark:bg-[#12100F] shadow transition-transform ${
                  requireVerified ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <label className="flex flex-col gap-1 pt-1">
            <span className="text-xs font-medium text-[#5E524C] dark:text-[#C7BDB7]">Who can message me</span>
            <select
              value={whoCanMessage}
              onChange={(e) => setWhoCanMessage(e.target.value)}
              className="glass-input rounded-2xl px-3.5 py-2.5 text-sm"
            >
              <option>Mutual Matches Only</option>
              <option>Verified Members Only</option>
              <option>Approved Introductions</option>
            </select>
          </label>
        </section>

        {/* Report a Concern Form */}
        <section className="glass-tier-1 rounded-3xl p-5 flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <MessageSquareWarning className="h-5 w-5 text-[#8E4B62]" />
            <h2 className="font-serif text-2xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
              Report a Concern
            </h2>
          </div>

          {submitted && (
            <div className="pill-sage rounded-2xl px-3.5 py-2.5 text-xs">
              Thank you. Your report is logged confidentially in our Trust &amp; Safety queue.
            </div>
          )}

          <form onSubmit={handleReport} className="flex flex-col gap-3">
            <input
              type="text"
              required
              value={reportedName}
              onChange={(e) => setReportedName(e.target.value)}
              placeholder="Member name or profile ID"
              className="glass-input rounded-2xl px-3.5 py-2.5 text-sm"
            />
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="glass-input rounded-2xl px-3.5 py-2.5 text-sm"
            >
              <option>External financial solicitation</option>
              <option>Misleading profile photos</option>
              <option>Disrespectful tone</option>
              <option>Privacy or impersonation concern</option>
            </select>
            <textarea
              rows={3}
              required
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Share what happened so our team can assist gently and promptly..."
              className="glass-input rounded-2xl px-3.5 py-2.5 text-sm resize-none"
            />
            <button type="submit" className="btn-obsidian rounded-full py-3 text-sm font-semibold cursor-pointer">
              Submit Confidential Report
            </button>
          </form>
        </section>

        {/* Sri Lanka Emergency & WhatsApp Links */}
        <section className="glass-tier-1 rounded-3xl p-5 flex flex-col gap-3">
          <h2 className="font-serif text-2xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
            Meeting Safely · Sri Lanka Support
          </h2>
          <div className="grid grid-cols-3 gap-2 text-center">
            {[
              { code: '119', label: 'Police Emergency' },
              { code: '1938', label: 'Women Helpline' },
              { code: '110', label: 'Ambulance / Fire' },
            ].map((item) => (
              <div key={item.code} className="glass-tier-2 rounded-2xl p-3">
                <div className="font-serif text-2xl font-semibold text-[#1E1917] dark:text-[#F7F3EE] tabular-nums">
                  {item.code}
                </div>
                <div className="text-[10px] text-[#5E524C] dark:text-[#C7BDB7] mt-0.5">{item.label}</div>
              </div>
            ))}
          </div>
          <div className="pill-sage rounded-2xl px-4 py-3 flex items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-2 font-medium">
              <PhoneCall className="h-4 w-4" />
              <span>Hitch WhatsApp Concierge</span>
            </span>
            <span className="font-semibold tabular-nums">076 654 7997</span>
          </div>
        </section>
      </div>
    </MobileAppShell>
  );
}
