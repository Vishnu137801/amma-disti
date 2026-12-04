import { motion } from 'motion/react';
import {
  APP_STRINGS,
  SUPPORTED_LANGUAGES,
  type AppLanguage,
} from '../data/i18n';
import { ASSETS } from '../data/rituals';
import { SafeImage } from './SafeImage';

export type { AppLanguage };

interface WelcomeScreenProps {
  language: AppLanguage;
  onboardingCompleted: boolean;
  ammaPhotoUrl: string | null;
  onChangeLanguage: (lang: AppLanguage) => void;
  onBegin: () => void;
  onOpenOnboarding?: () => void;
}

export function WelcomeScreen({
  language,
  onboardingCompleted,
  ammaPhotoUrl,
  onChangeLanguage,
  onBegin,
  onOpenOnboarding,
}: WelcomeScreenProps) {
  const s = APP_STRINGS;

  return (
    <div className="min-h-dvh w-full bg-surface text-on-surface flex flex-col items-center justify-center lg:py-8 lg:px-6">
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        aria-label="Amma Dishti Welcome"
        className="min-h-dvh lg:min-h-[700px] w-full max-w-md lg:max-w-lg mx-auto bg-surface lg:bg-surface-container-low lg:rounded-3xl lg:border lg:border-outline lg:shadow-sm flex flex-col justify-between px-4 sm:px-6 pt-3 pb-6 lg:px-8 lg:pt-5 lg:pb-7 relative overflow-hidden"
      >
        {/* 1. Small Traditional Mango-Leaf Toranam Decoration + 5-Language Selector */}
        <header className="flex flex-col items-center gap-2.5">
          <div className="w-full" aria-hidden="true">
            <svg
              viewBox="0 0 360 44"
              className="w-full h-9 sm:h-10"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4 6 Q180 24 356 6"
                fill="none"
                stroke="#E7A52A"
                strokeWidth="1.75"
              />
              <path d="M44 10 Q48 27 52 11 Z" fill="#12675C" opacity="0.88" />
              <path d="M84 13 Q88 30 92 14 Z" fill="#07594F" opacity="0.92" />
              <path d="M126 15 Q130 33 134 16 Z" fill="#12675C" opacity="0.88" />
              <path d="M176 16 Q180 36 184 16 Z" fill="#07594F" opacity="0.95" />
              <path d="M226 15 Q230 33 234 16 Z" fill="#12675C" opacity="0.88" />
              <path d="M268 13 Q272 30 276 14 Z" fill="#07594F" opacity="0.92" />
              <path d="M308 10 Q312 27 316 11 Z" fill="#12675C" opacity="0.88" />
              <circle cx="24" cy="9" r="4.5" fill="#F39A24" />
              <circle cx="64" cy="12" r="4" fill="#E7A52A" />
              <circle cx="106" cy="15" r="4.5" fill="#F39A24" />
              <circle cx="154" cy="17" r="4" fill="#E7A52A" />
              <circle cx="206" cy="17" r="4" fill="#E7A52A" />
              <circle cx="254" cy="15" r="4.5" fill="#F39A24" />
              <circle cx="296" cy="12" r="4" fill="#E7A52A" />
              <circle cx="336" cy="9" r="4.5" fill="#F39A24" />
            </svg>
          </div>

          {/* Compact 5-Language Selector */}
          <div
            role="group"
            aria-label="Language selection"
            className="inline-flex flex-wrap items-center justify-center gap-1 p-1 rounded-2xl bg-surface-container border border-outline max-w-full"
          >
            {SUPPORTED_LANGUAGES.map((option) => {
              const active = language === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => onChangeLanguage(option.id)}
                  aria-pressed={active}
                  className={`min-h-[34px] px-2.5 py-1 rounded-xl font-label text-[11px] sm:text-[12px] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    active
                      ? 'bg-primary text-on-primary shadow-xs'
                      : 'text-primary-deep hover:bg-surface-container-high'
                  }`}
                >
                  {option.shortLabel}
                </button>
              );
            })}
          </div>
        </header>

        {/* Center Stack: Logo, App Name, Mother Illustration, Tagline */}
        <div className="flex-1 flex flex-col items-center justify-center text-center py-3 gap-3.5">
          {/* 2. Centered Amma Dishti Lotus Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="w-11 h-11 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center shadow-xs"
            aria-hidden="true"
          >
            <svg viewBox="0 0 48 48" className="w-6 h-6" fill="none">
              <path
                d="M24 8C20.5 14 19.5 21 24 28C28.5 21 27.5 14 24 8Z"
                fill="#12675C"
              />
              <path
                d="M24 28C17 25 12 20 11 14C16 14.5 20.5 19 24 28Z"
                fill="#12675C"
                opacity="0.72"
              />
              <path
                d="M24 28C31 25 36 20 37 14C32 14.5 27.5 19 24 28Z"
                fill="#12675C"
                opacity="0.72"
              />
              <path
                d="M12 31C16 34 32 34 36 31"
                stroke="#E7A52A"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <circle cx="24" cy="36.5" r="2.2" fill="#E7A52A" />
            </svg>
          </motion.div>

          {/* 3. App Name in English & Selected/Telugu Language */}
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-0.5"
          >
            <h1 className="font-display text-[30px] sm:text-[34px] leading-[38px] tracking-[-0.5px] font-semibold text-primary-deep text-balance">
              {language === 'en' ? 'Amma Dishti' : s.appName[language]}
            </h1>
            {language !== 'en' && (
              <p className="font-display text-[17px] leading-[24px] font-medium text-primary">
                Amma Dishti
              </p>
            )}
            {language === 'en' && (
              <p lang="te" className="font-telugu text-[20px] leading-[28px] font-bold text-primary">
                అమ్మ దిష్టి
              </p>
            )}
          </motion.div>

          {/* 4. Subtle Mother-Inspired Illustration with Lotus & Marigold Framing */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center justify-center my-0.5"
          >
            <svg
              viewBox="0 0 220 220"
              className="w-44 h-44 sm:w-48 sm:h-48 pointer-events-none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <circle
                cx="110"
                cy="110"
                r="96"
                fill="#FFF2D5"
                stroke="#F0DFB9"
                strokeWidth="1.5"
              />
              <circle
                cx="110"
                cy="110"
                r="86"
                fill="none"
                stroke="#E7A52A"
                strokeWidth="1.5"
                strokeDasharray="4 6"
                opacity="0.85"
              />
              <path
                d="M110 7C107.5 11.5 107.5 16 110 20C112.5 16 112.5 11.5 110 7Z"
                fill="#12675C"
                opacity="0.7"
              />
              <path
                d="M102 15C105 15 107.5 17 110 20C106.5 19.5 103.5 18 102 15Z"
                fill="#E7A52A"
              />
              <path
                d="M118 15C115 15 112.5 17 110 20C113.5 19.5 116.5 18 118 15Z"
                fill="#E7A52A"
              />
              <circle cx="24" cy="110" r="3" fill="#E7A52A" opacity="0.7" />
              <circle cx="196" cy="110" r="3" fill="#E7A52A" opacity="0.7" />
            </svg>

            <div className="absolute w-32 h-32 sm:w-34 sm:h-34 rounded-full border-4 border-secondary bg-surface overflow-hidden shadow-sm">
              <SafeImage
                src={ammaPhotoUrl || ASSETS.ammaPortrait}
                alt="Loving illustration of Amma smiling warmly"
                className="w-full h-full object-cover"
                fallbackVariant="portrait"
              />
            </div>

            <div
              className="absolute bottom-1 w-8 h-8 rounded-full bg-surface border border-outline-variant flex items-center justify-center shadow-xs"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
                <path d="M12 4C10 8 10 12 12 16C14 12 14 8 12 4Z" fill="#12675C" />
                <path d="M12 16C8 14 6 11 5.5 8C8 8.5 10 11 12 16Z" fill="#E7A52A" />
                <path d="M12 16C16 14 18 11 18.5 8C16 8.5 14 11 12 16Z" fill="#E7A52A" />
              </svg>
            </div>
          </motion.div>

          {/* 5. Tagline in Selected Language + English/Telugu Pairing */}
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-1 max-w-xs px-1"
          >
            <p className="font-indic text-[14px] sm:text-[15px] leading-[22px] font-semibold text-primary text-balance">
              &ldquo;{s.welcomeTagline[language]}&rdquo;
            </p>
            {language !== 'en' && (
              <p className="font-body text-[13px] leading-[20px] text-on-surface-variant text-balance">
                &ldquo;{s.welcomeTagline.en}&rdquo;
              </p>
            )}
            {language === 'en' && (
              <p lang="te" className="font-telugu text-[14px] leading-[22px] font-semibold text-primary text-balance">
                &ldquo;{s.welcomeTagline.te}&rdquo;
              </p>
            )}
          </motion.div>
        </div>

        {/* 6. Primary Button + 7. Privacy Statement */}
        <footer className="flex flex-col items-center gap-3 pt-2">
          <div className="w-full flex flex-col items-center gap-2">
            <motion.button
              type="button"
              onClick={onBegin}
              whileTap={{ scale: 0.98 }}
              className="w-full inline-flex items-center justify-center gap-2 min-h-[50px] px-5 py-3 rounded-full bg-primary text-on-primary font-label text-[15px] sm:text-[16px] leading-[22px] font-bold shadow-sm hover:bg-primary-deep transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
            >
              <span className="truncate">{s.letsBegin[language]}</span>
              <span className="material-symbols-outlined text-[19px] shrink-0" aria-hidden="true">
                arrow_forward
              </span>
            </motion.button>

            {onboardingCompleted && onOpenOnboarding && (
              <button
                type="button"
                onClick={onOpenOnboarding}
                className="min-h-[36px] px-3 py-1 font-label text-[12px] font-bold text-primary hover:text-primary-deep underline underline-offset-4 transition-colors cursor-pointer"
              >
                {s.reviewSetup[language]}
              </button>
            )}
          </div>

          <div className="flex flex-col items-center text-center gap-0.5 px-1 pt-1 border-t border-outline w-full">
            <div className="inline-flex items-center justify-center gap-1.5 text-on-surface-variant pt-2">
              <span
                className="material-symbols-outlined text-[14px] text-primary shrink-0"
                aria-hidden="true"
              >
                lock
              </span>
              <p className="font-indic text-[12px] leading-[17px] text-on-surface-variant">
                {s.privacyNotice[language]}
              </p>
            </div>
            {language !== 'en' && (
              <p className="font-body text-[11px] leading-[16px] text-on-surface-variant/85">
                {s.privacyNotice.en}
              </p>
            )}
          </div>
        </footer>
      </motion.section>
    </div>
  );
}
