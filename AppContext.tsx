import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  AdminTab,
  AppNotification,
  AuditLogEntry,
  BankTransfer,
  CoachPrompt,
  CustomerFeedback,
  CustomerIntakeLog,
  LangCode,
  MatchThread,
  MemberProfile,
  NearbyRadius,
  RegisteredAccount,
  RouteId,
  SafetyReport,
  SiteControls,
  ThemeMode,
  ToastMessage,
  UserLocationState,
  UserProfile,
} from '../types';
import { hashPassword } from '../utils/authCrypto';
import { CITY_ANCHORS, DEFAULT_CITY_ANCHOR, findNearestCityLabel } from '../utils/geo';
import {
  INITIAL_FEEDBACK,
  INITIAL_MATCHES,
  INITIAL_MEMBERS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PROMPTS,
  INITIAL_REPORTS,
  INITIAL_TRANSFERS,
  INITIAL_USER_PROFILE,
} from '../data/mockData';

interface PersistedState {
  theme: ThemeMode;
  lang: LangCode;
  user: UserProfile;
  members: MemberProfile[];
  matches: MatchThread[];
  notifications: AppNotification[];
  reports: SafetyReport[];
  feedbacks: CustomerFeedback[];
  prompts: CoachPrompt[];
  transfers: BankTransfer[];
  likedIds: string[];
  bookmarkedIds: string[];
  superLikedIds: string[];
  adminRole: string;
  adminAlertPhone: string;
  intakeLogs: CustomerIntakeLog[];
  siteControls: SiteControls;
  accounts: RegisteredAccount[];
  auditLogs: AuditLogEntry[];
}

const STORAGE_KEY = 'hitch-app-state-v1';

const defaultPersisted: PersistedState = {
  theme: 'light',
  lang: 'en',
  user: INITIAL_USER_PROFILE,
  members: INITIAL_MEMBERS,
  matches: INITIAL_MATCHES,
  notifications: INITIAL_NOTIFICATIONS,
  reports: INITIAL_REPORTS,
  feedbacks: INITIAL_FEEDBACK,
  prompts: INITIAL_PROMPTS,
  transfers: INITIAL_TRANSFERS,
  likedIds: ['elena'],
  bookmarkedIds: [],
  superLikedIds: [],
  adminRole: 'Super Admin',
  adminAlertPhone: '0766547997',
  intakeLogs: [
    {
      id: 'in-seed-1',
      eventType: 'signup',
      authMethod: 'Email',
      fullName: 'Elena Vance',
      email: 'elena.vance@hitch.lk',
      phone: '+94 77 312 8890',
      intention: 'Marriage-minded',
      createdBy: 'Myself',
      city: 'Colombo 07',
      culture: 'Sri Lankan · Sinhala & English',
      porondamOptIn: true,
      timestamp: 'Today, 10:14 AM',
      locale: 'en-US',
      forwardedToPhone: '0766547997',
      status: 'Marked Sent',
    },
  ],
  siteControls: {
    siteName: 'Hitch',
    siteTagline: 'Every Moment Matters',
    launchDiscountLabel: '50% OFF',
    maintenanceMode: false,
    maintenanceMessage: 'Hitch is undergoing brief scheduled care to keep your sanctuary calm and secure. We will be right back.',
    allowNewSignups: true,
    requireClientEmailOtp: true,
    requireAdminEmailOtp: true,
    allowGmailReset: true,
    announcementEnabled: false,
    announcementText: 'Welcome to Hitch — Launch Celebration 50% OFF all membership plans.',
    enableNearbyMap: true,
  },
  accounts: [],
  auditLogs: [
    {
      id: 'aud-seed-1',
      actor: 'Super Admin',
      action: 'Security Policy Active',
      detail: 'Email OTP enforcement enabled for Clients & Admin Panel.',
      timestamp: 'Today, 09:00 AM',
    },
  ],
};

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultPersisted;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const hydratedMembers = (parsed.members ?? defaultPersisted.members).map((m) => {
      const seed = INITIAL_MEMBERS.find((s) => s.id === m.id);
      if (typeof m.areaLat === 'number' && typeof m.areaLng === 'number') {
        return { ...m, areaLabel: m.areaLabel || `${m.location} area` };
      }
      return {
        ...m,
        areaLat: seed?.areaLat ?? DEFAULT_CITY_ANCHOR.coords.lat,
        areaLng: seed?.areaLng ?? DEFAULT_CITY_ANCHOR.coords.lng,
        areaLabel: seed?.areaLabel ?? `${m.location} area`,
      };
    });
    const existingIds = new Set(hydratedMembers.map((m) => m.id));
    const missingSeeds = INITIAL_MEMBERS.filter((s) => !existingIds.has(s.id));
    return {
      ...defaultPersisted,
      ...parsed,
      members: [...hydratedMembers, ...missingSeeds],
      user: { ...defaultPersisted.user, ...(parsed.user ?? {}) },
      siteControls: { ...defaultPersisted.siteControls, ...(parsed.siteControls ?? {}) },
    };
  } catch {
    return defaultPersisted;
  }
}

const VALID_ROUTES: RouteId[] = [
  'landing',
  'splash',
  'login',
  'discover',
  'matches',
  'chat',
  'notifications',
  'safety',
  'profile',
  'membership',
  'admin-login',
  'admin',
  'admin-payments',
];

function parseHashRoute(): { route: RouteId; sub?: string } {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw) return { route: 'landing' };
  const [r, sub] = raw.split('/');
  if (VALID_ROUTES.includes(r as RouteId)) {
    return { route: r as RouteId, sub };
  }
  return { route: 'landing' };
}

interface AppContextValue {
  route: RouteId;
  routeSub?: string;
  navigate: (route: RouteId, sub?: string) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
  lang: LangCode;
  setLang: (lang: LangCode) => void;
  adminTab: AdminTab;
  setAdminTab: (tab: AdminTab) => void;
  adminRole: string;
  setAdminRole: (role: string) => void;
  user: UserProfile;
  updateUser: (patch: Partial<UserProfile>) => void;
  members: MemberProfile[];
  toggleVerifyMember: (memberId: string) => void;
  matches: MatchThread[];
  activeMatchId: string;
  setActiveMatchId: (id: string) => void;
  sendMessage: (matchId: string, text: string, sender?: 'me' | 'them' | 'coach') => void;
  openChatWith: (memberId: string) => void;
  likedIds: string[];
  bookmarkedIds: string[];
  superLikedIds: string[];
  reactToMember: (memberId: string, action: 'like' | 'bookmark' | 'super') => void;
  notifications: AppNotification[];
  unreadAlertsCount: number;
  markAllNotificationsRead: () => void;
  markNotificationRead: (id: string) => void;
  reports: SafetyReport[];
  submitSafetyReport: (report: Omit<SafetyReport, 'id' | 'status' | 'createdAt'>) => void;
  updateReportStatus: (id: string, status: SafetyReport['status']) => void;
  feedbacks: CustomerFeedback[];
  submitFeedback: (rating: number, comment: string, category?: string) => void;
  updateFeedbackStatus: (id: string, status: CustomerFeedback['status']) => void;
  prompts: CoachPrompt[];
  togglePromptStatus: (id: string) => void;
  addPrompt: (title: string, category: CoachPrompt['category'], body: string) => void;
  transfers: BankTransfer[];
  submitTransferSlip: (planName: string, amountLkr: number, slipName: string) => void;
  updateTransferStatus: (id: string, status: BankTransfer['status']) => void;
  customLogoUrl: string | null;
  setCustomLogoUrl: (url: string | null) => void;
  customBgVideoUrl: string | null;
  setCustomBgVideoUrl: (url: string | null) => void;
  adminAlertPhone: string;
  updateAdminAlertPhone: (phone: string) => void;
  intakeLogs: CustomerIntakeLog[];
  recordCustomerIntake: (
    entry: Omit<CustomerIntakeLog, 'id' | 'timestamp' | 'locale' | 'forwardedToPhone' | 'status'>
  ) => CustomerIntakeLog;
  markIntakeSent: (id: string) => void;
  siteControls: SiteControls;
  updateSiteControls: (patch: Partial<SiteControls>) => void;
  accounts: RegisteredAccount[];
  registerAccount: (acct: Omit<RegisteredAccount, 'id' | 'createdAt'>) => void;
  updateAccountPassword: (email: string, passwordHash: string) => void;
  setMemberStatus: (memberId: string, status: MemberProfile['memberStatus']) => void;
  deleteMember: (memberId: string) => void;
  auditLogs: AuditLogEntry[];
  appendAuditLog: (actor: string, action: string, detail: string) => void;
  userLocation: UserLocationState;
  requestLiveLocation: () => void;
  selectCityAnchor: (cityId: string) => void;
  nearbyRadius: NearbyRadius;
  setNearbyRadius: (radius: NearbyRadius) => void;
  toasts: ToastMessage[];
  showToast: (text: string, tone?: ToastMessage['tone']) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(loadState);
  const initialHash = typeof window !== 'undefined' ? parseHashRoute() : { route: 'landing' as RouteId };
  const [route, setRoute] = useState<RouteId>(initialHash.route);
  const [routeSub, setRouteSub] = useState<string | undefined>(initialHash.sub);
  const [adminTab, setAdminTab] = useState<AdminTab>('dashboard');
  const [activeMatchId, setActiveMatchId] = useState<string>('elena');
  const [customLogoUrl, setCustomLogoUrl] = useState<string | null>(null);
  const [customBgVideoUrl, setCustomBgVideoUrl] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [nearbyRadius, setNearbyRadius] = useState<NearbyRadius>(25);
  const [userLocation, setUserLocation] = useState<UserLocationState>({
    coords: DEFAULT_CITY_ANCHOR.coords,
    source: 'city',
    label: `${DEFAULT_CITY_ANCHOR.label} area`,
    loading: false,
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  // Seed demo hashed accounts once (never stores plaintext passwords)
  useEffect(() => {
    if (state.accounts.length > 0) return;
    let active = true;
    hashPassword('Hitch@2026').then((demoHash) => {
      if (!active) return;
      setState((s) =>
        s.accounts.length > 0
          ? s
          : {
              ...s,
              accounts: [
                {
                  id: 'acc-demo-gmail',
                  fullName: 'Claire Bennett',
                  email: 'claire.bennett@gmail.com',
                  phone: '+94 77 458 2910',
                  passwordHash: demoHash,
                  intention: 'Marriage-minded',
                  city: 'Colombo',
                  createdBy: 'Myself',
                  culture: 'Sri Lankan · Sinhala & English',
                  porondamOptIn: true,
                  emailVerified: true,
                  createdAt: 'Seeded Demo',
                },
                {
                  id: 'acc-demo-hitch',
                  fullName: 'Claire Bennett',
                  email: 'claire.bennett@hitch.lk',
                  phone: '+94 77 458 2910',
                  passwordHash: demoHash,
                  intention: 'Marriage-minded',
                  city: 'Colombo',
                  createdBy: 'Myself',
                  culture: 'Sri Lankan · Sinhala & English',
                  porondamOptIn: true,
                  emailVerified: true,
                  createdAt: 'Seeded Demo',
                },
              ],
            }
      );
    });
    return () => {
      active = false;
    };
  }, [state.accounts.length]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('hitch-theme', state.theme);
    } catch {
      // ignore
    }
  }, [state.theme]);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute();
      setRoute(parsed.route);
      setRouteSub(parsed.sub);
      if (parsed.route === 'admin' && parsed.sub) {
        const valid: AdminTab[] = ['dashboard', 'members', 'intakes', 'reports', 'feedbacks', 'prompts', 'controls'];
        if (valid.includes(parsed.sub as AdminTab)) {
          setAdminTab(parsed.sub as AdminTab);
        }
      }
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const showToast = useCallback((text: string, tone: ToastMessage['tone'] = 'sage') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const navigate = useCallback((nextRoute: RouteId, sub?: string) => {
    setRoute(nextRoute);
    setRouteSub(sub);
    if (nextRoute === 'admin' && sub) {
      const valid: AdminTab[] = ['dashboard', 'members', 'intakes', 'reports', 'feedbacks', 'prompts', 'controls'];
      if (valid.includes(sub as AdminTab)) {
        setAdminTab(sub as AdminTab);
      }
    }
    const targetHash = sub ? `#${nextRoute}/${sub}` : `#${nextRoute}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleTheme = useCallback(() => {
    setState((s) => ({ ...s, theme: s.theme === 'dark' ? 'light' : 'dark' }));
  }, []);

  const setTheme = useCallback((mode: ThemeMode) => {
    setState((s) => ({ ...s, theme: mode }));
  }, []);

  const setLang = useCallback((lang: LangCode) => {
    setState((s) => ({ ...s, lang }));
  }, []);

  const setAdminRole = useCallback((adminRole: string) => {
    setState((s) => ({ ...s, adminRole }));
  }, []);

  const updateUser = useCallback((patch: Partial<UserProfile>) => {
    setState((s) => ({ ...s, user: { ...s.user, ...patch } }));
  }, []);

  const toggleVerifyMember = useCallback(
    (memberId: string) => {
      setState((s) => ({
        ...s,
        members: s.members.map((m) =>
          m.id === memberId ? { ...m, verified: true, memberStatus: 'Verified' } : m
        ),
      }));
      showToast('Member identity verified and badge activated');
    },
    [showToast]
  );

  const sendMessage = useCallback(
    (matchId: string, text: string, sender: 'me' | 'them' | 'coach' = 'me') => {
      const trimmed = text.trim();
      if (!trimmed) return;
      const time = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
      const msg = { id: `msg-${Date.now()}`, sender, text: trimmed, time };
      setState((s) => ({
        ...s,
        matches: s.matches.map((m) =>
          m.id === matchId
            ? {
                ...m,
                unread: sender === 'them',
                yourTurn: sender === 'them',
                lastActive: 'Just now',
                messages: [...m.messages, msg],
              }
            : m
        ),
      }));
    },
    []
  );

  const openChatWith = useCallback(
    (memberId: string) => {
      setActiveMatchId(memberId);
      setState((s) => {
        const exists = s.matches.some((m) => m.id === memberId);
        if (exists) {
          return {
            ...s,
            matches: s.matches.map((m) => (m.id === memberId ? { ...m, unread: false } : m)),
          };
        }
        const member = s.members.find((m) => m.id === memberId);
        if (!member) return s;
        return {
          ...s,
          matches: [
            {
              id: member.id,
              memberId: member.id,
              name: member.name,
              age: member.age,
              location: member.location,
              image: member.image,
              verified: member.verified,
              porondamReady: member.porondamReady,
              harmony: member.harmony,
              unread: false,
              yourTurn: true,
              lastActive: member.activeStatus,
              messages: [
                {
                  id: `coach-${Date.now()}`,
                  sender: 'coach',
                  text: `You matched with ${member.name} (${member.harmony}% Harmony). Ask about something thoughtful from their profile.`,
                  time: 'Just now',
                },
              ],
            },
            ...s.matches,
          ],
        };
      });
      navigate('chat', memberId);
    },
    [navigate]
  );

  const reactToMember = useCallback(
    (memberId: string, action: 'like' | 'bookmark' | 'super') => {
      const member = state.members.find((m) => m.id === memberId);
      const name = member?.name.split(' ')[0] ?? 'Member';
      setState((s) => {
        if (action === 'like') {
          const exists = s.likedIds.includes(memberId);
          return {
            ...s,
            likedIds: exists ? s.likedIds.filter((id) => id !== memberId) : [...s.likedIds, memberId],
          };
        }
        if (action === 'bookmark') {
          const exists = s.bookmarkedIds.includes(memberId);
          return {
            ...s,
            bookmarkedIds: exists
              ? s.bookmarkedIds.filter((id) => id !== memberId)
              : [...s.bookmarkedIds, memberId],
          };
        }
        const exists = s.superLikedIds.includes(memberId);
        return {
          ...s,
          superLikedIds: exists
            ? s.superLikedIds.filter((id) => id !== memberId)
            : [...s.superLikedIds, memberId],
        };
      });
      if (action === 'like') showToast(`Liked ${name}’s profile`, 'rose');
      if (action === 'bookmark') showToast(`Saved ${name} to your mindful list`, 'gold');
      if (action === 'super') showToast(`Sent a Priority Note to ${name}`, 'sage');
    },
    [state.members, showToast]
  );

  const markAllNotificationsRead = useCallback(() => {
    setState((s) => ({
      ...s,
      notifications: s.notifications.map((n) => ({ ...n, unread: false })),
    }));
    showToast('All alerts marked as read');
  }, [showToast]);

  const markNotificationRead = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      notifications: s.notifications.map((n) => (n.id === id ? { ...n, unread: false } : n)),
    }));
  }, []);

  const submitSafetyReport = useCallback(
    (report: Omit<SafetyReport, 'id' | 'status' | 'createdAt'>) => {
      const entry: SafetyReport = {
        ...report,
        id: `rep-${Date.now()}`,
        status: 'Open',
        createdAt: 'Just now',
      };
      setState((s) => ({ ...s, reports: [entry, ...s.reports] }));
      showToast('Report submitted confidentially to Trust & Safety', 'sage');
    },
    [showToast]
  );

  const updateReportStatus = useCallback(
    (id: string, status: SafetyReport['status']) => {
      setState((s) => ({
        ...s,
        reports: s.reports.map((r) => (r.id === id ? { ...r, status } : r)),
      }));
      showToast(`Case updated: ${status}`);
    },
    [showToast]
  );

  const submitFeedback = useCallback(
    (rating: number, comment: string, category = 'Member Experience') => {
      const entry: CustomerFeedback = {
        id: `fb-${Date.now()}`,
        author: state.user.name,
        category,
        rating,
        comment: comment.trim(),
        time: 'Just now',
        avatar: state.user.avatar,
        status: 'New',
      };
      setState((s) => ({ ...s, feedbacks: [entry, ...s.feedbacks] }));
      showToast('Thank you! Your note was shared with our team', 'sage');
    },
    [state.user.avatar, state.user.name, showToast]
  );

  const updateFeedbackStatus = useCallback(
    (id: string, status: CustomerFeedback['status']) => {
      setState((s) => ({
        ...s,
        feedbacks: s.feedbacks.map((f) => (f.id === id ? { ...f, status } : f)),
      }));
      showToast(`Feedback marked as ${status}`);
    },
    [showToast]
  );

  const togglePromptStatus = useCallback(
    (id: string) => {
      setState((s) => ({
        ...s,
        prompts: s.prompts.map((p) => (p.id === id ? { ...p, active: !p.active } : p)),
      }));
      showToast('AI Coach prompt status updated');
    },
    [showToast]
  );

  const addPrompt = useCallback(
    (title: string, category: CoachPrompt['category'], body: string) => {
      const entry: CoachPrompt = {
        id: `pr-${Date.now()}`,
        title: title.trim(),
        category,
        body: body.trim(),
        tone: 'Gentle & Warm',
        helpfulPct: 'New',
        uses: 0,
        active: true,
      };
      setState((s) => ({ ...s, prompts: [entry, ...s.prompts] }));
      showToast(`Published "${title}" to AI Coach`);
    },
    [showToast]
  );

  const submitTransferSlip = useCallback(
    (planName: string, amountLkr: number, slipName: string) => {
      const num = Math.floor(9050 + Math.random() * 900);
      const entry: BankTransfer = {
        id: `tr-${Date.now()}`,
        ref: `#HT-${num}`,
        memberName: state.user.name,
        memberEmail: 'claire.bennett@hitch.lk',
        planName,
        amountLkr,
        submittedAt: 'Just now',
        slipName,
        status: 'Pending',
      };
      setState((s) => ({ ...s, transfers: [entry, ...s.transfers] }));
      showToast(`Transfer slip ${entry.ref} submitted for review`, 'gold');
    },
    [state.user.name, showToast]
  );

  const updateTransferStatus = useCallback(
    (id: string, status: BankTransfer['status']) => {
      setState((s) => ({
        ...s,
        transfers: s.transfers.map((t) => (t.id === id ? { ...t, status } : t)),
      }));
      showToast(`Transfer ${status.toLowerCase()}`, status === 'Approved' ? 'sage' : 'rose');
    },
    [showToast]
  );

  const updateAdminAlertPhone = useCallback(
    (phone: string) => {
      const cleaned = phone.trim() || '0766547997';
      setState((s) => ({ ...s, adminAlertPhone: cleaned }));
      showToast(`Admin notification number saved: ${cleaned}`, 'gold');
    },
    [showToast]
  );

  const recordCustomerIntake = useCallback(
    (
      entry: Omit<CustomerIntakeLog, 'id' | 'timestamp' | 'locale' | 'forwardedToPhone' | 'status'>
    ): CustomerIntakeLog => {
      const now = new Date();
      const log: CustomerIntakeLog = {
        ...entry,
        id: `in-${Date.now()}`,
        timestamp: now.toLocaleString([], {
          month: 'short',
          day: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
        }),
        locale: navigator.language || 'en-US',
        forwardedToPhone: state.adminAlertPhone,
        status: 'Saved · Ready',
      };
      setState((s) => ({
        ...s,
        intakeLogs: [log, ...s.intakeLogs],
      }));
      return log;
    },
    [state.adminAlertPhone]
  );

  const markIntakeSent = useCallback(
    (id: string) => {
      setState((s) => ({
        ...s,
        intakeLogs: s.intakeLogs.map((l) => (l.id === id ? { ...l, status: 'Marked Sent' } : l)),
      }));
      showToast('Marked as forwarded to admin phone');
    },
    [showToast]
  );

  const appendAuditLog = useCallback((actor: string, action: string, detail: string) => {
    const entry: AuditLogEntry = {
      id: `aud-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      actor,
      action,
      detail,
      timestamp: new Date().toLocaleString([], {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      }),
    };
    setState((s) => ({ ...s, auditLogs: [entry, ...s.auditLogs].slice(0, 60) }));
  }, []);

  const updateSiteControls = useCallback(
    (patch: Partial<SiteControls>) => {
      setState((s) => ({
        ...s,
        siteControls: { ...s.siteControls, ...patch },
      }));
      const changed = Object.keys(patch).join(', ');
      appendAuditLog(state.adminRole, 'Updated Site Control', `Changed: ${changed}`);
      showToast('Site controls updated live', 'gold');
    },
    [appendAuditLog, showToast, state.adminRole]
  );

  const registerAccount = useCallback(
    (acct: Omit<RegisteredAccount, 'id' | 'createdAt'>) => {
      const normalized = acct.email.trim().toLowerCase();
      const entry: RegisteredAccount = {
        ...acct,
        email: normalized,
        id: `acc-${Date.now()}`,
        createdAt: new Date().toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }),
      };
      setState((s) => ({
        ...s,
        accounts: [entry, ...s.accounts.filter((a) => a.email !== normalized)],
      }));
      appendAuditLog(entry.fullName, 'Client Account Registered', `${entry.email} (Email OTP Verified)`);
    },
    [appendAuditLog]
  );

  const updateAccountPassword = useCallback(
    (email: string, passwordHash: string) => {
      const normalized = email.trim().toLowerCase();
      setState((s) => {
        const exists = s.accounts.some((a) => a.email === normalized);
        if (exists) {
          return {
            ...s,
            accounts: s.accounts.map((a) =>
              a.email === normalized ? { ...a, passwordHash, emailVerified: true } : a
            ),
          };
        }
        return {
          ...s,
          accounts: [
            {
              id: `acc-${Date.now()}`,
              fullName: normalized.split('@')[0],
              email: normalized,
              phone: '',
              passwordHash,
              intention: 'Marriage-minded',
              city: 'Colombo',
              createdBy: 'Myself',
              culture: 'Sri Lankan',
              porondamOptIn: false,
              emailVerified: true,
              createdAt: 'Just now',
            },
            ...s.accounts,
          ],
        };
      });
      appendAuditLog(normalized, 'Password Reset via Gmail OTP', 'Password hash updated securely.');
    },
    [appendAuditLog]
  );

  const setMemberStatus = useCallback(
    (memberId: string, status: MemberProfile['memberStatus']) => {
      setState((s) => ({
        ...s,
        members: s.members.map((m) =>
          m.id === memberId ? { ...m, memberStatus: status, verified: status === 'Verified' } : m
        ),
      }));
      appendAuditLog(state.adminRole, 'Member Status Changed', `Member ${memberId} → ${status}`);
      showToast(`Member status set to ${status}`, status === 'Suspended' ? 'rose' : 'sage');
    },
    [appendAuditLog, showToast, state.adminRole]
  );

  const deleteMember = useCallback(
    (memberId: string) => {
      setState((s) => ({
        ...s,
        members: s.members.filter((m) => m.id !== memberId),
      }));
      appendAuditLog(state.adminRole, 'Member Removed', `Removed member record ${memberId}`);
      showToast('Member removed from directory', 'rose');
    },
    [appendAuditLog, showToast, state.adminRole]
  );

  const selectCityAnchor = useCallback(
    (cityId: string) => {
      const city = CITY_ANCHORS.find((c) => c.id === cityId) ?? DEFAULT_CITY_ANCHOR;
      setUserLocation({
        coords: city.coords,
        source: 'city',
        label: `${city.label} area`,
        loading: false,
      });
      showToast(`Nearby center set to ${city.label} area`, 'sage');
    },
    [showToast]
  );

  const requestLiveLocation = useCallback(() => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setUserLocation((prev) => ({
        ...prev,
        loading: false,
        error: 'Live GPS is unavailable on this browser. Choose a city area instead.',
      }));
      showToast('Live GPS unavailable — using city anchor', 'gold');
      return;
    }
    setUserLocation((prev) => ({ ...prev, loading: true, error: undefined }));
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        const approxLabel = findNearestCityLabel(coords);
        setUserLocation({
          coords,
          source: 'gps',
          label: `Live GPS · ${approxLabel}`,
          accuracyMeters: Math.round(pos.coords.accuracy),
          loading: false,
        });
        showToast(`Live location updated (${approxLabel})`, 'sage');
      },
      (err) => {
        const message =
          err.code === err.PERMISSION_DENIED
            ? 'Location permission was declined. Select a city area below.'
            : 'Unable to fetch live GPS right now. Select a city area below.';
        setUserLocation((prev) => ({
          ...prev,
          loading: false,
          error: message,
        }));
        showToast(message, 'gold');
      },
      { enableHighAccuracy: false, timeout: 9000, maximumAge: 60000 }
    );
  }, [showToast]);

  const unreadAlertsCount = state.notifications.filter((n) => n.unread).length;

  return (
    <AppContext.Provider
      value={{
        route,
        routeSub,
        navigate,
        theme: state.theme,
        toggleTheme,
        setTheme,
        lang: state.lang,
        setLang,
        adminTab,
        setAdminTab,
        adminRole: state.adminRole,
        setAdminRole,
        user: state.user,
        updateUser,
        members: state.members,
        toggleVerifyMember,
        matches: state.matches,
        activeMatchId,
        setActiveMatchId,
        sendMessage,
        openChatWith,
        likedIds: state.likedIds,
        bookmarkedIds: state.bookmarkedIds,
        superLikedIds: state.superLikedIds,
        reactToMember,
        notifications: state.notifications,
        unreadAlertsCount,
        markAllNotificationsRead,
        markNotificationRead,
        reports: state.reports,
        submitSafetyReport,
        updateReportStatus,
        feedbacks: state.feedbacks,
        submitFeedback,
        updateFeedbackStatus,
        prompts: state.prompts,
        togglePromptStatus,
        addPrompt,
        transfers: state.transfers,
        submitTransferSlip,
        updateTransferStatus,
        customLogoUrl,
        setCustomLogoUrl,
        customBgVideoUrl,
        setCustomBgVideoUrl,
        adminAlertPhone: state.adminAlertPhone,
        updateAdminAlertPhone,
        intakeLogs: state.intakeLogs,
        recordCustomerIntake,
        markIntakeSent,
        siteControls: state.siteControls,
        updateSiteControls,
        accounts: state.accounts,
        registerAccount,
        updateAccountPassword,
        setMemberStatus,
        deleteMember,
        auditLogs: state.auditLogs,
        appendAuditLog,
        userLocation,
        requestLiveLocation,
        selectCityAnchor,
        nearbyRadius,
        setNearbyRadius,
        toasts,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
