import { SUPPORTED_LANGUAGES, type AppLanguage } from '../data/i18n';

let sharedAudioCtx: AudioContext | null = null;
let activeTimerId: number | null = null;
let activeHtmlAudio: HTMLAudioElement | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => undefined);
  }
  return sharedAudioCtx;
}

export function playSoftBell(variant: 'step' | 'complete' = 'step', muted = false): void {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const freqs = variant === 'complete' ? [528, 660, 792] : [432, 648];

    freqs.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + index * 0.08);

      gain.gain.setValueAtTime(0.0001, now + index * 0.08);
      gain.gain.exponentialRampToValueAtTime(
        variant === 'complete' ? 0.065 : 0.04,
        now + index * 0.08 + 0.04
      );
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        now + index * 0.08 + (variant === 'complete' ? 1.5 : 0.85)
      );

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + index * 0.08);
      osc.stop(now + index * 0.08 + (variant === 'complete' ? 1.6 : 0.95));
    });
  } catch {
    // Ignore audio context errors in restricted environments
  }
}

export function stopVoicePlayback(): void {
  if (activeTimerId !== null) {
    window.clearTimeout(activeTimerId);
    activeTimerId = null;
  }
  if (activeHtmlAudio) {
    try {
      activeHtmlAudio.pause();
      activeHtmlAudio.currentTime = 0;
    } catch {
      // Ignore cleanup errors
    }
    activeHtmlAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore synthesis cancel errors
    }
  }
}

export function playCustomRecording(
  dataUrl: string,
  options: { onStart?: () => void; onEnd?: () => void; onError?: () => void } = {}
): void {
  const { onStart, onEnd, onError } = options;
  stopVoicePlayback();

  try {
    const audio = new Audio(dataUrl);
    activeHtmlAudio = audio;
    let settled = false;

    const finish = (errored = false) => {
      if (settled) return;
      settled = true;
      activeHtmlAudio = null;
      if (errored) {
        onError?.();
      } else {
        onEnd?.();
      }
    };

    audio.onended = () => finish(false);
    audio.onerror = () => finish(true);

    onStart?.();
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => finish(true));
    }
  } catch {
    onError?.();
  }
}

export function speakAmmaMessage(
  text: string,
  language: AppLanguage,
  options: {
    muted?: boolean;
    customVoiceDataUrl?: string | null;
    preferCustomVoice?: boolean;
    bellVariant?: 'step' | 'complete';
    onStart?: () => void;
    onEnd?: () => void;
  } = {}
): void {
  const {
    muted = false,
    customVoiceDataUrl = null,
    preferCustomVoice = false,
    bellVariant = 'complete',
    onStart,
    onEnd,
  } = options;

  stopVoicePlayback();

  if (muted) {
    onEnd?.();
    return;
  }

  if (preferCustomVoice && customVoiceDataUrl) {
    playSoftBell(bellVariant, false);
    playCustomRecording(customVoiceDataUrl, {
      onStart,
      onEnd,
      onError: () => {
        // Fallback to synthesized voice if custom audio fails to decode
        speakSynthesizedOnly(text, language, onStart, onEnd);
      },
    });
    return;
  }

  playSoftBell(bellVariant, false);
  speakSynthesizedOnly(text, language, onStart, onEnd);
}

function speakSynthesizedOnly(
  text: string,
  language: AppLanguage,
  onStart?: () => void,
  onEnd?: () => void
): void {
  onStart?.();

  const langMeta = SUPPORTED_LANGUAGES.find((l) => l.id === language);
  const targetLang = langMeta?.speechLang ?? 'en-IN';
  const shortLang = targetLang.split('-')[0];

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      const voices = window.speechSynthesis.getVoices();
      const matchedVoice =
        voices.find((v) => v.lang.toLowerCase() === targetLang.toLowerCase()) ||
        voices.find((v) => v.lang.toLowerCase().startsWith(shortLang)) ||
        voices.find((v) => v.lang.toLowerCase() === 'en-in') ||
        voices.find((v) => v.lang.toLowerCase().startsWith('en'));

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = targetLang;
      if (matchedVoice) {
        utterance.voice = matchedVoice;
      }
      utterance.rate = 0.88;
      utterance.pitch = 1.02;

      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        if (activeTimerId !== null) {
          window.clearTimeout(activeTimerId);
          activeTimerId = null;
        }
        onEnd?.();
      };

      utterance.onend = finish;
      utterance.onerror = finish;
      window.speechSynthesis.speak(utterance);

      // Guard timeout if speechSynthesis does not fire onend in headless WebViews
      activeTimerId = window.setTimeout(finish, 4800);
      return;
    } catch {
      // Fallback below
    }
  }

  activeTimerId = window.setTimeout(() => {
    activeTimerId = null;
    onEnd?.();
  }, 3400);
}
