import React, { useRef, useState } from 'react';
import {
  ChevronDown,
  Heart,
  ImagePlus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Upload,
  X,
  ArrowRight,
  Check,
  Lock,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FAQS, IMAGES, PLANS, STORIES } from '../data/mockData';
import { SafeImage } from '../components/SafeImage';
import { ThemeToggle } from '../components/ThemeToggle';

export function LandingPage() {
  const {
    navigate,
    customLogoUrl,
    setCustomLogoUrl,
    customBgVideoUrl,
    setCustomBgVideoUrl,
    siteControls,
    showToast,
  } = useApp();

  const [logoKey, setLogoKey] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [legalOpen, setLegalOpen] = useState(false);

  const logoInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setCustomLogoUrl(url);
    setLogoKey((k) => k + 1);
    showToast('Custom Hitch emblem applied');
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setCustomBgVideoUrl(url);
    showToast('Ambient background video updated');
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      {/* Subtle optional background video or calm ocean ken-burns veil */}
      <div aria-hidden="true" className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        {customBgVideoUrl ? (
          <video
            src={customBgVideoUrl}
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-cover opacity-20 dark:opacity-15"
          />
        ) : (
          <SafeImage
            src={IMAGES.splashOcean}
            alt=""
            className="animate-ken-burns h-full w-full object-cover opacity-[0.14] dark:opacity-[0.1]"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#F7F3EE]/80 via-[#F7F3EE]/70 to-[#F7F3EE]/92 dark:from-[#12100F]/86 dark:via-[#12100F]/80 dark:to-[#12100F]/95" />
      </div>

      {/* Live Super Admin Announcement Banner */}
      {siteControls.announcementEnabled && siteControls.announcementText && (
        <div className="relative z-40 px-4 pt-3">
          <div className="mx-auto max-w-6xl pill-gold rounded-full px-4 py-2 text-center text-xs font-medium flex items-center justify-center gap-2">
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <span>{siteControls.announcementText}</span>
          </div>
        </div>
      )}

      {/* Fixed Floating Pill Navbar */}
      <header className="sticky top-4 z-40 px-4">
        <div className="glass-tier-1 mx-auto max-w-6xl rounded-full px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2.5 cursor-pointer shrink-0"
          >
            <SafeImage
              src={customLogoUrl || IMAGES.logo}
              alt={`${siteControls.siteName} mark`}
              className="h-8 w-8 object-contain"
            />
            <span className="font-serif text-xl sm:text-2xl font-semibold tracking-[0.18em] text-[#1E1917] dark:text-[#F7F3EE]">
              {siteControls.siteName.toUpperCase()}
            </span>
          </button>

          <nav aria-label="Primary" className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#5E524C] dark:text-[#C7BDB7]">
            <a href="#story" className="hover:text-[#1E1917] dark:hover:text-[#F7F3EE] transition whitespace-nowrap">
              Our Story
            </a>
            <a href="#why-hitch" className="hover:text-[#1E1917] dark:hover:text-[#F7F3EE] transition whitespace-nowrap">
              Why Hitch
            </a>
            <a href="#plans" className="hover:text-[#1E1917] dark:hover:text-[#F7F3EE] transition whitespace-nowrap">
              Membership
            </a>
            <a href="#faq" className="hover:text-[#1E1917] dark:hover:text-[#F7F3EE] transition whitespace-nowrap">
              Safety &amp; ID
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <ThemeToggle compact />
            <button
              type="button"
              onClick={() => navigate('login')}
              className="glass-tier-2 rounded-full px-4 py-2 text-xs sm:text-sm font-medium text-[#1E1917] dark:text-[#F7F3EE] hover:brightness-105 transition cursor-pointer whitespace-nowrap"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => navigate('login', 'signup')}
              className="btn-obsidian rounded-full px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap"
            >
              Join Hitch
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6 pt-12 pb-20 flex flex-col gap-20">
        {/* Hero Section */}
        <section id="story" className="flex flex-col items-center text-center gap-7">
          {/* Pearl Glass Logo Plaque */}
          <div className="glass-tier-1 relative w-full max-w-xl rounded-[2.25rem] p-8 sm:p-10 flex flex-col items-center gap-5 overflow-hidden">
            <div className="absolute -top-12 -right-10 h-40 w-40 rounded-full bg-[#CFE0D2]/45 dark:bg-[#2F5240]/30 blur-2xl pointer-events-none" />
            <div className="absolute -bottom-12 -left-10 h-40 w-40 rounded-full bg-[#F1DCE2]/55 dark:bg-[#8E4B62]/25 blur-2xl pointer-events-none" />

            <div key={logoKey} className="logo-growing relative z-10 flex flex-col items-center gap-2">
              <div className="h-24 w-24 sm:h-28 sm:w-28 rounded-3xl glass-tier-2 p-3 flex items-center justify-center">
                <SafeImage
                  src={customLogoUrl || IMAGES.logo}
                  alt="Hitch botanical logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="font-serif text-3xl sm:text-4xl font-semibold tracking-[0.22em] text-[#1E1917] dark:text-[#F7F3EE]">
                {siteControls.siteName.toUpperCase()}
              </span>
              <span className="text-xs tracking-[0.24em] uppercase text-[#5E524C] dark:text-[#C7BDB7]">
                {siteControls.siteTagline}
              </span>
            </div>

            {/* Utility Controls from Stitch Design */}
            <div className="relative z-10 flex flex-wrap items-center justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setLogoKey((k) => k + 1)}
                className="glass-tier-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium text-[#2F5240] dark:text-[#CFE0D2] cursor-pointer hover:brightness-105 transition whitespace-nowrap"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Replay Growth</span>
              </button>
              <button
                type="button"
                onClick={() => logoInputRef.current?.click()}
                className="glass-tier-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium text-[#5E524C] dark:text-[#C7BDB7] cursor-pointer hover:brightness-105 transition whitespace-nowrap"
              >
                <ImagePlus className="h-3 w-3" />
                <span>Set Logo File</span>
              </button>
              <button
                type="button"
                onClick={() => videoInputRef.current?.click()}
                className="glass-tier-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium text-[#5E524C] dark:text-[#C7BDB7] cursor-pointer hover:brightness-105 transition whitespace-nowrap"
              >
                <Upload className="h-3 w-3" />
                <span>Set BG Video</span>
              </button>
              <input ref={logoInputRef} type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
              <input ref={videoInputRef} type="file" accept="video/*" onChange={handleVideoUpload} className="hidden" />
            </div>
          </div>

          <span className="pill-porondam inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[11px] font-semibold tracking-[0.16em] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Porondam Ready · Verified</span>
          </span>

          <h1 className="font-serif text-4xl sm:text-6xl font-medium leading-[1.08] tracking-tight text-[#1E1917] dark:text-[#F7F3EE] max-w-3xl text-balance">
            Intentional love, crafted with{' '}
            <em className="italic text-[#2F5240] dark:text-[#CFE0D2]">calm</em> and{' '}
            <em className="italic text-[#8E4B62] dark:text-[#F1DCE2]">quiet grace.</em>
          </h1>

          <p className="text-base sm:text-lg text-[#5E524C] dark:text-[#C7BDB7] max-w-2xl leading-relaxed">
            A refined, marriage-minded matchmaking sanctuary for Sri Lanka and the global diaspora—combining encrypted NIC &amp; Passport verification, optional Porondam compatibility, and an unhurried AI Relationship Coach.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => navigate('discover', 'preview')}
              className="btn-obsidian inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold cursor-pointer"
            >
              <span>Explore Discover</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate('splash')}
              className="glass-tier-2 inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium text-[#1E1917] dark:text-[#F7F3EE] cursor-pointer"
            >
              <span>Preview Mobile Splash</span>
            </button>
          </div>

          {/* 4 Trust Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            {[
              'NIC & Passport Verified',
              'Opt-in Porondam Charts',
              'AI Relationship Coach',
              'Sinhala · Tamil · English',
            ].map((label) => (
              <span
                key={label}
                className="glass-tier-2 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-[#5E524C] dark:text-[#C7BDB7]"
              >
                <Check className="h-3.5 w-3.5 text-[#2F5240] dark:text-[#CFE0D2]" />
                <span>{label}</span>
              </span>
            ))}
          </div>
        </section>

        {/* 3-Column Feature Cards */}
        <section id="why-hitch" className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              icon: Heart,
              eyebrow: 'Mindful Pacing',
              title: 'Rooted in Intent',
              body: 'Every member states their relationship timeline, family orientation, and cultural values clearly—whether seeking meaningful dating or marriage.',
              tone: 'pill-sage',
            },
            {
              icon: ShieldCheck,
              eyebrow: 'Private by Default',
              title: 'Verified ID & Privacy',
              body: 'Phone OTP, live photo check, and encrypted NIC/Passport review protect every conversation. Documents are never shown publicly.',
              tone: 'pill-gold',
            },
            {
              icon: Sparkles,
              eyebrow: 'Cultural Harmony',
              title: 'Porondam Ready',
              body: 'Share horoscope and Kendaraya compatibility strictly on your terms—visible only to mutual matches or kept private until you approve.',
              tone: 'pill-porondam',
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.title}
                className="glass-tier-1 rounded-3xl p-7 flex flex-col gap-4 hover:-translate-y-0.5 transition duration-300"
              >
                <div className={`${card.tone} w-fit inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-semibold`}>
                  <Icon className="h-3.5 w-3.5" />
                  <span>{card.eyebrow}</span>
                </div>
                <h2 className="font-serif text-2xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                  {card.title}
                </h2>
                <p className="text-sm leading-relaxed text-[#5E524C] dark:text-[#C7BDB7]">
                  {card.body}
                </p>
              </article>
            );
          })}
        </section>

        {/* Stories Rooted in Intent */}
        <section className="flex flex-col gap-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8E4B62] dark:text-[#F1DCE2]">
                Real Connections
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E1917] dark:text-[#F7F3EE] mt-1">
                Stories rooted in intent
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('discover', 'preview')}
              className="glass-tier-2 self-start rounded-full px-4 py-2 text-xs font-medium text-[#1E1917] dark:text-[#F7F3EE] cursor-pointer"
            >
              Preview How It Works
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {STORIES.map((story) => (
              <article key={story.names} className="glass-tier-1 rounded-3xl overflow-hidden flex flex-col">
                <div className="h-48 w-full overflow-hidden">
                  <SafeImage src={story.image} alt={story.names} className="h-full w-full object-cover" />
                </div>
                <div className="p-6 flex flex-col gap-2.5 flex-1">
                  <h3 className="font-serif text-2xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                    {story.names}
                  </h3>
                  <span className="text-xs font-medium text-[#2F5240] dark:text-[#CFE0D2]">
                    {story.location}
                  </span>
                  <p className="text-sm text-[#5E524C] dark:text-[#C7BDB7] leading-relaxed italic mt-1">
                    &ldquo;{story.quote}&rdquo;
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Membership Plans Preview */}
        <section id="plans" className="flex flex-col gap-7">
          <div className="text-center flex flex-col items-center gap-2">
            <span className="pill-gold inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]">
              Launch Celebration · {siteControls.launchDiscountLabel}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E1917] dark:text-[#F7F3EE]">
              Simple, transparent membership
            </h2>
            <p className="text-sm text-[#5E524C] dark:text-[#C7BDB7] max-w-xl">
              Start free or unlock curated priority introductions via Commercial Bank transfer or card.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="glass-tier-1 rounded-3xl p-6 flex flex-col justify-between gap-5">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">Free</h3>
                <div className="mt-2 font-serif text-3xl font-semibold text-[#1E1917] dark:text-[#F7F3EE] tabular-nums">
                  Rs 0
                </div>
                <p className="text-xs text-[#5E524C] dark:text-[#C7BDB7] mt-1">Explore calmly at your own pace</p>
                <ul className="mt-4 space-y-2 text-xs text-[#5E524C] dark:text-[#C7BDB7]">
                  <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-[#2F5240] dark:text-[#CFE0D2]" />Create verified profile</li>
                  <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-[#2F5240] dark:text-[#CFE0D2]" />Browse daily picks</li>
                  <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-[#2F5240] dark:text-[#CFE0D2]" />Safety Center access</li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => navigate('login', 'signup')}
                className="glass-tier-2 w-full rounded-full py-2.5 text-xs font-semibold text-[#1E1917] dark:text-[#F7F3EE] cursor-pointer"
              >
                Start Free
              </button>
            </div>

            {PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`glass-tier-1 rounded-3xl p-6 flex flex-col justify-between gap-5 relative ${
                  plan.popular ? 'ring-2 ring-[#2F5240]/45 dark:ring-[#CFE0D2]/45' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif text-2xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                      {plan.name}
                    </h3>
                    {plan.popular && (
                      <span className="pill-sage rounded-full px-2.5 py-0.5 text-[10px] font-semibold">
                        Popular
                      </span>
                    )}
                  </div>
                  <div className="mt-2 flex items-baseline gap-2 tabular-nums">
                    <span className="font-serif text-3xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                      Rs {plan.price.toLocaleString()}
                    </span>
                    <span className="text-xs line-through text-[#5E524C]/70 dark:text-[#C7BDB7]/60">
                      Rs {plan.originalPrice.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-xs text-[#5E524C] dark:text-[#C7BDB7] mt-1">{plan.tagline}</p>
                  <ul className="mt-4 space-y-2 text-xs text-[#5E524C] dark:text-[#C7BDB7]">
                    {plan.features.slice(0, 3).map((feat) => (
                      <li key={feat} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-[#2F5240] dark:text-[#CFE0D2] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('membership')}
                  className={`${
                    plan.popular ? 'btn-obsidian' : 'glass-tier-2 text-[#1E1917] dark:text-[#F7F3EE]'
                  } w-full rounded-full py-2.5 text-xs font-semibold cursor-pointer`}
                >
                  Choose {plan.name}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ Accordion */}
        <section id="faq" className="mx-auto w-full max-w-3xl flex flex-col gap-5">
          <div className="text-center">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2F5240] dark:text-[#CFE0D2]">
              Questions &amp; Trust
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E1917] dark:text-[#F7F3EE] mt-1">
              Frequently asked questions
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="glass-tier-1 rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-medium text-[#1E1917] dark:text-[#F7F3EE]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#5E524C] dark:text-[#C7BDB7] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm leading-relaxed text-[#5E524C] dark:text-[#C7BDB7]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Footer */}
        <footer className="glass-tier-1 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5E524C] dark:text-[#C7BDB7]">
          <div className="flex items-center gap-2.5">
            <SafeImage src={customLogoUrl || IMAGES.logo} alt="Hitch" className="h-6 w-6 object-contain" />
            <span className="font-serif text-base font-semibold tracking-wider text-[#1E1917] dark:text-[#F7F3EE]">
              HITCH
            </span>
            <span>· Hitch Matchmaking Pvt.Ltd</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => navigate('safety')}
              className="hover:text-[#1E1917] dark:hover:text-[#F7F3EE] cursor-pointer"
            >
              Safety Center
            </button>
            <button
              type="button"
              onClick={() => setLegalOpen(true)}
              className="inline-flex items-center gap-1 hover:text-[#1E1917] dark:hover:text-[#F7F3EE] cursor-pointer"
            >
              <Lock className="h-3 w-3" />
              <span>Privacy &amp; Terms</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('admin-login')}
              className="hover:text-[#1E1917] dark:hover:text-[#F7F3EE] cursor-pointer"
            >
              Admin Portal
            </button>
            <a
              href="/web/index.html"
              className="pill-sage rounded-full px-3 py-1 font-semibold hover:brightness-105 transition whitespace-nowrap"
            >
              HTML / CSS / JS Edition
            </a>
          </div>
        </footer>
      </main>

      {/* Privacy & Terms Modal */}
      {legalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Privacy Policy and Terms"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLegalOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-sm p-4"
        >
          <div className="glass-tier-1 rounded-3xl p-6 sm:p-8 max-w-lg w-full relative animate-fade-up">
            <button
              type="button"
              onClick={() => setLegalOpen(false)}
              aria-label="Close modal"
              className="glass-tier-2 absolute top-4 right-4 h-8 w-8 rounded-full flex items-center justify-center cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <h2 className="font-serif text-3xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
              Privacy &amp; Terms Summary
            </h2>
            <div className="mt-4 space-y-4 text-sm text-[#5E524C] dark:text-[#C7BDB7] leading-relaxed">
              <div>
                <h3 className="font-semibold text-[#1E1917] dark:text-[#F7F3EE] mb-1">
                  1. Encrypted ID Verification
                </h3>
                <p>NIC and Passport images are inspected strictly to verify authenticity and are never shown on your public card.</p>
              </div>
              <div>
                <h3 className="font-semibold text-[#1E1917] dark:text-[#F7F3EE] mb-1">
                  2. Opt-in Porondam Privacy
                </h3>
                <p>Horoscope and Kendaraya uploads stay private to you until you explicitly enable sharing with mutual matches.</p>
              </div>
              <div>
                <h3 className="font-semibold text-[#1E1917] dark:text-[#F7F3EE] mb-1">
                  3. Direct Bank Transfer Slips
                </h3>
                <p>Uploaded Commercial Bank transfer slips are reviewed by Hitch Matchmaking Pvt.Ltd solely to activate your selected membership tier.</p>
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalOpen(false)}
                className="btn-obsidian rounded-full px-6 py-2.5 text-xs font-semibold cursor-pointer"
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
