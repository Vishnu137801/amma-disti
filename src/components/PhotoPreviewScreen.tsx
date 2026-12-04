import { motion } from 'motion/react';
import { APP_STRINGS, type AppLanguage } from '../data/i18n';
import type { RitualOffering } from '../data/rituals';
import { AmmaCharacterComposite } from './AmmaCharacterComposite';

interface PhotoPreviewScreenProps {
  language: AppLanguage;
  croppedPhotoUrl: string;
  offering: RitualOffering | null;
  onChangePhoto: () => void;
  onAdjustPhoto: () => void;
  onConfirmContinue: () => void;
}

export function PhotoPreviewScreen({
  language,
  croppedPhotoUrl,
  offering,
  onChangePhoto,
  onAdjustPhoto,
  onConfirmContinue,
}: PhotoPreviewScreenProps) {
  const s = APP_STRINGS;

  return (
    <div className="min-h-dvh w-full bg-surface text-on-surface flex flex-col items-center justify-center lg:py-8 lg:px-4">
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        aria-label={s.photoPreviewTitle[language]}
        className="min-h-dvh lg:min-h-[700px] w-full max-w-md lg:max-w-lg mx-auto bg-surface lg:bg-surface-container-low lg:rounded-3xl lg:border lg:border-outline lg:shadow-sm flex flex-col justify-between px-4 sm:px-5 pt-4 pb-6"
      >
        {/* Top Header */}
        <header className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onAdjustPhoto}
            aria-label={s.adjustPhotoBtn[language]}
            className="inline-flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-surface-container border border-outline text-primary-deep hover:bg-surface-container-high transition-colors cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_back
            </span>
          </button>

          <span className="font-label text-[13px] font-bold text-primary-deep truncate">
            {s.photoPreviewTitle[language]}
          </span>

          <div className="w-11 h-11 shrink-0" aria-hidden="true" />
        </header>

        {/* Center: Static Full-Length Integrated Amma Character Composition */}
        <div className="flex-1 flex flex-col items-center justify-center gap-3 py-2">
          <div className="text-center flex flex-col gap-0.5 max-w-xs">
            <h1 className="font-display text-[22px] sm:text-[24px] leading-[30px] font-semibold text-primary-deep text-balance">
              {s.photoPreviewTitle[language]}
            </h1>
            <p className="font-body text-[12px] sm:text-[13px] leading-[18px] text-on-surface-variant">
              {s.photoPreviewSubtitle[language]}
            </p>
          </div>

          <div className="w-full flex items-center justify-center">
            <div className="h-[340px] sm:h-[390px] max-w-full rounded-2xl border border-outline bg-surface-container-lowest shadow-sm overflow-hidden flex items-center justify-center">
              <AmmaCharacterComposite
                photoUrl={croppedPhotoUrl}
                offering={offering}
                className="h-full w-auto max-w-full"
              />
            </div>
          </div>
        </div>

        {/* Preview Controls: Change Photo, Adjust Photo, Confirm and Continue */}
        <footer className="flex flex-col gap-2.5 pt-2">
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onChangePhoto}
              className="min-h-[46px] px-3 py-2.5 rounded-full bg-surface-container border border-outline text-primary-deep font-label text-[13px] font-bold hover:bg-surface-container-high transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-[17px] shrink-0" aria-hidden="true">
                photo_camera
              </span>
              <span className="truncate">{s.changePhotoBtn[language]}</span>
            </button>

            <button
              type="button"
              onClick={onAdjustPhoto}
              className="min-h-[46px] px-3 py-2.5 rounded-full bg-surface-container border border-outline text-primary-deep font-label text-[13px] font-bold hover:bg-surface-container-high transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-[17px] shrink-0" aria-hidden="true">
                crop
              </span>
              <span className="truncate">{s.adjustPhotoBtn[language]}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onConfirmContinue}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[50px] px-6 py-3 rounded-full bg-primary text-on-primary font-label text-[15px] sm:text-[16px] font-bold shadow-sm hover:bg-primary-deep transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
          >
            <span className="truncate">{s.confirmContinueBtn[language]}</span>
            <span className="material-symbols-outlined text-[19px] shrink-0" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </footer>
      </motion.section>
    </div>
  );
}
