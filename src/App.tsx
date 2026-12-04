import { MotionConfig } from 'motion/react';
import { useCallback, useEffect, useState } from 'react';
import { DesktopCompanionPanel } from './components/DesktopCompanionPanel';
import {
  DishtiExperienceScreen,
  type RitualDemoMode,
} from './components/DishtiExperienceScreen';
import { HomeRitualsScreen } from './components/HomeRitualsScreen';
import { OnboardingScreen } from './components/OnboardingScreen';
import { PhotoEditorScreen } from './components/PhotoEditorScreen';
import { PhotoPreviewScreen } from './components/PhotoPreviewScreen';
import { PhotoSelectionScreen } from './components/PhotoSelectionScreen';
import { PositioningScreen } from './components/PositioningScreen';
import { PreparationScreen } from './components/PreparationScreen';
import { RitualCompletionScreen } from './components/RitualCompletionScreen';
import { VoiceSetupScreen } from './components/VoiceSetupScreen';
import { WelcomeScreen, type AppLanguage } from './components/WelcomeScreen';
import {
  DISHTI_STEPS,
  RITUAL_OFFERINGS,
  getDishtiStepCopy,
  type RitualId,
} from './data/rituals';
import {
  playSoftBell,
  speakAmmaMessage,
  stopVoicePlayback,
} from './utils/audio';
import {
  clearAllPersistedData,
  loadPersistedState,
  persistCompletedCount,
  persistLanguage,
  persistOnboardingCompleted,
  persistPhotos,
  persistSelectedRitual,
  persistVoices,
  type PhotoCropState,
  type SavedPhoto,
  type SavedVoice,
} from './utils/storage';

type AppScreen =
  | 'welcome'
  | 'language'
  | 'photo-select'
  | 'photo-editor'
  | 'photo-preview'
  | 'home'
  | 'preparation'
  | 'voice'
  | 'positioning'
  | 'ritual'
  | 'complete';

export default function App() {
  const [initial] = useState(() => loadPersistedState());

  const [screen, setScreen] = useState<AppScreen>('welcome');
  const [language, setLanguage] = useState<AppLanguage>(initial.language);
  const [onboardingCompleted, setOnboardingCompleted] = useState<boolean>(
    initial.onboardingCompleted
  );
  const [offeringId, setOfferingId] = useState<RitualId>(initial.selectedRitualId);
  const [completedCount, setCompletedCount] = useState<number>(initial.completedCount);

  const [savedPhotos, setSavedPhotos] = useState<SavedPhoto[]>(initial.photos);
  const [activePhotoId, setActivePhotoId] = useState<string | null>(initial.activePhotoId);
  const [photoReturnScreen, setPhotoReturnScreen] = useState<'language' | 'home'>('home');
  const [draftPhoto, setDraftPhoto] = useState<{
    id?: string;
    dataUrl: string;
    croppedDataUrl?: string;
    name: string;
    crop?: PhotoCropState;
  } | null>(null);

  const [savedVoices, setSavedVoices] = useState<SavedVoice[]>(initial.voices);
  const [activeVoiceId, setActiveVoiceId] = useState<string | null>(initial.activeVoiceId);
  const [voiceContext, setVoiceContext] = useState<'onboarding' | 'home-setup' | 'preparation'>(
    'preparation'
  );

  const [stepIndex, setStepIndex] = useState<number>(0);
  const [subBeat, setSubBeat] = useState<1 | 2 | 3>(1);
  const [demoMode, setDemoMode] = useState<RitualDemoMode>('sequence');
  const [restartNonce, setRestartNonce] = useState<number>(0);
  const [paused, setPaused] = useState<boolean>(false);
  const [muted, setMuted] = useState<boolean>(false);
  const [autoPlay, setAutoPlay] = useState<boolean>(true);
  const [isPlayingVoice, setIsPlayingVoice] = useState<boolean>(false);

  const activeOffering =
    RITUAL_OFFERINGS.find((o) => o.id === offeringId) ?? RITUAL_OFFERINGS[0];
  const activeStep = DISHTI_STEPS[stepIndex] ?? DISHTI_STEPS[0];
  const activePhoto = savedPhotos.find((p) => p.id === activePhotoId) ?? null;
  const activeVoice = savedVoices.find((v) => v.id === activeVoiceId) ?? null;

  const handleChangeLanguage = useCallback((nextLang: AppLanguage) => {
    setLanguage(nextLang);
    persistLanguage(nextLang);
  }, []);

  const handleSelectOffering = useCallback((id: RitualId) => {
    setOfferingId(id);
    persistSelectedRitual(id);
  }, []);

  // Photo handlers
  const handlePickPhotoForEditor = useCallback((rawDataUrl: string, suggestedName: string) => {
    setDraftPhoto({ dataUrl: rawDataUrl, name: suggestedName });
    setScreen('photo-editor');
  }, []);

  const handleReopenEditor = useCallback((photo: SavedPhoto) => {
    setDraftPhoto({
      id: photo.id,
      dataUrl: photo.sourceDataUrl || photo.dataUrl,
      name: photo.name,
      crop: photo.crop,
    });
    setScreen('photo-editor');
  }, []);

  const handleSaveCroppedPhoto = useCallback(
    (
      croppedDataUrl: string,
      name: string,
      crop: PhotoCropState,
      sourceDataUrl: string
    ) => {
      // Hold positioned crop in draft state and open the Live Amma Character Preview screen
      setDraftPhoto((prev) => ({
        id: prev?.id,
        dataUrl: sourceDataUrl,
        croppedDataUrl,
        name,
        crop,
      }));
      setScreen('photo-preview');
    },
    []
  );

  const handleConfirmPreviewPhoto = useCallback(() => {
    if (!draftPhoto) return;
    const finalDataUrl = draftPhoto.croppedDataUrl || draftPhoto.dataUrl;
    const finalCrop = draftPhoto.crop;
    const finalSource = draftPhoto.dataUrl;

    let nextPhotos: SavedPhoto[];
    let nextActiveId: string;

    if (draftPhoto.id) {
      nextActiveId = draftPhoto.id;
      nextPhotos = savedPhotos.map((p) =>
        p.id === draftPhoto.id
          ? {
              ...p,
              name: draftPhoto.name,
              dataUrl: finalDataUrl,
              sourceDataUrl: finalSource,
              crop: finalCrop,
            }
          : p
      );
    } else {
      const newPhoto: SavedPhoto = {
        id: `photo_${Date.now()}`,
        name: draftPhoto.name,
        dataUrl: finalDataUrl,
        sourceDataUrl: finalSource,
        crop: finalCrop,
        createdAt: Date.now(),
      };
      nextActiveId = newPhoto.id;
      nextPhotos = [newPhoto, ...savedPhotos];
    }

    persistPhotos(nextPhotos, nextActiveId);
    setSavedPhotos(nextPhotos);
    setActivePhotoId(nextActiveId);
    setDraftPhoto(null);

    // Proceed to next onboarding step: Add Amma's Voice
    setVoiceContext(photoReturnScreen === 'language' ? 'onboarding' : 'home-setup');
    setScreen('voice');
  }, [draftPhoto, savedPhotos, photoReturnScreen]);

  const handleSelectSavedPhoto = useCallback(
    (photoId: string | null) => {
      setActivePhotoId(photoId);
      persistPhotos(savedPhotos, photoId);
    },
    [savedPhotos]
  );

  const handleDeletePhoto = useCallback(
    (photoId: string) => {
      const nextPhotos = savedPhotos.filter((p) => p.id !== photoId);
      const nextActive =
        activePhotoId === photoId ? nextPhotos[0]?.id ?? null : activePhotoId;
      setSavedPhotos(nextPhotos);
      setActivePhotoId(nextActive);
      persistPhotos(nextPhotos, nextActive);
    },
    [savedPhotos, activePhotoId]
  );

  // Voice handlers
  const handleSaveVoice = useCallback(
    (voice: SavedVoice) => {
      const nextVoices = [voice, ...savedVoices];
      persistVoices(nextVoices, voice.id);
      setSavedVoices(nextVoices);
      setActiveVoiceId(voice.id);
    },
    [savedVoices]
  );

  const handleSelectVoice = useCallback(
    (voiceId: string | null) => {
      setActiveVoiceId(voiceId);
      persistVoices(savedVoices, voiceId);
    },
    [savedVoices]
  );

  const handleDeleteVoice = useCallback(
    (voiceId: string) => {
      const nextVoices = savedVoices.filter((v) => v.id !== voiceId);
      const nextActive =
        activeVoiceId === voiceId ? nextVoices[0]?.id ?? null : activeVoiceId;
      setSavedVoices(nextVoices);
      setActiveVoiceId(nextActive);
      persistVoices(nextVoices, nextActive);
    },
    [savedVoices, activeVoiceId]
  );

  // Reset all data
  const handleResetAllData = useCallback(() => {
    stopVoicePlayback();
    setIsPlayingVoice(false);
    clearAllPersistedData();
    setLanguage('te');
    setOnboardingCompleted(false);
    setOfferingId('coconut-camphor');
    setCompletedCount(0);
    setSavedPhotos([]);
    setActivePhotoId(null);
    setSavedVoices([]);
    setActiveVoiceId(null);
    setStepIndex(0);
    setPaused(false);
    setScreen('welcome');
  }, []);

  // Audio synchronization helper for ritual transitions
  const announceStep = useCallback(
    (idx: number, isMuted: boolean) => {
      const targetStep = DISHTI_STEPS[idx] ?? DISHTI_STEPS[0];
      const copy = getDishtiStepCopy(targetStep, activeOffering, language);
      if (isMuted) return;
      speakAmmaMessage(copy.voiceCue, language, {
        muted: isMuted,
        preferCustomVoice: false,
        bellVariant: 'step',
      });
    },
    [activeOffering, language]
  );

  const completeRitual = useCallback(() => {
    stopVoicePlayback();
    setIsPlayingVoice(false);
    setScreen('complete');
    playSoftBell('complete', muted);
    setCompletedCount((prev) => {
      const next = prev + 1;
      persistCompletedCount(next);
      return next;
    });
  }, [muted]);

  const handleNextStep = useCallback(() => {
    setSubBeat(1);
    if (stepIndex < DISHTI_STEPS.length - 1) {
      const nextIdx = stepIndex + 1;
      setStepIndex(nextIdx);
      announceStep(nextIdx, muted);
    } else {
      completeRitual();
    }
  }, [stepIndex, muted, announceStep, completeRitual]);

  const handlePrevStep = useCallback(() => {
    setSubBeat(1);
    if (stepIndex > 0) {
      const prevIdx = stepIndex - 1;
      setStepIndex(prevIdx);
      announceStep(prevIdx, muted);
    }
  }, [stepIndex, muted, announceStep]);

  const handleRestartRitual = useCallback(() => {
    stopVoicePlayback();
    setIsPlayingVoice(false);
    setPaused(false);
    setDemoMode('sequence');
    setAutoPlay(true);
    setStepIndex(0);
    setSubBeat(1);
    setRestartNonce((n) => n + 1);
    setScreen('ritual');
    announceStep(0, muted);
  }, [muted, announceStep]);

  const handleSelectDemoMode = useCallback(
    (nextMode: RitualDemoMode) => {
      stopVoicePlayback();
      setIsPlayingVoice(false);
      setPaused(false);
      setDemoMode(nextMode);
      setSubBeat(1);
      setRestartNonce((n) => n + 1);

      let targetIndex = 0;
      if (nextMode === 'sequence') {
        setAutoPlay(true);
        targetIndex = 0;
      } else if (nextMode === 'right-hand') {
        targetIndex = 0; // Starts on Head Rotation / Right-Hand circles (User can Next to Right-Side sweep)
      } else if (nextMode === 'transfer') {
        targetIndex = 2; // Transfer Right -> Left
      } else if (nextMode === 'left-hand') {
        targetIndex = 3; // Left-Side 3x sweep
      }

      setStepIndex(targetIndex);
      announceStep(targetIndex, muted);
    },
    [muted, announceStep]
  );

  const handleSubBeatChange = useCallback(
    (beat: 1 | 2 | 3) => {
      setSubBeat(beat);
      if (muted || paused) return;

      const curPhase = activeStep.phase;
      if (curPhase === 'mouth-gesture') {
        const beatCueMap: Record<AppLanguage, string[]> = {
          te: ['ఒకటి...', 'రెండు...', 'మూడు — దిష్టి పోయింది.'],
          en: ['One...', 'Two...', 'Three — be calm and bright.'],
          hi: ['एक...', 'दो...', 'तीन — सब शुभ हो।'],
          ta: ['ஒன்று...', 'இரண்டு...', 'மூன்று — நலம் பெருகட்டும்.'],
          kn: ['ಒಂದು...', 'ಎರಡು...', 'ಮೂರು — ಶುಭವಾಗಲಿ.'],
        };
        speakAmmaMessage(beatCueMap[language][beat - 1], language, {
          muted,
          preferCustomVoice: false,
          bellVariant: 'step',
        });
      } else {
        playSoftBell('step', muted);
      }
    },
    [activeStep.phase, language, muted, paused]
  );

  const handleTogglePause = useCallback(() => {
    setPaused((prev) => {
      const next = !prev;
      if (next) {
        stopVoicePlayback();
        setIsPlayingVoice(false);
      } else {
        announceStep(stepIndex, muted);
      }
      return next;
    });
  }, [stepIndex, muted, announceStep]);

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      if (next) {
        stopVoicePlayback();
        setIsPlayingVoice(false);
      }
      return next;
    });
  }, []);

  const handleCloseToHome = useCallback(() => {
    stopVoicePlayback();
    setIsPlayingVoice(false);
    setScreen('home');
  }, []);

  const handleStartPreparation = useCallback(
    (id: RitualId) => {
      handleSelectOffering(id);
      setScreen('preparation');
    },
    [handleSelectOffering]
  );

  const handleStartDishtiFromPositioning = useCallback(() => {
    stopVoicePlayback();
    setIsPlayingVoice(false);
    setDemoMode('sequence');
    setAutoPlay(true);
    setStepIndex(0);
    setSubBeat(1);
    setRestartNonce((n) => n + 1);
    setPaused(false);
    setScreen('ritual');
    announceStep(0, muted);
  }, [muted, announceStep]);

  const handleToggleCompletionVoice = useCallback(() => {
    if (isPlayingVoice) {
      stopVoicePlayback();
      setIsPlayingVoice(false);
      return;
    }

    speakAmmaMessage(activeOffering.closingBlessing[language], language, {
      muted: false,
      customVoiceDataUrl: activeVoice?.dataUrl ?? null,
      preferCustomVoice: Boolean(activeVoice),
      bellVariant: 'complete',
      onStart: () => {
        setMuted(false);
        setIsPlayingVoice(true);
      },
      onEnd: () => {
        setIsPlayingVoice(false);
      },
    });
  }, [isPlayingVoice, activeOffering, language, activeVoice]);

  useEffect(() => {
    return () => {
      stopVoicePlayback();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {screen === 'welcome' && (
        <main className="min-h-dvh bg-surface text-on-surface">
          <WelcomeScreen
            language={language}
            onboardingCompleted={onboardingCompleted}
            ammaPhotoUrl={activePhoto?.dataUrl ?? null}
            onChangeLanguage={handleChangeLanguage}
            onBegin={() => {
              if (onboardingCompleted) {
                setScreen('home');
              } else {
                setScreen('language');
              }
            }}
            onOpenOnboarding={() => setScreen('language')}
          />
        </main>
      )}

      {screen === 'language' && (
        <main className="min-h-dvh bg-surface text-on-surface">
          <OnboardingScreen
            language={language}
            onChangeLanguage={handleChangeLanguage}
            onBack={() => setScreen('welcome')}
            onContinue={() => {
              setPhotoReturnScreen('language');
              setScreen('photo-select');
            }}
          />
        </main>
      )}

      {screen === 'photo-select' && (
        <main className="min-h-dvh bg-surface text-on-surface">
          <PhotoSelectionScreen
            language={language}
            savedPhotos={savedPhotos}
            activePhotoId={activePhotoId}
            onBack={() => setScreen(photoReturnScreen)}
            onPickForEditor={handlePickPhotoForEditor}
            onReopenEditor={handleReopenEditor}
            onSelectSavedPhoto={handleSelectSavedPhoto}
            onDeletePhoto={handleDeletePhoto}
            onContinue={() => {
              setVoiceContext(photoReturnScreen === 'language' ? 'onboarding' : 'home-setup');
              setScreen('voice');
            }}
          />
        </main>
      )}

      {screen === 'photo-editor' && draftPhoto && (
        <main className="min-h-dvh bg-surface text-on-surface">
          <PhotoEditorScreen
            language={language}
            rawDataUrl={draftPhoto.dataUrl}
            initialName={draftPhoto.name}
            initialCrop={draftPhoto.crop}
            onCancel={() => {
              setDraftPhoto(null);
              setScreen('photo-select');
            }}
            onSaveCroppedPhoto={handleSaveCroppedPhoto}
          />
        </main>
      )}

      {screen === 'photo-preview' && draftPhoto && (
        <main className="min-h-dvh bg-surface text-on-surface">
          <PhotoPreviewScreen
            language={language}
            croppedPhotoUrl={draftPhoto.croppedDataUrl || draftPhoto.dataUrl}
            offering={
              onboardingCompleted || photoReturnScreen === 'home'
                ? activeOffering
                : null
            }
            onChangePhoto={() => {
              setScreen('photo-select');
            }}
            onAdjustPhoto={() => {
              setScreen('photo-editor');
            }}
            onConfirmContinue={handleConfirmPreviewPhoto}
          />
        </main>
      )}

      {screen === 'home' && (
        <main className="min-h-dvh bg-surface text-on-surface">
          <HomeRitualsScreen
            language={language}
            selectedOfferingId={offeringId}
            completedCount={completedCount}
            savedPhotos={savedPhotos}
            activePhotoId={activePhotoId}
            savedVoices={savedVoices}
            activeVoiceId={activeVoiceId}
            onChangeLanguage={handleChangeLanguage}
            onSelectOffering={handleSelectOffering}
            onStartPreparation={handleStartPreparation}
            onOpenPhotoSetup={() => {
              setPhotoReturnScreen('home');
              setScreen('photo-select');
            }}
            onOpenVoiceSetup={() => {
              setVoiceContext('home-setup');
              setScreen('voice');
            }}
            onDeletePhoto={handleDeletePhoto}
            onDeleteVoice={handleDeleteVoice}
            onResetAllData={handleResetAllData}
          />
        </main>
      )}

      {screen === 'preparation' && (
        <main className="min-h-dvh bg-surface text-on-surface">
          <PreparationScreen
            language={language}
            offering={activeOffering}
            onBack={() => setScreen('home')}
            onNext={() => {
              setVoiceContext('preparation');
              setScreen('voice');
            }}
          />
        </main>
      )}

      {screen === 'voice' && (
        <main className="min-h-dvh bg-surface text-on-surface">
          <VoiceSetupScreen
            language={language}
            savedVoices={savedVoices}
            activeVoiceId={activeVoiceId}
            onBack={() => {
              if (voiceContext === 'preparation') {
                setScreen('preparation');
              } else {
                setScreen('photo-select');
              }
            }}
            onSaveVoice={handleSaveVoice}
            onSelectVoice={handleSelectVoice}
            onDeleteVoice={handleDeleteVoice}
            onNext={() => {
              if (voiceContext === 'preparation') {
                setScreen('positioning');
              } else {
                if (!onboardingCompleted) {
                  setOnboardingCompleted(true);
                  persistOnboardingCompleted(true);
                }
                setScreen('home');
              }
            }}
          />
        </main>
      )}

      {screen === 'positioning' && (
        <main className="min-h-dvh bg-surface text-on-surface">
          <PositioningScreen
            language={language}
            offering={activeOffering}
            ammaPhotoUrl={activePhoto?.dataUrl ?? null}
            muted={muted}
            onToggleMute={handleToggleMute}
            onBack={() => setScreen('voice')}
            onStartDishti={handleStartDishtiFromPositioning}
          />
        </main>
      )}

      {(screen === 'ritual' || screen === 'complete') && (
        <main className="min-h-dvh bg-surface text-on-surface lg:flex lg:items-center lg:justify-center lg:px-8 lg:py-8">
          <div className="w-full lg:max-w-5xl lg:grid lg:grid-cols-[minmax(380px,430px)_1fr] lg:gap-12 lg:items-center">
            {screen === 'ritual' ? (
              <DishtiExperienceScreen
                language={language}
                step={activeStep}
                subBeat={subBeat}
                offering={activeOffering}
                ammaPhotoUrl={activePhoto?.dataUrl ?? null}
                paused={paused}
                muted={muted}
                autoPlay={autoPlay}
                demoMode={demoMode}
                restartNonce={restartNonce}
                onSelectDemoMode={handleSelectDemoMode}
                onSubBeatChange={handleSubBeatChange}
                onPhaseComplete={handleNextStep}
                onTogglePause={handleTogglePause}
                onToggleMute={handleToggleMute}
                onRestart={handleRestartRitual}
                onClose={handleCloseToHome}
                onPrev={handlePrevStep}
                onNext={handleNextStep}
              />
            ) : (
              <RitualCompletionScreen
                language={language}
                offering={activeOffering}
                ammaPhotoUrl={activePhoto?.dataUrl ?? null}
                hasCustomVoice={Boolean(activeVoice)}
                isPlayingVoice={isPlayingVoice}
                onToggleVoice={handleToggleCompletionVoice}
                onRepeatRitual={handleRestartRitual}
                onChooseAnother={handleCloseToHome}
                onReturnHome={handleCloseToHome}
              />
            )}

            <DesktopCompanionPanel
              language={language}
              mode={screen}
              activeStepIndex={stepIndex}
              subBeat={subBeat}
              offering={activeOffering}
              autoPlay={autoPlay}
              demoMode={demoMode}
              muted={muted}
              onJumpToStep={(idx) => {
                stopVoicePlayback();
                setIsPlayingVoice(false);
                setDemoMode('sequence');
                setSubBeat(1);
                setRestartNonce((n) => n + 1);
                setScreen('ritual');
                setStepIndex(idx);
                announceStep(idx, muted);
              }}
              onSelectDemoMode={handleSelectDemoMode}
              onJumpToComplete={completeRitual}
              onSelectOffering={handleSelectOffering}
              onToggleAutoPlay={() => setAutoPlay((prev) => !prev)}
              onOpenHome={handleCloseToHome}
            />
          </div>
        </main>
      )}
    </MotionConfig>
  );
}
