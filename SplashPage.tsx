import { ArrowRight, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/mockData';
import { MobileAppShell } from '../components/MobileAppShell';
import { SafeImage } from '../components/SafeImage';
import { ThemeToggle } from '../components/ThemeToggle';

export function SplashPage() {
  const { navigate, customLogoUrl } = useApp();

  return (
    <MobileAppShell hideBottomNav fullHeight>
      <div className="relative flex-1 rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/60 dark:border-white/10 min-h-[680px] flex flex-col justify-between p-6">
        {/* Atmospheric Ocean Couple Photo Backdrop */}
        <SafeImage
          src={IMAGES.splashOcean}
          alt="Couple by calm ocean horizon"
          className="animate-ken-burns absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1E1917]/25 via-[#1E1917]/20 to-[#12100F]/88" />

        {/* Top bar */}
        <div className="relative z-10 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 dark:bg-[#1A1614]/80 backdrop-blur-xl px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#2F5240] dark:text-[#CFE0D2]">
            <Sparkles className="h-3 w-3" />
            <span>Intentional Dating</span>
          </span>
          <ThemeToggle compact />
        </div>

        {/* Center bloom mark */}
        <div className="relative z-10 flex flex-col items-center text-center gap-3 my-auto py-10">
          <div className="logo-growing h-24 w-24 rounded-3xl bg-white/85 dark:bg-[#1E1917]/80 backdrop-blur-2xl border border-white/90 dark:border-white/15 p-3 shadow-2xl flex items-center justify-center">
            <SafeImage
              src={customLogoUrl || IMAGES.logo}
              alt="Hitch mark"
              className="h-full w-full object-contain"
            />
          </div>
          <span className="font-serif text-4xl font-semibold tracking-[0.26em] text-white drop-shadow-sm">
            HITCH
          </span>
          <span className="text-[11px] tracking-[0.22em] uppercase text-[#F7F3EE]/85">
            Every Moment Matters
          </span>
        </div>

        {/* Bottom CTA panel */}
        <div className="relative z-10 flex flex-col gap-4">
          <div className="text-center">
            <h1 className="font-serif text-4xl font-medium leading-[1.08] text-white text-balance">
              Where intentional <em className="italic text-[#CFE0D2]">love</em> grows
            </h1>
            <p className="text-sm text-[#F7F3EE]/80 mt-2 leading-relaxed">
              Verified profiles, calm conversations, and optional Porondam harmony for lasting partnerships.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('login', 'signup')}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#CFE0D2] text-[#101412] py-3.5 text-sm font-semibold shadow-lg hover:brightness-105 active:scale-[0.98] transition cursor-pointer"
          >
            <span>Get Started</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => navigate('login')}
            className="w-full rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-xl border border-white/30 text-white py-3 text-sm font-medium transition cursor-pointer"
          >
            Sign in
          </button>
        </div>
      </div>
    </MobileAppShell>
  );
}
