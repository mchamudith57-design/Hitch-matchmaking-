import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  Heart,
  Layers,
  Loader2,
  Map as MapIcon,
  MapPin,
  MessageCircle,
  Navigation,
  Play,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES, LANG_COPY } from '../data/mockData';
import { LangCode } from '../types';
import {
  CITY_ANCHORS,
  RADIUS_OPTIONS,
  formatApproxDistance,
  haversineKm,
} from '../utils/geo';
import { MobileAppShell } from '../components/MobileAppShell';
import { NearbyMapView } from '../components/NearbyMapView';
import { SafeImage } from '../components/SafeImage';
import { ThemeToggle } from '../components/ThemeToggle';

export function DiscoverPage() {
  const {
    members,
    lang,
    setLang,
    likedIds,
    bookmarkedIds,
    superLikedIds,
    reactToMember,
    openChatWith,
    sendMessage,
    navigate,
    showToast,
    customLogoUrl,
    userLocation,
    requestLiveLocation,
    selectCityAnchor,
    nearbyRadius,
    setNearbyRadius,
    siteControls,
  } = useApp();

  const copy = LANG_COPY[lang];
  const [segment, setSegment] = useState<'all' | 'daily' | 'nearby' | 'abroad'>('all');
  const [nearbyView, setNearbyView] = useState<'card' | 'map'>('card');
  const [index, setIndex] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const [porondamOnly, setPorondamOnly] = useState(false);
  const [verifiedOnly, setVerifiedOnly] = useState(true);
  const [mediaMode, setMediaMode] = useState<'portrait' | 'moment'>('portrait');
  const [replyText, setReplyText] = useState('');

  const mapEnabled = siteControls.enableNearbyMap !== false;
  const activeCityId =
    CITY_ANCHORS.find((c) => userLocation.label.startsWith(c.label))?.id ??
    CITY_ANCHORS[0].id;

  const enrichedMembers = useMemo(() => {
    return members.map((m) => ({
      member: m,
      distanceKm: haversineKm(userLocation.coords, {
        lat: m.areaLat,
        lng: m.areaLng,
      }),
    }));
  }, [members, userLocation.coords.lat, userLocation.coords.lng]);

  const filteredItems = useMemo(() => {
    const base = enrichedMembers.filter(({ member: m, distanceKm }) => {
      if (m.memberStatus === 'Suspended') return false;
      if (porondamOnly && !m.porondamReady) return false;
      if (verifiedOnly && !m.verified) return false;
      if (segment === 'nearby') {
        if (nearbyRadius !== 'all' && distanceKm > nearbyRadius) return false;
        return true;
      }
      if (segment === 'abroad') return m.segment === 'abroad';
      if (segment === 'daily') return m.segment !== 'abroad';
      return true;
    });

    if (segment === 'nearby') {
      return [...base].sort((a, b) => a.distanceKm - b.distanceKm);
    }
    return base.length > 0 ? base : enrichedMembers;
  }, [
    enrichedMembers,
    segment,
    porondamOnly,
    verifiedOnly,
    nearbyRadius,
  ]);

  const currentItem =
    filteredItems.length > 0
      ? filteredItems[index % filteredItems.length]
      : null;
  const current = currentItem?.member ?? members[0];
  const currentDistanceKm = currentItem?.distanceKm ?? 0;
  const isLiked = likedIds.includes(current.id);
  const isBookmarked = bookmarkedIds.includes(current.id);
  const isSuper = superLikedIds.includes(current.id);

  const cycleNext = () => {
    if (filteredItems.length === 0) return;
    setIndex((i) => (i + 1) % filteredItems.length);
  };

  const handlePromptReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    sendMessage(current.id, `Re: "${current.promptQuestion}" — ${replyText.trim()}`, 'me');
    setReplyText('');
    showToast(`Reply sent to ${current.name.split(' ')[0]}`);
    openChatWith(current.id);
  };

  return (
    <MobileAppShell>
      <div className="flex flex-col gap-3.5 animate-fade-up">
        {/* Top Floating Bar */}
        <header className="glass-tier-1 rounded-full px-3.5 py-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 shrink-0">
            <SafeImage
              src={customLogoUrl || IMAGES.logo}
              alt="Hitch"
              className="h-6 w-6 object-contain"
            />
            <span className="font-serif text-lg font-semibold tracking-wider text-[#1E1917] dark:text-[#F7F3EE]">
              {copy.discoverTitle}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Language Switcher EN / සිං / தமி */}
            <div className="glass-tier-2 rounded-full p-0.5 flex items-center">
              {(['en', 'si', 'ta'] as LangCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`rounded-full px-2 py-1 text-[10px] font-semibold transition cursor-pointer ${
                    lang === code
                      ? 'bg-[#2F5240] text-[#CFE0D2] dark:bg-[#CFE0D2] dark:text-[#101412]'
                      : 'text-[#5E524C] dark:text-[#C7BDB7]'
                  }`}
                >
                  {code === 'en' ? 'EN' : code === 'si' ? 'සිං' : 'தமி'}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setShowFilters((v) => !v)}
              aria-label="Toggle discovery filters"
              className="glass-tier-2 h-8 w-8 rounded-full flex items-center justify-center text-[#1E1917] dark:text-[#F7F3EE] cursor-pointer"
            >
              <SlidersHorizontal className="h-4 w-4" />
            </button>
            <ThemeToggle compact className="!h-8 !w-8" />
          </div>
        </header>

        {/* Collapsible Filters Drawer */}
        {showFilters && (
          <div className="glass-tier-1 rounded-3xl p-4 flex flex-col gap-3 animate-fade-up">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
                Discovery Preferences
              </span>
              <button
                type="button"
                onClick={() => setShowFilters(false)}
                className="text-xs text-[#5E524C] dark:text-[#C7BDB7] cursor-pointer"
              >
                Done
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setPorondamOnly((v) => !v)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium cursor-pointer transition ${
                  porondamOnly ? 'pill-porondam' : 'glass-tier-2 text-[#5E524C] dark:text-[#C7BDB7]'
                }`}
              >
                Porondam Ready Only
              </button>
              <button
                type="button"
                onClick={() => setVerifiedOnly((v) => !v)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium cursor-pointer transition ${
                  verifiedOnly ? 'pill-sage' : 'glass-tier-2 text-[#5E524C] dark:text-[#C7BDB7]'
                }`}
              >
                Verified ID Only
              </button>
            </div>
          </div>
        )}

        {/* Segment Tabs */}
        <div className="grid grid-cols-3 gap-1.5 glass-tier-2 rounded-full p-1">
          {[
            { id: 'daily' as const, label: copy.dailyPicks },
            { id: 'nearby' as const, label: copy.nearby },
            { id: 'abroad' as const, label: copy.abroad },
          ].map((tab) => {
            const active = segment === tab.id || (segment === 'all' && tab.id === 'daily');
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setSegment(tab.id);
                  setIndex(0);
                }}
                className={`rounded-full py-2 text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                  active ? 'btn-obsidian' : 'text-[#5E524C] dark:text-[#C7BDB7]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Live Location Controls when on Nearby tab */}
        {segment === 'nearby' && (
          <section className="glass-tier-1 rounded-3xl p-3.5 flex flex-col gap-3 animate-fade-up">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className={`h-2.5 w-2.5 rounded-full shrink-0 ${
                    userLocation.source === 'gps'
                      ? 'bg-[#2F5240] dark:bg-[#CFE0D2] animate-pulse'
                      : 'bg-[#D8B67E]'
                  }`}
                />
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[#1E1917] dark:text-[#F7F3EE] truncate">
                    {userLocation.label}
                  </div>
                  <div className="text-[10px] text-[#5E524C] dark:text-[#C7BDB7]">
                    Sorted nearest first · Approximate areas shown
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={requestLiveLocation}
                disabled={userLocation.loading}
                className="btn-obsidian inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold cursor-pointer whitespace-nowrap disabled:opacity-70"
              >
                {userLocation.loading ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Navigation className="h-3.5 w-3.5" />
                )}
                <span>{userLocation.loading ? 'Locating…' : 'Use Live GPS'}</span>
              </button>
            </div>

            {userLocation.error && (
              <p className="pill-gold rounded-2xl px-3 py-2 text-[11px] leading-snug">
                {userLocation.error}
              </p>
            )}

            {/* City Anchor Fallback + Card/Map Toggle */}
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <label className="inline-flex items-center gap-1.5 text-[11px] text-[#5E524C] dark:text-[#C7BDB7]">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <select
                  aria-label="Choose city area"
                  value={activeCityId}
                  onChange={(e) => {
                    selectCityAnchor(e.target.value);
                    setIndex(0);
                  }}
                  className="glass-input rounded-full px-2.5 py-1 text-[11px] font-medium cursor-pointer"
                >
                  {CITY_ANCHORS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </label>

              {mapEnabled && (
                <div className="glass-tier-2 rounded-full p-0.5 flex items-center gap-0.5">
                  <button
                    type="button"
                    onClick={() => setNearbyView('card')}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold cursor-pointer transition ${
                      nearbyView === 'card'
                        ? 'btn-obsidian'
                        : 'text-[#5E524C] dark:text-[#C7BDB7]'
                    }`}
                  >
                    <Layers className="h-3 w-3" />
                    <span>Cards</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setNearbyView('map')}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold cursor-pointer transition ${
                      nearbyView === 'map'
                        ? 'btn-obsidian'
                        : 'text-[#5E524C] dark:text-[#C7BDB7]'
                    }`}
                  >
                    <MapIcon className="h-3 w-3" />
                    <span>Map</span>
                  </button>
                </div>
              )}
            </div>

            {/* Radius Presets: 5 km, 10 km, 25 km, 50 km, All */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              {RADIUS_OPTIONS.map((opt) => {
                const selected = nearbyRadius === opt.value;
                return (
                  <button
                    key={String(opt.value)}
                    type="button"
                    onClick={() => {
                      setNearbyRadius(opt.value);
                      setIndex(0);
                    }}
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition tabular-nums ${
                      selected
                        ? 'pill-sage ring-1 ring-[#2F5240]/30 dark:ring-[#CFE0D2]/35'
                        : 'glass-tier-2 text-[#5E524C] dark:text-[#C7BDB7]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
              <span className="ml-auto text-[10px] font-medium text-[#5E524C] dark:text-[#C7BDB7] tabular-nums whitespace-nowrap pl-1">
                {filteredItems.length} nearby
              </span>
            </div>
          </section>
        )}

        {/* Main Nearby Map View OR Empty Radius State OR Discovery Card */}
        {segment === 'nearby' && mapEnabled && nearbyView === 'map' ? (
          <NearbyMapView
            items={filteredItems}
            center={userLocation.coords}
            radius={nearbyRadius}
            source={userLocation.source}
            locationLabel={userLocation.label}
          />
        ) : segment === 'nearby' && filteredItems.length === 0 ? (
          <div className="glass-tier-1 rounded-[2rem] p-10 text-center flex flex-col items-center gap-3 animate-fade-up">
            <div className="h-12 w-12 rounded-2xl pill-porondam flex items-center justify-center">
              <MapPin className="h-5 w-5" />
            </div>
            <h2 className="font-serif text-2xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
              No matches within {nearbyRadius} km
            </h2>
            <p className="text-xs text-[#5E524C] dark:text-[#C7BDB7] max-w-xs">
              Try expanding your search distance or choosing another city area above.
            </p>
            <button
              type="button"
              onClick={() => {
                setNearbyRadius('all');
                setIndex(0);
              }}
              className="btn-obsidian rounded-full px-5 py-2 text-xs font-semibold cursor-pointer mt-1"
            >
              Expand to All Distances
            </button>
          </div>
        ) : (
        /* Main Profile Discovery Card */
        <article className="glass-tier-1 rounded-[2rem] overflow-hidden flex flex-col">
          {/* Portrait / Video Moment Stage */}
          <div className="relative h-[430px] w-full overflow-hidden">
            <SafeImage
              src={current.image}
              alt={`${current.name}, ${current.age}`}
              className={`h-full w-full object-cover transition-transform duration-700 ${
                mediaMode === 'moment' ? 'animate-ken-burns scale-105' : ''
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#12100F]/88 via-[#12100F]/18 to-transparent" />

            {/* Top Badges */}
            <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 flex-wrap">
                {current.verified && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/88 backdrop-blur-md px-2.5 py-1 text-[11px] font-semibold text-[#2F5240]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Verified
                  </span>
                )}
                {current.porondamReady && (
                  <span className="pill-porondam rounded-full px-2.5 py-1 text-[11px] font-semibold backdrop-blur-md">
                    Porondam Ready
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => setMediaMode((m) => (m === 'portrait' ? 'moment' : 'portrait'))}
                className="inline-flex items-center gap-1 rounded-full bg-black/45 hover:bg-black/60 backdrop-blur-md text-white px-2.5 py-1 text-[11px] font-medium cursor-pointer transition whitespace-nowrap"
              >
                <Play className="h-3 w-3" />
                <span>{mediaMode === 'moment' ? 'Moment Live' : 'Still Portrait'}</span>
              </button>
            </div>

            {/* Bottom Overlay Info */}
            <div className="absolute bottom-16 left-4 right-4 text-white flex flex-col gap-1">
              <div className="flex items-center justify-between gap-2">
                <h1 className="font-serif text-3xl font-semibold leading-tight">
                  {current.name}, <span className="tabular-nums">{current.age}</span>
                </h1>
                <span className="rounded-full bg-[#CFE0D2] text-[#101412] px-2.5 py-0.5 text-[11px] font-semibold tabular-nums shrink-0">
                  {current.harmony}% Harmony
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-[#F7F3EE]/90 flex-wrap">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>{current.areaLabel || current.location}</span>
                <span>·</span>
                <span className="tabular-nums font-medium text-[#CFE0D2]">
                  {formatApproxDistance(currentDistanceKm)}
                </span>
                <span>·</span>
                <span>{current.activeStatus}</span>
              </div>
              <p className="text-xs text-[#F7F3EE]/80 mt-0.5">
                {mediaMode === 'moment' ? current.reelCaption : current.profession}
              </p>
            </div>

            {/* Floating Action Bar */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2.5 bg-white/85 dark:bg-[#1E1917]/85 backdrop-blur-xl rounded-full px-3 py-1.5 shadow-xl border border-white/80 dark:border-white/10">
              <button
                type="button"
                onClick={() => {
                  showToast(`Skipped ${current.name.split(' ')[0]}`, 'neutral');
                  cycleNext();
                }}
                aria-label="Pass"
                className="h-10 w-10 rounded-full bg-[#F7F3EE] dark:bg-[#2A2421] flex items-center justify-center text-[#5E524C] dark:text-[#C7BDB7] hover:scale-105 transition cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
              <button
                type="button"
                onClick={() => reactToMember(current.id, 'bookmark')}
                aria-label="Bookmark"
                className={`h-9 w-9 rounded-full flex items-center justify-center transition hover:scale-105 cursor-pointer ${
                  isBookmarked
                    ? 'bg-[#D8B67E] text-[#1E1917]'
                    : 'bg-[#F7F3EE] dark:bg-[#2A2421] text-[#5E524C] dark:text-[#C7BDB7]'
                }`}
              >
                <Bookmark className="h-4 w-4" fill={isBookmarked ? 'currentColor' : 'none'} />
              </button>
              <button
                type="button"
                onClick={() => {
                  reactToMember(current.id, 'like');
                  cycleNext();
                }}
                aria-label="Like"
                className={`h-11 w-11 rounded-full flex items-center justify-center transition hover:scale-105 cursor-pointer shadow-md ${
                  isLiked
                    ? 'bg-[#8E4B62] text-white'
                    : 'bg-[#F1DCE2] text-[#8E4B62]'
                }`}
              >
                <Heart className="h-5 w-5" fill={isLiked ? 'currentColor' : 'none'} />
              </button>
              <button
                type="button"
                onClick={() => reactToMember(current.id, 'super')}
                aria-label="Priority Note"
                className={`h-9 w-9 rounded-full flex items-center justify-center transition hover:scale-105 cursor-pointer ${
                  isSuper
                    ? 'bg-[#2F5240] text-[#CFE0D2]'
                    : 'bg-[#DDE8DF] text-[#2F5240]'
                }`}
              >
                <Star className="h-4 w-4" fill={isSuper ? 'currentColor' : 'none'} />
              </button>
              <button
                type="button"
                onClick={() => openChatWith(current.id)}
                aria-label="Quick Chat"
                className="h-10 w-10 rounded-full btn-obsidian flex items-center justify-center hover:scale-105 transition cursor-pointer"
              >
                <MessageCircle className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>

          {/* Profile Details Body */}
          <div className="p-5 flex flex-col gap-4">
            <p className="text-sm leading-relaxed text-[#1E1917] dark:text-[#F7F3EE]">
              {current.bio}
            </p>

            {/* Interactive Prompt Reply */}
            <form
              onSubmit={handlePromptReply}
              className="glass-tier-2 rounded-2xl p-4 flex flex-col gap-2.5"
            >
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8E4B62] dark:text-[#F1DCE2]">
                {current.promptQuestion}
              </span>
              <p className="font-serif text-xl italic text-[#1E1917] dark:text-[#F7F3EE] leading-snug">
                &ldquo;{current.promptAnswer}&rdquo;
              </p>
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="text"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder={`Reply to ${current.name.split(' ')[0]}...`}
                  className="glass-input flex-1 rounded-full px-3.5 py-2 text-xs"
                />
                <button
                  type="submit"
                  aria-label="Send prompt reply"
                  className="btn-obsidian h-8 w-8 rounded-full flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
            </form>

            {/* Values & Porondam Grid */}
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="glass-tier-2 rounded-2xl p-3">
                <div className="text-[10px] uppercase tracking-wider text-[#5E524C] dark:text-[#C7BDB7]">Timeline</div>
                <div className="font-medium text-[#1E1917] dark:text-[#F7F3EE] mt-0.5">{current.timeline}</div>
              </div>
              <div className="glass-tier-2 rounded-2xl p-3">
                <div className="text-[10px] uppercase tracking-wider text-[#5E524C] dark:text-[#C7BDB7]">Family</div>
                <div className="font-medium text-[#1E1917] dark:text-[#F7F3EE] mt-0.5">{current.familyValues}</div>
              </div>
              <div className="glass-tier-2 rounded-2xl p-3">
                <div className="text-[10px] uppercase tracking-wider text-[#5E524C] dark:text-[#C7BDB7]">Heritage</div>
                <div className="font-medium text-[#1E1917] dark:text-[#F7F3EE] mt-0.5">{current.heritage}</div>
              </div>
              <div className="pill-porondam rounded-2xl p-3">
                <div className="text-[10px] uppercase tracking-wider opacity-80">Porondam</div>
                <div className="font-semibold mt-0.5 tabular-nums">{current.porondamScore}</div>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5">
              {current.tags.map((tag) => (
                <span key={tag} className="glass-tier-2 rounded-full px-3 py-1 text-[11px] font-medium text-[#5E524C] dark:text-[#C7BDB7]">
                  {tag}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => openChatWith(current.id)}
              className="btn-obsidian w-full rounded-full py-3 text-sm font-semibold cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{copy.sendMessage}</span>
            </button>
          </div>
        </article>
        )}

        {/* AI Relationship Coach Preview Card */}
        <button
          type="button"
          onClick={() => navigate('chat', current.id)}
          className="glass-tier-1 rounded-3xl p-4 flex items-center gap-3.5 text-left hover:brightness-[1.02] transition cursor-pointer"
        >
          <SafeImage
            src={IMAGES.coach}
            alt="AI Relationship Coach"
            className="h-14 w-14 rounded-2xl object-cover shrink-0"
          />
          <div className="flex-1 min-w-0">
            <div className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[#2F5240] dark:text-[#CFE0D2]">
              <Sparkles className="h-3 w-3" />
              <span>AI Relationship Coach</span>
            </div>
            <div className="font-serif text-lg font-semibold text-[#1E1917] dark:text-[#F7F3EE] truncate">
              Need a warm first opener?
            </div>
            <p className="text-xs text-[#5E524C] dark:text-[#C7BDB7] truncate">
              3 tailored starters ready for {current.name.split(' ')[0]}
            </p>
          </div>
        </button>
      </div>
    </MobileAppShell>
  );
}
