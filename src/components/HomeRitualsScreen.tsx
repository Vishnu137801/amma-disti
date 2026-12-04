import { useState } from 'react';
import {
  APP_STRINGS,
  SUPPORTED_LANGUAGES,
  type AppLanguage,
} from '../data/i18n';
import { ASSETS, RITUAL_OFFERINGS, type RitualId } from '../data/rituals';
import type { SavedPhoto, SavedVoice } from '../utils/storage';
import { SafeImage } from './SafeImage';

interface HomeRitualsScreenProps {
  language: AppLanguage;
  selectedOfferingId: RitualId;
  completedCount: number;
  savedPhotos: SavedPhoto[];
  activePhotoId: string | null;
  savedVoices: SavedVoice[];
  activeVoiceId: string | null;
  onChangeLanguage: (lang: AppLanguage) => void;
  onSelectOffering: (id: RitualId) => void;
  onStartPreparation: (id: RitualId) => void;
  onOpenPhotoSetup: () => void;
  onOpenVoiceSetup: () => void;
  onDeletePhoto: (id: string) => void;
  onDeleteVoice: (id: string) => void;
  onResetAllData: () => void;
}

export function HomeRitualsScreen({
  language,
  selectedOfferingId,
  completedCount,
  savedPhotos,
  activePhotoId,
  savedVoices,
  activeVoiceId,
  onChangeLanguage,
  onSelectOffering,
  onStartPreparation,
  onOpenPhotoSetup,
  onOpenVoiceSetup,
  onDeletePhoto,
  onDeleteVoice,
  onResetAllData,
}: HomeRitualsScreenProps) {
  const s = APP_STRINGS;
  const [storageOpen, setStorageOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const activePhoto = savedPhotos.find((p) => p.id === activePhotoId) ?? null;
  const activeVoice = savedVoices.find((v) => v.id === activeVoiceId) ?? null;

  return (
    <div className="min-h-dvh w-full max-w-5xl mx-auto px-4 sm:px-5 py-5 lg:py-8 flex flex-col gap-6">
      {/* Top Bar */}
      <header className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-outline">
        <span className="font-display text-[20px] sm:text-[22px] leading-[28px] font-bold text-primary-deep whitespace-nowrap shrink-0">
          {s.appName[language]}
        </span>

        {/* Inline 5-Language Switcher */}
        <div
          role="group"
          aria-label="Language"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-surface-container border border-outline"
        >
          {SUPPORTED_LANGUAGES.map((opt) => {
            const active = language === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeLanguage(opt.id)}
                aria-pressed={active}
                className={`min-h-[32px] px-2 py-1 rounded-lg font-label text-[11px] font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'text-primary-deep hover:bg-surface-container-high'
                }`}
              >
                {opt.shortLabel}
              </button>
            );
          })}
        </div>
      </header>

      {/* Hero Greeting from Amma */}
      <section className="rounded-2xl bg-surface-container border border-outline p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 shadow-sm">
        <div className="relative shrink-0">
          <div className="w-22 h-22 sm:w-24 sm:h-24 rounded-full bg-secondary-container border-2 border-secondary flex items-center justify-center">
            <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-full border-3 border-tertiary overflow-hidden bg-surface">
              <SafeImage
                src={activePhoto ? activePhoto.dataUrl : ASSETS.ammaPortrait}
                alt={activePhoto ? activePhoto.name : 'Amma portrait'}
                className="w-full h-full object-cover"
                fallbackVariant="portrait"
              />
            </div>
          </div>
        </div>

        <div className="flex-1 text-center sm:text-left flex flex-col gap-1.5 min-w-0">
          <p className="font-indic text-[15px] leading-[22px] font-semibold text-primary">
            {s.homeGreeting[language]}
          </p>
          <h1 className="font-display text-[24px] sm:text-[28px] leading-[32px] sm:leading-[36px] font-semibold text-primary-deep text-balance">
            {s.homeTitle[language]}
          </h1>
          <p className="font-body text-[13px] sm:text-[14px] leading-[20px] text-on-surface-variant max-w-xl">
            {s.homeSubtitle[language]}
          </p>
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1 text-[12px] text-on-surface-variant">
            <span className="tabular-nums font-bold text-primary-deep">
              {completedCount} {completedCount === 1 ? 'blessing' : 'blessings'}
            </span>
            <span aria-hidden="true">·</span>
            <span>{activeVoice ? activeVoice.name : 'Guided Voice'}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onStartPreparation(selectedOfferingId)}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-full bg-primary text-on-primary font-label text-[14px] sm:text-[15px] font-bold shadow-sm hover:bg-primary-deep transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="truncate">{s.beginRitual[language]}</span>
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </section>

      {/* Photo, Voice & Saved Data Toolbar */}
      <section className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenPhotoSetup}
          className="min-h-[44px] px-4 py-2 rounded-full bg-surface-container border border-outline text-primary-deep font-label text-[12px] sm:text-[13px] font-bold hover:bg-surface-container-high transition-colors inline-flex items-center gap-1.5 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
            account_circle
          </span>
          <span>{s.choosePhotoVoice[language]}</span>
        </button>

        <button
          type="button"
          onClick={onOpenVoiceSetup}
          className="min-h-[44px] px-4 py-2 rounded-full bg-surface-container border border-outline text-primary-deep font-label text-[12px] sm:text-[13px] font-bold hover:bg-surface-container-high transition-colors inline-flex items-center gap-1.5 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
            mic
          </span>
          <span>{s.voiceTitle[language]}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setStorageOpen((prev) => !prev);
            setConfirmReset(false);
          }}
          aria-expanded={storageOpen}
          className="min-h-[44px] px-4 py-2 rounded-full bg-surface-container-low border border-outline text-primary-deep font-label text-[12px] sm:text-[13px] font-bold hover:bg-surface-container transition-colors inline-flex items-center gap-1.5 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
            folder_managed
          </span>
          <span>{s.manageSavedData[language]}</span>
        </button>
      </section>

      {/* Expandable Saved Files & Reset Panel */}
      {storageOpen && (
        <section
          aria-label={s.savedDataTitle[language]}
          className="rounded-2xl bg-surface-container border border-outline p-4 sm:p-5 flex flex-col gap-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-title text-[15px] font-bold text-primary-deep">
              {s.savedDataTitle[language]}
            </h2>
            <button
              type="button"
              onClick={() => {
                if (!confirmReset) {
                  setConfirmReset(true);
                  return;
                }
                setConfirmReset(false);
                setStorageOpen(false);
                onResetAllData();
              }}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-full font-label text-[12px] font-bold transition-colors cursor-pointer ${
                confirmReset
                  ? 'bg-error text-on-error'
                  : 'bg-error-container text-on-error-container hover:bg-error hover:text-on-error'
              }`}
            >
              {confirmReset ? s.resetConfirm[language] : s.resetAllData[language]}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Saved Photos */}
            <div className="rounded-xl bg-surface-container-low border border-outline p-3 flex flex-col gap-2">
              <div className="flex items-center justify-between text-[12px] font-bold text-primary-deep">
                <span>{s.savedPhotosCount[language]}</span>
                <span className="tabular-nums">{savedPhotos.length}</span>
              </div>
              {savedPhotos.length === 0 ? (
                <p className="text-[12px] text-on-surface-variant">{s.noPhotosNotice[language]}</p>
              ) : (
                <div className="flex flex-col gap-1.5">
                  {savedPhotos.map((p) => (
                    <div key={p.id} className="flex items-center justify-between gap-2 py-1">
                      <div className="flex items-center gap-2 min-w-0">
                        <img
                          src={p.dataUrl}
                          alt={p.name}
                          className="w-8 h-8 rounded-full object-cover border border-outline-variant shrink-0"
                        />
                        <span className="text-[12px] font-medium text-on-surface truncate">
                          {p.name}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeletePhoto(p.id)}
                        className="min-h-[34px] px-2.5 rounded-full text-[11px] font-bold text-error hover:bg-error-container cursor-pointer shrink-0"
                      >
                        {s.deleteItem[language]}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Saved Voice Recordings */}
            <div className="rounded-xl bg-surface-container-low border border-outline p-3 flex flex-col gap-2">
              <div className="flex items-center justify-between text-[12px] font-bold text-primary-deep">
                <span>{s.savedVoicesCount[language]}</span>
                <span className="tabular-nums">{savedVoices.length}</span>
              </div>
              {savedVoices.length === 0 ? (
                <p className="text-[12px] text-on-surface-variant">{s.noRecordingNotice[language]}</p>
              ) : (
                <div className="flex flex-col gap-1.5">
                  {savedVoices.map((v) => (
                    <div key={v.id} className="flex items-center justify-between gap-2 py-1">
                      <span className="text-[12px] font-medium text-on-surface truncate">
                        {v.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => onDeleteVoice(v.id)}
                        className="min-h-[34px] px-2.5 rounded-full text-[11px] font-bold text-error hover:bg-error-container cursor-pointer shrink-0"
                      >
                        {s.deleteItem[language]}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* All 5 Ritual Offerings Grid */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-headline text-[19px] sm:text-[20px] leading-[26px] font-semibold text-primary-deep">
            {s.selectRitualTitle[language]}
          </h2>
          <span className="font-body text-[12px] text-on-surface-variant">
            5 rituals · 5 stages
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {RITUAL_OFFERINGS.map((item) => {
            const isSelected = item.id === selectedOfferingId;
            return (
              <div
                key={item.id}
                className={`rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-4 transition-colors ${
                  isSelected
                    ? 'bg-surface-container border-primary shadow-sm'
                    : 'bg-surface-container-low border-outline hover:border-outline-variant'
                }`}
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 overflow-hidden bg-surface shrink-0 ${
                        isSelected ? 'border-tertiary' : 'border-outline-variant'
                      }`}
                    >
                      <SafeImage
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        className="w-full h-full object-cover"
                        fallbackVariant="offering"
                      />
                    </div>

                    <div className="flex flex-col min-w-0">
                      <h3 className="font-title text-[16px] leading-[22px] font-bold text-primary-deep">
                        {item.name[language]}
                      </h3>
                      {language !== 'en' && (
                        <span className="font-body text-[12px] text-primary truncate">
                          {item.name.en}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="font-body text-[13px] leading-[20px] text-on-surface-variant">
                    {item.subtitle[language]}
                  </p>

                  <div className="flex flex-wrap items-center gap-1.5 text-[12px] text-on-surface-variant">
                    <span>{item.occasion[language]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{item.durationLabel}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-outline">
                  <button
                    type="button"
                    onClick={() => onSelectOffering(item.id)}
                    className={`min-h-[44px] px-2.5 py-2 rounded-full font-label text-[12px] sm:text-[13px] font-bold border transition-colors whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? 'bg-primary-container border-primary text-on-primary-container'
                        : 'bg-surface border-outline text-primary-deep hover:bg-surface-container'
                    }`}
                  >
                    {isSelected ? 'Selected' : 'Select'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onStartPreparation(item.id)}
                    className="min-h-[44px] px-2.5 py-2 rounded-full bg-primary text-on-primary font-label text-[12px] sm:text-[13px] font-bold hover:bg-primary-deep transition-colors whitespace-nowrap cursor-pointer truncate"
                  >
                    {s.beginRitual[language]}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
