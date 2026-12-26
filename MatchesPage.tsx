import { useMemo, useState } from 'react';
import { Heart, Search, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MobileAppShell } from '../components/MobileAppShell';
import { SafeImage } from '../components/SafeImage';
import { ThemeToggle } from '../components/ThemeToggle';

export function MatchesPage() {
  const { matches, openChatWith, navigate } = useApp();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'yourTurn' | 'unread'>('all');

  const filtered = useMemo(() => {
    return matches.filter((m) => {
      if (filter === 'yourTurn' && !m.yourTurn) return false;
      if (filter === 'unread' && !m.unread) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return m.name.toLowerCase().includes(q) || m.location.toLowerCase().includes(q);
      }
      return true;
    });
  }, [matches, filter, query]);

  return (
    <MobileAppShell>
      <div className="flex flex-col gap-4 animate-fade-up">
        <header className="flex items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-2.5">
            <h1 className="font-serif text-3xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
              Matches
            </h1>
            <span className="pill-sage rounded-full px-2.5 py-0.5 text-[11px] font-semibold tabular-nums">
              {matches.length} Mutual
            </span>
          </div>
          <ThemeToggle compact />
        </header>

        {/* Search */}
        <label className="relative block">
          <Search className="h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5E524C] dark:text-[#C7BDB7]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search matches or city..."
            className="glass-input w-full rounded-full pl-10 pr-4 py-2.5 text-sm"
          />
        </label>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2">
          {[
            { id: 'all' as const, label: 'All' },
            { id: 'yourTurn' as const, label: 'Your Turn' },
            { id: 'unread' as const, label: 'Unread' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                filter === tab.id ? 'btn-obsidian' : 'glass-tier-2 text-[#5E524C] dark:text-[#C7BDB7]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Who Liked Me Banner */}
        <button
          type="button"
          onClick={() => navigate('membership')}
          className="glass-tier-1 rounded-3xl p-4 flex items-center justify-between gap-3 text-left cursor-pointer hover:brightness-[1.02] transition"
        >
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-2xl pill-porondam flex items-center justify-center shrink-0">
              <Heart className="h-5 w-5" fill="currentColor" />
            </div>
            <div>
              <div className="font-serif text-xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                See Who Liked You
              </div>
              <p className="text-xs text-[#5E524C] dark:text-[#C7BDB7]">
                7 verified members admired your profile this week
              </p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-[#8E4B62] dark:text-[#F1DCE2] shrink-0" />
        </button>

        {/* New Connections Row */}
        <section className="flex flex-col gap-2">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5E524C] dark:text-[#C7BDB7] px-1">
            New Connections
          </h2>
          <div className="flex items-center gap-3.5 overflow-x-auto no-scrollbar py-1">
            {matches.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => openChatWith(m.id)}
                className="flex flex-col items-center gap-1.5 shrink-0 cursor-pointer group"
              >
                <div className="hitch-avatar-bezel h-16 w-16 rounded-full p-[2.5px] relative group-hover:scale-105 transition">
                  <SafeImage
                    src={m.image}
                    alt={m.name}
                    className="h-full w-full rounded-full object-cover border-2 border-[#F7F3EE] dark:border-[#1A1614]"
                  />
                  {m.unread && (
                    <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full bg-[#2F5240] dark:bg-[#CFE0D2] border-2 border-[#F7F3EE] dark:border-[#1A1614]" />
                  )}
                </div>
                <span className="text-xs font-medium text-[#1E1917] dark:text-[#F7F3EE]">
                  {m.name.split(' ')[0]}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Conversations List */}
        <section className="flex flex-col gap-2.5">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5E524C] dark:text-[#C7BDB7] px-1">
            Conversations
          </h2>

          {filtered.length === 0 ? (
            <div className="glass-tier-1 rounded-3xl p-8 text-center flex flex-col items-center gap-2">
              <Sparkles className="h-6 w-6 text-[#8E4B62]" />
              <div className="font-serif text-xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                No matches found
              </div>
              <p className="text-xs text-[#5E524C] dark:text-[#C7BDB7]">
                Try clearing your search or switching tabs.
              </p>
            </div>
          ) : (
            filtered.map((m) => {
              const lastMsg = m.messages[m.messages.length - 1];
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => openChatWith(m.id)}
                  className="glass-tier-1 rounded-3xl p-3.5 flex items-center gap-3 text-left cursor-pointer hover:brightness-[1.02] transition"
                >
                  <div className="relative h-14 w-14 shrink-0">
                    <SafeImage
                      src={m.image}
                      alt={m.name}
                      className="h-full w-full rounded-2xl object-cover"
                    />
                    {m.unread && (
                      <span className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full bg-[#8E4B62] border-2 border-[#FFFCF8] dark:border-[#1E1917]" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="font-serif text-xl font-semibold text-[#1E1917] dark:text-[#F7F3EE] truncate">
                          {m.name}
                        </span>
                        {m.verified && <ShieldCheck className="h-3.5 w-3.5 text-[#2F5240] dark:text-[#CFE0D2] shrink-0" />}
                      </div>
                      <span className="text-[11px] text-[#5E524C] dark:text-[#C7BDB7] shrink-0 tabular-nums">
                        {lastMsg?.time ?? m.lastActive}
                      </span>
                    </div>
                    <p className="text-xs text-[#5E524C] dark:text-[#C7BDB7] truncate mt-0.5">
                      {lastMsg?.text ?? 'Say hello with a warm opener.'}
                    </p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className="pill-sage rounded-full px-2 py-0.5 text-[10px] font-semibold tabular-nums">
                        {m.harmony}% Harmony
                      </span>
                      {m.yourTurn && (
                        <span className="pill-porondam rounded-full px-2 py-0.5 text-[10px] font-semibold">
                          Your turn
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </section>
      </div>
    </MobileAppShell>
  );
}
