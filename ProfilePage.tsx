import React, { useRef, useState } from 'react';
import {
  Camera,
  CreditCard,
  Heart,
  Lock,
  Pause,
  Play,
  Plus,
  ShieldCheck,
  Sparkles,
  Upload,
  Eye,
  Bell,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/mockData';
import { UserProfile } from '../types';
import { MobileAppShell } from '../components/MobileAppShell';
import { SafeImage } from '../components/SafeImage';
import { ThemeToggle } from '../components/ThemeToggle';

const REELS = [
  { title: 'Morning Stroll', sub: 'Shown first on your Discover card', image: IMAGES.claire },
  { title: 'Alpine Meadow', sub: 'Weekend hike · 28s moment', image: IMAGES.splashOcean },
  { title: 'Coastal Golden Hour', sub: 'Ocean cliffside · 18s moment', image: IMAGES.maya },
];

const HEIGHT_OPTIONS = [
  '4\'10" (147 cm)',
  '5\'0" (152 cm)',
  '5\'1" (155 cm)',
  '5\'2" (157 cm)',
  '5\'3" (160 cm)',
  '5\'4" (163 cm)',
  '5\'5" (165 cm)',
  '5\'6" (168 cm)',
  '5\'7" (170 cm)',
  '5\'8" (173 cm)',
  '5\'9" (175 cm)',
  '5\'10" (178 cm)',
  '5\'11" (180 cm)',
  '6\'0" (183 cm)',
  '6\'1" (185 cm)',
  '6\'2" (188 cm)',
  '6\'4" (193 cm)',
  '6\'6" (198 cm)',
];

const RELIGION_OPTIONS = [
  'Buddhist',
  'Hindu',
  'Christian',
  'Catholic',
  'Islam',
  'Spiritual',
  'Other',
  'Prefer not to say',
];

const LANGUAGE_OPTIONS: UserProfile['languages'][number][] = ['Sinhala', 'Tamil', 'English'];

const EDUCATION_OPTIONS = [
  'High School',
  'Diploma',
  "Bachelor's Degree",
  "Master's Degree",
  'Doctorate / PhD',
  'Professional Qualification',
];

const SMOKING_OPTIONS = ['Never', 'Occasionally', 'Socially', 'Regularly'];
const DRINKING_OPTIONS = ['Never', 'Socially', 'Occasionally', 'Regularly'];
const PET_OPTIONS = ['No pets', 'Love dogs', 'Love cats', 'Have pets', 'Allergic to pets'];

const CHILDREN_OPTIONS: { value: UserProfile['children']; label: string }[] = [
  { value: 'Want', label: 'Want' },
  { value: "Don't want", label: "Don't want" },
  { value: 'Have', label: 'Have' },
];

const PRESET_INTERESTS = [
  'Architecture',
  'Tea Rituals',
  'Hiking',
  'Photography',
  'Books',
  'Cooking',
  'Music',
  'Travel',
  'Fitness',
  'Art & Galleries',
  'Cinema',
  'Gardening',
  'Coastal Walks',
  'Volunteering',
];

function calculateAgeFromDob(dob: string): number {
  if (!dob) return 0;
  const birth = new Date(`${dob}T00:00:00`);
  if (Number.isNaN(birth.getTime())) return 0;
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age -= 1;
  }
  return age;
}

export function ProfilePage() {
  const { user, updateUser, navigate, theme, setTheme, submitFeedback, showToast } = useApp();

  const [tab, setTab] = useState<'about' | 'photos' | 'reels' | 'family'>('about');
  const [editOpen, setEditOpen] = useState(false);

  // Edit form fields
  const [editName, setEditName] = useState(user.name);
  const [editRole, setEditRole] = useState(user.role);
  const [editIntent, setEditIntent] = useState(user.intent);
  const [editDob, setEditDob] = useState(user.dateOfBirth || '1997-06-14');
  const [editHeight, setEditHeight] = useState(user.height || '5\'5" (165 cm)');
  const [editReligion, setEditReligion] = useState(user.religion || 'Prefer not to say');
  const [editLanguages, setEditLanguages] = useState<UserProfile['languages']>(
    user.languages?.length ? user.languages : ['English']
  );
  const [editEducation, setEditEducation] = useState(user.education || "Bachelor's Degree");
  const [editBio, setEditBio] = useState((user.bio || '').slice(0, 300));
  const [editInterests, setEditInterests] = useState<string[]>(user.interests ?? []);
  const [customInterest, setCustomInterest] = useState('');
  const [editSmoking, setEditSmoking] = useState(user.smoking || 'Never');
  const [editDrinking, setEditDrinking] = useState(user.drinking || 'Socially');
  const [editPets, setEditPets] = useState(user.pets || 'No pets');
  const [editChildren, setEditChildren] = useState<UserProfile['children']>(user.children || 'Want');
  const [editAgeMin, setEditAgeMin] = useState(user.partnerAgeMin ?? 25);
  const [editAgeMax, setEditAgeMax] = useState(user.partnerAgeMax ?? 36);
  const [editDistanceKm, setEditDistanceKm] = useState(user.partnerDistanceKm ?? 25);
  const [formError, setFormError] = useState('');

  const [reelIdx, setReelIdx] = useState(0);
  const [reelPlaying, setReelPlaying] = useState(true);

  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackSent, setFeedbackSent] = useState(false);

  const [legalOpen, setLegalOpen] = useState(false);
  const [readReceipts, setReadReceipts] = useState(true);
  const [matchAlerts, setMatchAlerts] = useState(true);

  const coverRef = useRef<HTMLInputElement>(null);
  const avatarRef = useRef<HTMLInputElement>(null);
  const porondamRef = useRef<HTMLInputElement>(null);

  const previewAge = calculateAgeFromDob(editDob);

  const completeness = (() => {
    let score = 0;
    const checks = [
      Boolean(user.name),
      Boolean(user.dateOfBirth),
      Boolean(user.height),
      Boolean(user.religion),
      Boolean(user.languages?.length),
      Boolean(user.education),
      Boolean(user.bio?.trim()),
      Boolean(user.interests?.length),
      Boolean(user.smoking && user.drinking && user.pets),
      Boolean(user.children),
    ];
    for (const c of checks) {
      if (c) score += 10;
    }
    return score;
  })();

  const syncFormFromUser = () => {
    setEditName(user.name);
    setEditRole(user.role);
    setEditIntent(user.intent);
    setEditDob(user.dateOfBirth || '1997-06-14');
    setEditHeight(user.height || '5\'5" (165 cm)');
    setEditReligion(user.religion || 'Prefer not to say');
    setEditLanguages(user.languages?.length ? user.languages : ['English']);
    setEditEducation(user.education || "Bachelor's Degree");
    setEditBio((user.bio || '').slice(0, 300));
    setEditInterests(user.interests ?? []);
    setCustomInterest('');
    setEditSmoking(user.smoking || 'Never');
    setEditDrinking(user.drinking || 'Socially');
    setEditPets(user.pets || 'No pets');
    setEditChildren(user.children || 'Want');
    setEditAgeMin(user.partnerAgeMin ?? 25);
    setEditAgeMax(user.partnerAgeMax ?? 36);
    setEditDistanceKm(user.partnerDistanceKm ?? 25);
    setFormError('');
  };

  const toggleLanguage = (lang: UserProfile['languages'][number]) => {
    setEditLanguages((prev) =>
      prev.includes(lang) ? prev.filter((l) => l !== lang) : [...prev, lang]
    );
  };

  const toggleInterest = (tag: string) => {
    setEditInterests((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleAddCustomInterest = () => {
    const cleaned = customInterest.trim();
    if (!cleaned) return;
    if (!editInterests.some((t) => t.toLowerCase() === cleaned.toLowerCase())) {
      setEditInterests((prev) => [...prev, cleaned.slice(0, 24)]);
    }
    setCustomInterest('');
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const computedAge = calculateAgeFromDob(editDob);
    if (!editDob || computedAge < 18 || computedAge > 100) {
      setFormError('Please enter a valid date of birth (you must be at least 18 years old).');
      return;
    }
    if (editLanguages.length === 0) {
      setFormError('Please select at least one language.');
      return;
    }
    setFormError('');
    updateUser({
      name: editName.trim() || user.name,
      role: editRole.trim() || user.role,
      intent: editIntent,
      dateOfBirth: editDob,
      age: computedAge,
      height: editHeight,
      religion: editReligion,
      languages: editLanguages,
      education: editEducation,
      bio: editBio.slice(0, 300).trim(),
      interests: editInterests,
      smoking: editSmoking,
      drinking: editDrinking,
      pets: editPets,
      children: editChildren,
      partnerAgeMin: Math.min(editAgeMin, editAgeMax),
      partnerAgeMax: Math.max(editAgeMin, editAgeMax),
      partnerDistanceKm: editDistanceKm,
    });
    setEditOpen(false);
    showToast('Profile details saved securely (DOB hidden)');
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackText.trim()) return;
    submitFeedback(rating, feedbackText.trim());
    setFeedbackText('');
    setFeedbackSent(true);
  };

  const activeReel = REELS[reelIdx];

  return (
    <MobileAppShell>
      <div className="flex flex-col gap-4 animate-fade-up">
        {/* Cover & Overlapping Avatar Card */}
        <section className="glass-tier-1 rounded-[2rem] overflow-hidden">
          <div className="relative h-36 w-full">
            <SafeImage src={user.coverPhoto} alt="Profile cover" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#12100F]/55 to-transparent" />
            <button
              type="button"
              onClick={() => coverRef.current?.click()}
              className="absolute top-3 left-3 glass-tier-2 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-medium text-[#1E1917] dark:text-[#F7F3EE] cursor-pointer"
            >
              <Camera className="h-3.5 w-3.5" />
              <span>Edit cover</span>
            </button>
            <div className="absolute top-3 right-3">
              <ThemeToggle compact className="!h-8 !w-8" />
            </div>
            <input
              ref={coverRef}
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  updateUser({ coverPhoto: URL.createObjectURL(file) });
                  showToast('Cover photo updated');
                }
              }}
              className="hidden"
            />
          </div>

          <div className="px-5 pb-5 -mt-12 relative flex flex-col gap-3">
            <div className="flex items-end justify-between gap-3">
              <div className="relative h-24 w-24 rounded-full hitch-avatar-bezel p-[3px] shadow-xl shrink-0">
                <SafeImage
                  src={user.avatar}
                  alt={user.name}
                  className="h-full w-full rounded-full object-cover border-2 border-[#FFFCF8] dark:border-[#1A1614]"
                />
                <button
                  type="button"
                  onClick={() => avatarRef.current?.click()}
                  aria-label="Change profile photo"
                  className="absolute bottom-0 right-0 h-7 w-7 rounded-full btn-obsidian flex items-center justify-center cursor-pointer shadow-md"
                >
                  <Camera className="h-3.5 w-3.5" />
                </button>
                <input
                  ref={avatarRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      updateUser({ avatar: URL.createObjectURL(file) });
                      showToast('Profile portrait updated');
                    }
                  }}
                  className="hidden"
                />
              </div>

              <div className="flex items-center gap-2 pb-1">
                <button
                  type="button"
                  onClick={() => {
                    if (!editOpen) syncFormFromUser();
                    setEditOpen((v) => !v);
                  }}
                  className="glass-tier-2 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#1E1917] dark:text-[#F7F3EE] cursor-pointer"
                >
                  {editOpen ? 'Close' : 'Edit Profile'}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('discover')}
                  className="btn-obsidian inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-semibold cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>View Card</span>
                </button>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <h1 className="font-serif text-3xl font-semibold text-[#1E1917] dark:text-[#F7F3EE] leading-none">
                  {user.name}, <span className="tabular-nums">{user.age}</span>
                </h1>
                <span className="pill-sage inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold">
                  <ShieldCheck className="h-3 w-3" />
                  Verified
                </span>
              </div>
              <p className="text-xs text-[#5E524C] dark:text-[#C7BDB7] mt-1">
                {user.role} · <span className="text-[#8E4B62] dark:text-[#F1DCE2] font-medium">{user.intent}</span>
              </p>
            </div>

            {/* Completeness Bar */}
            <div className="flex flex-col gap-1.5 pt-1">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-medium text-[#5E524C] dark:text-[#C7BDB7]">Profile completeness</span>
                <span className="font-semibold text-[#2F5240] dark:text-[#CFE0D2] tabular-nums">{completeness}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#EFE3D3] dark:bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#2F5240] via-[#D8B67E] to-[#8E4B62] transition-all duration-300"
                  style={{ width: `${completeness}%` }}
                />
              </div>
            </div>

            {/* Expanded Edit Profile Drawer */}
            {editOpen && (
              <form
                onSubmit={handleSaveProfile}
                className="glass-tier-2 rounded-2xl p-4 flex flex-col gap-4 animate-fade-up mt-1"
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                    Edit Profile Details
                  </h2>
                  <button
                    type="button"
                    onClick={() => setEditOpen(false)}
                    className="text-[11px] text-[#5E524C] dark:text-[#C7BDB7] cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>

                {/* Basics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <label className="flex flex-col gap-1">
                    <span className="text-[11px] font-medium text-[#5E524C] dark:text-[#C7BDB7]">Full name</span>
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      placeholder="Full name"
                      className="glass-input rounded-xl px-3 py-2 text-xs"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="text-[11px] font-medium text-[#5E524C] dark:text-[#C7BDB7]">Profession · City</span>
                    <input
                      type="text"
                      value={editRole}
                      onChange={(e) => setEditRole(e.target.value)}
                      placeholder="Profession · City"
                      className="glass-input rounded-xl px-3 py-2 text-xs"
                    />
                  </label>
                </div>

                {/* Date of birth (auto-calculated age, DOB hidden) */}
                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-[#5E524C] dark:text-[#C7BDB7] inline-flex items-center gap-1">
                      <Lock className="h-3 w-3" />
                      Date of birth
                    </span>
                    <span className="pill-sage rounded-full px-2 py-0.5 text-[10px] font-semibold tabular-nums">
                      {previewAge >= 18 && previewAge <= 100
                        ? `Age ${previewAge} · DOB hidden`
                        : 'Must be 18+'}
                    </span>
                  </div>
                  <input
                    type="date"
                    value={editDob}
                    onChange={(e) => setEditDob(e.target.value)}
                    max={new Date(new Date().setFullYear(new Date().getFullYear() - 18))
                      .toISOString()
                      .slice(0, 10)}
                    className="glass-input rounded-xl px-3 py-2 text-xs tabular-nums"
                  />
                  <span className="text-[10px] text-[#5E524C] dark:text-[#C7BDB7]">
                    Kept private. Only your calculated age appears on your profile.
                  </span>
                </div>

                {/* Intent, Height, Religion, Education */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <label className="flex flex-col gap-1">
                    <span className="text-[11px] font-medium text-[#5E524C] dark:text-[#C7BDB7]">Intent</span>
                    <select
                      value={editIntent}
                      onChange={(e) => setEditIntent(e.target.value)}
                      className="glass-input rounded-xl px-3 py-2 text-xs"
                    >
                      <option>Marriage-minded</option>
                      <option>Meaningful dating</option>
                    </select>
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="text-[11px] font-medium text-[#5E524C] dark:text-[#C7BDB7]">Height</span>
                    <select
                      value={editHeight}
                      onChange={(e) => setEditHeight(e.target.value)}
                      className="glass-input rounded-xl px-3 py-2 text-xs tabular-nums"
                    >
                      {HEIGHT_OPTIONS.map((h) => (
                        <option key={h} value={h}>
                          {h}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="text-[11px] font-medium text-[#5E524C] dark:text-[#C7BDB7]">Religion</span>
                    <select
                      value={editReligion}
                      onChange={(e) => setEditReligion(e.target.value)}
                      className="glass-input rounded-xl px-3 py-2 text-xs"
                    >
                      {RELIGION_OPTIONS.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="text-[11px] font-medium text-[#5E524C] dark:text-[#C7BDB7]">Education</span>
                    <select
                      value={editEducation}
                      onChange={(e) => setEditEducation(e.target.value)}
                      className="glass-input rounded-xl px-3 py-2 text-xs"
                    >
                      {EDUCATION_OPTIONS.map((ed) => (
                        <option key={ed} value={ed}>
                          {ed}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                {/* Languages (Multi-select) */}
                <div className="flex flex-col gap-1.5">
                  <span className="text-[11px] font-medium text-[#5E524C] dark:text-[#C7BDB7]">
                    Languages (select all that apply)
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {LANGUAGE_OPTIONS.map((langOpt) => {
                      const active = editLanguages.includes(langOpt);
                      return (
                        <button
                          key={langOpt}
                          type="button"
                          onClick={() => toggleLanguage(langOpt)}
                          aria-pressed={active}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold cursor-pointer transition ${
                            active
                              ? 'btn-obsidian'
                              : 'glass-tier-1 text-[#5E524C] dark:text-[#C7BDB7]'
                          }`}
                        >
                          {langOpt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* About me (max 300 chars) */}
                <label className="flex flex-col gap-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-medium text-[#5E524C] dark:text-[#C7BDB7]">About me</span>
                    <span
                      className={`tabular-nums font-medium ${
                        editBio.length >= 280
                          ? 'text-[#8E4B62] dark:text-[#F1DCE2]'
                          : 'text-[#5E524C] dark:text-[#C7BDB7]'
                      }`}
                    >
                      {editBio.length} / 300
                    </span>
                  </div>
                  <textarea
                    rows={3}
                    maxLength={300}
                    value={editBio}
                    onChange={(e) => setEditBio(e.target.value.slice(0, 300))}
                    placeholder="Share a warm note about what matters most to you..."
                    className="glass-input rounded-xl px-3 py-2 text-xs leading-relaxed resize-none"
                  />
                </label>

                {/* Interests (tag chips + custom add) */}
                <div className="flex flex-col gap-2">
                  <span className="text-[11px] font-medium text-[#5E524C] dark:text-[#C7BDB7]">
                    Interests
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {Array.from(new Set([...PRESET_INTERESTS, ...editInterests])).map((tag) => {
                      const active = editInterests.includes(tag);
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => toggleInterest(tag)}
                          aria-pressed={active}
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium cursor-pointer transition ${
                            active
                              ? 'pill-porondam ring-1 ring-[#8E4B62]/30'
                              : 'glass-tier-1 text-[#5E524C] dark:text-[#C7BDB7]'
                          }`}
                        >
                          <span>{tag}</span>
                          {active && !PRESET_INTERESTS.includes(tag) && (
                            <X className="h-3 w-3 opacity-80" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={customInterest}
                      onChange={(e) => setCustomInterest(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddCustomInterest();
                        }
                      }}
                      placeholder="Add custom interest..."
                      maxLength={24}
                      className="glass-input flex-1 rounded-full px-3 py-1.5 text-[11px]"
                    />
                    <button
                      type="button"
                      onClick={handleAddCustomInterest}
                      className="glass-tier-1 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-semibold text-[#2F5240] dark:text-[#CFE0D2] cursor-pointer shrink-0"
                    >
                      <Plus className="h-3 w-3" />
                      <span>Add</span>
                    </button>
                  </div>
                </div>

                {/* Lifestyle dropdowns */}
                <div className="flex flex-col gap-1.5">
                  <span className="text-[11px] font-medium text-[#5E524C] dark:text-[#C7BDB7]">
                    Lifestyle
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <label className="flex flex-col gap-1">
                      <span className="text-[10px] text-[#5E524C] dark:text-[#C7BDB7]">Smoking</span>
                      <select
                        value={editSmoking}
                        onChange={(e) => setEditSmoking(e.target.value)}
                        className="glass-input rounded-xl px-2.5 py-2 text-xs"
                      >
                        {SMOKING_OPTIONS.map((o) => (
                          <option key={o} value={o}>
                            {o}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="text-[10px] text-[#5E524C] dark:text-[#C7BDB7]">Drinking</span>
                      <select
                        value={editDrinking}
                        onChange={(e) => setEditDrinking(e.target.value)}
                        className="glass-input rounded-xl px-2.5 py-2 text-xs"
                      >
                        {DRINKING_OPTIONS.map((o) => (
                          <option key={o} value={o}>
                            {o}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="text-[10px] text-[#5E524C] dark:text-[#C7BDB7]">Pets</span>
                      <select
                        value={editPets}
                        onChange={(e) => setEditPets(e.target.value)}
                        className="glass-input rounded-xl px-2.5 py-2 text-xs"
                      >
                        {PET_OPTIONS.map((o) => (
                          <option key={o} value={o}>
                            {o}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                </div>

                {/* Children */}
                <div className="flex flex-col gap-1.5">
                  <span className="text-[11px] font-medium text-[#5E524C] dark:text-[#C7BDB7]">
                    Children
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {CHILDREN_OPTIONS.map((opt) => {
                      const active = editChildren === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setEditChildren(opt.value)}
                          aria-pressed={active}
                          className={`rounded-full py-1.5 text-[11px] font-semibold cursor-pointer transition ${
                            active
                              ? 'pill-gold ring-1 ring-[#D8B67E]/60'
                              : 'glass-tier-1 text-[#5E524C] dark:text-[#C7BDB7]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Partner Preferences */}
                <div className="glass-tier-1 rounded-2xl p-3 flex flex-col gap-3">
                  <span className="text-[11px] font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                    Partner Preferences
                  </span>

                  {/* Age Range Sliders */}
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-[#5E524C] dark:text-[#C7BDB7]">Age range</span>
                      <span className="font-semibold text-[#2F5240] dark:text-[#CFE0D2] tabular-nums">
                        {editAgeMin} – {editAgeMax} yrs
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 items-center">
                      <label className="flex flex-col gap-0.5 text-[10px] text-[#5E524C] dark:text-[#C7BDB7]">
                        <span>Min ({editAgeMin})</span>
                        <input
                          type="range"
                          min={18}
                          max={68}
                          value={editAgeMin}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            setEditAgeMin(val);
                            if (val > editAgeMax) setEditAgeMax(val);
                          }}
                          className="accent-[#2F5240] dark:accent-[#CFE0D2] cursor-pointer"
                        />
                      </label>
                      <label className="flex flex-col gap-0.5 text-[10px] text-[#5E524C] dark:text-[#C7BDB7]">
                        <span>Max ({editAgeMax})</span>
                        <input
                          type="range"
                          min={18}
                          max={70}
                          value={editAgeMax}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            setEditAgeMax(val);
                            if (val < editAgeMin) setEditAgeMin(val);
                          }}
                          className="accent-[#2F5240] dark:accent-[#CFE0D2] cursor-pointer"
                        />
                      </label>
                    </div>
                  </div>

                  {/* Distance Slider */}
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-[#5E524C] dark:text-[#C7BDB7]">Maximum distance</span>
                      <span className="font-semibold text-[#2F5240] dark:text-[#CFE0D2] tabular-nums">
                        Up to {editDistanceKm} km
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={100}
                      value={editDistanceKm}
                      onChange={(e) => setEditDistanceKm(Number(e.target.value))}
                      className="accent-[#2F5240] dark:accent-[#CFE0D2] w-full cursor-pointer"
                    />
                  </div>
                </div>

                {formError && (
                  <p className="pill-porondam rounded-xl px-3 py-2 text-[11px] font-medium">
                    {formError}
                  </p>
                )}

                <button type="submit" className="btn-obsidian rounded-full py-2.5 text-xs font-semibold cursor-pointer">
                  Save Changes
                </button>
              </form>
            )}
          </div>
        </section>

        {/* Tabs */}
        <div className="grid grid-cols-4 gap-1 glass-tier-2 rounded-full p-1">
          {(['about', 'photos', 'reels', 'family'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`rounded-full py-1.5 text-xs font-semibold capitalize transition cursor-pointer ${
                tab === t ? 'btn-obsidian' : 'text-[#5E524C] dark:text-[#C7BDB7]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Public About Summary (never shows DOB, only calculated age) */}
        {tab === 'about' && (
          <section className="glass-tier-1 rounded-3xl p-4 flex flex-col gap-3">
            <h2 className="font-serif text-2xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
              About Me
            </h2>
            <p className="text-xs leading-relaxed text-[#5E524C] dark:text-[#C7BDB7]">
              {user.bio || 'Add a short note in Edit Profile to introduce yourself.'}
            </p>
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="glass-tier-2 rounded-2xl p-2.5">
                <div className="text-[10px] uppercase tracking-wider text-[#5E524C] dark:text-[#C7BDB7]">Height</div>
                <div className="font-semibold text-[#1E1917] dark:text-[#F7F3EE] tabular-nums mt-0.5">{user.height}</div>
              </div>
              <div className="glass-tier-2 rounded-2xl p-2.5">
                <div className="text-[10px] uppercase tracking-wider text-[#5E524C] dark:text-[#C7BDB7]">Religion</div>
                <div className="font-semibold text-[#1E1917] dark:text-[#F7F3EE] mt-0.5">{user.religion}</div>
              </div>
              <div className="glass-tier-2 rounded-2xl p-2.5">
                <div className="text-[10px] uppercase tracking-wider text-[#5E524C] dark:text-[#C7BDB7]">Education</div>
                <div className="font-semibold text-[#1E1917] dark:text-[#F7F3EE] mt-0.5">{user.education}</div>
              </div>
              <div className="glass-tier-2 rounded-2xl p-2.5">
                <div className="text-[10px] uppercase tracking-wider text-[#5E524C] dark:text-[#C7BDB7]">Children</div>
                <div className="font-semibold text-[#1E1917] dark:text-[#F7F3EE] mt-0.5">{user.children}</div>
              </div>
              <div className="glass-tier-2 rounded-2xl p-2.5 col-span-2">
                <div className="text-[10px] uppercase tracking-wider text-[#5E524C] dark:text-[#C7BDB7]">Languages</div>
                <div className="font-semibold text-[#1E1917] dark:text-[#F7F3EE] mt-0.5">
                  {user.languages?.join(' · ') || '—'}
                </div>
              </div>
              <div className="glass-tier-2 rounded-2xl p-2.5 col-span-2 flex flex-wrap gap-x-4 gap-y-1">
                <span>
                  <strong className="text-[#1E1917] dark:text-[#F7F3EE]">Smoking:</strong> {user.smoking}
                </span>
                <span>
                  <strong className="text-[#1E1917] dark:text-[#F7F3EE]">Drinking:</strong> {user.drinking}
                </span>
                <span>
                  <strong className="text-[#1E1917] dark:text-[#F7F3EE]">Pets:</strong> {user.pets}
                </span>
              </div>
              <div className="pill-sage rounded-2xl p-2.5 col-span-2 flex items-center justify-between gap-2 tabular-nums">
                <span className="font-semibold">Partner Preferences</span>
                <span>
                  {user.partnerAgeMin}–{user.partnerAgeMax} yrs · Within {user.partnerDistanceKm} km
                </span>
              </div>
            </div>
            {user.interests?.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {user.interests.map((tag) => (
                  <span
                    key={tag}
                    className="pill-porondam rounded-full px-2.5 py-1 text-[11px] font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Photos Grid */}
        {(tab === 'about' || tab === 'photos') && (
          <section className="glass-tier-1 rounded-3xl p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">Photos</h2>
              <button
                type="button"
                onClick={() => updateUser({ photosPrivate: !user.photosPrivate })}
                className="pill-sage rounded-full px-2.5 py-1 text-[10px] font-semibold cursor-pointer"
              >
                {user.photosPrivate ? 'Matches Only' : 'All Members'}
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[IMAGES.claire, IMAGES.splashOcean, IMAGES.elena, IMAGES.maya, IMAGES.julian, IMAGES.loginBg].map(
                (src, idx) => (
                  <div key={idx} className="aspect-square rounded-2xl overflow-hidden">
                    <SafeImage src={src} alt={`Gallery ${idx + 1}`} className="h-full w-full object-cover" />
                  </div>
                )
              )}
            </div>
          </section>
        )}

        {/* Video Moments Reel */}
        {(tab === 'about' || tab === 'reels') && (
          <section className="glass-tier-1 rounded-3xl p-4 flex flex-col gap-3">
            <h2 className="font-serif text-2xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">Video Moments</h2>
            <div className="relative h-56 rounded-2xl overflow-hidden">
              <SafeImage
                src={activeReel.image}
                alt={activeReel.title}
                className={`h-full w-full object-cover transition-transform duration-700 ${
                  reelPlaying ? 'animate-ken-burns' : ''
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between text-white">
                <div>
                  <div className="font-serif text-xl font-semibold">{activeReel.title}</div>
                  <div className="text-[11px] opacity-85">{activeReel.sub}</div>
                </div>
                <button
                  type="button"
                  onClick={() => setReelPlaying((p) => !p)}
                  className="inline-flex items-center gap-1 rounded-full bg-white/85 text-[#1E1917] px-3 py-1.5 text-[11px] font-semibold cursor-pointer"
                >
                  {reelPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  <span>{reelPlaying ? 'Playing' : 'Paused'}</span>
                </button>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {REELS.map((r, i) => (
                <button
                  key={r.title}
                  type="button"
                  onClick={() => {
                    setReelIdx(i);
                    setReelPlaying(true);
                  }}
                  className={`relative h-16 rounded-xl overflow-hidden cursor-pointer ${
                    reelIdx === i ? 'ring-2 ring-[#2F5240] dark:ring-[#CFE0D2]' : 'opacity-75'
                  }`}
                >
                  <SafeImage src={r.image} alt={r.title} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Marriage & Porondam Upload */}
        {(tab === 'about' || tab === 'family') && (
          <section className="glass-tier-1 rounded-3xl p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-serif text-2xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                Porondam &amp; Horoscope
              </h2>
              <button
                type="button"
                onClick={() =>
                  updateUser({ porondamMatchesOnly: !user.porondamMatchesOnly })
                }
                className="pill-porondam rounded-full px-2.5 py-1 text-[10px] font-semibold cursor-pointer"
              >
                {user.porondamMatchesOnly ? 'Matches Only' : 'On Request'}
              </button>
            </div>
            <div className="glass-tier-2 rounded-2xl p-3.5 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[#1E1917] dark:text-[#F7F3EE] truncate">
                  {user.porondamFile}
                </div>
                <div className="text-[11px] text-[#5E524C] dark:text-[#C7BDB7]">
                  Verified · {user.porondamMatchesOnly ? 'Matches only' : 'Share on request'}
                </div>
              </div>
              <button
                type="button"
                onClick={() => porondamRef.current?.click()}
                className="glass-tier-1 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-semibold cursor-pointer shrink-0"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>Update</span>
              </button>
              <input
                ref={porondamRef}
                type="file"
                accept=".pdf,image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    updateUser({ porondamFile: `${file.name} · Uploaded` });
                    showToast('Porondam chart updated privately');
                  }
                }}
                className="hidden"
              />
            </div>
          </section>
        )}

        {/* Quick Links & Settings */}
        {tab === 'about' && (
          <>
            <section className="glass-tier-1 rounded-3xl p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[#1E1917] dark:text-[#F7F3EE]">Appearance</span>
                <div className="glass-tier-2 rounded-full p-0.5 flex items-center gap-0.5">
                  {(['light', 'dark'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setTheme(m)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold capitalize cursor-pointer ${
                        theme === m ? 'btn-obsidian' : 'text-[#5E524C] dark:text-[#C7BDB7]'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => navigate('membership')}
                  className="pill-gold rounded-2xl p-3 flex items-center gap-2 text-xs font-semibold cursor-pointer"
                >
                  <CreditCard className="h-4 w-4" />
                  <span>Membership</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('safety')}
                  className="pill-sage rounded-2xl p-3 flex items-center gap-2 text-xs font-semibold cursor-pointer"
                >
                  <ShieldCheck className="h-4 w-4" />
                  <span>Safety Center</span>
                </button>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="inline-flex items-center gap-2 text-sm text-[#1E1917] dark:text-[#F7F3EE]">
                  <Bell className="h-4 w-4 text-[#5E524C]" />
                  <span>Match Alerts</span>
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={matchAlerts}
                  onClick={() => setMatchAlerts((v) => !v)}
                  className={`relative inline-flex h-7 w-12 items-center rounded-full p-0.5 transition cursor-pointer ${
                    matchAlerts ? 'bg-[#2F5240] dark:bg-[#CFE0D2]' : 'bg-[#D9CFC6] dark:bg-white/20'
                  }`}
                >
                  <span
                    className={`h-6 w-6 rounded-full bg-white dark:bg-[#12100F] shadow transition-transform ${
                      matchAlerts ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-sm text-[#1E1917] dark:text-[#F7F3EE]">
                  <Lock className="h-4 w-4 text-[#5E524C]" />
                  <span>Read Receipts</span>
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={readReceipts}
                  onClick={() => setReadReceipts((v) => !v)}
                  className={`relative inline-flex h-7 w-12 items-center rounded-full p-0.5 transition cursor-pointer ${
                    readReceipts ? 'bg-[#2F5240] dark:bg-[#CFE0D2]' : 'bg-[#D9CFC6] dark:bg-white/20'
                  }`}
                >
                  <span
                    className={`h-6 w-6 rounded-full bg-white dark:bg-[#12100F] shadow transition-transform ${
                      readReceipts ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              <div className="pt-2 border-t border-[#D9CFC6]/60 dark:border-white/10 flex items-center justify-between">
                <span className="text-xs text-[#5E524C] dark:text-[#C7BDB7]">Privacy Policy &amp; Terms</span>
                <button
                  type="button"
                  onClick={() => setLegalOpen((v) => !v)}
                  className="glass-tier-2 rounded-full px-3 py-1 text-[11px] font-medium text-[#2F5240] dark:text-[#CFE0D2] cursor-pointer"
                >
                  {legalOpen ? 'Hide Summary' : 'View Summary'}
                </button>
              </div>
              {legalOpen && (
                <div className="glass-tier-2 rounded-2xl p-3 text-xs text-[#5E524C] dark:text-[#C7BDB7] space-y-1">
                  <p>NIC &amp; Passport files are encrypted for verification only and never shown publicly.</p>
                  <p>You can pause discovery or delete your account anytime from Safety Center.</p>
                </div>
              )}
            </section>

            {/* Share Feedback Card (wired to Admin Portal Feedbacks!) */}
            <section className="glass-tier-1 rounded-3xl p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#8E4B62]" />
                  <h2 className="font-serif text-xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                    Share Feedback
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setFeedbackOpen((v) => !v);
                    setFeedbackSent(false);
                  }}
                  className="pill-porondam rounded-full px-3 py-1 text-[11px] font-semibold cursor-pointer"
                >
                  {feedbackOpen ? 'Close' : 'Write Note'}
                </button>
              </div>

              {feedbackOpen && (
                feedbackSent ? (
                  <div className="pill-sage rounded-2xl p-3 text-xs">
                    Thank you! Your feedback now appears live in the Admin Operations Portal.
                  </div>
                ) : (
                  <form onSubmit={handleFeedbackSubmit} className="flex flex-col gap-2.5 animate-fade-up">
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setRating(n)}
                          aria-label={`Rate ${n} hearts`}
                          className={`h-8 w-8 rounded-full flex items-center justify-center cursor-pointer transition ${
                            n <= rating ? 'pill-porondam' : 'glass-tier-2 text-[#5E524C]'
                          }`}
                        >
                          <Heart className="h-4 w-4" fill={n <= rating ? 'currentColor' : 'none'} />
                        </button>
                      ))}
                    </div>
                    <textarea
                      rows={2}
                      required
                      value={feedbackText}
                      onChange={(e) => setFeedbackText(e.target.value)}
                      placeholder="How has your Hitch experience felt?"
                      className="glass-input rounded-2xl px-3 py-2 text-xs resize-none"
                    />
                    <button type="submit" className="btn-obsidian rounded-full py-2 text-xs font-semibold cursor-pointer">
                      Send Feedback
                    </button>
                  </form>
                )
              )}
            </section>
          </>
        )}
      </div>
    </MobileAppShell>
  );
}
