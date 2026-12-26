import { Bell, Heart, Home, MessageCircle, ShieldCheck, User } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LANG_COPY } from '../data/mockData';
import { RouteId } from '../types';

export function BottomNav() {
  const { route, navigate, unreadAlertsCount, lang } = useApp();
  const copy = LANG_COPY[lang];

  const items: { id: RouteId; label: string; icon: typeof Home; badge?: number }[] = [
    { id: 'discover', label: copy.navHome, icon: Home },
    { id: 'matches', label: copy.navMatches, icon: Heart },
    { id: 'chat', label: copy.navChat, icon: MessageCircle },
    { id: 'notifications', label: copy.navAlerts, icon: Bell, badge: unreadAlertsCount },
    { id: 'safety', label: copy.navSafety, icon: ShieldCheck },
    { id: 'profile', label: copy.navProfile, icon: User },
  ];

  return (
    <nav
      aria-label="Main navigation"
      className="glass-dock fixed bottom-3 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-24px)] max-w-[408px] rounded-full px-2 py-2"
    >
      <ul className="grid grid-cols-6 items-center gap-0.5">
        {items.map((item) => {
          const Icon = item.icon;
          const active = route === item.id;
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => navigate(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`relative w-full flex flex-col items-center justify-center gap-0.5 rounded-full py-1.5 px-1 transition cursor-pointer ${
                  active
                    ? 'btn-obsidian'
                    : 'text-[#5E524C] dark:text-[#C7BDB7] hover:text-[#1E1917] dark:hover:text-[#F7F3EE]'
                }`}
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={active ? 2.1 : 1.75} />
                {item.badge && item.badge > 0 && !active ? (
                  <span className="absolute top-0.5 right-2 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#2F5240] dark:bg-[#CFE0D2] text-[#CFE0D2] dark:text-[#101412] px-1 text-[10px] font-semibold tabular-nums">
                    {item.badge}
                  </span>
                ) : null}
                <span className="text-[10px] font-medium whitespace-nowrap leading-none">
                  {item.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
