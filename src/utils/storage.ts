import type { AppLanguage } from '../data/i18n';
import type { RitualId } from '../data/rituals';

export interface PhotoCropState {
  zoom: number;
  relX: number;
  relY: number;
  rotationDeg: number;
}

export interface SavedPhoto {
  id: string;
  name: string;
  dataUrl: string;
  sourceDataUrl?: string;
  crop?: PhotoCropState;
  createdAt: number;
}

export interface SavedVoice {
  id: string;
  name: string;
  dataUrl: string;
  durationSec: number;
  createdAt: number;
}

export interface AppPersistedState {
  language: AppLanguage;
  onboardingCompleted: boolean;
  selectedRitualId: RitualId;
  completedCount: number;
  photos: SavedPhoto[];
  activePhotoId: string | null;
  voices: SavedVoice[];
  activeVoiceId: string | null;
}

const STORAGE_KEYS = {
  language: 'amma_dishti_language',
  onboarding: 'amma_dishti_onboarding_done',
  ritual: 'amma_dishti_selected_ritual',
  completedCount: 'amma_dishti_completed_count',
  photos: 'amma_dishti_saved_photos',
  activePhotoId: 'amma_dishti_active_photo_id',
  voices: 'amma_dishti_saved_voices',
  activeVoiceId: 'amma_dishti_active_voice_id',
} as const;

function safeGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(key: string, value: string): boolean {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function safeRemove(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage errors
  }
}

export function loadPersistedState(): AppPersistedState {
  const rawLang = safeGet(STORAGE_KEYS.language);
  const language: AppLanguage =
    rawLang === 'te' ||
    rawLang === 'en' ||
    rawLang === 'hi' ||
    rawLang === 'ta' ||
    rawLang === 'kn'
      ? rawLang
      : 'te';

  const onboardingCompleted = safeGet(STORAGE_KEYS.onboarding) === 'true';

  const rawRitual = safeGet(STORAGE_KEYS.ritual);
  const selectedRitualId: RitualId =
    rawRitual === 'coconut-camphor' ||
    rawRitual === 'rock-salt' ||
    rawRitual === 'chillies-salt' ||
    rawRitual === 'aarathi-water' ||
    rawRitual === 'lemon'
      ? rawRitual
      : 'coconut-camphor';

  const rawCount = safeGet(STORAGE_KEYS.completedCount);
  const completedCount = rawCount ? Math.max(0, Number.parseInt(rawCount, 10) || 0) : 0;

  let photos: SavedPhoto[] = [];
  try {
    const parsed = JSON.parse(safeGet(STORAGE_KEYS.photos) || '[]');
    if (Array.isArray(parsed)) {
      photos = parsed.filter(
        (item): item is SavedPhoto =>
          Boolean(item && typeof item.id === 'string' && typeof item.dataUrl === 'string')
      );
    }
  } catch {
    photos = [];
  }

  let activePhotoId = safeGet(STORAGE_KEYS.activePhotoId);
  if (activePhotoId && !photos.some((p) => p.id === activePhotoId)) {
    activePhotoId = photos[0]?.id ?? null;
  }

  let voices: SavedVoice[] = [];
  try {
    const parsed = JSON.parse(safeGet(STORAGE_KEYS.voices) || '[]');
    if (Array.isArray(parsed)) {
      voices = parsed.filter(
        (item): item is SavedVoice =>
          Boolean(item && typeof item.id === 'string' && typeof item.dataUrl === 'string')
      );
    }
  } catch {
    voices = [];
  }

  let activeVoiceId = safeGet(STORAGE_KEYS.activeVoiceId);
  if (activeVoiceId && !voices.some((v) => v.id === activeVoiceId)) {
    activeVoiceId = voices[0]?.id ?? null;
  }

  return {
    language,
    onboardingCompleted,
    selectedRitualId,
    completedCount,
    photos,
    activePhotoId,
    voices,
    activeVoiceId,
  };
}

export function persistLanguage(language: AppLanguage): void {
  safeSet(STORAGE_KEYS.language, language);
}

export function persistOnboardingCompleted(done: boolean): void {
  safeSet(STORAGE_KEYS.onboarding, done ? 'true' : 'false');
}

export function persistSelectedRitual(ritualId: RitualId): void {
  safeSet(STORAGE_KEYS.ritual, ritualId);
}

export function persistCompletedCount(count: number): void {
  safeSet(STORAGE_KEYS.completedCount, String(Math.max(0, count)));
}

export function persistPhotos(photos: SavedPhoto[], activePhotoId: string | null): boolean {
  let ok = safeSet(STORAGE_KEYS.photos, JSON.stringify(photos));
  if (!ok && photos.length > 0) {
    // Quota fallback: keep full sourceDataUrl on active/latest photo and trim older sources
    const compact = photos.map((p, idx) =>
      idx === 0 || p.id === activePhotoId
        ? p
        : { ...p, sourceDataUrl: undefined }
    );
    ok = safeSet(STORAGE_KEYS.photos, JSON.stringify(compact));
    if (!ok) {
      const minimal = photos.map((p) => ({ ...p, sourceDataUrl: undefined }));
      ok = safeSet(STORAGE_KEYS.photos, JSON.stringify(minimal));
    }
  }
  if (ok) {
    if (activePhotoId) {
      safeSet(STORAGE_KEYS.activePhotoId, activePhotoId);
    } else {
      safeRemove(STORAGE_KEYS.activePhotoId);
    }
  }
  return ok;
}

export function persistVoices(voices: SavedVoice[], activeVoiceId: string | null): boolean {
  const ok = safeSet(STORAGE_KEYS.voices, JSON.stringify(voices));
  if (ok) {
    if (activeVoiceId) {
      safeSet(STORAGE_KEYS.activeVoiceId, activeVoiceId);
    } else {
      safeRemove(STORAGE_KEYS.activeVoiceId);
    }
  }
  return ok;
}

export function clearAllPersistedData(): void {
  Object.values(STORAGE_KEYS).forEach((key) => safeRemove(key));
}
