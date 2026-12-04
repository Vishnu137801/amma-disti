import { motion } from 'motion/react';
import { APP_STRINGS, type AppLanguage } from '../data/i18n';
import type { RitualOffering } from '../data/rituals';
import { AmmaCharacterComposite } from './AmmaCharacterComposite';

interface PositioningScreenProps {
  language: AppLanguage;
  offering: RitualOffering;
  ammaPhotoUrl: string | null;
  muted: boolean;
  onToggleMute: () => void;
  onBack: () => void;
  onStartDishti: () => void;
}

export function PositioningScreen({
  language,
  offering,
  ammaPhotoUrl,
  muted,
  onToggleMute,
  onBack,
  onStartDishti,
}: PositioningScreenProps) {
  const s = APP_STRINGS;

  return (
    <div className="min-h-dvh w-full bg-surface text-on-surface flex flex-col items-center justify-center lg:py-8 lg:px-4">
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        aria-label="Positioning Guide"
        className="min-h-dvh lg:min-h-[700px] w-full max-w-md lg:max-w-lg mx-auto bg-surface lg:bg-surface-container-low lg:rounded-3xl lg:border lg:border-outline lg:shadow-sm flex flex-col justify-between px-4 sm:px-5 pt-4 pb-6"
      >
        <header className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBack}
            aria-label={s.back[language]}
            className="inline-flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-surface-container border border-outline text-primary-deep hover:bg-surface-container-high transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_back
            </span>
          </button>

          <span className="font-label text-[12px] font-bold text-on-surface-variant truncate">
            {offering.name[language]}
          </span>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Unmute sound' : 'Mute sound'}
            className="inline-flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-surface-container border border-outline text-primary-deep hover:bg-surface-container-high transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              {muted ? 'volume_off' : 'volume_up'}
            </span>
          </button>
        </header>

        <div className="flex-1 flex flex-col justify-center items-center gap-4 py-3">
          <div className="text-center flex flex-col gap-1">
            <h1 className="font-display text-[22px] leading-[30px] font-semibold text-primary-deep text-balance">
              {s.positioningTitle[language]}
            </h1>
            <p className="font-body text-[13px] leading-[19px] text-on-surface-variant max-w-xs">
              {s.positioningSubtitle[language]}
            </p>
          </div>

          {/* Character & Integrated Photo Alignment Preview */}
          <div className="relative w-full max-w-[260px] h-56 flex items-center justify-center">
            <span className="absolute left-0 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-full bg-surface-container border border-outline text-primary-deep font-label text-[12px] font-bold">
              {s.leftLabel[language]}
            </span>
            <span className="absolute right-0 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-full bg-surface-container border border-outline text-primary-deep font-label text-[12px] font-bold">
              {s.rightLabel[language]}
            </span>

            <AmmaCharacterComposite
              photoUrl={ammaPhotoUrl}
              offering={offering}
              className="h-56 w-auto rounded-2xl shadow-xs"
            />
          </div>

          {/* 3-Point Readiness Card */}
          <div className="w-full rounded-2xl bg-surface-container border border-outline p-3.5 flex flex-col gap-2">
            {[
              s.positioningChecklist1[language],
              s.positioningChecklist2[language],
              s.positioningChecklist3[language],
            ].map((line, i) => (
              <div key={line} className="flex items-start gap-2.5">
                <span className="font-label text-[12px] font-bold text-primary tabular-nums shrink-0">
                  0{i + 1}.
                </span>
                <span className="font-body text-[12px] leading-[18px] text-on-surface">
                  {line}
                </span>
              </div>
            ))}
          </div>
        </div>

        <footer>
          <button
            type="button"
            onClick={onStartDishti}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[50px] px-5 py-3 rounded-full bg-primary text-on-primary font-label text-[15px] font-bold shadow-sm hover:bg-primary-deep transition-colors cursor-pointer"
          >
            <span>{s.startDishtiBtn[language]}</span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              play_arrow
            </span>
          </button>
        </footer>
      </motion.section>
    </div>
  );
}
