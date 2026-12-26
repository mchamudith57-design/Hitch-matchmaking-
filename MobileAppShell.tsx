import React from 'react';
import { ArrowLeft, Shield } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BottomNav } from './BottomNav';
import { IMAGES } from '../data/mockData';
import { SafeImage } from './SafeImage';

interface MobileAppShellProps {
  children: React.ReactNode;
  hideBottomNav?: boolean;
  fullHeight?: boolean;
}

export function MobileAppShell({
  children,
  hideBottomNav = false,
  fullHeight = false,
}: MobileAppShellProps) {
  const { navigate, customLogoUrl } = useApp();

  return (
    <div className="min-h-screen w-full flex flex-col items-center">
      {/* Subtle desktop switcher bar so reviewers can jump between Landing / App / Admin */}
      <div className="hidden md:flex w-full max-w-[460px] items-center justify-between pt-3 px-2 text-xs text-[#5E524C] dark:text-[#C7BDB7]">
        <button
          type="button"
          onClick={() => navigate('landing')}
          className="inline-flex items-center gap-1.5 rounded-full glass-tier-2 px-3 py-1 hover:text-[#1E1917] dark:hover:text-[#F7F3EE] transition cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Landing</span>
        </button>
        <div className="inline-flex items-center gap-1.5">
          <SafeImage
            src={customLogoUrl || IMAGES.logo}
            alt="Hitch mark"
            className="h-4 w-4 object-contain"
          />
          <span className="font-serif text-sm tracking-widest text-[#1E1917] dark:text-[#F7F3EE] font-semibold">
            HITCH
          </span>
        </div>
        <button
          type="button"
          onClick={() => navigate('admin-login')}
          className="inline-flex items-center gap-1.5 rounded-full glass-tier-2 px-3 py-1 hover:text-[#1E1917] dark:hover:text-[#F7F3EE] transition cursor-pointer whitespace-nowrap"
        >
          <Shield className="h-3.5 w-3.5" />
          <span>Admin</span>
        </button>
      </div>

      {/* Centered mobile frame */}
      <div
        className={`w-full max-w-[430px] px-3 sm:px-4 ${
          fullHeight ? 'min-h-[100dvh] md:min-h-[calc(100dvh-52px)] flex flex-col' : ''
        } ${hideBottomNav ? 'pb-8 pt-2' : 'pb-28 pt-3'}`}
      >
        {children}
      </div>

      {!hideBottomNav && <BottomNav />}
    </div>
  );
}
