import { useMemo, useState } from 'react';
import { Bell, CheckCheck, Heart, MessageCircle, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MobileAppShell } from '../components/MobileAppShell';
import { ThemeToggle } from '../components/ThemeToggle';

export function NotificationsPage() {
  const {
    notifications,
    unreadAlertsCount,
    markAllNotificationsRead,
    markNotificationRead,
    navigate,
    openChatWith,
  } = useApp();

  const [filter, setFilter] = useState<'all' | 'matches' | 'messages' | 'account'>('all');

  const filtered = useMemo(
    () => notifications.filter((n) => filter === 'all' || n.category === filter),
    [notifications, filter]
  );

  const today = filtered.filter((n) => n.group === 'today');
  const earlier = filtered.filter((n) => n.group === 'earlier');

  const handleOpen = (n: (typeof notifications)[number]) => {
    markNotificationRead(n.id);
    if (n.targetRoute === 'chat' && n.matchId) {
      openChatWith(n.matchId);
    } else {
      navigate(n.targetRoute);
    }
  };

  const renderIcon = (cat: string) => {
    if (cat === 'matches') return <Heart className="h-4 w-4 text-[#8E4B62]" fill="currentColor" />;
    if (cat === 'messages') return <MessageCircle className="h-4 w-4 text-[#2F5240] dark:text-[#CFE0D2]" />;
    return <ShieldCheck className="h-4 w-4 text-[#8A6A33] dark:text-[#D8B67E]" />;
  };

  const renderGroup = (label: string, items: typeof notifications) => {
    if (items.length === 0) return null;
    return (
      <section className="flex flex-col gap-2.5">
        <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5E524C] dark:text-[#C7BDB7] px-1">
          {label}
        </h2>
        {items.map((n) => (
          <button
            key={n.id}
            type="button"
            onClick={() => handleOpen(n)}
            className={`glass-tier-1 rounded-3xl p-4 flex items-start gap-3 text-left cursor-pointer hover:brightness-[1.02] transition ${
              n.unread ? 'ring-1 ring-[#2F5240]/30 dark:ring-[#CFE0D2]/30' : 'opacity-85'
            }`}
          >
            <div className="h-10 w-10 rounded-2xl glass-tier-2 flex items-center justify-center shrink-0 mt-0.5">
              {renderIcon(n.category)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div className="font-serif text-lg font-semibold text-[#1E1917] dark:text-[#F7F3EE] leading-snug">
                  {n.title}
                </div>
                {n.unread && (
                  <span className="h-2.5 w-2.5 rounded-full bg-[#2F5240] dark:bg-[#CFE0D2] shrink-0 mt-1.5" />
                )}
              </div>
              <p className="text-xs text-[#5E524C] dark:text-[#C7BDB7] mt-0.5 leading-relaxed">
                {n.description}
              </p>
              <span className="inline-block text-[10px] font-medium text-[#5E524C]/80 dark:text-[#C7BDB7]/70 mt-1.5 tabular-nums">
                {n.time}
              </span>
            </div>
          </button>
        ))}
      </section>
    );
  };

  return (
    <MobileAppShell>
      <div className="flex flex-col gap-4 animate-fade-up">
        <header className="flex items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-2">
            <h1 className="font-serif text-3xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
              Alerts
            </h1>
            {unreadAlertsCount > 0 && (
              <span className="pill-sage rounded-full px-2.5 py-0.5 text-[11px] font-semibold tabular-nums">
                {unreadAlertsCount} New
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5">
            {unreadAlertsCount > 0 && (
              <button
                type="button"
                onClick={markAllNotificationsRead}
                className="glass-tier-2 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-medium text-[#2F5240] dark:text-[#CFE0D2] cursor-pointer whitespace-nowrap"
              >
                <CheckCheck className="h-3.5 w-3.5" />
                <span>Mark all read</span>
              </button>
            )}
            <ThemeToggle compact />
          </div>
        </header>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {[
            { id: 'all' as const, label: 'All' },
            { id: 'matches' as const, label: 'Matches' },
            { id: 'messages' as const, label: 'Messages' },
            { id: 'account' as const, label: 'Account' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer shrink-0 ${
                filter === tab.id ? 'btn-obsidian' : 'glass-tier-2 text-[#5E524C] dark:text-[#C7BDB7]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="glass-tier-1 rounded-3xl p-8 text-center flex flex-col items-center gap-2">
            <Bell className="h-6 w-6 text-[#5E524C]" />
            <div className="font-serif text-xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
              All caught up
            </div>
            <p className="text-xs text-[#5E524C] dark:text-[#C7BDB7]">No notifications in this category yet.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            {renderGroup('Today', today)}
            {renderGroup('Earlier', earlier)}
          </div>
        )}
      </div>
    </MobileAppShell>
  );
}
