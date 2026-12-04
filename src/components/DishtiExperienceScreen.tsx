import { useState } from 'react';
import { APP_STRINGS, type AppLanguage } from '../data/i18n';
import {
  getDishtiStepCopy,
  type DishtiStepMeta,
  type RitualOffering,
} from '../data/rituals';
import { AmmaCharacterComposite } from './AmmaCharacterComposite';
import { Dishti3DCanvas } from './dishti3d/Dishti3DCanvas';
import { SafeImage } from './SafeImage';

export type RitualDemoMode = 'sequence' | 'right-hand' | 'transfer' | 'left-hand';

interface DishtiExperienceScreenProps {
  language: AppLanguage;
  step: DishtiStepMeta;
  subBeat: 1 | 2 | 3;
  offering: RitualOffering;
  ammaPhotoUrl: string | null;
  paused: boolean;
  muted: boolean;
  autoPlay: boolean;
  demoMode: RitualDemoMode;
  restartNonce: number;
  onSelectDemoMode: (mode: RitualDemoMode) => void;
  onSubBeatChange: (beat: 1 | 2 | 3) => void;
  onPhaseComplete: () => void;
  onTogglePause: () => void;
  onToggleMute: () => void;
  onRestart: () => void;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function DishtiExperienceScreen({
  language,
  step,
  subBeat,
  offering,
  ammaPhotoUrl,
  paused,
  muted,
  autoPlay,
  demoMode,
  restartNonce,
  onSelectDemoMode,
  onSubBeatChange,
  onPhaseComplete,
  onTogglePause,
  onToggleMute,
  onRestart,
  onClose,
  onPrev,
  onNext,
}: DishtiExperienceScreenProps) {
  const s = APP_STRINGS;
  const copy = getDishtiStepCopy(step, offering, language, subBeat);
  const { phase, index } = step;
  const [fallback2D, setFallback2D] = useState(false);

  const isFinalStep = phase === 'completion-pose';
  const loopCurrentPhase = demoMode !== 'sequence';

  const demoTabs: { id: RitualDemoMode; label: string }[] = [
    { id: 'sequence', label: s.demoFullSequence[language] },
    { id: 'right-hand', label: s.demoRightHand[language] },
    { id: 'transfer', label: s.demoTransfer[language] },
    { id: 'left-hand', label: s.demoLeftHand[language] },
  ];

  return (
    <div className="min-h-dvh lg:min-h-[720px] w-full max-w-md mx-auto bg-surface lg:bg-surface-container-low lg:rounded-2xl lg:border lg:border-outline lg:shadow-sm flex flex-col justify-between pb-4 lg:pb-6 lg:pt-2 overflow-x-hidden">
      {/* Top Toolbar: Sound, Pause, Restart, Counter, Close */}
      <header className="px-3 sm:px-5 pt-3.5 flex items-center justify-between gap-1.5">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Unmute sound' : 'Mute sound'}
            aria-pressed={muted}
            className="inline-flex items-center justify-center w-10 h-10 min-w-[40px] min-h-[40px] rounded-full bg-surface-container border border-outline text-primary-deep hover:bg-surface-container-high transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              {muted ? 'volume_off' : 'volume_up'}
            </span>
          </button>

          <button
            type="button"
            onClick={onTogglePause}
            aria-label={paused ? s.resumeLabel[language] : s.pauseLabel[language]}
            aria-pressed={paused}
            className="inline-flex items-center justify-center w-10 h-10 min-w-[40px] min-h-[40px] rounded-full bg-surface-container border border-outline text-primary-deep hover:bg-surface-container-high transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              {paused ? 'play_arrow' : 'pause'}
            </span>
          </button>

          <button
            type="button"
            onClick={onRestart}
            aria-label="Restart ritual"
            className="inline-flex items-center justify-center w-10 h-10 min-w-[40px] min-h-[40px] rounded-full bg-surface-container border border-outline text-primary-deep hover:bg-surface-container-high transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              replay
            </span>
          </button>
        </div>

        {/* Orange Round Counter Badge */}
        <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-tertiary text-on-tertiary shadow-sm whitespace-nowrap shrink-0">
          <span className="font-label text-[12px] sm:text-[13px] leading-[16px] font-bold tracking-[0.2px] tabular-nums">
            {copy.badgeText}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close ritual and return home"
          className="inline-flex items-center justify-center w-10 h-10 min-w-[40px] min-h-[40px] rounded-full bg-surface-container border border-outline text-primary-deep hover:bg-surface-container-high transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            close
          </span>
        </button>
      </header>

      {/* Instruction Heading */}
      <section className="px-4 sm:px-5 pt-2 text-center flex flex-col items-center gap-0.5">
        <h1 className="font-headline text-[21px] sm:text-[23px] leading-[28px] tracking-[-0.2px] font-semibold text-primary-deep text-balance">
          {copy.heading}
        </h1>
        <p className="font-indic text-[13px] leading-[18px] font-semibold text-primary">
          {offering.name[language]}
        </p>
        <p className="font-body text-[12px] sm:text-[13px] leading-[18px] text-on-surface-variant">
          {copy.subheading}
        </p>
      </section>

      {/* Centerpiece: Real 3D Rigged Character + Independent Arms & Integrated Amma Portrait */}
      <section className="px-3 sm:px-4 flex-1 flex flex-col items-center justify-center relative py-1 min-h-[280px] sm:min-h-[320px]">
        {/* Unobtrusive Top Corner Hand Activity Indicators (anatomical right = -X, anatomical left = +X) */}
        <div className="w-full flex items-center justify-between px-1 pb-1 pointer-events-none z-10">
          <span
            className={`px-2.5 py-0.5 rounded-full border font-label text-[11px] leading-[16px] font-bold transition-colors whitespace-nowrap ${
              step.activeHand === 'right' || step.activeHand === 'transfer'
                ? 'bg-tertiary-container border-tertiary text-on-tertiary-container'
                : 'bg-surface-container border-outline text-on-surface-variant'
            }`}
          >
            {s.demoRightHand[language]}
          </span>
          <span
            className={`px-2.5 py-0.5 rounded-full border font-label text-[11px] leading-[16px] font-bold transition-colors whitespace-nowrap ${
              step.activeHand === 'left' || step.activeHand === 'transfer'
                ? 'bg-primary-container border-primary text-on-primary-container'
                : 'bg-surface-container border-outline text-on-surface-variant'
            }`}
          >
            {s.demoLeftHand[language]}
          </span>
        </div>

        {/* 3D Canvas Stage (with automatic 2D graceful fallback if WebGL is unavailable) */}
        <div className="relative w-full h-[305px] sm:h-[350px] rounded-2xl border border-outline/70 bg-surface overflow-hidden">
          {!fallback2D ? (
            <Dishti3DCanvas
              phase={phase}
              phaseDurationSec={step.durationSec}
              beatCount={step.beatCount}
              offeringId={offering.id}
              ammaPhotoUrl={ammaPhotoUrl}
              paused={paused}
              autoPlay={autoPlay}
              loopCurrentPhase={loopCurrentPhase}
              restartNonce={restartNonce}
              onSubBeatChange={onSubBeatChange}
              onPhaseComplete={onPhaseComplete}
              onFallback2D={() => setFallback2D(true)}
            />
          ) : (
            <div className="relative w-full h-full flex items-center justify-center p-2">
              <AmmaCharacterComposite
                photoUrl={ammaPhotoUrl}
                className="h-full w-auto rounded-2xl"
              />
            </div>
          )}

          {/* Small circular ritual-material preview at bottom-right matching reference */}
          <div className="absolute bottom-3 right-3 w-14 h-14 sm:w-15 sm:h-15 rounded-full border-[3px] border-tertiary bg-[#FFFDF7] shadow-md overflow-hidden z-20 pointer-events-none">
            <SafeImage
              src={offering.imageSrc}
              alt={offering.imageAlt}
              className="w-full h-full object-cover"
              fallbackVariant="offering"
            />
          </div>

          {paused && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-surface-container border border-outline-variant shadow-sm z-20">
              <span className="font-label text-[12px] font-bold text-primary-deep whitespace-nowrap">
                {s.pausedBanner[language]}
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Bottom Progress, Demonstration Switcher & Stage Controls */}
      <footer className="px-3 sm:px-5 flex flex-col gap-2.5">
        {/* Compact Demonstration Mode Tabs: Full Sequence, Right Hand, Transfer, Left Hand */}
        <div
          role="tablist"
          aria-label="Ritual movement focus controls"
          className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-surface-container border border-outline"
        >
          {demoTabs.map((tab) => {
            const active = demoMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectDemoMode(tab.id)}
                className={`px-1.5 py-1.5 rounded-lg font-label text-[11px] leading-[14px] font-bold text-center transition-colors truncate cursor-pointer ${
                  active
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'text-primary-deep hover:bg-surface-container-high'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="rounded-xl bg-surface-container border border-outline p-3 flex flex-col gap-1.5 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-[12px] leading-[16px] font-bold text-primary-deep truncate">
              {copy.stageLabel}
            </span>
            <span
              className={`font-label text-[11px] leading-[16px] font-bold tabular-nums shrink-0 ${
                index >= 2 ? 'text-primary' : 'text-on-tertiary-container'
              }`}
            >
              {copy.counterLabel}
            </span>
          </div>

          <div
            className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden"
            role="progressbar"
            aria-valuenow={step.progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Ritual stage progress"
          >
            <div
              className="h-full rounded-full bg-primary transition-all duration-300 ease-out"
              style={{ width: `${step.progressPercent}%` }}
            />
          </div>

          <p className="font-indic text-[12px] sm:text-[13px] leading-[18px] text-primary-deep">
            {copy.instruction}
            {autoPlay && !paused && demoMode === 'sequence' ? ' · Auto' : ''}
          </p>
        </div>

        {/* Bottom 2-button Navigation Controls */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
          {index === 0 ? (
            <button
              type="button"
              onClick={onTogglePause}
              className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-3 py-2 rounded-full bg-surface-container border border-outline text-primary-deep font-label text-[14px] font-bold hover:bg-surface-container-high transition-colors whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                {paused ? 'play_arrow' : 'pause'}
              </span>
              <span>{paused ? s.resumeLabel[language] : s.pauseLabel[language]}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onPrev}
              className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-3 py-2 rounded-full bg-surface-container border border-outline text-primary-deep font-label text-[14px] font-bold hover:bg-surface-container-high transition-colors whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_back
              </span>
              <span className="truncate">{s.prevStepBtn[language]}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-3 py-2 rounded-full bg-primary text-on-primary font-label text-[14px] font-bold shadow-sm hover:bg-primary-deep transition-colors whitespace-nowrap cursor-pointer"
          >
            <span className="truncate">
              {isFinalStep ? s.completeRitualBtn[language] : s.nextStepBtn[language]}
            </span>
            <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
              {isFinalStep ? 'check' : 'arrow_forward'}
            </span>
          </button>
        </div>
      </footer>
    </div>
  );
}
