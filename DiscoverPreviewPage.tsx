import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Eye,
  Heart,
  Lock,
  MapPin,
  MessageCircle,
  Play,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/mockData';
import { SafeImage } from '../components/SafeImage';
import { ThemeToggle } from '../components/ThemeToggle';

type TourStep = 'discover' | 'values' | 'coach' | 'safety';

const TOUR_STEPS: { id: TourStep; num: string; label: string }[] = [
  { id: 'discover', num: '01', label: 'Discover' },
  { id: 'values', num: '02', label: 'Values & Porondam' },
  { id: 'coach', num: '03', label: 'Chat & Coach' },
  { id: 'safety', num: '04', label: 'Privacy & Safety' },
];

export function DiscoverPreviewPage() {
  const { navigate, members, customLogoUrl, siteControls } = useApp();

  const [step, setStep] = useState<TourStep>('discover');
  const [sampleIdx, setSampleIdx] = useState(0);
  const [mediaMode, setMediaMode] = useState<'portrait' | 'moment'>('portrait');
  const [authModalAction, setAuthModalAction] = useState<string | null>(null);

  const showcase = members.slice(0, 3);
  const current = showcase[sampleIdx % showcase.length];

  const requireAccount = (actionLabel: string) => {
    setAuthModalAction(actionLabel);
  };

  return (
    <div className="min-h-screen w-full px-4 py-5 sm:py-7">
      <div className="mx-auto max-w-2xl flex flex-col gap-4 animate-fade-up">
        {/* Top Navigation Bar (Guest Preview Only — no member dock) */}
        <header className="glass-tier-1 rounded-full px-3.5 py-2 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => navigate('landing')}
            className="inline-flex items-center gap-1.5 rounded-full glass-tier-2 px-3 py-1.5 text-xs font-medium text-[#1E1917] dark:text-[#F7F3EE] cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Home</span>
          </button>

          <div className="hidden sm:inline-flex items-center gap-2 shrink-0">
            <SafeImage
              src={customLogoUrl || IMAGES.logo}
              alt={siteControls.siteName}
              className="h-6 w-6 object-contain"
            />
            <span className="font-serif text-lg font-semibold tracking-wider text-[#1E1917] dark:text-[#F7F3EE]">
              {siteControls.siteName.toUpperCase()}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <ThemeToggle compact className="!h-8 !w-8" />
            <button
              type="button"
              onClick={() => navigate('login')}
              className="glass-tier-2 rounded-full px-3 py-1.5 text-xs font-medium text-[#1E1917] dark:text-[#F7F3EE] cursor-pointer whitespace-nowrap"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => navigate('login', 'signup')}
              className="btn-obsidian rounded-full px-3.5 py-1.5 text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              Join Free
            </button>
          </div>
        </header>

        {/* Read-Only Guest Tour Banner */}
        <div className="glass-tier-1 rounded-3xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="h-9 w-9 rounded-2xl pill-gold flex items-center justify-center shrink-0">
              <Eye className="h-4 w-4" />
            </div>
            <div>
              <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1E1917] dark:text-[#F7F3EE] leading-tight">
                See How {siteControls.siteName} Works
              </h1>
              <p className="text-xs text-[#5E524C] dark:text-[#C7BDB7] mt-0.5 leading-relaxed">
                Read-only guest tour using sample profiles. Member actions like liking, messaging, live nearby GPS, and Porondam vaults unlock after you sign in.
              </p>
            </div>
          </div>
          <span className="pill-porondam self-start sm:self-center rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider shrink-0">
            Preview Only
          </span>
        </div>

        {/* 4-Step Interactive Tour Tabs */}
        <nav
          aria-label="How Hitch works steps"
          className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 glass-tier-2 rounded-3xl sm:rounded-full p-1.5"
        >
          {TOUR_STEPS.map((t) => {
            const active = step === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setStep(t.id)}
                className={`rounded-full px-3 py-2 text-[11px] font-semibold transition cursor-pointer whitespace-nowrap ${
                  active
                    ? 'btn-obsidian'
                    : 'text-[#5E524C] dark:text-[#C7BDB7] hover:text-[#1E1917] dark:hover:text-[#F7F3EE]'
                }`}
              >
                <span className="opacity-70 mr-1 tabular-nums">{t.num}</span>
                <span>{t.label}</span>
              </button>
            );
          })}
        </nav>

        {/* STEP 1: DISCOVER SAMPLE CARD (READ-ONLY) */}
        {step === 'discover' && (
          <section className="flex flex-col gap-3 animate-fade-up">
            <div className="flex items-center justify-between px-1 text-xs text-[#5E524C] dark:text-[#C7BDB7]">
              <span>
                Sample showcase card ({sampleIdx + 1} of {showcase.length})
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Previous sample"
                  onClick={() =>
                    setSampleIdx((i) => (i - 1 + showcase.length) % showcase.length)
                  }
                  className="glass-tier-2 h-7 w-7 rounded-full flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Next sample"
                  onClick={() => setSampleIdx((i) => (i + 1) % showcase.length)}
                  className="glass-tier-2 h-7 w-7 rounded-full flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <article className="glass-tier-1 rounded-[2rem] overflow-hidden flex flex-col">
              <div className="relative h-[400px] w-full overflow-hidden">
                <SafeImage
                  src={current.image}
                  alt={`Sample profile ${current.name}`}
                  className={`h-full w-full object-cover transition-transform duration-700 ${
                    mediaMode === 'moment' ? 'animate-ken-burns scale-105' : ''
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12100F]/88 via-[#12100F]/18 to-transparent" />

                {/* Top Preview Badges */}
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/88 backdrop-blur-md px-2.5 py-1 text-[11px] font-semibold text-[#2F5240]">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Verified Example
                    </span>
                    {current.porondamReady && (
                      <span className="pill-porondam rounded-full px-2.5 py-1 text-[11px] font-semibold backdrop-blur-md">
                        Porondam Ready
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setMediaMode((m) => (m === 'portrait' ? 'moment' : 'portrait'))
                    }
                    className="inline-flex items-center gap-1 rounded-full bg-black/45 hover:bg-black/60 backdrop-blur-md text-white px-2.5 py-1 text-[11px] font-medium cursor-pointer transition whitespace-nowrap"
                  >
                    <Play className="h-3 w-3" />
                    <span>{mediaMode === 'moment' ? 'Moment Live' : 'Still Portrait'}</span>
                  </button>
                </div>

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-16 left-4 right-4 text-white flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-serif text-3xl font-semibold leading-tight">
                      {current.name}, <span className="tabular-nums">{current.age}</span>
                    </h2>
                    <span className="rounded-full bg-[#CFE0D2] text-[#101412] px-2.5 py-0.5 text-[11px] font-semibold tabular-nums shrink-0">
                      {current.harmony}% Harmony
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-[#F7F3EE]/90">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span>{current.areaLabel || current.location} · Approx. area</span>
                  </div>
                  <p className="text-xs text-[#F7F3EE]/80 mt-0.5">
                    {mediaMode === 'moment' ? current.reelCaption : current.profession}
                  </p>
                </div>

                {/* Locked Preview Action Bar */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2.5 bg-white/85 dark:bg-[#1E1917]/85 backdrop-blur-xl rounded-full px-3 py-1.5 shadow-xl border border-white/80 dark:border-white/10">
                  {[
                    { icon: X, label: 'Skip profiles' },
                    { icon: Bookmark, label: 'Save to your mindful list' },
                    { icon: Heart, label: 'Like a member' },
                    { icon: Star, label: 'Send a Priority Note' },
                    { icon: MessageCircle, label: 'Start a private chat' },
                  ].map((act) => {
                    const Icon = act.icon;
                    return (
                      <button
                        key={act.label}
                        type="button"
                        aria-label={`${act.label} (sign in required)`}
                        onClick={() => requireAccount(act.label)}
                        className="relative h-9 w-9 rounded-full bg-[#F7F3EE] dark:bg-[#2A2421] flex items-center justify-center text-[#5E524C] dark:text-[#C7BDB7] opacity-80 hover:opacity-100 transition cursor-pointer"
                      >
                        <Icon className="h-4 w-4" />
                        <span className="absolute -top-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-[#1E1917] text-[#CFE0D2] flex items-center justify-center">
                          <Lock className="h-2 w-2" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-5 flex flex-col gap-3.5">
                <p className="text-sm leading-relaxed text-[#1E1917] dark:text-[#F7F3EE]">
                  {current.bio}
                </p>

                <div className="glass-tier-2 rounded-2xl p-4 flex flex-col gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8E4B62] dark:text-[#F1DCE2]">
                    {current.promptQuestion}
                  </span>
                  <p className="font-serif text-xl italic text-[#1E1917] dark:text-[#F7F3EE] leading-snug">
                    &ldquo;{current.promptAnswer}&rdquo;
                  </p>
                  <button
                    type="button"
                    onClick={() => requireAccount('Reply to profile prompts')}
                    className="mt-1 glass-input rounded-full px-3.5 py-2 text-xs text-left text-[#5E524C] dark:text-[#C7BDB7] inline-flex items-center justify-between cursor-pointer"
                  >
                    <span>Sign in to reply to this prompt...</span>
                    <Lock className="h-3.5 w-3.5 shrink-0" />
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {current.tags.map((tag) => (
                    <span
                      key={tag}
                      className="glass-tier-2 rounded-full px-3 py-1 text-[11px] font-medium text-[#5E524C] dark:text-[#C7BDB7]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </section>
        )}

        {/* STEP 2: VALUES & PORONDAM */}
        {step === 'values' && (
          <section className="glass-tier-1 rounded-[2rem] p-6 flex flex-col gap-4 animate-fade-up">
            <span className="pill-porondam w-fit rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider">
              Opt-In Cultural Compatibility
            </span>
            <h2 className="font-serif text-3xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
              Shared values before small talk
            </h2>
            <p className="text-sm text-[#5E524C] dark:text-[#C7BDB7] leading-relaxed">
              Every member states their marriage timeline, languages (Sinhala, Tamil, English), education, religion, lifestyle, and family intentions clearly. Horoscope &amp; Porondam compatibility is strictly opt-in—only visible when you approve sharing.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {[
                { label: 'Relationship Timeline', value: 'Marriage-minded or meaningful dating' },
                { label: 'Porondam Chart Vault', value: 'Private · Shared with matches only' },
                { label: 'Languages Supported', value: 'Sinhala · Tamil · English' },
                { label: 'Lifestyle Clarity', value: 'Smoking, drinking, pets & children' },
              ].map((item) => (
                <div key={item.label} className="glass-tier-2 rounded-2xl p-4">
                  <div className="text-[10px] uppercase tracking-wider text-[#5E524C] dark:text-[#C7BDB7]">
                    {item.label}
                  </div>
                  <div className="font-semibold text-[#1E1917] dark:text-[#F7F3EE] mt-1">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* STEP 3: CHAT & AI COACH */}
        {step === 'coach' && (
          <section className="glass-tier-1 rounded-[2rem] p-6 flex flex-col gap-4 animate-fade-up">
            <div className="flex items-center gap-3">
              <SafeImage
                src={IMAGES.coach}
                alt="AI Relationship Coach preview"
                className="h-12 w-12 rounded-2xl object-cover shrink-0"
              />
              <div>
                <div className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[#2F5240] dark:text-[#CFE0D2]">
                  <Sparkles className="h-3 w-3" />
                  <span>Guided Conversations</span>
                </div>
                <h2 className="font-serif text-3xl font-semibold text-[#1E1917] dark:text-[#F7F3EE] leading-tight">
                  Warm openers, zero guesswork
                </h2>
              </div>
            </div>

            <div className="glass-tier-2 rounded-2xl p-4 flex flex-col gap-3 text-xs">
              <div className="pill-gold rounded-2xl px-3.5 py-2.5 self-start max-w-[90%]">
                <strong className="block text-[10px] uppercase tracking-wider mb-0.5">
                  AI Coach Suggestion (Example)
                </strong>
                “You both love quiet Sunday walks and Ceylon tea rituals—ask which neighborhood café feels most peaceful.”
              </div>
              <div className="bg-white/85 dark:bg-[#2A2421] rounded-2xl px-3.5 py-2.5 self-start max-w-[85%] text-[#1E1917] dark:text-[#F7F3EE]">
                Hi! Your morning garden stroll photo looked so calm. Do you have a favorite tea spot around Colombo 07?
              </div>
              <div className="btn-obsidian rounded-2xl px-3.5 py-2.5 self-end max-w-[85%]">
                Thank you! There is a quiet verandah café near the park—would love to share it sometime.
              </div>
            </div>

            <p className="text-xs text-[#5E524C] dark:text-[#C7BDB7]">
              Live messaging and personalized coach prompts are reserved for verified signed-in members.
            </p>
          </section>
        )}

        {/* STEP 4: PRIVACY & SAFETY */}
        {step === 'safety' && (
          <section className="glass-tier-1 rounded-[2rem] p-6 flex flex-col gap-4 animate-fade-up">
            <span className="pill-sage w-fit rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider">
              Trust &amp; Privacy First
            </span>
            <h2 className="font-serif text-3xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
              Built for safe, unhurried introductions
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {[
                {
                  title: 'Encrypted ID Verification',
                  desc: 'NIC & Passport checks confirm real members; documents are never displayed publicly.',
                },
                {
                  title: 'Hidden Date of Birth',
                  desc: 'Your exact birth date stays private—only your calculated age is shown on your card.',
                },
                {
                  title: 'Approximate Area Only',
                  desc: 'Nearby discovery uses rounded km distance and soft area circles—never exact street pins.',
                },
                {
                  title: 'Email OTP & Strong Security',
                  desc: 'Two-step email OTP verification and strong password policies protect every account.',
                },
              ].map((card) => (
                <div key={card.title} className="glass-tier-2 rounded-2xl p-4 flex flex-col gap-1.5">
                  <div className="inline-flex items-center gap-1.5 font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#2F5240] dark:text-[#CFE0D2] shrink-0" />
                    <span>{card.title}</span>
                  </div>
                  <p className="text-[#5E524C] dark:text-[#C7BDB7] leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Bottom Conversion Footer */}
        <footer className="glass-tier-1 rounded-3xl p-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-center sm:text-left">
            <div className="font-serif text-xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
              Ready to unlock the full experience?
            </div>
            <p className="text-xs text-[#5E524C] dark:text-[#C7BDB7]">
              Create a free account to browse live nearby matches, like profiles, and message safely.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => navigate('login')}
              className="glass-tier-2 rounded-full px-4 py-2 text-xs font-semibold text-[#1E1917] dark:text-[#F7F3EE] cursor-pointer whitespace-nowrap"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => navigate('login', 'signup')}
              className="btn-obsidian inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              <span>Create Account</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </footer>
      </div>

      {/* Sign In / Join Prompt Modal when tapping locked member actions */}
      {authModalAction && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Member account required"
          onClick={(e) => {
            if (e.target === e.currentTarget) setAuthModalAction(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-sm p-4"
        >
          <div className="glass-tier-1 rounded-3xl p-6 max-w-sm w-full text-center flex flex-col items-center gap-3 animate-fade-up relative">
            <button
              type="button"
              aria-label="Close"
              onClick={() => setAuthModalAction(null)}
              className="glass-tier-2 absolute top-3.5 right-3.5 h-8 w-8 rounded-full flex items-center justify-center cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="h-12 w-12 rounded-2xl pill-gold flex items-center justify-center">
              <Lock className="h-5 w-5" />
            </div>
            <h2 className="font-serif text-2xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
              Members-Only Action
            </h2>
            <p className="text-xs text-[#5E524C] dark:text-[#C7BDB7] leading-relaxed">
              <strong>{authModalAction}</strong> is available inside the member app. Sign in or create your free account to connect with verified singles.
            </p>
            <div className="flex items-center gap-2 w-full pt-2">
              <button
                type="button"
                onClick={() => {
                  setAuthModalAction(null);
                  navigate('login');
                }}
                className="glass-tier-2 flex-1 rounded-full py-2.5 text-xs font-semibold text-[#1E1917] dark:text-[#F7F3EE] cursor-pointer"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthModalAction(null);
                  navigate('login', 'signup');
                }}
                className="btn-obsidian flex-1 rounded-full py-2.5 text-xs font-semibold cursor-pointer"
              >
                Join Free
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
