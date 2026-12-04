import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { APP_STRINGS, type AppLanguage } from '../data/i18n';
import { ASSETS } from '../data/rituals';
import { normalizeImageDataUrl, tryCapacitorCamera } from '../utils/photoCrop';
import type { SavedPhoto } from '../utils/storage';
import { SafeImage } from './SafeImage';

interface PhotoSelectionScreenProps {
  language: AppLanguage;
  savedPhotos: SavedPhoto[];
  activePhotoId: string | null;
  onBack: () => void;
  onPickForEditor: (rawDataUrl: string, suggestedName: string) => void;
  onReopenEditor: (photo: SavedPhoto) => void;
  onSelectSavedPhoto: (photoId: string | null) => void;
  onDeletePhoto: (photoId: string) => void;
  onContinue: () => void;
}

export function PhotoSelectionScreen({
  language,
  savedPhotos,
  activePhotoId,
  onBack,
  onPickForEditor,
  onReopenEditor,
  onSelectSavedPhoto,
  onDeletePhoto,
  onContinue,
}: PhotoSelectionScreenProps) {
  const s = APP_STRINGS;
  const galleryInputRef = useRef<HTMLInputElement | null>(null);
  const cameraCaptureInputRef = useRef<HTMLInputElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraReady, setCameraReady] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);

  const activePhoto = savedPhotos.find((p) => p.id === activePhotoId) ?? null;

  const stopCameraStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraReady(false);
    setCameraOpen(false);
  };

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
    };
  }, []);

  const processSelectedFile = (file: File | undefined, defaultLabel: string) => {
    if (!file) return;
    setStatusError(null);

    if (!file.type.startsWith('image/')) {
      setStatusError('Please select a valid image file.');
      return;
    }

    setProcessing(true);
    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result === 'string') {
        const normalized = await normalizeImageDataUrl(reader.result, 960);
        const cleanName = file.name.replace(/\.[^.]+$/, '') || defaultLabel;
        setProcessing(false);
        onPickForEditor(normalized, cleanName);
      } else {
        setProcessing(false);
      }
    };
    reader.onerror = () => {
      setProcessing(false);
      setStatusError('Could not read the selected image.');
    };
    reader.readAsDataURL(file);
  };

  const handleGalleryUploadClick = async () => {
    setStatusError(null);
    stopCameraStream();

    const capResult = await tryCapacitorCamera('PHOTOS');
    if (capResult.status === 'ok') {
      setProcessing(true);
      const normalized = await normalizeImageDataUrl(capResult.dataUrl, 960);
      setProcessing(false);
      onPickForEditor(normalized, `Amma Portrait ${savedPhotos.length + 1}`);
      return;
    }
    if (capResult.status === 'cancelled') return;
    if (capResult.status === 'denied') {
      setStatusError(s.cameraDeniedNotice[language]);
      return;
    }

    // Web preview fallback: opens device photo picker / gallery
    galleryInputRef.current?.click();
  };

  const handleTakePhotoClick = async () => {
    setStatusError(null);

    const capResult = await tryCapacitorCamera('CAMERA');
    if (capResult.status === 'ok') {
      setProcessing(true);
      const normalized = await normalizeImageDataUrl(capResult.dataUrl, 960);
      setProcessing(false);
      onPickForEditor(normalized, `Amma Camera ${savedPhotos.length + 1}`);
      return;
    }
    if (capResult.status === 'cancelled') return;
    if (capResult.status === 'denied') {
      setStatusError(s.cameraDeniedNotice[language]);
      return;
    }

    // Web preview: open live camera stream only upon explicit user action
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      // Fallback to native HTML camera capture input if getUserMedia is unavailable
      if (cameraCaptureInputRef.current) {
        cameraCaptureInputRef.current.click();
      } else {
        setStatusError(s.cameraDeniedNotice[language]);
      }
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' },
        audio: false,
      });
      streamRef.current = stream;
      setCameraReady(false);
      setCameraOpen(true);
      window.setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.onloadedmetadata = () => setCameraReady(true);
          videoRef.current.play().catch(() => undefined);
        }
      }, 60);
    } catch {
      setStatusError(s.cameraDeniedNotice[language]);
    }
  };

  const handleCaptureFrame = async () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth || !video.videoHeight) return;

    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const rawDataUrl = canvas.toDataURL('image/jpeg', 0.9);
    stopCameraStream();

    setProcessing(true);
    const normalized = await normalizeImageDataUrl(rawDataUrl, 960);
    setProcessing(false);
    onPickForEditor(normalized, `Amma Camera ${savedPhotos.length + 1}`);
  };

  return (
    <div className="min-h-dvh w-full bg-surface text-on-surface flex flex-col items-center justify-center lg:py-8 lg:px-4">
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        aria-label="Photo Selection"
        className="min-h-dvh lg:min-h-[700px] w-full max-w-md lg:max-w-lg mx-auto bg-surface lg:bg-surface-container-low lg:rounded-3xl lg:border lg:border-outline lg:shadow-sm flex flex-col justify-between px-4 sm:px-5 pt-4 pb-6"
      >
        {/* Top Bar */}
        <header className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              stopCameraStream();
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
            {s.photoSelectTitle[language]}
          </span>

          <button
            type="button"
            onClick={() => {
              stopCameraStream();
              onContinue();
            }}
            className="min-h-[40px] px-3 py-1.5 rounded-full font-label text-[12px] font-bold text-primary hover:bg-surface-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {s.skipForNow[language]}
          </button>
        </header>

        {/* Main Content */}
        <div className="flex-1 flex flex-col justify-center gap-4 py-4">
          <div className="text-center flex flex-col gap-1">
            <h1 className="font-display text-[24px] leading-[32px] font-semibold text-primary-deep text-balance">
              {s.photoSelectTitle[language]}
            </h1>
            <p className="font-body text-[13px] leading-[20px] text-on-surface-variant">
              {s.photoSelectSubtitle[language]}
            </p>
          </div>

          {/* Active Preview or Live Camera */}
          {cameraOpen ? (
            <div className="rounded-2xl bg-surface-container border border-outline p-3.5 flex flex-col items-center gap-3">
              <div className="w-56 h-56 rounded-full border-4 border-tertiary overflow-hidden bg-surface-container-high relative flex items-center justify-center">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                />
                {!cameraReady && (
                  <span className="absolute text-[12px] font-bold text-primary-deep">
                    Opening camera...
                  </span>
                )}
              </div>
              <div className="grid grid-cols-2 gap-2.5 w-full">
                <button
                  type="button"
                  onClick={stopCameraStream}
                  className="min-h-[44px] px-4 py-2 rounded-full bg-surface border border-outline text-primary-deep font-label text-[13px] font-bold cursor-pointer"
                >
                  {s.back[language]}
                </button>
                <button
                  type="button"
                  onClick={handleCaptureFrame}
                  disabled={!cameraReady}
                  className="min-h-[44px] px-4 py-2 rounded-full bg-primary text-on-primary font-label text-[13px] font-bold disabled:opacity-50 cursor-pointer"
                >
                  Capture
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <div className="w-28 h-28 rounded-full border-4 border-tertiary bg-surface-container overflow-hidden shadow-sm">
                <SafeImage
                  src={activePhoto ? activePhoto.dataUrl : ASSETS.ammaPortrait}
                  alt={activePhoto ? activePhoto.name : 'Traditional Amma portrait'}
                  className="w-full h-full object-cover"
                  fallbackVariant="portrait"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="font-label text-[12px] font-bold text-primary-deep">
                  {activePhoto ? activePhoto.name : s.useDefaultPhoto[language]}
                </span>
                {activePhoto && (
                  <button
                    type="button"
                    onClick={() => onReopenEditor(activePhoto)}
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-surface-container border border-outline text-[11px] font-bold text-primary hover:bg-surface-container-high transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
                      crop
                    </span>
                    <span>Edit</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Hidden File Inputs for Web Fallback */}
          <input
            ref={galleryInputRef}
            type="file"
            accept="image/*"
            onChange={(e) => {
              processSelectedFile(e.target.files?.[0], `Amma Portrait ${savedPhotos.length + 1}`);
              e.target.value = '';
            }}
            className="hidden"
            aria-label={s.uploadPhoto[language]}
          />
          <input
            ref={cameraCaptureInputRef}
            type="file"
            accept="image/*"
            capture="user"
            onChange={(e) => {
              processSelectedFile(e.target.files?.[0], `Amma Camera ${savedPhotos.length + 1}`);
              e.target.value = '';
            }}
            className="hidden"
            aria-label={s.takePhoto[language]}
          />

          {/* Primary Two Clear Options: Take a Photo & Upload from Gallery */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleTakePhotoClick}
              disabled={processing}
              className="min-h-[52px] px-3 py-2.5 rounded-2xl bg-surface-container border border-outline text-primary-deep font-label text-[13px] font-bold hover:bg-surface-container-high disabled:opacity-50 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
                photo_camera
              </span>
              <span className="truncate">{s.takePhoto[language]}</span>
            </button>

            <button
              type="button"
              onClick={handleGalleryUploadClick}
              disabled={processing}
              className="min-h-[52px] px-3 py-2.5 rounded-2xl bg-surface-container border border-outline text-primary-deep font-label text-[13px] font-bold hover:bg-surface-container-high disabled:opacity-50 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
                photo_library
              </span>
              <span className="truncate">{s.uploadPhoto[language]}</span>
            </button>
          </div>

          {statusError && (
            <div
              role="status"
              className="rounded-xl bg-warning-container border border-outline-variant p-3 text-[12px] leading-[18px] text-on-warning-container"
            >
              {statusError}
            </div>
          )}

          {/* Saved Photos Gallery */}
          <div className="rounded-2xl bg-surface-container border border-outline p-3.5 flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-title text-[13px] font-bold text-primary-deep">
                {s.savedPhotosLabel[language]}
              </span>
              <button
                type="button"
                onClick={() => onSelectSavedPhoto(null)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors cursor-pointer ${
                  activePhotoId === null
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-surface border-outline text-primary-deep'
                }`}
              >
                Default
              </button>
            </div>

            {savedPhotos.length === 0 ? (
              <p className="font-body text-[12px] leading-[18px] text-on-surface-variant">
                {s.noPhotosNotice[language]}
              </p>
            ) : (
              <div className="flex flex-col gap-2 max-h-36 overflow-y-auto">
                {savedPhotos.map((photo) => {
                  const selected = photo.id === activePhotoId;
                  return (
                    <div
                      key={photo.id}
                      className={`flex items-center justify-between gap-2 p-2 rounded-xl border ${
                        selected
                          ? 'bg-surface border-primary'
                          : 'bg-surface-container-low border-outline'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onSelectSavedPhoto(photo.id)}
                        className="flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer"
                      >
                        <img
                          src={photo.dataUrl}
                          alt={photo.name}
                          className="w-10 h-10 rounded-full object-cover border border-outline-variant shrink-0"
                        />
                        <span className="font-title text-[13px] font-bold text-primary-deep truncate">
                          {photo.name}
                        </span>
                      </button>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => onReopenEditor(photo)}
                          aria-label={`Reposition ${photo.name}`}
                          className="min-w-[36px] min-h-[36px] rounded-full text-primary hover:bg-surface-container flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            crop
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeletePhoto(photo.id)}
                          aria-label={`${s.deleteItem[language]} ${photo.name}`}
                          className="min-w-[36px] min-h-[36px] rounded-full text-error hover:bg-error-container flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            delete
                          </span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Footer CTA */}
        <footer>
          <button
            type="button"
            onClick={() => {
              stopCameraStream();
              onContinue();
            }}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[50px] px-6 py-3 rounded-full bg-primary text-on-primary font-label text-[15px] font-bold shadow-sm hover:bg-primary-deep transition-colors cursor-pointer"
          >
            <span>{s.continueBtn[language]}</span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </footer>
      </motion.section>
    </div>
  );
}
