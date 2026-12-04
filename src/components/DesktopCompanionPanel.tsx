import { APP_STRINGS, type AppLanguage } from '../data/i18n';
import {
  DISHTI_STEPS,
  RITUAL_OFFERINGS,
  getDishtiStepCopy,
  type RitualId,
  type RitualOffering,
} from '../data/rituals';
import type { RitualDemoMode } from './DishtiExperienceScreen';
import { SafeImage } from './SafeImage';

interface DesktopCompanionPanelProps {
  language: AppLanguage;
  mode: 'ritual' | 'complete';
  activeStepIndex: number;
  subBeat: 1 | 2 | 3;
  offering: RitualOffering;
  autoPlay: boolean;
  demoMode: RitualDemoMode;
  muted: boolean;
  onJumpToStep: (stepIndex: number) => void;
  onSelectDemoMode: (demoMode: RitualDemoMode) => void;
  onJumpToComplete: () => void;
  onSelectOffering: (id: RitualId) => void;
  onToggleAutoPlay: () => void;
  onOpenHome: () => void;
}

export function DesktopCompanionPanel({
  language,
  mode,
  activeStepIndex,
  subBeat,
  offering,
  autoPlay,
  demoMode,
  muted,
  onJumpToStep,
  onSelectDemoMode,
  onJumpToComplete,
  onSelectOffering,
  onToggleAutoPlay,
  onOpenHome,
}: DesktopCompanionPanelProps) {
  const s = APP_STRINGS;
  const currentStep = DISHTI_STEPS[activeStepIndex] ?? DISHTI_STEPS[0];
  const copy = getDishtiStepCopy(currentStep, offering, language, subBeat);

  return (
    <aside className="hidden lg:flex flex-col gap-5 py-2">
      <div className="flex items-start justify-between gap-4 border-b border-outline pb-4">
        <div className="flex flex-col gap-1">
          <span className="font-body text-[13px] text-on-surface-variant">
            {s.appName[language]} · {offering.name[language]}
          </span>
          <h2 className="font-display text-[28px] leading-[36px] font-semibold text-primary-deep text-balance">
            {mode === 'complete' ? s.ritualCompleteLabel[language] : copy.heading}
          </h2>
        </div>

        <button
          type="button"
          onClick={onOpenHome}
          className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-surface-container border border-outline text-primary-deep font-label text-[13px] font-bold hover:bg-surface-container-high transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>{s.returnHome[language]}</span>
        </button>
      </div>

      {/* Interactive 8-Phase + Completion Sequence */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-title text-[14px] font-bold text-primary-deep">
            3D Ritual Choreography (A–H)
          </h3>
          {mode === 'ritual' && (
            <button
              type="button"
              onClick={onToggleAutoPlay}
              aria-pressed={autoPlay}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-bold border transition-colors cursor-pointer ${
                autoPlay
                  ? 'bg-primary-container border-primary text-on-primary-container'
                  : 'bg-surface-container border-outline text-primary-deep hover:bg-surface-container-high'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                {autoPlay ? 'pace' : 'touch_app'}
              </span>
              <span>{autoPlay ? 'Auto-Pace: On' : 'Manual Pace'}</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-3 gap-2">
          {DISHTI_STEPS.map((st) => {
            const isCurrent = mode === 'ritual' && st.index === activeStepIndex;
            const isDone =
              mode === 'complete' || (mode === 'ritual' && st.index < activeStepIndex);
            const stepCopy = getDishtiStepCopy(
              st,
              offering,
              language,
              isCurrent ? subBeat : 1
            );
            return (
              <button
                key={st.phase}
                type="button"
                onClick={() => onJumpToStep(st.index)}
                className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                  isCurrent
                    ? 'bg-surface-container border-primary shadow-sm'
                    : isDone
                      ? 'bg-primary-container/50 border-outline-variant hover:bg-surface-container'
                      : 'bg-surface-container-low border-outline hover:bg-surface-container'
                }`}
              >
                <div className="font-label text-[10px] font-bold text-tertiary tabular-nums truncate">
                  {stepCopy.badgeText}
                </div>
                <div className="font-title text-[12px] font-bold text-primary-deep mt-0.5 truncate">
                  {stepCopy.heading}
                </div>
              </button>
            );
          })}

          <button
            type="button"
            onClick={onJumpToComplete}
            className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
              mode === 'complete'
                ? 'bg-surface-container border-primary shadow-sm'
                : 'bg-surface-container-low border-outline hover:bg-surface-container'
            }`}
          >
            <div className="font-label text-[10px] font-bold text-primary">
              DONE
            </div>
            <div className="font-title text-[12px] font-bold text-primary-deep mt-0.5 truncate">
              {s.blessedBadge[language]}
            </div>
          </button>
        </div>

        {mode === 'ritual' && (
          <div className="grid grid-cols-4 gap-2 pt-1">
            {(
              [
                ['sequence', s.demoFullSequence[language]],
                ['right-hand', s.demoRightHand[language]],
                ['transfer', s.demoTransfer[language]],
                ['left-hand', s.demoLeftHand[language]],
              ] as [RitualDemoMode, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => onSelectDemoMode(id)}
                className={`px-2.5 py-2 rounded-lg border font-label text-[11px] font-bold transition-colors truncate cursor-pointer ${
                  demoMode === id
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-surface-container-low border-outline text-primary-deep hover:bg-surface-container'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Active Guidance Script */}
      <div className="rounded-2xl bg-surface-container border border-outline p-4 flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2 text-[12px] text-on-surface-variant">
          <span>{copy.stageLabel}</span>
          <span>{muted ? 'Muted' : 'Audio Ready'}</span>
        </div>

        <p className="font-indic text-[16px] leading-[24px] font-semibold text-primary-deep">
          {mode === 'ritual' ? copy.instruction : offering.closingBlessing[language]}
        </p>
      </div>

      {/* All 5 Offerings Quick Switcher */}
      <div className="flex flex-col gap-2.5">
        <h3 className="font-title text-[14px] font-bold text-primary-deep">
          {s.selectRitualTitle[language]}
        </h3>
        <div className="grid grid-cols-5 gap-2">
          {RITUAL_OFFERINGS.map((item) => {
            const active = item.id === offering.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectOffering(item.id)}
                className={`p-2 rounded-xl border flex flex-col items-center text-center gap-1.5 transition-colors cursor-pointer ${
                  active
                    ? 'bg-surface-container border-primary shadow-sm'
                    : 'bg-surface-container-low border-outline hover:bg-surface-container'
                }`}
              >
                <div className="w-10 h-10 rounded-full border border-outline-variant overflow-hidden bg-surface">
                  <SafeImage
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover"
                    fallbackVariant="offering"
                  />
                </div>
                <span className="font-title text-[11px] leading-[14px] font-bold text-primary-deep line-clamp-2">
                  {item.name[language]}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
