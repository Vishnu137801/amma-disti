import type { CSSProperties } from 'react';
import { ASSETS, type RitualOffering } from '../data/rituals';
import { SafeImage } from './SafeImage';

interface AmmaCharacterCompositeProps {
  /** Cropped user photo data URL (or raw data URL with liveStyle). When null, shows base body cleanly. */
  photoUrl: string | null;
  /** Optional raw inline transform CSS when rendering a live uncropped editor preview */
  liveImageStyle?: CSSProperties;
  /** Optional selected ritual offering to show in the bottom-right preview corner */
  offering?: RitualOffering | null;
  className?: string;
  alt?: string;
}

/**
 * Renders the full-length traditional South Indian Amma body with the user's actual photo
 * naturally composited inside the anatomical head/face contour — with zero floating circular
 * frames or orange borders — so face size and proportions stay locked across every screen size.
 */
export function AmmaCharacterComposite({
  photoUrl,
  liveImageStyle,
  offering = null,
  className = '',
  alt = 'Traditional South Indian Amma standing in dark teal saree and pink blouse',
}: AmmaCharacterCompositeProps) {
  return (
    <div
      className={`relative aspect-[896/1200] select-none overflow-hidden ${className}`}
    >
      {/* Full-length traditional Amma body (896x1200 natural proportion lock) */}
      <SafeImage
        src={ASSETS.womanBody}
        alt={alt}
        className="w-full h-full object-contain block pointer-events-none"
        fallbackVariant="woman"
      />

      {/* Seamless anatomical face-oval composite framed inside hair, maang tikka, earrings & chin */}
      {photoUrl && (
        <div
          aria-hidden="true"
          className="absolute pointer-events-none overflow-hidden"
          style={{
            left: '50%',
            top: '15.35%',
            width: '10.9%',
            height: '10.5%',
            transform: 'translate(-50%, -50%)',
            borderRadius: '48% 48% 52% 52% / 44% 44% 56% 56%',
            WebkitMaskImage:
              'radial-gradient(ellipse 50% 50% at 50% 49%, #000 66%, rgba(0,0,0,0.84) 81%, rgba(0,0,0,0.22) 93%, transparent 100%)',
            maskImage:
              'radial-gradient(ellipse 50% 50% at 50% 49%, #000 66%, rgba(0,0,0,0.84) 81%, rgba(0,0,0,0.22) 93%, transparent 100%)',
          }}
        >
          {liveImageStyle ? (
            <img
              src={photoUrl}
              alt=""
              draggable={false}
              style={liveImageStyle}
            />
          ) : (
            <img
              src={photoUrl}
              alt="Amma face integrated into character"
              draggable={false}
              className="w-full h-full object-cover object-center scale-[1.08]"
            />
          )}

          {/* Soft natural skin-tone edge integration (zero border ring) */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              boxShadow: 'inset 0 0 8px 2px rgba(176, 114, 72, 0.28)',
            }}
          />
        </div>
      )}

      {/* Optional Ritual Material Preview at bottom-right when a ritual is selected */}
      {offering && (
        <div className="absolute bottom-[4%] right-[4%] w-[16%] aspect-square rounded-full border-2 border-secondary bg-surface shadow-md overflow-hidden pointer-events-none">
          <SafeImage
            src={offering.imageSrc}
            alt={offering.imageAlt}
            className="w-full h-full object-cover"
            fallbackVariant="offering"
          />
        </div>
      )}
    </div>
  );
}
