# Live Location & Nearby Discovery for Hitch

Add live GPS-powered distance sorting, radius filtering, and an interactive Google Maps view to the **Nearby** experience in Discover—while showing only approximate areas to protect every member’s privacy.

## User Review & Critical Decisions

> [!IMPORTANT]
> The choices below reflect your confirmed preferences from our quick Q&A and will guide the entire build.

- **Confirmed — Where Live Location Appears**: Discover matches are sorted by live distance, paired with an interactive **Nearby Map** toggle inside the Nearby tab.
- **Confirmed — Privacy Posture**: Approximate area only—member locations are displayed as rounded neighborhood distances and soft circular area indicators rather than exact street pins.
- **Confirmed — Map & Location Engine**: Powered by browser Live GPS (`navigator.geolocation`) and **Google Maps Platform** (`@vis.gl/react-google-maps` with modern advanced markers).
- **Confirmed — Distance Radius Filter**: Quick presets for **5 km**, **10 km**, **25 km**, **50 km**, and **All**.
- **Important Setup Gate**: When you approve this plan, I will first open the **Google Maps setup modal** so you can enable your Google Maps API key before any map code is written.

---

## 1. Overview & Core Concept

- **What It Does**: When a member taps the **Nearby** tab in Discover, Hitch requests their live GPS position (or falls back gracefully to a selectable Sri Lankan city anchor such as Colombo, Kandy, or Galle Fort if location access is declined). Hitch computes real-time distance to each profile using the Haversine formula, sorts candidates from closest to farthest, filters by the chosen radius preset, and lets members switch seamlessly between the **Card Deck** and an interactive **Live Area Map**.
- **Target Audience / Persona**: Marriage-minded singles in Sri Lanka and the diaspora who want to discover nearby, verified connections without revealing their exact home or workplace address.
- **Key Value**: Transforms the static **Nearby** tab into a genuinely live, privacy-respecting proximity experience with one-tap Google Maps exploration and graceful fallbacks on every device.

---

## 2. User Experience & Visual Design

### Key User Flows

1. **Zero-State & Permission Prompt**: Opening **Discover → Nearby** displays a calm liquid-glass **Live Location Bar** showing the active anchor (e.g., *Live GPS active · Colombo area* or *Location paused*) with a **Use Live GPS** button and a quick city fallback selector.
2. **Radius Filtering & Live Sorting**: Directly beneath the location bar sits the pill-style radius selector (**5 km · 10 km · 25 km · 50 km · All**). Switching presets immediately re-filters and sorts candidates by rounded distance (`~2 km away`, `~8 km away`). An honest empty state appears if no profiles fall inside the selected radius, with a one-tap **Expand to All** action.
3. **Card View ↔ Interactive Map View Toggle**: Members can stay in the familiar portrait discovery card view (now showing a rounded distance badge like `~3 km away · Colombo 07 area`) or toggle to **Map View** to browse soft approximate-area circles and privacy-preserving portrait markers on a live Google Map centered around them.
4. **Interactive Marker Selection**: Tapping a member marker on the map reveals a floating liquid-glass **Preview Sheet** at the bottom of the map with photo, name, age, rounded distance, harmony percentage, verification badge, and quick **Like** / **Message** buttons.
5. **Privacy Assurance**: Every nearby card and map sheet clearly displays a subtle *Approximate area shown* note. Your own GPS position is also shown as a calm blue/sage center ring representing your live search center.
6. **Super Admin Toggle (Optional Bonus Alignment)**: The existing **Super Admin Site Control Center** can also honor a clean **Enable Live Nearby Map** policy flag so you retain full operational control, consistent with your prior admin upgrade.

### Visual Identity & Theme

- **Aesthetic Direction**: Continues Hitch’s established *quiet-luxury liquid-glass* aesthetic—calm, translucent surfaces over warm alabaster and champagne gradients, with full light and dark theme parity.
- **Color Palette & Mood**: Uses existing theme tokens (`#F7F3EE` alabaster canvas, `#12100F` dark canvas, `#2F5240` deep sage active pills, `#CFE0D2` soft sage highlights, `#8E4B62` / `#F1DCE2` rose-dust Porondam accents, and `#D8B67E` champagne gold trust accents).
- **Typography & Hierarchy**: `Cormorant Garamond` display headings paired with `Inter` UI controls and `tabular-nums` for all distance labels (`~5 km`), counts, and radius chips.
- **Component Styling & Layout**: Translucent rounded glass cards, pill-shaped radius chips, explicit responsive map container height so the map never collapses, and unobtrusive floating preview card over the bottom edge of the map.

### Interactive Feedback & Motion

- Gentle pulsing state while fetching live GPS coordinates.
- Smooth animated zoom/pan recentering when changing the radius preset (**5 km → 50 km**) or switching city fallback anchors.
- Clear, non-blocking toast confirmations for GPS acquired, GPS denied (fallback activated), or radius updated.
- Distinct error banner / fallback card if GPS permission is denied or Google Maps cannot load in the browser.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Approximate Area Privacy Fuzzing**
  - *Chosen Approach*: Offset each member’s displayed map coordinates deterministically using a gentle privacy radius (approx. 0.8–1.8 km) and render a translucent circular area zone rather than an exact pin; round all distance readouts to whole kilometers (`< 2 km` or `~4 km away`).
  - *Why*: Protects member safety while keeping nearby sorting and map exploration genuinely useful and visually accurate.
  - *Alternatives Considered*: Exact street-level pins (rejected for personal safety and privacy).

- **Decision 2: Modern Google Maps Platform SDK**
  - *Chosen Approach*: Use `@vis.gl/react-google-maps` with `APIProvider`, `Map` (with required `mapId` and platform usage attribution ID), and `AdvancedMarkerElement` / custom HTML markers plus a translucent privacy radius circle overlay.
  - *Why*: Avoids deprecated legacy markers and `google-map-react` issues, stays compliant with current Google Maps Platform standards, and supports crisp custom liquid-glass preview markers.
  - *Alternatives Considered*: Legacy `google.maps.Marker` or client-side CORS-blocked REST calls (rejected because they fail on modern Google Cloud projects).

- **Decision 3: Live GPS with Graceful Manual City Fallback**
  - *Chosen Approach*: Attempt real browser `navigator.geolocation.getCurrentPosition` (and optional watch refresh on user tap), storing only rounded session state locally. If denied, unavailable, or timed out, seamlessly fall back to selectable Sri Lankan anchor cities (Colombo 07, Kandy, Galle Fort, Negombo, Jaffna) so testing and browsing never break.
  - *Why*: Users on desktop browsers, private windows, or preview iframes sometimes block geolocation permissions.

- **Decision 4: Honest Geographic Coordinates for Member Discovery**
  - *Chosen Approach*: Give each existing profile realistic regional anchor coordinates (Colombo 07, Kandy, Galle Fort, and additional nearby Colombo-area profiles such as Mount Lavinia, Nawala, and Rajagiriya so **5 km / 10 km / 25 km / 50 km** filters show meaningful live differences right away). Note clearly in the UI that sample profiles represent demo neighborhood anchors while *your* location uses real live GPS.
  - *Why*: Without a couple of closer Colombo-area profiles, users testing from Colombo would see too few results at 5 km and 10 km.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

### Architecture & Component Diagram

```text
┌────────────────────────────────────────────────────────────────────┐
│                        Browser & Platform                          │
│  Geolocation API (Live GPS)   │   Google Maps Platform JS SDK      │
└──────────────┬────────────────┴─────────────────┬──────────────────┘
               │                                  │
               ▼                                  ▼
┌────────────────────────────────────────────────────────────────────┐
│                     App State & Location Layer                     │
│  ┌──────────────────────┐   ┌───────────────────────────────────┐  │
│  │ Geo Utility Module   │   │ Persistent App Context            │  │
│  │ • Haversine distance │   │ • Active user anchor (lat/lng)    │  │
│  │ • Privacy fuzzing    │   │ • Location source (GPS / City)    │  │
│  │ • Rounded km format  │   │ • Radius preset (5|10|25|50|all)  │  │
│  └──────────┬───────────┘   └───────────────────┬───────────────┘  │
└─────────────┼───────────────────────────────────┼──────────────────┘
              │                                   │
              ▼                                   ▼
┌────────────────────────────────────────────────────────────────────┐
│                         Discover Page UI                           │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │ Live Location Control Bar  +  Radius Pills (5/10/25/50/All)  │  │
│  │ View Switcher:  [ Card Deck ]   [ Nearby Map ]               │  │
│  └───────────────┬───────────────────────────────┬──────────────┘  │
│                  │                               │                 │
│                  ▼                               ▼                 │
│  ┌──────────────────────────────┐ ┌─────────────────────────────┐  │
│  │ Sorted Discovery Card Deck   │ │ Interactive Nearby Map      │  │
│  │ • Rounded distance badge     │ │ • <APIProvider> + <Map>     │  │
│  │ • Approximate area label     │ │ • User search radius circle │  │
│  │ • Pass/Like/Bookmark/Chat    │ │ • Fuzzed area markers       │  │
│  └──────────────────────────────┘ │ • Floating preview sheet    │  │
│                                   └─────────────────────────────┘  │
└────────────────────────────────────────────────────────────────────┘
```

### Data Model & State

- **Member Coordinates**: Each member profile stores an approximate neighborhood anchor (`areaLat`, `areaLng`, `areaLabel`) alongside its existing profile fields—never a raw street address.
- **User Live Location State**: Tracks `coords` (`{ lat, lng } | null`), `source` (`'gps' | 'city' | 'idle'`), `label` (e.g., *Live GPS · Colombo area* or *Manual · Kandy*), `accuracyMeters`, `loading`, and `error`.
- **Nearby Filter State**: Tracks `radiusKm` (`5 | 10 | 25 | 50 | 'all'`) and `viewMode` (`'card' | 'map'`).

### Interactive Component & State Mapping

- **Live GPS Button** → Invokes `navigator.geolocation.getCurrentPosition`, validates coordinates, updates live anchor state, recomputes Haversine distances for every member, and re-sorts the candidate list. On permission denial or timeout, surfaces an inline calm notice and switches to the manual city anchor selector.
- **Radius Pill Row (`5 km · 10 km · 25 km · 50 km · All`)** → Filters the sorted member list to `distanceKm <= radiusKm` (or keeps all when `All` is selected), resets the active card index safely, and adjusts the Google Map zoom and translucent search-radius circle to match.
- **Card / Map Toggle** → Switches between the portrait swipe/prompt deck and the interactive Google Map canvas (explicitly sized height to prevent collapse).
- **Map Markers & Preview Sheet** → Clicking any privacy-fuzzed member marker highlights that marker and opens the floating liquid-glass member preview card with direct **Message** and **Like** actions wired into existing chat and reaction state.
- **Google Maps Compliance & Security** → Accesses the API key solely via `import.meta.env.VITE_GOOGLE_MAPS_API_KEY`, includes the required `mapId` for advanced markers and platform usage attribution ID, handles quota/load errors cleanly, and never calls legacy Google Maps services.

### Key Sequences & Integrations

1. After you approve this plan, I will run the **Google Maps setup** prompt so you can authorize/enable your Google Maps API key.
2. Once enabled, I will fetch the latest Google Maps Platform SDK guidance, install `@vis.gl/react-google-maps`, and implement the live GPS helper, nearby radius filtering, sorted Discover deck, and interactive approximate-area Google Map.
3. Finally, I will verify the build and TypeScript checks together and summarize the completed live-location experience (including the required Google Maps Platform disclosure appendix).
