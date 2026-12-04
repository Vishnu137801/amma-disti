import type { PhotoCropState } from './storage';

export interface ImageDimensions {
  width: number;
  height: number;
}

export function getEffectiveDimensions(
  naturalWidth: number,
  naturalHeight: number,
  rotationDeg: number
): ImageDimensions {
  const normalized = ((rotationDeg % 360) + 360) % 360;
  if (normalized === 90 || normalized === 270) {
    return { width: naturalHeight, height: naturalWidth };
  }
  return { width: naturalWidth, height: naturalHeight };
}

/**
 * Computes maximum allowed relative pan (normalized to circle diameter D)
 * so that the circular frame of diameter D is ALWAYS 100% covered by the image
 * with zero empty space exposed at any zoom >= 1 or rotation.
 */
export function getMaxRelativePan(
  naturalWidth: number,
  naturalHeight: number,
  rotationDeg: number,
  zoom: number
): { maxRelX: number; maxRelY: number } {
  if (naturalWidth <= 0 || naturalHeight <= 0) {
    return { maxRelX: 0, maxRelY: 0 };
  }
  const safeZoom = Math.max(1, zoom);
  const { width: effW, height: effH } = getEffectiveDimensions(
    naturalWidth,
    naturalHeight,
    rotationDeg
  );

  // Normalized to circle diameter D = 1:
  // baseScale = max(1 / effW, 1 / effH)
  const baseScale = Math.max(1 / effW, 1 / effH);
  const scaledRelW = effW * baseScale * safeZoom;
  const scaledRelH = effH * baseScale * safeZoom;

  return {
    maxRelX: Math.max(0, (scaledRelW - 1) / 2),
    maxRelY: Math.max(0, (scaledRelH - 1) / 2),
  };
}

export function clampCropState(
  crop: PhotoCropState,
  naturalWidth: number,
  naturalHeight: number
): PhotoCropState {
  const zoom = Math.min(4, Math.max(1, crop.zoom));
  const rotationDeg = ((crop.rotationDeg % 360) + 360) % 360;
  const { maxRelX, maxRelY } = getMaxRelativePan(
    naturalWidth,
    naturalHeight,
    rotationDeg,
    zoom
  );

  return {
    zoom,
    rotationDeg,
    relX: Math.min(maxRelX, Math.max(-maxRelX, crop.relX)),
    relY: Math.min(maxRelY, Math.max(-maxRelY, crop.relY)),
  };
}

/**
 * Renders the exact circular crop onto a 400x400 canvas matching the editor preview 1:1.
 */
export function renderCroppedCircleDataUrl(
  img: HTMLImageElement,
  crop: PhotoCropState,
  outputSize = 400
): string {
  const canvas = document.createElement('canvas');
  canvas.width = outputSize;
  canvas.height = outputSize;
  const ctx = canvas.getContext('2d');
  if (!ctx) return img.src;

  const clamped = clampCropState(crop, img.naturalWidth, img.naturalHeight);
  const { width: effW, height: effH } = getEffectiveDimensions(
    img.naturalWidth,
    img.naturalHeight,
    clamped.rotationDeg
  );
  const outBaseScale = Math.max(outputSize / effW, outputSize / effH);
  const drawW = img.naturalWidth * outBaseScale * clamped.zoom;
  const drawH = img.naturalHeight * outBaseScale * clamped.zoom;

  ctx.clearRect(0, 0, outputSize, outputSize);
  ctx.save();
  ctx.beginPath();
  ctx.arc(outputSize / 2, outputSize / 2, outputSize / 2, 0, Math.PI * 2);
  ctx.clip();

  ctx.fillStyle = '#FFF2D5';
  ctx.fillRect(0, 0, outputSize, outputSize);

  ctx.translate(
    outputSize / 2 + clamped.relX * outputSize,
    outputSize / 2 + clamped.relY * outputSize
  );
  ctx.rotate((clamped.rotationDeg * Math.PI) / 180);
  ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
  ctx.restore();

  return canvas.toDataURL('image/jpeg', 0.88);
}

/**
 * Downscales huge camera/gallery photos to max 960px on longest side so sourceDataUrl
 * persists reliably in localStorage for reopening the editor without losing crispness.
 */
export function normalizeImageDataUrl(rawDataUrl: string, maxDim = 960): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const longest = Math.max(img.naturalWidth, img.naturalHeight);
      if (longest <= maxDim) {
        resolve(rawDataUrl);
        return;
      }
      const scale = maxDim / longest;
      const w = Math.max(1, Math.round(img.naturalWidth * scale));
      const h = Math.max(1, Math.round(img.naturalHeight * scale));
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(rawDataUrl);
        return;
      }
      ctx.drawImage(img, 0, 0, w, h);
      resolve(canvas.toDataURL('image/jpeg', 0.86));
    };
    img.onerror = () => resolve(rawDataUrl);
    img.src = rawDataUrl;
  });
}

interface CapacitorCameraPlugin {
  getPhoto?: (options: {
    quality?: number;
    allowEditing?: boolean;
    resultType?: string;
    source?: string;
  }) => Promise<{ dataUrl?: string; base64String?: string; format?: string }>;
}

export type CapacitorPhotoResult =
  | { status: 'ok'; dataUrl: string }
  | { status: 'cancelled' }
  | { status: 'denied' }
  | { status: 'unavailable' };

/**
 * Invokes Capacitor Camera plugin when running natively on Android/iOS,
 * requesting permission only when triggered by the user. Falls back cleanly on web.
 */
export async function tryCapacitorCamera(
  source: 'CAMERA' | 'PHOTOS'
): Promise<CapacitorPhotoResult> {
  if (typeof window === 'undefined') return { status: 'unavailable' };
  const cap = (
    window as unknown as {
      Capacitor?: {
        isNativePlatform?: () => boolean;
        Plugins?: { Camera?: CapacitorCameraPlugin };
      };
    }
  ).Capacitor;

  const cameraPlugin = cap?.Plugins?.Camera;
  if (!cap?.isNativePlatform?.() || !cameraPlugin?.getPhoto) {
    return { status: 'unavailable' };
  }

  try {
    const photo = await cameraPlugin.getPhoto({
      quality: 88,
      allowEditing: false,
      resultType: 'dataUrl',
      source,
    });
    if (photo?.dataUrl) {
      return { status: 'ok', dataUrl: photo.dataUrl };
    }
    if (photo?.base64String) {
      const fmt = photo.format || 'jpeg';
      return {
        status: 'ok',
        dataUrl: `data:image/${fmt};base64,${photo.base64String}`,
      };
    }
    return { status: 'cancelled' };
  } catch (err) {
    const msg = err instanceof Error ? err.message.toLowerCase() : String(err).toLowerCase();
    if (msg.includes('cancel')) {
      return { status: 'cancelled' };
    }
    if (msg.includes('permission') || msg.includes('denied')) {
      return { status: 'denied' };
    }
    return { status: 'unavailable' };
  }
}
