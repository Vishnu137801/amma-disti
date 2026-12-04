import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { APP_STRINGS, type AppLanguage } from '../data/i18n';
import { playCustomRecording, stopVoicePlayback } from '../utils/audio';
import type { SavedVoice } from '../utils/storage';

interface VoiceSetupScreenProps {
  language: AppLanguage;
  savedVoices: SavedVoice[];
  activeVoiceId: string | null;
  onBack: () => void;
  onSaveVoice: (voice: SavedVoice) => void;
  onSelectVoice: (voiceId: string | null) => void;
  onDeleteVoice: (voiceId: string) => void;
  onNext: () => void;
}

export function VoiceSetupScreen({
  language,
  savedVoices,
  activeVoiceId,
  onBack,
  onSaveVoice,
  onSelectVoice,
  onDeleteVoice,
  onNext,
}: VoiceSetupScreenProps) {
  const s = APP_STRINGS;
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<number | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const [isRecording, setIsRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      stopVoicePlayback();
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
      if (recorderRef.current && recorderRef.current.state !== 'inactive') {
        try {
          recorderRef.current.stop();
        } catch {
          // Ignore cleanup errors
        }
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  const startRecording = async () => {
    setErrorMsg(null);
    stopVoicePlayback();
    setPlayingId(null);

    if (
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia ||
      typeof MediaRecorder === 'undefined'
    ) {
      setErrorMsg(s.micDeniedNotice[language]);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      chunksRef.current = [];
      const recorder = new MediaRecorder(stream);
      recorderRef.current = recorder;

      let recordedSeconds = 0;
      setSeconds(0);

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          chunksRef.current.push(ev.data);
        }
      };

      recorder.onstop = () => {
        if (timerRef.current !== null) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
        stream.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
        setIsRecording(false);

        const blob = new Blob(chunksRef.current, {
          type: recorder.mimeType || 'audio/webm',
        });
        if (blob.size === 0) return;

        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === 'string') {
            const newVoice: SavedVoice = {
              id: `voice_${Date.now()}`,
              name: `Amma Voice ${savedVoices.length + 1}`,
              dataUrl: reader.result,
              durationSec: Math.max(1, recordedSeconds),
              createdAt: Date.now(),
            };
            onSaveVoice(newVoice);
          }
        };
        reader.readAsDataURL(blob);
      };

      recorder.start();
      setIsRecording(true);
      timerRef.current = window.setInterval(() => {
        recordedSeconds += 1;
        setSeconds(recordedSeconds);
        if (recordedSeconds >= 30) {
          stopRecording();
        }
      }, 1000);
    } catch {
      setErrorMsg(s.micDeniedNotice[language]);
    }
  };

  const stopRecording = () => {
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      try {
        recorderRef.current.stop();
      } catch {
        setIsRecording(false);
      }
    } else {
      setIsRecording(false);
    }
  };

  const handleUploadAudio = (event: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg(null);
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('audio/')) {
      setErrorMsg('Please select a valid audio file.');
      return;
    }

    if (file.size > 2_500_000) {
      setErrorMsg('Please choose an audio clip under 2.5 MB for offline phone storage.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const cleanName = file.name.replace(/\.[^.]+$/, '') || 'Amma Blessing';
        onSaveVoice({
          id: `voice_${Date.now()}`,
          name: cleanName,
          dataUrl: reader.result,
          durationSec: 0,
          createdAt: Date.now(),
        });
      }
    };
    reader.onerror = () => {
      setErrorMsg('Could not read the selected audio file.');
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const handleTogglePlay = (voice: SavedVoice) => {
    if (playingId === voice.id) {
      stopVoicePlayback();
      setPlayingId(null);
      return;
    }
    playCustomRecording(voice.dataUrl, {
      onStart: () => setPlayingId(voice.id),
      onEnd: () => setPlayingId(null),
      onError: () => {
        setPlayingId(null);
        setErrorMsg('Could not play this recording on the current device.');
      },
    });
  };

  return (
    <div className="min-h-dvh w-full bg-surface text-on-surface flex flex-col items-center justify-center lg:py-8 lg:px-4">
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        aria-label="Add Amma's Voice"
        className="min-h-dvh lg:min-h-[700px] w-full max-w-md lg:max-w-lg mx-auto bg-surface lg:bg-surface-container-low lg:rounded-3xl lg:border lg:border-outline lg:shadow-sm flex flex-col justify-between px-4 sm:px-5 pt-4 pb-6"
      >
        <header className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              stopRecording();
              stopVoicePlayback();
              onBack();
            }}
            aria-label={s.back[language]}
            className="inline-flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-surface-container border border-outline text-primary-deep hover:bg-surface-container-high transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_back
            </span>
          </button>

          <span className="font-label text-[12px] font-bold text-on-surface-variant truncate">
            {s.voiceTitle[language]}
          </span>

          <button
            type="button"
            onClick={() => {
              stopRecording();
              stopVoicePlayback();
              onNext();
            }}
            className="min-h-[40px] px-3 py-1.5 rounded-full font-label text-[12px] font-bold text-primary hover:bg-surface-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {s.skipForNow[language]}
          </button>
        </header>

        <div className="flex-1 flex flex-col justify-center gap-4 py-4">
          <div className="text-center flex flex-col gap-1">
            <h1 className="font-display text-[24px] leading-[32px] font-semibold text-primary-deep text-balance">
              {s.voiceTitle[language]}
            </h1>
            <p className="font-body text-[13px] leading-[19px] text-on-surface-variant">
              {s.voiceSubtitle[language]}
            </p>
          </div>

          {/* Record & Upload Controls */}
          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*"
            onChange={handleUploadAudio}
            className="hidden"
            aria-label={s.uploadAudio[language]}
          />

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={isRecording ? stopRecording : startRecording}
              className={`min-h-[50px] px-3 py-2.5 rounded-2xl border font-label text-[13px] font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                isRecording
                  ? 'bg-error text-on-error border-error'
                  : 'bg-surface-container border-outline text-primary-deep hover:bg-surface-container-high'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                {isRecording ? 'stop' : 'mic'}
              </span>
              <span className="truncate">
                {isRecording ? `${s.stopRecording[language]} (${seconds}s)` : s.recordVoice[language]}
              </span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isRecording}
              className="min-h-[50px] px-3 py-2.5 rounded-2xl bg-surface-container border border-outline text-primary-deep font-label text-[13px] font-bold hover:bg-surface-container-high disabled:opacity-50 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                audio_file
              </span>
              <span className="truncate">{s.uploadAudio[language]}</span>
            </button>
          </div>

          {errorMsg && (
            <div
              role="status"
              className="rounded-xl bg-warning-container border border-outline-variant p-3 text-[12px] leading-[18px] text-on-warning-container"
            >
              {errorMsg}
            </div>
          )}

          {/* Saved Voices List */}
          <div className="rounded-2xl bg-surface-container border border-outline p-3.5 flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-title text-[13px] font-bold text-primary-deep">
                {s.savedVoicesCount[language]}
              </span>
              <button
                type="button"
                onClick={() => onSelectVoice(null)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors cursor-pointer ${
                  activeVoiceId === null
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-surface border-outline text-primary-deep'
                }`}
              >
                {s.useGuidedVoice[language]}
              </button>
            </div>

            {savedVoices.length === 0 ? (
              <p className="font-body text-[12px] leading-[18px] text-on-surface-variant">
                {s.noRecordingNotice[language]}
              </p>
            ) : (
              <div className="flex flex-col gap-2 max-h-40 overflow-y-auto">
                {savedVoices.map((voice) => {
                  const selected = voice.id === activeVoiceId;
                  const playing = playingId === voice.id;
                  return (
                    <div
                      key={voice.id}
                      className={`flex items-center justify-between gap-2 p-2 rounded-xl border ${
                        selected
                          ? 'bg-surface border-primary'
                          : 'bg-surface-container-low border-outline'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleTogglePlay(voice)}
                        aria-label={playing ? `Pause ${voice.name}` : `Play ${voice.name}`}
                        className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          {playing ? 'pause' : 'play_arrow'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectVoice(voice.id)}
                        className="flex-1 min-w-0 text-left cursor-pointer"
                      >
                        <div className="font-title text-[13px] font-bold text-primary-deep truncate">
                          {voice.name}
                        </div>
                        <div className="font-body text-[11px] text-on-surface-variant">
                          {selected ? 'Selected for ritual' : 'Tap to select'}
                          {voice.durationSec > 0 ? ` · ${voice.durationSec}s` : ''}
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          if (playingId === voice.id) {
                            stopVoicePlayback();
                            setPlayingId(null);
                          }
                          onDeleteVoice(voice.id);
                        }}
                        aria-label={`${s.deleteItem[language]} ${voice.name}`}
                        className="min-w-[36px] min-h-[36px] rounded-full text-error hover:bg-error-container flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          delete
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <footer>
          <button
            type="button"
            onClick={() => {
              stopRecording();
              stopVoicePlayback();
              onNext();
            }}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[50px] px-5 py-3 rounded-full bg-primary text-on-primary font-label text-[15px] font-bold shadow-sm hover:bg-primary-deep transition-colors cursor-pointer"
          >
            <span className="truncate">{s.nextPositioning[language]}</span>
            <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </footer>
      </motion.section>
    </div>
  );
}
