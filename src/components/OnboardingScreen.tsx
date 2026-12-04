import { motion } from 'motion/react';
import {
  APP_STRINGS,
  SUPPORTED_LANGUAGES,
  type AppLanguage,
} from '../data/i18n';

interface OnboardingScreenProps {
  language: AppLanguage;
  onChangeLanguage: (lang: AppLanguage) => void;
  onBack: () => void;
  onContinue: () => void;
}

export function OnboardingScreen({
  language,
  onChangeLanguage,
  onBack,
  onContinue,
}: OnboardingScreenProps) {
  const s = APP_STRINGS;

  return (
    <div className="min-h-dvh w-full bg-surface text-on-surface flex flex-col items-center justify-center lg:py-8 lg:px-6">
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        aria-label="Language Selection"
        className="min-h-dvh lg:min-h-[700px] w-full max-w-md lg:max-w-lg mx-auto bg-surface lg:bg-surface-container-low lg:rounded-3xl lg:border lg:border-outline lg:shadow-sm flex flex-col justify-between px-4 sm:px-5 pt-4 pb-6 lg:px-8 lg:py-7"
      >
        {/* Top Navigation Row */}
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

          <span className="font-label text-[12px] font-bold text-on-surface-variant tracking-[0.2px] truncate">
            {s.languageTitle[language]}
          </span>

          <div className="w-11 h-11" aria-hidden="true" />
        </header>

        {/* Main Content */}
        <div className="flex-1 flex flex-col justify-center gap-4 py-4">
          <div className="flex flex-col gap-1 text-center">
            <h1 className="font-display text-[24px] sm:text-[26px] leading-[32px] font-semibold text-primary-deep text-balance">
              {s.languageTitle[language]}
            </h1>
            <p className="font-body text-[13px] sm:text-[14px] leading-[20px] text-on-surface-variant">
              {s.languageSubtitle[language]}
            </p>
          </div>

          {/* All 5 Language Cards */}
          <div role="radiogroup" aria-label="Preferred language" className="flex flex-col gap-2">
            {SUPPORTED_LANGUAGES.map((item) => {
              const selected = language === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => onChangeLanguage(item.id)}
                  className={`w-full min-h-[56px] p-3 rounded-2xl border text-left flex items-center justify-between gap-3 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    selected
                      ? 'bg-surface-container border-primary shadow-xs'
                      : 'bg-surface-container-low border-outline hover:bg-surface-container'
                  }`}
                >
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <div className="flex items-baseline gap-2">
                      <span className="font-indic text-[15px] leading-[21px] font-bold text-primary-deep">
                        {item.nativeLabel}
                      </span>
                      {item.id !== 'en' && (
                        <span className="font-body text-[12px] text-on-surface-variant">
                          {item.englishName}
                        </span>
                      )}
                    </div>
                    <span className="font-indic text-[12px] leading-[17px] text-on-surface-variant truncate">
                      {item.subtitle}
                    </span>
                  </div>

                  <span
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                      selected
                        ? 'border-primary bg-primary text-on-primary'
                        : 'border-outline-variant bg-surface'
                    }`}
                    aria-hidden="true"
                  >
                    {selected && (
                      <span className="material-symbols-outlined text-[15px]">check</span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer CTA */}
        <footer className="pt-2">
          <motion.button
            type="button"
            onClick={onContinue}
            whileTap={{ scale: 0.98 }}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[50px] px-6 py-3 rounded-full bg-primary text-on-primary font-label text-[15px] sm:text-[16px] font-bold shadow-sm hover:bg-primary-deep transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
          >
            <span className="truncate">{s.continueBtn[language]}</span>
            <span className="material-symbols-outlined text-[19px] shrink-0" aria-hidden="true">
              arrow_forward
            </span>
          </motion.button>
        </footer>
      </motion.section>
    </div>
  );
}
