import {
  CreditCard,
  Flag,
  LayoutDashboard,
  Lock,
  LogOut,
  MessageSquareHeart,
  SlidersHorizontal,
  Sparkles,
  UserCheck,
  Users,
  ArrowLeft,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/mockData';
import { AdminTab } from '../types';
import { SafeImage } from './SafeImage';

export function AdminSidebar({ activeSection }: { activeSection: 'portal' | 'payments' }) {
  const { navigate, adminTab, setAdminTab, adminRole, reports, transfers, feedbacks, intakeLogs } = useApp();

  const openReports = reports.filter((r) => r.status === 'Open').length;
  const pendingTransfers = transfers.filter((t) => t.status === 'Pending').length;
  const newFeedbacks = feedbacks.filter((f) => f.status === 'New').length;
  const readyIntakes = intakeLogs.filter((i) => i.status === 'Saved · Ready').length;

  const isSuperAdmin = adminRole === 'Super Admin';

  const navItems: {
    id: AdminTab;
    label: string;
    icon: typeof LayoutDashboard;
    badge?: number;
    superOnly?: boolean;
  }[] = [
    { id: 'controls', label: 'Site Controls', icon: SlidersHorizontal, superOnly: true },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'members', label: 'Members', icon: Users },
    { id: 'intakes', label: 'Customer Logins', icon: UserCheck, badge: readyIntakes },
    { id: 'reports', label: 'Safety Reports', icon: Flag, badge: openReports },
    { id: 'feedbacks', label: 'Feedback', icon: MessageSquareHeart, badge: newFeedbacks },
    { id: 'prompts', label: 'AI Coach Prompts', icon: Sparkles },
  ];

  return (
    <aside className="glass-tier-1 rounded-3xl p-4 flex flex-col justify-between gap-6 w-full lg:w-[260px] lg:sticky lg:top-6 lg:self-start shrink-0">
      <div className="flex flex-col gap-5">
        {/* Brand header */}
        <button
          type="button"
          onClick={() => navigate('landing')}
          className="flex items-center gap-3 text-left cursor-pointer group"
        >
          <div className="h-10 w-10 rounded-2xl glass-tier-2 flex items-center justify-center p-1.5 shrink-0">
            <SafeImage src={IMAGES.logo} alt="Hitch logo" className="h-full w-full object-contain" />
          </div>
          <div>
            <div className="font-serif text-xl font-semibold tracking-wider text-[#1E1917] dark:text-[#F7F3EE] leading-none">
              HITCH
            </div>
            <div className="text-[11px] font-medium text-[#5E524C] dark:text-[#C7BDB7] mt-1">
              Operations Portal
            </div>
          </div>
        </button>

        {/* Nav items */}
        <nav aria-label="Admin navigation" className="flex flex-row lg:flex-col gap-1.5 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeSection === 'portal' && adminTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setAdminTab(item.id);
                  navigate('admin', item.id);
                }}
                className={`flex items-center justify-between gap-2.5 rounded-2xl px-3.5 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 transition cursor-pointer ${
                  active
                    ? 'pill-porondam shadow-sm'
                    : 'text-[#5E524C] dark:text-[#C7BDB7] hover:bg-[#EFE3D3]/50 dark:hover:bg-white/5 hover:text-[#1E1917] dark:hover:text-[#F7F3EE]'
                }`}
              >
                <span className="inline-flex items-center gap-2.5">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                {item.superOnly && !isSuperAdmin ? (
                  <Lock className="h-3.5 w-3.5 text-[#5E524C]/70 dark:text-[#C7BDB7]/70 shrink-0" />
                ) : item.badge && item.badge > 0 ? (
                  <span className="rounded-full bg-[#8E4B62] text-white px-2 py-0.5 text-[10px] font-semibold tabular-nums">
                    {item.badge}
                  </span>
                ) : null}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => navigate('admin-payments')}
            className={`flex items-center justify-between gap-2.5 rounded-2xl px-3.5 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 transition cursor-pointer ${
              activeSection === 'payments'
                ? 'pill-porondam shadow-sm'
                : 'text-[#5E524C] dark:text-[#C7BDB7] hover:bg-[#EFE3D3]/50 dark:hover:bg-white/5 hover:text-[#1E1917] dark:hover:text-[#F7F3EE]'
            }`}
          >
            <span className="inline-flex items-center gap-2.5">
              <CreditCard className="h-4 w-4 shrink-0" />
              <span>Payments</span>
            </span>
            {pendingTransfers > 0 ? (
              <span className="rounded-full bg-[#2F5240] dark:bg-[#CFE0D2] text-[#CFE0D2] dark:text-[#101412] px-2 py-0.5 text-[10px] font-semibold tabular-nums">
                {pendingTransfers}
              </span>
            ) : null}
          </button>
        </nav>
      </div>

      {/* Footer admin user card */}
      <div className="pt-4 border-t border-[#D9CFC6]/60 dark:border-white/10 flex flex-col gap-3">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-full hitch-avatar-bezel p-[2px] shrink-0">
            <SafeImage
              src={IMAGES.claire}
              alt="Admin avatar"
              className="h-full w-full rounded-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-medium text-[#1E1917] dark:text-[#F7F3EE] truncate">
              {adminRole}
            </div>
            <div className="text-xs text-[#5E524C] dark:text-[#C7BDB7] truncate">
              ops@hitch.lk
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigate('discover')}
            className="glass-tier-2 flex-1 inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium text-[#1E1917] dark:text-[#F7F3EE] cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>App</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('admin-login')}
            className="glass-tier-2 flex-1 inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium text-[#8E4B62] dark:text-[#F1DCE2] cursor-pointer whitespace-nowrap"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
