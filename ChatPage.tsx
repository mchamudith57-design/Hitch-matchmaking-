import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Coffee,
  MoreVertical,
  PhoneCall,
  Send,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Flag,
  Ban,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MobileAppShell } from '../components/MobileAppShell';
import { SafeImage } from '../components/SafeImage';
import { ThemeToggle } from '../components/ThemeToggle';

export function ChatPage() {
  const {
    matches,
    activeMatchId,
    routeSub,
    setActiveMatchId,
    sendMessage,
    navigate,
    showToast,
    submitSafetyReport,
  } = useApp();

  const resolvedId = routeSub && matches.some((m) => m.id === routeSub) ? routeSub : activeMatchId;
  const thread = matches.find((m) => m.id === resolvedId) ?? matches[0];

  const [draft, setDraft] = useState('');
  const [coachOpen, setCoachOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (routeSub && matches.some((m) => m.id === routeSub)) {
      setActiveMatchId(routeSub);
    }
  }, [routeSub, matches, setActiveMatchId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [thread.messages.length]);

  const starters = [
    `What is your favorite quiet spot around ${thread.location} for morning tea?`,
    'Your values around family really stood out—what does a peaceful Sunday look like for you?',
    'Would you be open to a calm 15-minute video hello sometime this week?',
  ];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    sendMessage(thread.id, draft.trim(), 'me');
    setDraft('');
  };

  return (
    <MobileAppShell>
      <div className="flex flex-col gap-3 animate-fade-up min-h-[calc(100dvh-140px)]">
        {/* Contextual Header */}
        <header className="glass-tier-1 rounded-3xl px-3.5 py-2.5 flex items-center justify-between gap-2 relative z-20">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => navigate('matches')}
              aria-label="Back to matches"
              className="glass-tier-2 h-8 w-8 rounded-full flex items-center justify-center shrink-0 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <div className="h-10 w-10 rounded-full hitch-avatar-bezel p-[2px] shrink-0">
              <SafeImage
                src={thread.image}
                alt={thread.name}
                className="h-full w-full rounded-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1">
                <h1 className="font-serif text-xl font-semibold text-[#1E1917] dark:text-[#F7F3EE] truncate leading-none">
                  {thread.name}
                </h1>
                {thread.verified && (
                  <ShieldCheck className="h-3.5 w-3.5 text-[#2F5240] dark:text-[#CFE0D2] shrink-0" />
                )}
              </div>
              <div className="text-[11px] text-[#5E524C] dark:text-[#C7BDB7] truncate mt-0.5">
                {thread.lastActive} · {thread.harmony}% Harmony
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setCoachOpen((v) => !v)}
              aria-label="AI Relationship Coach starters"
              className={`h-8 w-8 rounded-full flex items-center justify-center cursor-pointer transition ${
                coachOpen ? 'pill-sage' : 'glass-tier-2 text-[#2F5240] dark:text-[#CFE0D2]'
              }`}
            >
              <Sparkles className="h-4 w-4" />
            </button>
            <ThemeToggle compact className="!h-8 !w-8" />
            <div className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-label="Safety menu"
                className="glass-tier-2 h-8 w-8 rounded-full flex items-center justify-center cursor-pointer"
              >
                <MoreVertical className="h-4 w-4" />
              </button>
              {menuOpen && (
                <div className="glass-tier-1 absolute right-0 top-10 w-44 rounded-2xl p-1.5 shadow-xl flex flex-col gap-0.5 z-30">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      submitSafetyReport({
                        reportedMember: thread.name,
                        reportedBy: 'Claire Bennett',
                        reason: 'Flagged from Chat',
                        details: 'Member opened quick safety report from active conversation.',
                      });
                      navigate('safety');
                    }}
                    className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-[#8E4B62] dark:text-[#F1DCE2] hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
                  >
                    <Flag className="h-3.5 w-3.5" />
                    <span>Report User</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      showToast(`${thread.name.split(' ')[0]} blocked from contacting you`, 'neutral');
                    }}
                    className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-[#5E524C] dark:text-[#C7BDB7] hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
                  >
                    <Ban className="h-3.5 w-3.5" />
                    <span>Block Member</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* AI Coach Drawer */}
        {coachOpen && (
          <div className="glass-tier-1 rounded-3xl p-4 flex flex-col gap-2.5 animate-fade-up">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2F5240] dark:text-[#CFE0D2]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>AI Relationship Coach Starters</span>
              </span>
              <button
                type="button"
                onClick={() => setCoachOpen(false)}
                className="text-[11px] text-[#5E524C] dark:text-[#C7BDB7] cursor-pointer"
              >
                Close
              </button>
            </div>
            {starters.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setDraft(s);
                  setCoachOpen(false);
                }}
                className="glass-tier-2 rounded-2xl px-3.5 py-2.5 text-left text-xs text-[#1E1917] dark:text-[#F7F3EE] hover:brightness-105 cursor-pointer leading-relaxed"
              >
                &ldquo;{s}&rdquo;
              </button>
            ))}
          </div>
        )}

        {/* Safety OTP / Financial Notice */}
        <div className="pill-gold rounded-2xl px-3.5 py-2 flex items-center gap-2 text-[11px]">
          <ShieldAlert className="h-4 w-4 shrink-0" />
          <span>Never share OTP codes, bank details, or financial transfers in chat.</span>
        </div>

        {/* Message Thread */}
        <div className="glass-tier-1 rounded-3xl p-4 flex-1 flex flex-col gap-3 min-h-[280px] max-h-[420px] overflow-y-auto">
          {thread.messages.map((msg) => {
            if (msg.sender === 'coach') {
              return (
                <div key={msg.id} className="pill-sage rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed self-center max-w-[95%]">
                  <div className="inline-flex items-center gap-1 font-semibold text-[10px] uppercase tracking-wider mb-1">
                    <Sparkles className="h-3 w-3" />
                    <span>Coach Insight</span>
                  </div>
                  <p>{msg.text}</p>
                </div>
              );
            }
            const isMe = msg.sender === 'me';
            return (
              <div
                key={msg.id}
                className={`flex flex-col max-w-[82%] ${isMe ? 'self-end items-end' : 'self-start items-start'}`}
              >
                <div
                  className={`rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    isMe
                      ? 'btn-obsidian rounded-br-sm'
                      : 'glass-tier-2 text-[#1E1917] dark:text-[#F7F3EE] rounded-bl-sm'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[10px] text-[#5E524C] dark:text-[#C7BDB7] mt-1 px-1 tabular-nums">
                  {msg.time}
                </span>
              </div>
            );
          })}
          <div ref={bottomRef} />
        </div>

        {/* Plan a First Meetup Card */}
        <div className="glass-tier-1 rounded-3xl p-3.5 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="text-xs font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
              Plan a calm first meetup
            </div>
            <div className="text-[11px] text-[#5E524C] dark:text-[#C7BDB7]">
              Suggest a daytime café or brief video call
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() =>
                setDraft(`Would you enjoy a calm daytime coffee somewhere in ${thread.location} this weekend?`)
              }
              className="pill-sage inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-semibold cursor-pointer whitespace-nowrap"
            >
              <Coffee className="h-3.5 w-3.5" />
              <span>Coffee</span>
            </button>
            <button
              type="button"
              onClick={() =>
                setDraft('Would you like to have a relaxed 15-minute video hello before meeting in person?')
              }
              className="glass-tier-2 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-semibold cursor-pointer whitespace-nowrap"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              <span>15m Call</span>
            </button>
          </div>
        </div>

        {/* Composer */}
        <form onSubmit={handleSend} className="glass-tier-1 rounded-full p-1.5 pl-4 flex items-center gap-2">
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={`Write to ${thread.name.split(' ')[0]}...`}
            className="flex-1 bg-transparent text-sm text-[#1E1917] dark:text-[#F7F3EE] placeholder:text-[#5E524C]/70 dark:placeholder:text-[#C7BDB7]/60 focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Send message"
            className="btn-obsidian h-10 w-10 rounded-full flex items-center justify-center shrink-0 cursor-pointer"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </MobileAppShell>
  );
}
