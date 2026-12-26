export type RouteId =
  | 'landing'
  | 'splash'
  | 'login'
  | 'discover'
  | 'matches'
  | 'chat'
  | 'notifications'
  | 'safety'
  | 'profile'
  | 'membership'
  | 'admin-login'
  | 'admin'
  | 'admin-payments';

export type ThemeMode = 'light' | 'dark';
export type LangCode = 'en' | 'si' | 'ta';
export type AdminTab = 'dashboard' | 'members' | 'intakes' | 'reports' | 'feedbacks' | 'prompts' | 'controls';

export interface MemberProfile {
  id: string;
  name: string;
  age: number;
  location: string;
  areaLat: number;
  areaLng: number;
  areaLabel: string;
  segment: 'daily' | 'nearby' | 'abroad';
  profession: string;
  harmony: number;
  verified: boolean;
  porondamReady: boolean;
  activeStatus: string;
  image: string;
  reelCaption: string;
  bio: string;
  promptQuestion: string;
  promptAnswer: string;
  timeline: string;
  familyValues: string;
  values: string;
  heritage: string;
  porondamScore: string;
  tags: string[];
  membershipTier: 'Free' | 'Basic' | 'Pro' | 'Premium';
  memberStatus: 'Active' | 'Pending' | 'Verified' | 'Suspended';
}

export interface ChatMessage {
  id: string;
  sender: 'me' | 'them' | 'coach';
  text: string;
  time: string;
}

export interface MatchThread {
  id: string;
  memberId: string;
  name: string;
  age: number;
  location: string;
  image: string;
  verified: boolean;
  porondamReady: boolean;
  harmony: number;
  unread: boolean;
  yourTurn: boolean;
  lastActive: string;
  messages: ChatMessage[];
}

export interface AppNotification {
  id: string;
  group: 'today' | 'earlier';
  category: 'matches' | 'messages' | 'account';
  title: string;
  description: string;
  time: string;
  unread: boolean;
  targetRoute: RouteId;
  matchId?: string;
}

export interface SafetyReport {
  id: string;
  reportedMember: string;
  reportedBy: string;
  reason: string;
  details: string;
  status: 'Open' | 'Resolved' | 'Warned' | 'Suspended';
  createdAt: string;
}

export interface CustomerFeedback {
  id: string;
  author: string;
  category: string;
  rating: number;
  comment: string;
  time: string;
  avatar: string;
  status: 'New' | 'Reviewed' | 'Roadmap';
}

export interface CoachPrompt {
  id: string;
  title: string;
  category: 'starter' | 'reflection' | 'pacing';
  body: string;
  tone: string;
  helpfulPct: string;
  uses: number;
  active: boolean;
}

export interface BankTransfer {
  id: string;
  ref: string;
  memberName: string;
  memberEmail: string;
  planName: string;
  amountLkr: number;
  submittedAt: string;
  slipName: string;
  status: 'Pending' | 'Approved' | 'Declined';
}

export interface UserProfile {
  name: string;
  age: number;
  dateOfBirth: string;
  role: string;
  location: string;
  intent: string;
  height: string;
  religion: string;
  languages: ('Sinhala' | 'Tamil' | 'English')[];
  education: string;
  bio: string;
  interests: string[];
  smoking: string;
  drinking: string;
  pets: string;
  children: 'Want' | "Don't want" | 'Have';
  partnerAgeMin: number;
  partnerAgeMax: number;
  partnerDistanceKm: number;
  avatar: string;
  coverPhoto: string;
  photosPrivate: boolean;
  porondamMatchesOnly: boolean;
  porondamFile: string;
  coachTone: 'Gentle & Warm' | 'Grounded & Direct' | 'Thoughtful & Reflective';
  selectedPlan: 'basic' | 'pro' | 'premium';
  activeMembership: string;
}

export interface CustomerIntakeLog {
  id: string;
  eventType: 'signup' | 'signin';
  authMethod: 'Email' | 'Phone OTP' | 'Apple';
  fullName: string;
  email: string;
  phone: string;
  intention?: string;
  createdBy?: string;
  city?: string;
  culture?: string;
  porondamOptIn?: boolean;
  timestamp: string;
  locale: string;
  forwardedToPhone: string;
  status: 'Saved · Ready' | 'Marked Sent';
}

export interface SiteControls {
  siteName: string;
  siteTagline: string;
  launchDiscountLabel: string;
  maintenanceMode: boolean;
  maintenanceMessage: string;
  allowNewSignups: boolean;
  requireClientEmailOtp: boolean;
  requireAdminEmailOtp: boolean;
  allowGmailReset: boolean;
  announcementEnabled: boolean;
  announcementText: string;
  enableNearbyMap?: boolean;
}

export type NearbyRadius = 5 | 10 | 25 | 50 | 'all';

export interface UserLocationState {
  coords: { lat: number; lng: number };
  source: 'gps' | 'city';
  label: string;
  accuracyMeters?: number;
  loading: boolean;
  error?: string;
}

export interface RegisteredAccount {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  passwordHash: string;
  intention: string;
  city: string;
  createdBy: string;
  culture: string;
  porondamOptIn: boolean;
  emailVerified: boolean;
  createdAt: string;
}

export interface AuditLogEntry {
  id: string;
  actor: string;
  action: string;
  detail: string;
  timestamp: string;
}

export interface ToastMessage {
  id: string;
  text: string;
  tone?: 'sage' | 'rose' | 'gold' | 'neutral';
}
