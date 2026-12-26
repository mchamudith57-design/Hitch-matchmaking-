import { NearbyRadius } from '../types';

export interface GeoCoords {
  lat: number;
  lng: number;
}

export interface CityAnchor {
  id: string;
  label: string;
  coords: GeoCoords;
}

export const CITY_ANCHORS: CityAnchor[] = [
  { id: 'colombo', label: 'Colombo 07', coords: { lat: 6.9114, lng: 79.8646 } },
  { id: 'kandy', label: 'Kandy', coords: { lat: 7.2906, lng: 80.6337 } },
  { id: 'galle', label: 'Galle Fort', coords: { lat: 6.0269, lng: 80.217 } },
  { id: 'negombo', label: 'Negombo', coords: { lat: 7.2008, lng: 79.8737 } },
  { id: 'jaffna', label: 'Jaffna', coords: { lat: 9.6615, lng: 80.0255 } },
];

export const DEFAULT_CITY_ANCHOR = CITY_ANCHORS[0];

export const RADIUS_OPTIONS: { value: NearbyRadius; label: string }[] = [
  { value: 5, label: '5 km' },
  { value: 10, label: '10 km' },
  { value: 25, label: '25 km' },
  { value: 50, label: '50 km' },
  { value: 'all', label: 'All' },
];

/**
 * Great-circle distance in kilometers using the Haversine formula.
 */
export function haversineKm(a: GeoCoords, b: GeoCoords): number {
  const R = 6371;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const sinLat = Math.sin(dLat / 2);
  const sinLng = Math.sin(dLng / 2);
  const h =
    sinLat * sinLat +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sinLng * sinLng;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
}

/**
 * Deterministic privacy fuzzing offset (0.6 - 1.35 km) keyed by member ID so
 * exact home or street positions are never rendered on the map.
 */
export function getFuzzyAreaCoords(seedId: string, coords: GeoCoords): GeoCoords {
  let hash = 2166136261;
  for (let i = 0; i < seedId.length; i++) {
    hash ^= seedId.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const normalizedAngle = ((Math.abs(hash) % 360) * Math.PI) / 180;
  const distanceKm = 0.6 + ((Math.abs(hash >> 8) % 75) / 100); // 0.60 - 1.35 km

  const latOffset = (distanceKm / 111.32) * Math.cos(normalizedAngle);
  const lngOffset =
    (distanceKm / (111.32 * Math.cos((coords.lat * Math.PI) / 180))) *
    Math.sin(normalizedAngle);

  return {
    lat: coords.lat + latOffset,
    lng: coords.lng + lngOffset,
  };
}

/**
 * Formats distance as a privacy-safe rounded neighborhood label.
 */
export function formatApproxDistance(distanceKm: number): string {
  if (distanceKm < 2) return '< 2 km away';
  const rounded = Math.round(distanceKm);
  return `~${rounded} km away`;
}

export function zoomForRadius(radius: NearbyRadius): number {
  switch (radius) {
    case 5:
      return 12;
    case 10:
      return 11;
    case 25:
      return 10;
    case 50:
      return 9;
    case 'all':
    default:
      return 8;
  }
}

export function findNearestCityLabel(coords: GeoCoords): string {
  let closest = CITY_ANCHORS[0];
  let bestDist = Infinity;
  for (const city of CITY_ANCHORS) {
    const d = haversineKm(coords, city.coords);
    if (d < bestDist) {
      bestDist = d;
      closest = city;
    }
  }
  return bestDist <= 30 ? `${closest.label} area` : 'Your current area';
}
