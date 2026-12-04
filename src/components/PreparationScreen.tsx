import { motion } from 'motion/react';
import { useState } from 'react';
import { APP_STRINGS, type AppLanguage } from '../data/i18n';
import type { RitualOffering } from '../data/rituals';
import { SafeImage } from './SafeImage';

interface PreparationScreenProps {
  language: AppLanguage;
  offering: RitualOffering;
  onBack: () => void;
  onNext: () => void;
}

export function PreparationScreen({
  language,
  offering,
  onBack,
  onNext,
}: PreparationScreenProps) {
  const s = APP_STRINGS;
  const materials = offering.materials[language];
  const [checkedItems, setCheckedItems] = useState<boolean[]>(() =>
    materials.map(() => false)
  );

  const toggleItem = (idx: number) => {
    setCheckedItems((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  return (
    <div className="min-h-dvh w-full bg-surface text-on-surface flex flex-col items-center justify-center lg:py-8 lg:px-4">
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        aria-label="Ritual Preparation"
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
            {s.preparationTitle[language]}
          </span>

          <div className="w-11 h-11" aria-hidden="true" />
        </header>

        <div className="flex-1 flex flex-col justify-center gap-4 py-4">
          {/* Selected Offering Header */}
          <div className="flex items-center gap-3.5 rounded-2xl bg-surface-container border border-outline p-3.5">
            <div className="w-16 h-16 rounded-full border-2 border-tertiary overflow-hidden bg-surface shrink-0">
              <SafeImage
                src={offering.imageSrc}
                alt={offering.imageAlt}
                className="w-full h-full object-cover"
                fallbackVariant="offering"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <h1 className="font-display text-[20px] leading-[26px] font-semibold text-primary-deep">
                {offering.name[language]}
              </h1>
              <p className="font-body text-[12px] leading-[18px] text-on-surface-variant">
                {offering.occasion[language]} · {offering.durationLabel}
              </p>
            </div>
          </div>

          {/* Materials Checklist */}
          <div className="rounded-2xl bg-surface-container-low border border-outline p-4 flex flex-col gap-2.5">
            <h2 className="font-title text-[14px] font-bold text-primary-deep">
              {s.materialsNeeded[language]}
            </h2>
            <div className="flex flex-col gap-2">
              {materials.map((item, idx) => {
                const checked = checkedItems[idx] ?? false;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleItem(idx)}
                    aria-pressed={checked}
                    className={`w-full min-h-[44px] p-2.5 rounded-xl border text-left flex items-center gap-3 transition-colors cursor-pointer ${
                      checked
                        ? 'bg-primary-container/50 border-primary'
                        : 'bg-surface border-outline hover:bg-surface-container'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                        checked
                          ? 'bg-primary border-primary text-on-primary'
                          : 'border-outline-variant bg-surface'
                      }`}
                      aria-hidden="true"
                    >
                      {checked && (
                        <span className="material-symbols-outlined text-[14px]">check</span>
                      )}
                    </span>
                    <span className="font-body text-[13px] leading-[19px] text-on-surface">
                      {item}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Safety Guidance */}
          <div className="rounded-2xl bg-warning-container border border-outline-variant p-3.5 flex items-start gap-2.5">
            <span
              className="material-symbols-outlined text-[20px] text-warning shrink-0 pt-0.5"
              aria-hidden="true"
            >
              health_and_safety
            </span>
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="font-label text-[12px] font-bold text-on-warning-container">
                {s.safetyNoteLabel[language]}
              </span>
              <p className="font-body text-[12px] leading-[18px] text-on-warning-container">
                {offering.safetyNote[language]}
              </p>
            </div>
          </div>
        </div>

        <footer>
          <button
            type="button"
            onClick={onNext}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[50px] px-5 py-3 rounded-full bg-primary text-on-primary font-label text-[15px] font-bold shadow-sm hover:bg-primary-deep transition-colors cursor-pointer"
          >
            <span className="truncate">{s.nextAddVoice[language]}</span>
            <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </footer>
      </motion.section>
    </div>
  );
}
