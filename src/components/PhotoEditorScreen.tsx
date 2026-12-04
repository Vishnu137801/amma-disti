import { motion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { APP_STRINGS, type AppLanguage } from '../data/i18n';
import {
  clampCropState,
  getEffectiveDimensions,
  renderCroppedCircleDataUrl,
} from '../utils/photoCrop';
import type { PhotoCropState } from '../utils/storage';
import { AmmaCharacterComposite } from './AmmaCharacterComposite';

interface PhotoEditorScreenProps {
  language: AppLanguage;
  rawDataUrl: string;
  initialName: string;
  initialCrop?: PhotoCropState;
  onCancel: () => void;
  onSaveCroppedPhoto: (
    croppedDataUrl: string,
    name: string,
    crop: PhotoCropState,
    sourceDataUrl: string
  ) => void;
}

const DEFAULT_CROP: PhotoCropState = {
  zoom: 1.05,
  relX: 0,
  relY: 0,
  rotationDeg: 0,
};

interface PointerPoint {
  x: number;
  y: number;
}

export function PhotoEditorScreen({
  language,
  rawDataUrl,
  initialName,
  initialCrop,
  onCancel,
  onSaveCroppedPhoto,
}: PhotoEditorScreenProps) {
  const s = APP_STRINGS;
  const stageRef = useRef<HTMLDivElement | null>(null);
  const loadedImgRef = useRef<HTMLImageElement | null>(null);

  const [naturalSize, setNaturalSize] = useState<{ w: number; h: number } | null>(null);
  const [stageSize, setStageSize] = useState<number>(280);
  const [crop, setCrop] = useState<PhotoCropState>(initialCrop ?? DEFAULT_CROP);
  const [isDragging, setIsDragging] = useState(false);

  // Active pointer tracking for 1-finger/mouse drag & 2-finger pinch-zoom
  const pointersRef = useRef<Map<number, PointerPoint>>(new Map());
  const dragStartRef = useRef<{ x: number; y: number; relX: number; relY: number } | null>(null);
  const pinchStartRef = useRef<{
    distance: number;
    zoom: number;
    midX: number;
    midY: number;
    relX: number;
    relY: number;
  } | null>(null);
  const lastTapRef = useRef<number>(0);

  const circleD = stageSize * 0.8;

  // Load source image
  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      loadedImgRef.current = img;
      setNaturalSize({ w: img.naturalWidth, h: img.naturalHeight });
      setCrop((prev) => clampCropState(prev, img.naturalWidth, img.naturalHeight));
    };
    img.src = rawDataUrl;
  }, [rawDataUrl]);

  // Measure square stage dynamically across 320px–1440px screens
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0) {
        setStageSize(rect.width);
      }
    };
    updateSize();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(updateSize);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // Non-passive wheel listener for smooth desktop mouse-wheel / trackpad zoom
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();
      if (!naturalSize) return;
      const factor = event.deltaY < 0 ? 1.09 : 0.92;
      setCrop((prev) =>
        clampCropState(
          { ...prev, zoom: prev.zoom * factor },
          naturalSize.w,
          naturalSize.h
        )
      );
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [naturalSize]);

  const getTwoPointersMetrics = (map: Map<number, PointerPoint>) => {
    const pts = Array.from(map.values());
    const dx = pts[1].x - pts[0].x;
    const dy = pts[1].y - pts[0].y;
    return {
      distance: Math.hypot(dx, dy),
      midX: (pts[0].x + pts[1].x) / 2,
      midY: (pts[0].y + pts[1].y) / 2,
    };
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!naturalSize) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (pointersRef.current.size === 1) {
      // Check double-tap / double-click to zoom
      const now = Date.now();
      if (now - lastTapRef.current < 280) {
        lastTapRef.current = 0;
        setCrop((prev) =>
          clampCropState(
            {
              ...prev,
              zoom: prev.zoom > 1.45 ? 1.05 : 2.0,
            },
            naturalSize.w,
            naturalSize.h
          )
        );
      } else {
        lastTapRef.current = now;
      }

      setIsDragging(true);
      dragStartRef.current = {
        x: event.clientX,
        y: event.clientY,
        relX: crop.relX,
        relY: crop.relY,
      };
      pinchStartRef.current = null;
    } else if (pointersRef.current.size === 2) {
      const metrics = getTwoPointersMetrics(pointersRef.current);
      pinchStartRef.current = {
        distance: Math.max(10, metrics.distance),
        zoom: crop.zoom,
        midX: metrics.midX,
        midY: metrics.midY,
        relX: crop.relX,
        relY: crop.relY,
      };
      dragStartRef.current = null;
      setIsDragging(true);
    }
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!naturalSize || !pointersRef.current.has(event.pointerId)) return;
    pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (pointersRef.current.size === 2 && pinchStartRef.current) {
      const start = pinchStartRef.current;
      const metrics = getTwoPointersMetrics(pointersRef.current);
      const nextZoom = start.zoom * (metrics.distance / start.distance);
      const deltaRelX = (metrics.midX - start.midX) / circleD;
      const deltaRelY = (metrics.midY - start.midY) / circleD;

      setCrop((prev) =>
        clampCropState(
          {
            ...prev,
            zoom: nextZoom,
            relX: start.relX + deltaRelX,
            relY: start.relY + deltaRelY,
          },
          naturalSize.w,
          naturalSize.h
        )
      );
      return;
    }

    if (pointersRef.current.size === 1 && dragStartRef.current) {
      const start = dragStartRef.current;
      const deltaRelX = (event.clientX - start.x) / circleD;
      const deltaRelY = (event.clientY - start.y) / circleD;

      setCrop((prev) =>
        clampCropState(
          {
            ...prev,
            relX: start.relX + deltaRelX,
            relY: start.relY + deltaRelY,
          },
          naturalSize.w,
          naturalSize.h
        )
      );
    }
  };

  const handlePointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    pointersRef.current.delete(event.pointerId);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (pointersRef.current.size === 1 && naturalSize) {
      const [remaining] = Array.from(pointersRef.current.values());
      dragStartRef.current = {
        x: remaining.x,
        y: remaining.y,
        relX: crop.relX,
        relY: crop.relY,
      };
      pinchStartRef.current = null;
    } else if (pointersRef.current.size === 0) {
      dragStartRef.current = null;
      pinchStartRef.current = null;
      setIsDragging(false);
    }
  };

  const handleRotate = useCallback(() => {
    if (!naturalSize) return;
    setCrop((prev) =>
      clampCropState(
        { ...prev, rotationDeg: (prev.rotationDeg + 90) % 360 },
        naturalSize.w,
        naturalSize.h
      )
    );
  }, [naturalSize]);

  const handleReset = useCallback(() => {
    if (!naturalSize) {
      setCrop(DEFAULT_CROP);
      return;
    }
    setCrop(clampCropState(DEFAULT_CROP, naturalSize.w, naturalSize.h));
  }, [naturalSize]);

  const handleSave = () => {
    const img = loadedImgRef.current;
    if (!img || !naturalSize) {
      onSaveCroppedPhoto(
        rawDataUrl,
        initialName || 'Amma Portrait',
        crop,
        rawDataUrl
      );
      return;
    }
    const clamped = clampCropState(crop, naturalSize.w, naturalSize.h);
    const croppedDataUrl = renderCroppedCircleDataUrl(img, clamped, 400);
    onSaveCroppedPhoto(
      croppedDataUrl,
      initialName || 'Amma Portrait',
      clamped,
      rawDataUrl
    );
  };

  // Compute exact CSS geometry matching renderCroppedCircleDataUrl
  const computeImageStyle = (diameterPx: number): React.CSSProperties => {
    if (!naturalSize) {
      return { width: '100%', height: '100%', objectFit: 'cover' };
    }
    const eff = getEffectiveDimensions(naturalSize.w, naturalSize.h, crop.rotationDeg);
    const baseScale = Math.max(diameterPx / eff.width, diameterPx / eff.height);
    const drawW = naturalSize.w * baseScale * crop.zoom;
    const drawH = naturalSize.h * baseScale * crop.zoom;
    const tx = crop.relX * diameterPx;
    const ty = crop.relY * diameterPx;

    return {
      position: 'absolute',
      left: '50%',
      top: '50%',
      width: `${drawW}px`,
      height: `${drawH}px`,
      maxWidth: 'none',
      maxHeight: 'none',
      transform: `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) rotate(${crop.rotationDeg}deg)`,
      transformOrigin: 'center center',
      pointerEvents: 'none',
      userSelect: 'none',
    };
  };

  const miniCircleD = 19.2;

  return (
    <div className="min-h-dvh w-full bg-surface text-on-surface flex flex-col items-center justify-center lg:py-8 lg:px-4">
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        aria-label="Photo Positioning Editor"
        className="min-h-dvh lg:min-h-[700px] w-full max-w-md lg:max-w-lg mx-auto bg-surface lg:bg-surface-container-low lg:rounded-3xl lg:border lg:border-outline lg:shadow-sm flex flex-col justify-between px-4 sm:px-5 pt-4 pb-6"
      >
        {/* Top Bar with Back, Title, Rotate & Reset */}
        <header className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onCancel}
            aria-label={s.back[language]}
            className="inline-flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-surface-container border border-outline text-primary-deep hover:bg-surface-container-high transition-colors cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_back
            </span>
          </button>

          <span className="font-label text-[13px] font-bold text-primary-deep truncate">
            {s.photoEditorTitle[language]}
          </span>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleRotate}
              aria-label="Rotate photo 90 degrees"
              className="inline-flex items-center justify-center w-10 h-10 min-w-[40px] min-h-[40px] rounded-full bg-surface-container border border-outline text-primary-deep hover:bg-surface-container-high transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                rotate_90_degrees_cw
              </span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              aria-label={s.centerPhoto[language]}
              className="min-h-[40px] px-3 py-1.5 rounded-full bg-surface-container border border-outline font-label text-[12px] font-bold text-primary-deep hover:bg-surface-container-high transition-colors whitespace-nowrap cursor-pointer"
            >
              {s.centerPhoto[language]}
            </button>
          </div>
        </header>

        {/* Center WhatsApp-style Direct Manipulation Canvas + Integrated Character Head Live Preview */}
        <div className="flex-1 flex flex-col items-center justify-center gap-4 py-3">
          {/* Live Character Head Preview (seamless oval composite, zero circular border) */}
          <div className="inline-flex items-center gap-3 px-3.5 py-2 rounded-2xl bg-surface-container border border-outline">
            <div className="relative w-16 h-16 shrink-0 overflow-hidden rounded-xl bg-surface border border-outline/60">
              <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[176px]">
                <AmmaCharacterComposite
                  photoUrl={rawDataUrl}
                  liveImageStyle={computeImageStyle(miniCircleD)}
                  className="w-full"
                />
              </div>
            </div>
            <div className="flex flex-col text-left">
              <span className="font-title text-[13px] font-bold text-primary-deep">
                Character Preview
              </span>
              <span className="font-body text-[11px] leading-[16px] text-on-surface-variant">
                {s.photoEditorSubtitle[language]}
              </span>
            </div>
          </div>

          {/* Interactive Drag & Pinch-Zoom Circular Positioning Stage */}
          <div
            ref={stageRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            role="application"
            aria-label="Drag to position photo and pinch or scroll to zoom"
            className={`relative w-[272px] h-[272px] sm:w-[304px] sm:h-[304px] rounded-2xl overflow-hidden bg-[#17211D] touch-none select-none shadow-md ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            {/* Draggable / Zoomable / Rotatable Image */}
            <img
              src={rawDataUrl}
              alt="Selected Amma portrait"
              draggable={false}
              style={computeImageStyle(circleD)}
            />

            {/* Fixed WhatsApp-style Crop Placement Frame with Dimmed Exterior Overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/85"
              style={{
                width: `${circleD}px`,
                height: `${circleD}px`,
                boxShadow: '0 0 0 9999px rgba(18, 28, 25, 0.58)',
              }}
            />

            {/* Subtle Center Face-Alignment Oval Guide */}
            <svg
              viewBox="0 0 100 100"
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{ width: `${circleD}px`, height: `${circleD}px` }}
            >
              <ellipse
                cx="50"
                cy="49"
                rx="38"
                ry="44"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="0.9"
                strokeDasharray="3 3"
                opacity="0.55"
              />
            </svg>
          </div>

          {/* Minimal Gesture Hint (Zero Sliders) */}
          <p className="font-body text-[12px] leading-[18px] text-on-surface-variant text-center px-2">
            Drag to move · Pinch or scroll to zoom · Double-tap to zoom
          </p>
        </div>

        {/* Bottom Primary Confirm Button */}
        <footer>
          <button
            type="button"
            onClick={handleSave}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[50px] px-6 py-3 rounded-full bg-primary text-on-primary font-label text-[16px] font-bold shadow-sm hover:bg-primary-deep transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
          >
            <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
              check
            </span>
            <span>{s.savePhotoBtn[language]}</span>
          </button>
        </footer>
      </motion.section>
    </div>
  );
}
