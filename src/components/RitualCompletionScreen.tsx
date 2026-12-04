import { APP_STRINGS, type AppLanguage } from '../data/i18n';
import { ASSETS, type RitualOffering } from '../data/rituals';
import { SafeImage } from './SafeImage';

interface RitualCompletionScreenProps {
  language: AppLanguage;
  offering: RitualOffering;
  ammaPhotoUrl: string | null;
  hasCustomVoice: boolean;
  isPlayingVoice: boolean;
  onToggleVoice: () => void;
  onRepeatRitual: () => void;
  onChooseAnother: () => void;
  onReturnHome: () => void;
}

export function RitualCompletionScreen({
  language,
  offering,
  ammaPhotoUrl,
  hasCustomVoice,
  isPlayingVoice,
  onToggleVoice,
  onRepeatRitual,
  onChooseAnother,
  onReturnHome,
}: RitualCompletionScreenProps) {
  const s = APP_STRINGS;

  return (
    <div className="min-h-dvh lg:min-h-[700px] w-full max-w-md mx-auto bg-surface lg:bg-surface-container-low lg:rounded-2xl lg:border lg:border-outline lg:shadow-sm flex flex-col justify-between pb-7 lg:pb-6 lg:pt-2">
      {/* Decorative Marigold & Mango-Leaf Header */}
      <header className="px-4 sm:px-5 pt-4 flex flex-col items-center gap-3">
        <div className="w-full text-primary" aria-hidden="true">
          <svg viewBox="0 0 360 36" className="w-full h-9 fill-current" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 4 Q180 20 360 4" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-secondary" />
            <path d="M62 11 Q66 24 70 12 Z" className="fill-primary/70" />
            <path d="M120 14 Q124 27 128 15 Z" className="fill-primary/70" />
            <path d="M176 16 Q180 29 184 16 Z" className="fill-primary/80" />
            <path d="M232 14 Q236 27 240 15 Z" className="fill-primary/70" />
            <path d="M290 11 Q294 24 298 12 Z" className="fill-primary/70" />
            <circle cx="36" cy="12" r="5" className="text-tertiary" />
            <circle cx="96" cy="15" r="4" className="text-secondary" />
            <circle cx="150" cy="17" r="5" className="text-tertiary" />
            <circle cx="210" cy="17" r="5" className="text-tertiary" />
            <circle cx="264" cy="15" r="4" className="text-secondary" />
            <circle cx="324" cy="12" r="5" className="text-tertiary" />
          </svg>
        </div>

        <div className="w-full flex items-center gap-2">
          <div className="flex-1 h-2 rounded-full bg-primary" />
          <span className="font-label text-[11px] leading-[16px] tracking-[0.3px] font-bold text-primary whitespace-nowrap shrink-0">
            {s.ritualCompleteLabel[language]}
          </span>
        </div>
      </header>

      {/* Warm Emotional Blessing & Amma Portrait */}
      <section className="px-4 sm:px-5 flex-1 flex flex-col items-center justify-center text-center gap-4 py-4">
        <div className="relative flex items-center justify-center">
          <div className="w-34 h-34 sm:w-36 sm:h-36 rounded-full bg-secondary-container border-2 border-secondary flex items-center justify-center shadow-md">
            <div className="w-26 h-26 sm:w-28 sm:h-28 rounded-full border-4 border-tertiary overflow-hidden bg-surface">
              <SafeImage
                src={ammaPhotoUrl || ASSETS.ammaPortrait}
                alt="Amma smiling warmly"
                className="w-full h-full object-cover"
                fallbackVariant="portrait"
              />
            </div>
          </div>
          <span className="absolute -bottom-2 px-3 py-1 rounded-full bg-primary text-on-primary font-label text-[11px] leading-[16px] font-bold shadow-sm">
            {s.blessedBadge[language]}
          </span>
        </div>

        <div className="flex flex-col gap-1.5 max-w-xs">
          <h1 className="font-indic text-[19px] sm:text-[21px] leading-[28px] font-bold text-primary-deep text-balance">
            {offering.closingBlessing[language]}
          </h1>
          <p className="font-display text-[22px] sm:text-[26px] leading-[30px] tracking-[-0.2px] font-semibold text-primary text-balance">
            {s.completionHeadline[language]}
          </p>
        </div>

        {/* Play Amma's Voice Card */}
        <button
          type="button"
          onClick={onToggleVoice}
          aria-pressed={isPlayingVoice}
          className={`w-full max-w-xs rounded-xl bg-surface-container border p-3.5 shadow-sm flex items-center justify-between gap-3 active:scale-[0.98] transition-all duration-150 cursor-pointer ${
            isPlayingVoice
              ? 'border-primary bg-surface-container-high'
              : 'border-outline hover:border-secondary'
          }`}
        >
          <div className="flex items-center gap-3 text-left min-w-0">
            <div className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                {isPlayingVoice ? 'pause' : 'play_arrow'}
              </span>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-title text-[15px] leading-[20px] font-bold text-primary-deep truncate">
                {s.playAmmasVoice[language]}
              </span>
              <span className="font-body text-[12px] leading-[17px] text-on-surface-variant truncate">
                {isPlayingVoice
                  ? s.playingBlessing[language]
                  : hasCustomVoice
                    ? 'Saved voice recording ready'
                    : s.tapToHearBlessing[language]}
              </span>
            </div>
          </div>

          {isPlayingVoice ? (
            <div className="flex items-center gap-1 h-5 shrink-0" aria-hidden="true">
              <span className="w-1 h-full rounded-full bg-tertiary animate-voice-bar" />
              <span
                className="w-1 h-full rounded-full bg-primary animate-voice-bar"
                style={{ animationDelay: '150ms' }}
              />
              <span
                className="w-1 h-full rounded-full bg-tertiary animate-voice-bar"
                style={{ animationDelay: '300ms' }}
              />
            </div>
          ) : (
            <span className="material-symbols-outlined text-tertiary text-[22px] shrink-0" aria-hidden="true">
              graphic_eq
            </span>
          )}
        </button>
      </section>

      {/* Bottom Action Buttons */}
      <footer className="px-4 sm:px-5 flex flex-col gap-2.5">
        <button
          type="button"
          onClick={onRepeatRitual}
          className="w-full inline-flex items-center justify-center gap-2 min-h-12 px-5 py-3 rounded-full bg-primary text-on-primary font-label text-[15px] font-bold shadow-sm hover:bg-primary-deep transition-colors whitespace-nowrap cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            replay
          </span>
          <span className="truncate">{s.repeatRitual[language]}</span>
        </button>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onChooseAnother}
            className="inline-flex items-center justify-center min-h-12 px-3 py-2.5 rounded-full bg-surface-container text-primary-deep border border-outline font-label text-[12px] sm:text-[13px] font-bold hover:bg-surface-container-high transition-colors text-center cursor-pointer"
          >
            <span className="truncate">{s.chooseAnother[language]}</span>
          </button>

          <button
            type="button"
            onClick={onReturnHome}
            className="inline-flex items-center justify-center min-h-12 px-3 py-2.5 rounded-full bg-surface-container text-primary-deep border border-outline font-label text-[12px] sm:text-[13px] font-bold hover:bg-surface-container-high transition-colors text-center cursor-pointer"
          >
            <span className="truncate">{s.returnHome[language]}</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
