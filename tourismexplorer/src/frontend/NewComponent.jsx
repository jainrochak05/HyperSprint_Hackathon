import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import L from 'leaflet';

/* ── Utilities ─────────────────────────────────────────────── */

const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return (R * c).toFixed(1);
};

const getWalkingTime = (distanceKm) => {
  const minutes = Math.round((parseFloat(distanceKm) / 5) * 60);
  if (minutes < 60) return `${minutes} min`;
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hrs}h ${mins}m` : `${hrs}h`;
};

/* ── Search-query cleanup ──────────────────────────────────────
   Strips trigger phrases wherever they appear in the query
   ("landmarks in Kyoto", "Kyoto landmarks", "sights near Kyoto")
   plus filler verbs, so what's left is just the place name. ──── */
const TRIGGER_WORDS = [
  'tourist attractions?',
  'things to do',
  'places to visit',
  'landmarks',
  'sights',
  'points of interest',
  'attractions',
  'tourism',
];
const TRIGGER_RE = new RegExp(`\\b(?:${TRIGGER_WORDS.join('|')})\\b`, 'gi');
const CONNECTOR_RE = /\b(?:in|near|around|to see in|to do in|of)\b/gi;
const FILLER_RE = /\b(?:show me|find|what to (?:see|do)|explore|discover)\b/gi;

const cleanQuery = (raw) =>
  raw
    .replace(FILLER_RE, ' ')
    .replace(TRIGGER_RE, ' ')
    .replace(CONNECTOR_RE, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/* ── English-name fallback ─────────────────────────────────────
   English Wikipedia has no article for a lot of small/rural POIs,
   so the enrichment step below would silently keep whatever name
   Geoapify returned — which for those places is often untranslated
   even with lang=en. If the name is non-Latin script and English
   Wikipedia came up empty, try the matching local-language
   Wikipedia and pull its English interwiki title (langlinks), if
   one exists. This does NOT cover places with no Wikipedia article
   in any language — there's no way to invent an English name for
   those without a dedicated transliteration library. ──────────── */
const isLatin = (str) => !str || /^[\x00-\x7F\u00C0-\u024F\s.,'’\-()&]*$/.test(str);

const detectLocalWiki = (str) => {
  if (/[\u3040-\u30ff]/.test(str)) return 'ja';        // hiragana/katakana present
  if (/[\u4e00-\u9fff]/.test(str)) return 'zh';         // CJK ideographs, no kana
  if (/[\uac00-\ud7af]/.test(str)) return 'ko';
  if (/[\u0400-\u04FF]/.test(str)) return 'ru';
  if (/[\u0600-\u06FF]/.test(str)) return 'ar';
  if (/[\u0900-\u097F]/.test(str)) return 'hi';
  return null;
};

const fetchEnglishViaLocalWiki = async (localName, wikiLang) => {
  try {
    const url = `https://${wikiLang}.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(localName)}&gsrlimit=1&prop=langlinks|pageimages|extracts&lllang=en&exintro&explaintext&exchars=200&piprop=thumbnail&pithumbsize=400&format=json&origin=*`;
    const res = await fetch(url);
    const data = await res.json();
    const pages = Object.values(data.query?.pages || {});
    if (!pages.length) return null;
    const p = pages[0];
    return {
      enName: p.langlinks?.[0]?.['*'] || null, // null if this article has no English version
      description: (p.extract || '').trim(),
      image: p.thumbnail?.source || null,
    };
  } catch {
    return null;
  }
};

/* Country the searched place resolved to (from searchData's geo, or
   Geoapify's geocode fallback) is a far more reliable signal for which
   Wikipedia to check than guessing from the script of the name — pure-
   kanji Japanese names (common for Kyoto shrines/landmarks, e.g. 今宮社
   跡) contain no hiragana/katakana, so script-sniffing alone misclassified
   them as Chinese and queried zh.wikipedia.org, which had nothing. */
const COUNTRY_WIKI_LANG = {
  JP: 'ja', CN: 'zh', TW: 'zh', HK: 'zh', MO: 'zh',
  KR: 'ko', RU: 'ru',
  SA: 'ar', AE: 'ar', EG: 'ar', QA: 'ar', KW: 'ar', IQ: 'ar', MA: 'ar', JO: 'ar', LB: 'ar',
  IN: 'hi', TH: 'th', VN: 'vi', IL: 'he', GR: 'el', IR: 'fa',
};

/* ── Category Config ───────────────────────────────────────── */

export const CATEGORY_MAP = {
  'tourism.sights':               { label: 'Sight',     bg: '#e0e7ff', text: '#3730a3', border: '#c7d2fe', icon: '📍' },
  'tourism.attraction.viewpoint': { label: 'Viewpoint', bg: '#d1fae5', text: '#065f46', border: '#a7f3d0', icon: '🌄' },
  'entertainment.museum':         { label: 'Museum',    bg: '#fef3c7', text: '#92400e', border: '#fde68a', icon: '🏛' },
  'building.historic':            { label: 'Landmark',  bg: '#ffe4e6', text: '#9f1239', border: '#fecdd3', icon: '🏰' },
};

/* Most-specific-first. A place from Geoapify often carries several
   categories at once (e.g. both 'building.historic' and the generic
   catch-all 'tourism.sights'); we want the specific one to win so the
   Landmark/Museum/Viewpoint filters actually have something to show,
   instead of everything defaulting to "Sight". */
const CATEGORY_PRIORITY = [
  'building.historic',
  'entertainment.museum',
  'tourism.attraction.viewpoint',
  'tourism.sights',
];

/* ── Query → category intent ────────────────────────────────────
   Per spec: "Understand the requested category from the user's
   query and map it to the appropriate categories value." Previously
   this was never implemented — every query, regardless of wording,
   requested all four categories from Geoapify. That meant a query
   like "landmarks in Rome" got the same API call as "things to do
   in Rome", and genuine landmarks could get crowded out of the
   top-20-by-proximity results by generic sights.
   Checks searchData.keyword first (supplied by the host's NER step
   — the most reliable source), then falls back to the raw query
   text. Generic triggers ("things to do", "points of interest",
   "places to visit", "tourist attractions") intentionally return
   every category, since they carry no specific category intent. ── */
const KEYWORD_CATEGORY_MAP = {
  landmark: ['building.historic'],
  landmarks: ['building.historic'],
  historic: ['building.historic'],
  museum: ['entertainment.museum'],
  museums: ['entertainment.museum'],
  viewpoint: ['tourism.attraction.viewpoint'],
  viewpoints: ['tourism.attraction.viewpoint'],
  sight: ['tourism.sights'],
  sights: ['tourism.sights'],
};

const resolveRequestedCategories = (searchData, queryText) => {
  const words = [];
  if (Array.isArray(searchData?.keyword)) {
    searchData.keyword.forEach((k) => k?.word && words.push(String(k.word).toLowerCase()));
  }
  if (queryText) words.push(String(queryText).toLowerCase());

  for (const w of words) {
    for (const [kw, cats] of Object.entries(KEYWORD_CATEGORY_MAP)) {
      if (new RegExp(`\\b${kw}\\b`).test(w)) return cats;
    }
  }
  return Object.keys(CATEGORY_MAP); // generic intent — no specific category requested
};

/* ── Popup CSS (injected once) ─────────────────────────────── */

const POPUP_CSS = `
  .rich-popup .leaflet-popup-content-wrapper {
    border-radius: 14px !important;
    padding: 0 !important;
    overflow: hidden;
    box-shadow: 0 16px 48px rgba(0,0,0,0.2) !important;
    border: none !important;
  }
  .rich-popup .leaflet-popup-content {
    margin: 0 !important;
    width: auto !important;
    line-height: 1.4;
  }
  .rich-popup .leaflet-popup-close-button {
    top: 6px !important;
    right: 6px !important;
    z-index: 10;
    background: rgba(0,0,0,0.45);
    color: #fff !important;
    border: none;
    border-radius: 50%;
    width: 22px !important;
    height: 22px !important;
    font-size: 13px !important;
    line-height: 22px !important;
    text-align: center;
    padding: 0 !important;
    backdrop-filter: blur(4px);
  }
  .rich-popup .leaflet-popup-close-button:hover {
    background: rgba(0,0,0,0.7);
  }
  .rich-popup .leaflet-popup-tip {
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  }
`;

const SPINNER_CSS = `@keyframes hd-spin { to { transform: rotate(360deg) } }`;

/* ════════════════════════════════════════════════════════════ */
/* ── Component ─────────────────────────────────────────────── */
/* ════════════════════════════════════════════════════════════ */

export default function NewComponent({ searchData, manualCity = 'Kyoto', apiKey }) {
  const [currentLocation, setCurrentLocation] = useState(null);
  const [places, setPlaces]                   = useState([]);
  const [enriched, setEnriched]               = useState({}); // real names, images & descriptions, keyed by place id
  const [loading, setLoading]                 = useState(false);
  const [initializing, setInitializing]       = useState(true);
  const [error, setError]                     = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [activePlaceId, setActivePlaceId]     = useState(null);
  const [locating, setLocating]               = useState(false);
  const [userGps, setUserGps]                 = useState(null); // distance reference only — never changes the searched city
  const [useGpsForDistance, setUseGpsForDistance] = useState(false);

  const mapContainerRef   = useRef(null);
  const mapInstanceRef    = useRef(null);
  const markersRef        = useRef({});
  const styleInjectedRef  = useRef(false);
  const wikiAttemptedRef  = useRef(new Set()); // place ids already queried against Wikipedia
  const placesFetchIdRef  = useRef(0);         // guards against stale/out-of-order place fetches

  const effectiveApiKey =
    apiKey || import.meta.env.VITE_GEOAPIFY_API_KEY || '6d5d33cef710499ebf735793ac328c53';

  /* ── Signal readiness to the host harness as early as possible.
     NOTE: the exact contract (postMessage vs a callback prop) isn't
     specified in the docs excerpt I was given — this covers both
     common patterns. If the platform expects something else, swap
     this block for whatever their SDK actually requires. ────────── */
  useEffect(() => {
    try {
      window.parent?.postMessage({ type: 'componentLoaded' }, '*');
    } catch (e) {
      /* no-op if not embedded in an iframe */
    }
  }, []);

  /* ── One-time style injection ─────────────────────────────── */
  useEffect(() => {
    if (styleInjectedRef.current) return;

    if (!document.getElementById('leaflet-css')) {
      const link = document.createElement('link');
      link.id = 'leaflet-css';
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }

    const s1 = document.createElement('style');
    s1.textContent = POPUP_CSS;
    document.head.appendChild(s1);

    const s2 = document.createElement('style');
    s2.textContent = SPINNER_CSS;
    document.head.appendChild(s2);

    delete L.Icon.Default.prototype._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
      iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
      shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    });

    styleInjectedRef.current = true;
  }, []);

  /* ── Use My Location — distance reference only.
     This does NOT change the searched city; it only gives us a point
     to measure "distance from you" against for every card/popup. ── */
  const handleUseMyLocation = () => {
    if (!navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false);
        setUserGps({ lat: pos.coords.latitude, lon: pos.coords.longitude });
        setUseGpsForDistance(true);
      },
      () => {
        setLocating(false);
        alert('Unable to retrieve your location.');
      },
      { enableHighAccuracy: false, timeout: 8000 }
    );
  };

  /* ── Parse searchData ─────────────────────────────────────────
     The resolved city entity lives at searchData.entities[0], NOT
     at the top level of searchData. Geoapify's own field name for
     longitude on this payload is `long`, not `lon`/`lng`. Both of
     those were wrong before, which meant this branch never fired
     and every query silently fell through to the geocode-fetch
     fallback (and from there, to the hardcoded Kyoto default). ─── */
  useEffect(() => {
    let cancelled = false;
    setInitializing(true);
    setPlaces([]);
    setEnriched({});
    setActivePlaceId(null);
    setError(null);
    wikiAttemptedRef.current = new Set();

    const entity     = searchData?.entities?.[0];
    const geo         = entity?.entityInfo?.geo || searchData?.entityInfo?.geo || searchData?.geo;
    const entityName  = geo?.city || entity?.word || searchData?.entityInfo?.name;
    const queryText   = searchData?.query || searchData?.rawQuery || searchData?.userQuery || searchData?.searchText || '';

    // Every query fetches the same complete set of categories from
    // Geoapify — "landmarks", "points of interest", "things to do" all
    // get the identical full result. The query wording only decides
    // which filter pill is pre-selected as the default view over that
    // same complete, already-fetched list.
    const requestedCategories = resolveRequestedCategories(searchData, queryText);
    setSelectedCategory(requestedCategories.length === 1 ? requestedCategories[0] : 'ALL');

    const apply = (lat, lon, name, countryCode) => {
      if (cancelled) return;
      setCurrentLocation({ lat, lon, cityName: name, countryCode });
      setInitializing(false);
    };

    /* A) Coordinates provided directly by NER resolution */
    const lon = geo?.long ?? geo?.lon ?? geo?.lng;
    if (geo?.lat && lon) {
      const rawName = entityName || manualCity;
      const cleanedName = cleanQuery(rawName) || rawName;
      const countryCode = geo?.countryCode || geo?.country_code;
      apply(
        parseFloat(geo.lat),
        parseFloat(lon),
        cleanedName.replace(/\b\w/g, (c) => c.toUpperCase()),
        countryCode
      );
      return () => { cancelled = true; };
    }

    /* B) Geocode the query string (fallback when NER didn't resolve) */
    const target = entityName || queryText;
    if (target && effectiveApiKey) {
      const clean = cleanQuery(target);

      if (!clean) {
        apply(35.0116, 135.7681, manualCity, 'JP');
        return () => { cancelled = true; };
      }

      fetch(`https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(clean)}&limit=1&apiKey=${effectiveApiKey}&lang=en`)
        .then((r) => r.json())
        .then((data) => {
          if (cancelled) return;
          if (data.features?.length > 0) {
            const p = data.features[0].properties;
            apply(
              data.features[0].geometry.coordinates[1],
              data.features[0].geometry.coordinates[0],
              (p.city || p.name || clean).replace(/\b\w/g, (c) => c.toUpperCase()),
              p.country_code ? p.country_code.toUpperCase() : undefined
            );
          } else {
            apply(35.0116, 135.7681, manualCity, 'JP');
          }
        })
        .catch(() => {
          if (!cancelled) apply(35.0116, 135.7681, manualCity, 'JP');
        });
    } else {
      apply(35.0116, 135.7681, manualCity, 'JP');
    }

    return () => { cancelled = true; };
  }, [searchData, manualCity, effectiveApiKey]);

  /* ── Fetch places from Geoapify (Strict English) ────────── */
  useEffect(() => {
    if (!currentLocation) return;
    const fetchId = ++placesFetchIdRef.current;

    const parse = (data) =>
      (data.features || [])
        .map((f) => {
          const p = f.properties;
          const [lon, lat] = f.geometry.coordinates;
          const cat = CATEGORY_PRIORITY.find((c) => p.categories?.includes(c)) || 'tourism.sights';
          return {
            id: p.place_id || `${lat}-${lon}`,
            name: p.name || p.street || 'Unnamed',
            address: p.formatted || `${p.city || ''}, ${p.country || ''}`,
            category: cat,
            lat,
            lon,
            // distance from the searched city center — used only to pick/sort
            // the nearest 20 results, NOT necessarily what's displayed
            searchDistanceKm: calculateDistance(currentLocation.lat, currentLocation.lon, lat, lon),
          };
        })
        .filter((p) => p.name !== 'Unnamed')
        .sort((a, b) => parseFloat(a.searchDistanceKm) - parseFloat(b.searchDistanceKm));

    const fetchCategories = async (cats) => {
      const url = `https://api.geoapify.com/v2/places?categories=${cats.join(',')}&filter=circle:${currentLocation.lon},${currentLocation.lat},5000&limit=20&apiKey=${effectiveApiKey}&lang=en`;
      const res = await fetch(url);
      const data = await res.json();
      return parse(data);
    };

    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        // Always fetch the full category set — every query gets the same
        // complete result regardless of wording ("landmarks", "points of
        // interest", "things to do", ...). The filter pills work client-
        // side over this one fetch, so switching pills is instant and
        // never comes back empty just because a category-specific query
        // happened to be narrow.
        const results = await fetchCategories(Object.keys(CATEGORY_MAP));

        if (fetchId !== placesFetchIdRef.current) return; // a newer location was requested; drop this result
        setPlaces(results);
      } catch (err) {
        if (fetchId === placesFetchIdRef.current) setError(err.message || 'Unable to retrieve sights.');
      } finally {
        if (fetchId === placesFetchIdRef.current) setLoading(false);
      }
    };

    load();
  }, [currentLocation, effectiveApiKey]);

  /* ── Fetch Real Photos & Descriptions (Wikipedia, per place) ──
     Queries each place BY NAME instead of matching against a
     generic "nearby pages" dump — much higher hit rate.
     `wikiAttemptedRef` prevents re-querying the same place. ───── */
  useEffect(() => {
    if (!places.length || !currentLocation) return;

    const needsFetch = places.filter((p) => !wikiAttemptedRef.current.has(p.id));
    if (!needsFetch.length) return;
    needsFetch.forEach((p) => wikiAttemptedRef.current.add(p.id));

    let dead = false;
    const cityName = currentLocation.cityName || '';
    // Country-based wiki language is far more reliable than sniffing the
    // script of the name (see COUNTRY_WIKI_LANG comment above).
    const countryWikiLang = COUNTRY_WIKI_LANG[currentLocation.countryCode?.toUpperCase()] || null;

    const fetchOne = async (place) => {
      let enName = null, description = '', image = null, wikiUrl = null;

      try {
        const term = `${place.name} ${cityName}`.trim();
        const url = `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(term)}&gsrlimit=1&prop=extracts|pageimages|info&exintro&explaintext&exchars=200&piprop=thumbnail&pithumbsize=400&inprop=url&format=json&origin=*`;
        const res = await fetch(url);
        const data = await res.json();
        const pages = Object.values(data.query?.pages || {});
        if (pages.length) {
          const p = pages[0];
          enName = p.title || null;
          description = (p.extract || '').trim();
          image = p.thumbnail?.source || null;
          wikiUrl = p.fullurl || null;
        }
      } catch {
        /* fall through to local-wiki attempt below */
      }

      // English Wikipedia had nothing usable — try the local-language
      // wiki (by resolved country, falling back to script detection only
      // if the country is unknown) and pull its English interwiki title.
      if ((!enName || !isLatin(enName)) && !isLatin(place.name)) {
        const wikiLang = countryWikiLang || detectLocalWiki(place.name);
        if (wikiLang) {
          const fallback = await fetchEnglishViaLocalWiki(place.name, wikiLang);
          if (fallback) {
            enName = fallback.enName || enName;
            description = description || fallback.description;
            image = image || fallback.image;
          }
        }
      }

      if (!enName && !description && !image && !wikiUrl) return null;
      return { id: place.id, enName, description, image, wikiUrl };
    };

    (async () => {
      const results = await Promise.all(needsFetch.map(fetchOne));
      if (dead) return;
      setEnriched((prev) => {
        const next = { ...prev };
        results.forEach((r) => {
          if (r) next[r.id] = r;
        });
        return next;
      });
    })();

    return () => { dead = true; };
  }, [places, currentLocation]);

  /* ── Filtered list ───────────────────────────────────────── */
  const filteredPlaces = useMemo(() => {
    if (selectedCategory === 'ALL') return places;
    return places.filter((p) => p.category === selectedCategory);
  }, [places, selectedCategory]);

  /* ── Distance shown to the user: from GPS if enabled, otherwise
     from the searched city's center. Never affects which places
     were fetched — only the number/label displayed. ───────────── */
  const distanceReference = useGpsForDistance && userGps ? userGps : currentLocation;
  const getDisplayDistanceKm = useCallback(
    (place) => {
      if (!distanceReference) return place.searchDistanceKm;
      return calculateDistance(distanceReference.lat, distanceReference.lon, place.lat, place.lon);
    },
    [distanceReference]
  );

  /* ── Build rich popup HTML ───────────────────────────────── */
  const buildPopupHtml = useCallback(
    (place) => {
      const cat  = CATEGORY_MAP[place.category] || CATEGORY_MAP['tourism.sights'];
      const e = enriched[place.id] || {};
      const distKm = getDisplayDistanceKm(place);
      const walk = getWalkingTime(distKm);
      const displayName = e.enName || place.name;
      const img = e.image || '';
      const desc = e.description || '';
      const distLabel = useGpsForDistance && userGps ? 'from you' : `from ${currentLocation?.cityName || 'center'}`;

      return `
        <div style="width:310px;font-family:system-ui,-apple-system,sans-serif;">
          <div style="width:100%;height:150px;background:linear-gradient(135deg,#6366f1 0%,#a78bfa 100%);overflow:hidden;border-radius:14px 14px 0 0;position:relative;">
            ${img ? `<img src="${img}" alt="" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="this.style.display='none'" />` : ''}
            <div style="position:absolute;bottom:0;left:0;right:0;height:50px;background:linear-gradient(transparent,rgba(0,0,0,0.35));pointer-events:none;"></div>
          </div>
          <div style="padding:14px 16px 16px;">
            <p style="margin:0 0 8px;font-size:16px;font-weight:700;color:#111827;line-height:1.35;">${displayName}</p>
            <span style="display:inline-block;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.6px;padding:3px 8px;border-radius:5px;background:${cat.bg};color:${cat.text};border:1px solid ${cat.border};margin-bottom:10px;">${cat.label}</span>
            <p style="margin:0 0 12px;font-size:12px;color:#6b7280;line-height:1.45;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${place.address}</p>
            ${desc ? `<p style="margin:0 0 12px;font-size:12px;color:#4b5563;line-height:1.5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${desc} ${e.wikiUrl ? `<a href="${e.wikiUrl}" target="_blank" rel="noopener" style="color:#6366f1;font-weight:600;text-decoration:none;">Read more →</a>` : ''}</p>` : ''}
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <span style="display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:600;padding:5px 10px;border-radius:14px;background:#eef2ff;color:#4338ca;">🚶 ${walk} walk</span>
              <span style="display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:600;padding:5px 10px;border-radius:14px;background:#f0fdf4;color:#166534;">📍 ${distKm} km ${distLabel}</span>
            </div>
          </div>
        </div>`;
    },
    [enriched, getDisplayDistanceKm, useGpsForDistance, userGps, currentLocation]
  );

  // Always-current ref so markers can read fresh popup content lazily
  // without needing to be torn down and rebuilt every time enriched/routing changes.
  const buildPopupHtmlRef = useRef(buildPopupHtml);
  useEffect(() => { buildPopupHtmlRef.current = buildPopupHtml; }, [buildPopupHtml]);

  /* ── Map init (runs once) ────────────────────────────────────
     The map container div is now ALWAYS mounted (see render below),
     so this ref never goes stale/detached the way it did before. ── */
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;
    mapInstanceRef.current = L.map(mapContainerRef.current, { zoomControl: false }).setView([35.0116, 135.7681], 13);
    L.control.zoom({ position: 'bottomright' }).addTo(mapInstanceRef.current);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      maxZoom: 19,
    }).addTo(mapInstanceRef.current);
    setTimeout(() => mapInstanceRef.current?.invalidateSize(), 200);
  }, []);

  /* ── Recenter + rebuild markers when location/filter changes ──
     No longer depends on activePlaceId/buildPopupHtml, so clicking
     a card or waiting on enrichment data no longer tears down and
     rebuilds every marker on the map. ─────────────────────────── */
  useEffect(() => {
    if (!mapInstanceRef.current || !currentLocation) return;
    mapInstanceRef.current.setView([currentLocation.lat, currentLocation.lon], 13);
    setTimeout(() => mapInstanceRef.current?.invalidateSize(), 200);

    Object.values(markersRef.current).forEach((m) => m.remove());
    markersRef.current = {};

    filteredPlaces.forEach((place) => {
      const marker = L.marker([place.lat, place.lon])
        .addTo(mapInstanceRef.current)
        .bindPopup(() => buildPopupHtmlRef.current(place), {
          className: 'rich-popup',
          maxWidth: 340,
          minWidth: 310,
          closeButton: true,
          autoPan: true,
          autoPanPaddingTopLeft: [16, 90],
        });

      marker.on('click', () => setActivePlaceId(place.id));
      markersRef.current[place.id] = marker;
    });
  }, [currentLocation, filteredPlaces]);

  /* ── Keep an already-open popup's content live as enrichment streams in ── */
  useEffect(() => {
    const marker = markersRef.current[activePlaceId];
    const place = places.find((p) => p.id === activePlaceId);
    if (marker && place && marker.isPopupOpen()) {
      marker.setPopupContent(buildPopupHtml(place));
    }
  }, [enriched, activePlaceId, places, buildPopupHtml]);

  /* ── Card click → pan & open popup ───────────────────────── */
  const handleCardClick = (place) => {
    setActivePlaceId(place.id);
    if (mapInstanceRef.current) {
      mapInstanceRef.current.panTo([place.lat, place.lon], { animate: true, duration: 0.4 });
      setTimeout(() => markersRef.current[place.id]?.openPopup(), 350);
    }
  };

  /* ── Main render ─────────────────────────────────────────────
     The map container div is always in the tree now — loading is
     shown as an overlay/spinner, never by unmounting the map. ──── */
  return (
    <div style={{ fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', padding: '20px', backgroundColor: '#ffffff', borderRadius: '16px', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)', border: '1px solid #f3f4f6', maxWidth: '1200px', margin: '0 auto' }}>

      {/* ── Header row ─────────────────────────────────────── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontSize: '22px', fontWeight: 700, margin: 0, color: '#111827' }}>
            {initializing || !currentLocation ? 'Finding your destination…' : `Exploring ${currentLocation.cityName}`}
          </h2>
          <p style={{ fontSize: '13px', color: '#6b7280', margin: '4px 0 0' }}>
            {initializing || !currentLocation ? '\u00A0' : `${places.length} attraction${places.length !== 1 ? 's' : ''} within 5 km`}
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {useGpsForDistance && userGps && (
            <button
              onClick={() => setUseGpsForDistance(false)}
              style={{
                padding: '8px 14px', fontSize: '12px', fontWeight: 600, borderRadius: '8px',
                border: '1px solid #e5e7eb', backgroundColor: '#fff', color: '#6b7280', cursor: 'pointer',
              }}
            >
              Distances from center
            </button>
          )}
          <button
            onClick={handleUseMyLocation}
            disabled={locating}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '6px',
              padding: '8px 16px', fontSize: '12px', fontWeight: 600, borderRadius: '8px',
              border: useGpsForDistance && userGps ? '1.5px solid #6366f1' : '1px solid #e5e7eb',
              backgroundColor: useGpsForDistance && userGps ? '#eef2ff' : '#fff',
              color: useGpsForDistance && userGps ? '#4338ca' : '#374151',
              cursor: locating ? 'default' : 'pointer', opacity: locating ? 0.6 : 1
            }}
          >
            {locating ? 'Locating…' : '📍 Distances from my location'}
          </button>
        </div>
      </div>

      {/* ── Category pills ─────────────────────────────────── */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
        {[
          { key: 'ALL', label: 'All Sights', bc: '#374151' },
          ...Object.entries(CATEGORY_MAP).map(([k, v]) => ({ key: k, label: v.label, bc: '#e5e7eb' })),
        ].map(({ key, label, bc }) => (
          <button
            key={key}
            onClick={() => setSelectedCategory(key)}
            style={{
              padding: '6px 14px', fontSize: '12px', fontWeight: 600, borderRadius: '20px',
              border: `1px solid ${bc}`,
              backgroundColor: selectedCategory === key ? '#111827' : '#fff',
              color: selectedCategory === key ? '#fff' : '#4b5563',
              cursor: 'pointer', transition: 'all .12s',
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* ── Grid: cards + map (map div always mounted) ──────── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px', minHeight: '500px', position: 'relative' }}>

        {/* Left — scrollable cards */}
        <div style={{ maxHeight: '540px', overflowY: 'auto', paddingRight: '4px' }}>
          {(initializing || !currentLocation || loading) && (
            <div style={{ textAlign: 'center', padding: '50px 0' }}>
              <div style={{ width: 28, height: 28, margin: '0 auto 12px', border: '3px solid #e5e7eb', borderTopColor: '#6366f1', borderRadius: '50%', animation: 'hd-spin .7s linear infinite' }}/>
              <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>
                {initializing || !currentLocation ? 'Locating destination…' : 'Loading attractions…'}
              </p>
            </div>
          )}

          {error && (
            <div style={{ padding: '12px', backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', color: '#991b1b', fontSize: '13px' }}>
              {error}
            </div>
          )}

          {!initializing && currentLocation && !loading && !error && filteredPlaces.length === 0 && (
            <p style={{ fontSize: '13px', color: '#6b7280', textAlign: 'center', marginTop: '40px' }}>
              No sights found for this category.
            </p>
          )}

          {!initializing && currentLocation && !loading && !error && filteredPlaces.map((place) => {
            const cat = CATEGORY_MAP[place.category] || CATEGORY_MAP['tourism.sights'];
            const e = enriched[place.id] || {};
            const active = activePlaceId === place.id;
            const displayName = e.enName || place.name;
            const distKm = getDisplayDistanceKm(place);
            return (
              <div
                key={place.id}
                onClick={() => handleCardClick(place)}
                style={{
                  display: 'flex', gap: '12px', padding: '14px', borderRadius: '10px',
                  border: active ? '2px solid #6366f1' : '1px solid #e5e7eb',
                  backgroundColor: active ? '#f5f3ff' : '#fff',
                  marginBottom: '10px', cursor: 'pointer', transition: 'all .15s',
                }}
              >
                <div style={{
                  width: '52px', height: '52px', borderRadius: '8px', flexShrink: 0, overflow: 'hidden',
                  background: e.image ? `url('${e.image}') center/cover no-repeat` : cat.bg,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', color: cat.text
                }}>
                  {!e.image && cat.icon}
                </div>

                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                    <h3 style={{ fontSize: '15px', fontWeight: 700, margin: 0, color: '#111827', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {displayName}
                    </h3>
                    <span style={{ fontSize: '11px', fontWeight: 700, backgroundColor: '#f3f4f6', padding: '2px 8px', borderRadius: '12px', color: '#374151', whiteSpace: 'nowrap' }}>
                      {distKm} km
                    </span>
                  </div>

                  <div style={{ marginTop: '6px' }}>
                    <span style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.5px', padding: '2px 6px', borderRadius: '4px', backgroundColor: cat.bg, color: cat.text, border: `1px solid ${cat.border}` }}>
                      {cat.label}
                    </span>
                  </div>

                  {e.description ? (
                    <p style={{ fontSize: '12px', color: '#6b7280', margin: '8px 0 0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {e.description}
                    </p>
                  ) : (
                    <p style={{ fontSize: '12px', color: '#6b7280', margin: '8px 0 0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {place.address}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right — map (always mounted, never conditionally unmounted) */}
        <div style={{ height: '540px', width: '100%', borderRadius: '12px', overflow: 'hidden', border: '1px solid #e5e7eb', position: 'relative' }}>
          <div ref={mapContainerRef} style={{ width: '100%', height: '100%' }} />
        </div>
      </div>
    </div>
  );
}
