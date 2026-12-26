import { Fragment, useEffect, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  Circle,
  ColorScheme,
  Map as GoogleMap,
  useMap,
} from '@vis.gl/react-google-maps';
import {
  Heart,
  MapPin,
  MessageCircle,
  Navigation,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MemberProfile, NearbyRadius } from '../types';
import {
  GeoCoords,
  formatApproxDistance,
  getFuzzyAreaCoords,
  zoomForRadius,
} from '../utils/geo';
import { SafeImage } from './SafeImage';

export interface NearbyMemberItem {
  member: MemberProfile;
  distanceKm: number;
}

interface NearbyMapViewProps {
  items: NearbyMemberItem[];
  center: GeoCoords;
  radius: NearbyRadius;
  source: 'gps' | 'city';
  locationLabel: string;
  onSelectMember?: (memberId: string) => void;
}

function MapCameraSync({
  centerLat,
  centerLng,
  zoom,
}: {
  centerLat: number;
  centerLng: number;
  zoom: number;
}) {
  const map = useMap();

  useEffect(() => {
    if (!map) return;
    map.panTo({ lat: centerLat, lng: centerLng });
    map.setZoom(zoom);
  }, [map, centerLat, centerLng, zoom]);

  return null;
}

export function NearbyMapView({
  items,
  center,
  radius,
  source,
  locationLabel,
}: NearbyMapViewProps) {
  const { theme, lang, likedIds, reactToMember, openChatWith } = useApp();
  const [selectedId, setSelectedId] = useState<string | null>(
    items[0]?.member.id ?? null
  );

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const targetZoom = zoomForRadius(radius);
  const activeItem =
    items.find((it) => it.member.id === selectedId) ?? null;

  if (!apiKey) {
    return (
      <div className="glass-tier-1 rounded-[2rem] p-8 h-[420px] flex flex-col items-center justify-center text-center gap-3">
        <div className="h-12 w-12 rounded-2xl pill-gold flex items-center justify-center">
          <MapPin className="h-5 w-5" />
        </div>
        <h3 className="font-serif text-2xl font-semibold text-[#1E1917] dark:text-[#F7F3EE]">
          Nearby Map unavailable
        </h3>
        <p className="text-xs text-[#5E524C] dark:text-[#C7BDB7] max-w-xs leading-relaxed">
          Live distance sorting is still active in Card View. Enable Google Maps to explore approximate areas on the interactive map.
        </p>
      </div>
    );
  }

  return (
    <div className="glass-tier-1 rounded-[2rem] overflow-hidden relative">
      {/* Privacy note strip */}
      <div className="px-4 py-2.5 flex items-center justify-between gap-2 text-[11px] border-b border-[#D9CFC6]/50 dark:border-white/10">
        <span className="inline-flex items-center gap-1.5 text-[#2F5240] dark:text-[#CFE0D2] font-medium truncate">
          <Navigation className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{locationLabel}</span>
        </span>
        <span className="pill-sage rounded-full px-2.5 py-0.5 text-[10px] font-semibold shrink-0">
          Approximate areas only
        </span>
      </div>

      {/* Explicit sized container prevents map height collapse */}
      <div className="relative h-[440px] w-full">
        <APIProvider
          apiKey={apiKey}
          libraries={['marker']}
          language={lang === 'en' ? 'en' : lang}
          region="LK"
        >
          <GoogleMap
            mapId="DEMO_MAP_ID"
            internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
            defaultCenter={center}
            defaultZoom={targetZoom}
            gestureHandling="greedy"
            colorScheme={
              theme === 'dark' ? ColorScheme.DARK : ColorScheme.LIGHT
            }
            mapTypeControl={false}
            streetViewControl={false}
            fullscreenControl={false}
            style={{ width: '100%', height: '100%' }}
            onClick={() => setSelectedId(null)}
          >
            <MapCameraSync
              centerLat={center.lat}
              centerLng={center.lng}
              zoom={targetZoom}
            />

            {/* User Search Radius Circle */}
            {radius !== 'all' && (
              <Circle
                center={center}
                radius={radius * 1000}
                clickable={false}
                strokeColor="#2F5240"
                strokeOpacity={0.55}
                strokeWeight={1.5}
                fillColor="#2F5240"
                fillOpacity={0.09}
              />
            )}

            {/* User Current Anchor Marker */}
            <AdvancedMarker
              position={center}
              title={
                source === 'gps' ? 'Your live GPS area' : 'Selected city area'
              }
              zIndex={40}
            >
              <div className="relative flex items-center justify-center">
                <span className="absolute h-9 w-9 rounded-full bg-[#2F5240]/25 animate-ping" />
                <span className="relative h-4 w-4 rounded-full bg-[#2F5240] dark:bg-[#CFE0D2] border-2 border-white shadow-lg" />
              </div>
            </AdvancedMarker>

            {/* Approximate Area Circles + Privacy Portrait Markers */}
            {items.map(({ member, distanceKm }) => {
              const fuzzyCenter = getFuzzyAreaCoords(member.id, {
                lat: member.areaLat,
                lng: member.areaLng,
              });
              const isSelected = selectedId === member.id;

              return (
                <Fragment key={member.id}>
                  <Circle
                    center={fuzzyCenter}
                    radius={1150}
                    clickable={false}
                    strokeColor={isSelected ? '#8E4B62' : '#8E4B62'}
                    strokeOpacity={isSelected ? 0.6 : 0.25}
                    strokeWeight={isSelected ? 2 : 1}
                    fillColor="#8E4B62"
                    fillOpacity={isSelected ? 0.2 : 0.1}
                  />
                  <AdvancedMarker
                    position={fuzzyCenter}
                    title={`${member.name} · ${formatApproxDistance(distanceKm)}`}
                    zIndex={isSelected ? 50 : 20}
                    onClick={() => setSelectedId(member.id)}
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedId(member.id);
                      }}
                      className={`group flex flex-col items-center cursor-pointer transition-transform ${
                        isSelected ? 'scale-110' : 'hover:scale-105'
                      }`}
                    >
                      <div
                        className={`h-11 w-11 rounded-full overflow-hidden shadow-lg border-2 ${
                          isSelected
                            ? 'border-[#8E4B62] ring-4 ring-[#8E4B62]/25'
                            : 'border-white'
                        }`}
                      >
                        <SafeImage
                          src={member.image}
                          alt={member.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <span
                        className={`mt-1 rounded-full px-2 py-0.5 text-[10px] font-semibold shadow-sm whitespace-nowrap tabular-nums ${
                          isSelected
                            ? 'bg-[#1E1917] text-[#CFE0D2]'
                            : 'bg-white/95 text-[#1E1917]'
                        }`}
                      >
                        {formatApproxDistance(distanceKm).replace(' away', '')}
                      </span>
                    </button>
                  </AdvancedMarker>
                </Fragment>
              );
            })}
          </GoogleMap>
        </APIProvider>

        {/* Floating Liquid-Glass Preview Card */}
        {activeItem && (
          <div className="absolute bottom-3 left-3 right-3 z-20 glass-tier-1 rounded-2xl p-3 flex items-center gap-3 shadow-xl animate-fade-up">
            <SafeImage
              src={activeItem.member.image}
              alt={activeItem.member.name}
              className="h-14 w-14 rounded-xl object-cover shrink-0"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-serif text-lg font-semibold text-[#1E1917] dark:text-[#F7F3EE] truncate">
                  {activeItem.member.name}, {activeItem.member.age}
                </span>
                {activeItem.member.verified && (
                  <ShieldCheck className="h-3.5 w-3.5 text-[#2F5240] dark:text-[#CFE0D2] shrink-0" />
                )}
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-[#5E524C] dark:text-[#C7BDB7] truncate">
                <MapPin className="h-3 w-3 shrink-0" />
                <span className="tabular-nums font-medium text-[#2F5240] dark:text-[#CFE0D2]">
                  {formatApproxDistance(activeItem.distanceKm)}
                </span>
                <span>·</span>
                <span className="truncate">{activeItem.member.areaLabel}</span>
              </div>
              <div className="text-[10px] text-[#8E4B62] dark:text-[#F1DCE2] font-semibold mt-0.5 tabular-nums">
                {activeItem.member.harmony}% Harmony · Approx. area
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                aria-label={`Like ${activeItem.member.name}`}
                onClick={() => reactToMember(activeItem.member.id, 'like')}
                className={`h-9 w-9 rounded-full flex items-center justify-center cursor-pointer transition ${
                  likedIds.includes(activeItem.member.id)
                    ? 'bg-[#8E4B62] text-white'
                    : 'bg-[#F1DCE2] text-[#8E4B62]'
                }`}
              >
                <Heart
                  className="h-4 w-4"
                  fill={
                    likedIds.includes(activeItem.member.id)
                      ? 'currentColor'
                      : 'none'
                  }
                />
              </button>
              <button
                type="button"
                aria-label={`Message ${activeItem.member.name}`}
                onClick={() => openChatWith(activeItem.member.id)}
                className="btn-obsidian h-9 w-9 rounded-full flex items-center justify-center cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setSelectedId(null)}
                className="glass-tier-2 h-7 w-7 rounded-full flex items-center justify-center text-[#5E524C] dark:text-[#C7BDB7] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Subtle footer note clarifying demo coordinates */}
      <div className="px-4 py-2 text-[10px] text-[#5E524C] dark:text-[#C7BDB7] bg-[#EFE3D3]/30 dark:bg-white/[0.03] flex items-center justify-between gap-2">
        <span>Sample member pins show approximate neighborhood zones only.</span>
        <span className="tabular-nums font-medium shrink-0">
          {items.length} shown
        </span>
      </div>
    </div>
  );
}
