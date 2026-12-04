export type AppLanguage = 'te' | 'en' | 'hi' | 'ta' | 'kn';

export interface LanguageMeta {
  id: AppLanguage;
  nativeLabel: string;
  shortLabel: string;
  englishName: string;
  speechLang: string;
  subtitle: string;
}

export const SUPPORTED_LANGUAGES: LanguageMeta[] = [
  {
    id: 'te',
    nativeLabel: 'తెలుగు',
    shortLabel: 'తెలుగు',
    englishName: 'Telugu',
    speechLang: 'te-IN',
    subtitle: 'అమ్మ ఆశీస్సులతో తెలుగులో మార్గదర్శనం',
  },
  {
    id: 'en',
    nativeLabel: 'English',
    shortLabel: 'EN',
    englishName: 'English',
    speechLang: 'en-IN',
    subtitle: 'Clear English steps paired with Telugu warmth',
  },
  {
    id: 'hi',
    nativeLabel: 'हिन्दी',
    shortLabel: 'हिन्दी',
    englishName: 'Hindi',
    speechLang: 'hi-IN',
    subtitle: 'माँ के स्नेह और हिंदी मार्गदर्शन के साथ',
  },
  {
    id: 'ta',
    nativeLabel: 'தமிழ்',
    shortLabel: 'தமிழ்',
    englishName: 'Tamil',
    speechLang: 'ta-IN',
    subtitle: 'அம்மாவின் அன்புடன் தமிழ் வழிகாட்டல்',
  },
  {
    id: 'kn',
    nativeLabel: 'ಕನ್ನಡ',
    shortLabel: 'ಕನ್ನಡ',
    englishName: 'Kannada',
    speechLang: 'kn-IN',
    subtitle: 'ಅಮ್ಮನ ಆಶೀರ್ವಾದದೊಂದಿಗೆ ಕನ್ನಡ ಮಾರ್ಗದರ್ಶನ',
  },
];

export type LocalizedText = Record<AppLanguage, string>;

export interface AppStrings {
  appName: LocalizedText;
  welcomeTagline: LocalizedText;
  letsBegin: LocalizedText;
  privacyNotice: LocalizedText;
  reviewSetup: LocalizedText;
  back: LocalizedText;
  continueBtn: LocalizedText;
  skipForNow: LocalizedText;
  languageTitle: LocalizedText;
  languageSubtitle: LocalizedText;
  photoSelectTitle: LocalizedText;
  photoSelectSubtitle: LocalizedText;
  uploadPhoto: LocalizedText;
  takePhoto: LocalizedText;
  useDefaultPhoto: LocalizedText;
  savedPhotosLabel: LocalizedText;
  noPhotosNotice: LocalizedText;
  cameraDeniedNotice: LocalizedText;
  photoEditorTitle: LocalizedText;
  photoEditorSubtitle: LocalizedText;
  zoomLabel: LocalizedText;
  brightnessLabel: LocalizedText;
  centerPhoto: LocalizedText;
  savePhotoBtn: LocalizedText;
  photoPreviewTitle: LocalizedText;
  photoPreviewSubtitle: LocalizedText;
  changePhotoBtn: LocalizedText;
  adjustPhotoBtn: LocalizedText;
  confirmContinueBtn: LocalizedText;
  homeGreeting: LocalizedText;
  homeTitle: LocalizedText;
  homeSubtitle: LocalizedText;
  beginRitual: LocalizedText;
  selectRitualTitle: LocalizedText;
  choosePhotoVoice: LocalizedText;
  manageSavedData: LocalizedText;
  savedDataTitle: LocalizedText;
  savedPhotosCount: LocalizedText;
  savedVoicesCount: LocalizedText;
  deleteItem: LocalizedText;
  resetAllData: LocalizedText;
  resetConfirm: LocalizedText;
  preparationTitle: LocalizedText;
  materialsNeeded: LocalizedText;
  safetyNoteLabel: LocalizedText;
  nextAddVoice: LocalizedText;
  voiceTitle: LocalizedText;
  voiceSubtitle: LocalizedText;
  recordVoice: LocalizedText;
  stopRecording: LocalizedText;
  uploadAudio: LocalizedText;
  useGuidedVoice: LocalizedText;
  micDeniedNotice: LocalizedText;
  noRecordingNotice: LocalizedText;
  nextPositioning: LocalizedText;
  positioningTitle: LocalizedText;
  positioningSubtitle: LocalizedText;
  positioningChecklist1: LocalizedText;
  positioningChecklist2: LocalizedText;
  positioningChecklist3: LocalizedText;
  startDishtiBtn: LocalizedText;
  leftLabel: LocalizedText;
  rightLabel: LocalizedText;
  pauseLabel: LocalizedText;
  resumeLabel: LocalizedText;
  pausedBanner: LocalizedText;
  aroundYourHead: LocalizedText;
  leftSideTitle: LocalizedText;
  rightSideTitle: LocalizedText;
  finalGestureTitle: LocalizedText;
  finalInstructionTitle: LocalizedText;
  completeRitualBtn: LocalizedText;
  nextStepBtn: LocalizedText;
  prevStepBtn: LocalizedText;
  ritualCompleteLabel: LocalizedText;
  blessedBadge: LocalizedText;
  completionHeadline: LocalizedText;
  playAmmasVoice: LocalizedText;
  tapToHearBlessing: LocalizedText;
  playingBlessing: LocalizedText;
  repeatRitual: LocalizedText;
  chooseAnother: LocalizedText;
  returnHome: LocalizedText;
  demoFullSequence: LocalizedText;
  demoRightHand: LocalizedText;
  demoTransfer: LocalizedText;
  demoLeftHand: LocalizedText;
}

export const APP_STRINGS: AppStrings = {
  appName: {
    te: 'అమ్మ దిష్టి',
    en: 'Amma Dishti',
    hi: 'अम्मा दृष्टि',
    ta: 'அம்மா திருஷ்டி',
    kn: 'ಅಮ್ಮ ದೃಷ್ಟಿ',
  },
  welcomeTagline: {
    te: 'అమ్మ దగ్గర లేకపోయినా, అమ్మ దిష్టి నీతోనే.',
    en: 'Amma may be far away, but her care is always with you.',
    hi: 'माँ दूर होकर भी, उनका आशीर्वाद हमेशा तुम्हारे साथ है।',
    ta: 'அம்மா தூரத்தில் இருந்தாலும், அவளின் அன்பு எப்போதும் உன்னுடன்.',
    kn: 'ಅಮ್ಮ ದೂರವಿದ್ದರೂ, ಅವರ ಹಾರೈಕೆ ಸದಾ ನಿನ್ನೊಂದಿಗಿದೆ.',
  },
  letsBegin: {
    te: 'ప్రారంభించండి',
    en: "Let's Begin",
    hi: 'आइए शुरू करें',
    ta: 'தொடங்குவோம்',
    kn: 'ಪ್ರಾರಂಭಿಸೋಣ',
  },
  privacyNotice: {
    te: 'నీ ఫోటో, అమ్మ గొంతు నీ ఫోన్‌లోనే ఉంటాయి.',
    en: "Your photo and Amma's voice stay on your phone.",
    hi: 'आपकी तस्वीर और माँ की आवाज़ आपके फ़ोन में ही रहती है।',
    ta: 'உங்கள் புகைப்படமும் அம்மாவின் குரலும் உங்கள் போனிலேயே இருக்கும்.',
    kn: 'ನಿಮ್ಮ ಫೋಟೋ ಮತ್ತು ಅಮ್ಮನ ಧ್ವನಿ ನಿಮ್ಮ ಫೋನಿನಲ್ಲೇ ಸುರಕ್ಷಿತವಾಗಿರುತ್ತವೆ.',
  },
  reviewSetup: {
    te: 'భాష & ఫోటో మార్చు',
    en: 'Change language & photo',
    hi: 'भाषा और फ़ोटो बदलें',
    ta: 'மொழி & புகைப்படம் மாற்று',
    kn: 'ಭಾಷೆ ಮತ್ತು ಫೋಟೋ ಬದಲಿಸಿ',
  },
  back: {
    te: 'వెనుకకు',
    en: 'Back',
    hi: 'पीछे',
    ta: 'பின்',
    kn: 'ಹಿಂದೆ',
  },
  continueBtn: {
    te: 'కొనసాగించు',
    en: 'Continue',
    hi: 'आगे बढ़ें',
    ta: 'தொடரவும்',
    kn: 'ಮುಂದುವರಿಸಿ',
  },
  skipForNow: {
    te: 'ప్రస్తుతం దాటవేయి',
    en: 'Skip for now',
    hi: 'अभी छोड़ें',
    ta: 'இப்போது தவிர்',
    kn: 'ಈಗ ಬಿಡಿ',
  },
  languageTitle: {
    te: 'మీ భాషను ఎంచుకోండి',
    en: 'Choose your language',
    hi: 'अपनी भाषा चुनें',
    ta: 'உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்',
    kn: 'ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
  },
  languageSubtitle: {
    te: 'అమ్మ సూచనలు మరియు ఆశీస్సులు మీరు ఎంచుకున్న భాషలో ఉంటాయి.',
    en: "Amma's instructions and blessings will follow your selected language.",
    hi: 'माँ के निर्देश और आशीर्वाद आपकी चुनी हुई भाषा में होंगे।',
    ta: 'அம்மாவின் வழிகாட்டலும் ஆசீர்வாதமும் நீங்கள் தேர்ந்தெடுத்த மொழியில் இருக்கும்.',
    kn: 'ಅಮ್ಮನ ಸೂಚನೆಗಳು ಮತ್ತು ಆಶೀರ್ವಾದಗಳು ನೀವು ಆಯ್ಕೆಮಾಡಿದ ಭಾಷೆಯಲ್ಲಿರುತ್ತವೆ.',
  },
  photoSelectTitle: {
    te: 'అమ్మ ఫోటోను ఎంచుకోండి',
    en: "Choose Amma's photo",
    hi: 'माँ की तस्वीर चुनें',
    ta: 'அம்மாவின் புகைப்படத்தைத் தேர்ந்தெடுக்கவும்',
    kn: 'ಅಮ್ಮನ ಫೋಟೋವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
  },
  photoSelectSubtitle: {
    te: 'ఈ ఫోటో దిష్టి రూపంలో సురక్షితంగా మీ ఫోన్‌లోనే సేవ్ అవుతుంది.',
    en: 'This portrait appears warmly inside the ritual and stays saved on your device.',
    hi: 'यह तस्वीर पूजा चरित्र में दिखेगी और आपके फ़ोन में ही सुरक्षित रहेगी।',
    ta: 'இந்தப் படம் சடங்கு உருவத்தில் இணையும்; உங்கள் போனிலேயே சேமிக்கப்படும்.',
    kn: 'ಈ ಚಿತ್ರವು ದೃಷ್ಟಿ ಪಾತ್ರದಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ ಮತ್ತು ನಿಮ್ಮ ಫೋನಲ್ಲೇ ಉಳಿಯುತ್ತದೆ.',
  },
  uploadPhoto: {
    te: 'ఫోటో అప్‌లోడ్',
    en: 'Upload Photo',
    hi: 'फ़ोटो अपलोड करें',
    ta: 'புகைப்படம் பதிவேற்று',
    kn: 'ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
  },
  takePhoto: {
    te: 'ఫోటో తీయండి',
    en: 'Take Photo',
    hi: 'फ़ोटो लें',
    ta: 'புகைப்படம் எடு',
    kn: 'ಫೋಟೋ ತೆಗೆಯಿರಿ',
  },
  useDefaultPhoto: {
    te: 'సంప్రదాయ అమ్మ చిత్రాన్ని వాడు',
    en: 'Use Traditional Amma Portrait',
    hi: 'पारंपरिक माँ का चित्र चुनें',
    ta: 'பாரம்பரிய அம்மா படத்தைப் பயன்படுத்து',
    kn: 'ಸಾಂಪ್ರದಾಯಿಕ ಅಮ್ಮನ ಚಿತ್ರ ಬಳಸಿ',
  },
  savedPhotosLabel: {
    te: 'సేవ్ చేసిన ఫోటోలు',
    en: 'Saved Photos',
    hi: 'सहेजी गई तस्वीरें',
    ta: 'சேமித்த புகைப்படங்கள்',
    kn: 'ಉಳಿಸಿದ ಫೋಟೋಗಳು',
  },
  noPhotosNotice: {
    te: 'కస్టమ్ ఫోటో లేదు — సంప్రదాయ అమ్మ చిత్రం సిద్ధంగా ఉంది.',
    en: 'No custom photo saved yet — traditional Amma portrait is ready.',
    hi: 'अभी कोई कस्टम फ़ोटो नहीं है — पारंपरिक माँ का चित्र तैयार है।',
    ta: 'தனிப்பட்ட படம் இல்லை — பாரம்பரிய அம்மா படம் தயாராக உள்ளது.',
    kn: 'ಯಾವುದೇ ಕಸ್ಟಮ್ ಫೋಟೋ ಇಲ್ಲ — ಸಾಂಪ್ರದಾಯಿಕ ಅಮ್ಮನ ಚಿತ್ರ ಸಿದ್ಧವಾಗಿದೆ.',
  },
  cameraDeniedNotice: {
    te: 'కెమెరా అనుమతి అందుబాటులో లేదు. దయచేసి అనుమతి ఇవ్వండి లేదా గ్యాలరీ నుండి ఫోటో అప్‌లోడ్ చేయండి.',
    en: 'Camera access was denied or unavailable. Please grant permission or use Upload from Gallery.',
    hi: 'कैमरा अनुमति अस्वीकृत या अनुपलब्ध है। कृपया अनुमति दें या गैलरी से फ़ोटो अपलोड करें।',
    ta: 'கேமரா அனுமதி மறுக்கப்பட்டது அல்லது கிடைக்கவில்லை. கேலரியில் இருந்து பதிவேற்றவும்.',
    kn: 'ಕ್ಯಾಮೆರಾ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ ಅಥವಾ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಗ್ಯಾಲರಿಯಿಂದ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.',
  },
  photoEditorTitle: {
    te: 'ఫోటోను సర్దుబాటు చేయండి',
    en: 'Position Amma’s Face',
    hi: 'चेहरे को सही सेट करें',
    ta: 'முகத்தைச் சரியாக அமைக்கவும்',
    kn: 'ಮುಖವನ್ನು ಸರಿಯಾಗಿ ಹೊಂದಿಸಿ',
  },
  photoEditorSubtitle: {
    te: 'ఫోటోను వేలితో కదపండి, జూమ్ చేయడానికి పించ్ లేదా స్క్రోల్ చేయండి.',
    en: 'Drag to move and pinch or scroll to zoom inside the circle.',
    hi: 'गोले के अंदर फ़ोटो को खींचकर सेट करें और ज़ूम करें।',
    ta: 'வட்டத்திற்குள் படத்தை இழுத்து நகர்த்தவும், பெரிதாக்கவும்.',
    kn: 'ವೃತ್ತದೊಳಗೆ ಫೋಟೋವನ್ನು ಎಳೆದು ಸರಿಸಿ ಮತ್ತು ಜೂಮ್ ಮಾಡಿ.',
  },
  zoomLabel: {
    te: 'జూమ్',
    en: 'Zoom',
    hi: 'ज़ूम',
    ta: 'பெரிதாக்கு',
    kn: 'ಜೂಮ್',
  },
  brightnessLabel: {
    te: 'వెలుతురు',
    en: 'Warmth',
    hi: 'चमक',
    ta: 'ஒளி',
    kn: 'ಪ್ರಕಾಶ',
  },
  centerPhoto: {
    te: 'రీసెట్',
    en: 'Reset',
    hi: 'रीसेट',
    ta: 'மீட்டமை',
    kn: 'ಮರುಹೊಂದಿಸಿ',
  },
  savePhotoBtn: {
    te: 'ఫోటో ప్రివ్యూ చూడు',
    en: 'Save Photo',
    hi: 'फ़ोटो सहेजें',
    ta: 'படத்தைச் சேமி',
    kn: 'ಫೋಟೋ ಉಳಿಸಿ',
  },
  photoPreviewTitle: {
    te: 'అమ్మ రూపం ప్రివ్యూ',
    en: 'Live Character Preview',
    hi: 'माँ चरित्र पूर्वावलोकन',
    ta: 'அம்மா உருவ முன்னோட்டம்',
    kn: 'ಅಮ್ಮನ ರೂಪದ ಮುನ್ನೋಟ',
  },
  photoPreviewSubtitle: {
    te: 'మీ ఫోటో అమ్మ దిష్టి రూపంలో ఎలా కనిపిస్తుందో పరిశీలించండి.',
    en: 'See how your photo appears naturally integrated as Amma.',
    hi: 'देखें कि आपकी तस्वीर माँ के चरित्र में कैसी दिखाई देती है।',
    ta: 'உங்கள் புகைப்படம் அம்மா உருவத்தில் எவ்வாறு இணைந்துள்ளது எனப் பாருங்கள்.',
    kn: 'ನಿಮ್ಮ ಫೋಟೋ ಅಮ್ಮನ ಪಾತ್ರದಲ್ಲಿ ಹೇಗೆ ಕಾಣಿಸುತ್ತದೆ ಎಂದು ನೋಡಿ.',
  },
  changePhotoBtn: {
    te: 'ఫోటో మార్చు',
    en: 'Change Photo',
    hi: 'फ़ोटो बदलें',
    ta: 'படத்தை மாற்று',
    kn: 'ಫೋಟೋ ಬದಲಿಸಿ',
  },
  adjustPhotoBtn: {
    te: 'ఫోటో సర్దుబాటు',
    en: 'Adjust Photo',
    hi: 'फ़ोटो सुधारें',
    ta: 'படத்தைச் சரிசெய்',
    kn: 'ಫೋಟೋ ಸರಿಹೊಂದಿಸಿ',
  },
  confirmContinueBtn: {
    te: 'నిర్ధారించి కొనసాగించు',
    en: 'Confirm and Continue',
    hi: 'पुष्टि करें और आगे बढ़ें',
    ta: 'உறுதிப்படுத்தி தொடரவும்',
    kn: 'ಖಚಿತಪಡಿಸಿ ಮುಂದುವರಿಯಿರಿ',
  },
  homeGreeting: {
    te: 'రా కన్నా, దిష్టి తీస్తాను.',
    en: 'Come dear, let Amma clear the heavy gaze.',
    hi: 'आओ बेटा, माँ तुम्हारी नज़र उतारती है।',
    ta: 'வா கண்ணா, அம்மா திருஷ்டி சுற்றிப் போடுகிறேன்.',
    kn: 'ಬಾ ಕಂದ, ಅಮ್ಮ ದೃಷ್ಟಿ ತೆಗೆಯುತ್ತೇನೆ.',
  },
  homeTitle: {
    te: 'ఈరోజు ఏ దిష్టి తీయాలి?',
    en: 'Choose a Dishti ritual to begin',
    hi: 'आज कौन सी दृष्टि उतारें?',
    ta: 'எந்த திருஷ்டி சடங்கைத் தொடங்கலாம்?',
    kn: 'ಯಾವ ದೃಷ್ಟಿ ಆಚರಣೆಯನ್ನು ಪ್ರಾರಂಭಿಸೋಣ?',
  },
  homeSubtitle: {
    te: 'సంప్రదాయ వస్తువులు, తగిన భద్రతా సూచనలు, మరియు అమ్మ గొంతుతో ప్రశాంతమైన ఆశీర్వాదం.',
    en: 'Complete five-stage guidance with materials, safety notes, and Amma’s calm voice.',
    hi: 'सामग्री, सुरक्षा निर्देश और माँ की शांत आवाज़ के साथ पाँच चरणों का मार्गदर्शन।',
    ta: 'தேவையான பொருட்கள், பாதுகாப்பு குறிப்புகள் மற்றும் அம்மாவின் குரலுடன் ஐந்து நிலை வழிகாட்டல்.',
    kn: 'ಸಾಮಗ್ರಿಗಳು, ಸುರಕ್ಷತಾ ಸಲಹೆಗಳು ಮತ್ತು ಅಮ್ಮನ ಧ್ವನಿಯೊಂದಿಗೆ ಐದು ಹಂತದ ಮಾರ್ಗದರ್ಶನ.',
  },
  beginRitual: {
    te: 'దిష్టి ప్రారంభించు',
    en: 'Prepare Ritual',
    hi: 'विधि तैयार करें',
    ta: 'சடங்கைத் தயார் செய்',
    kn: 'ಸಿದ್ಧತೆ ಪ್ರಾರಂಭಿಸಿ',
  },
  selectRitualTitle: {
    te: 'ఐదు సంప్రదాయ దిష్టి పద్ధతులు',
    en: 'Five Traditional Dishti Rituals',
    hi: 'पाँच पारंपरिक दृष्टि विधियाँ',
    ta: 'ஐந்து பாரம்பரிய திருஷ்டி முறைகள்',
    kn: 'ಐದು ಸಾಂಪ್ರದಾಯಿಕ ದೃಷ್ಟಿ ವಿಧಾನಗಳು',
  },
  choosePhotoVoice: {
    te: 'ఫోటో & గొంతు సెట్టింగ్స్',
    en: 'Photo & Voice Setup',
    hi: 'फ़ोटो और आवाज़ सेटअप',
    ta: 'படம் & குரல் அமைப்பு',
    kn: 'ಫೋಟೋ & ಧ್ವನಿ ಸೆಟ್ಟಿಂಗ್',
  },
  manageSavedData: {
    te: 'సేవ్ చేసిన ఫైళ్ళు & డేటా',
    en: 'Saved Files & Storage',
    hi: 'सहेजी गई फ़ाइलें',
    ta: 'சேமித்த கோப்புகள்',
    kn: 'ಉಳಿಸಿದ ಫೈಲ್‌ಗಳು',
  },
  savedDataTitle: {
    te: 'మీ ఫోన్‌లో ఉన్న డేటా',
    en: 'Saved on Your Device',
    hi: 'आपके फ़ोन पर सहेजा गया डेटा',
    ta: 'உங்கள் சாதனத்தில் சேமித்தவை',
    kn: 'ನಿಮ್ಮ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಿದ ಮಾಹಿತಿ',
  },
  savedPhotosCount: {
    te: 'ఫోటోలు',
    en: 'Photos',
    hi: 'तस्वीरें',
    ta: 'புகைப்படங்கள்',
    kn: 'ಫೋಟೋಗಳು',
  },
  savedVoicesCount: {
    te: 'వాయిస్ రికార్డులు',
    en: 'Voice Recordings',
    hi: 'वॉइस रिकॉर्डिंग',
    ta: 'குரல் பதிவுகள்',
    kn: 'ಧ್ವನಿ ಮುದ್ರಣಗಳು',
  },
  deleteItem: {
    te: 'తొలగించు',
    en: 'Delete',
    hi: 'हटाएँ',
    ta: 'நீக்கு',
    kn: 'ಅಳಿಸಿ',
  },
  resetAllData: {
    te: 'మొత్తం యాప్ డేటా రీసెట్ చేయి',
    en: 'Reset All App Data',
    hi: 'सारा डेटा रीसेट करें',
    ta: 'அனைத்து தரவையும் மீட்டமை',
    kn: 'ಎಲ್ಲಾ ಡೇಟಾ ಮರುಹೊಂದಿಸಿ',
  },
  resetConfirm: {
    te: 'నిర్ధారించడానికి మళ్ళీ నొక్కండి',
    en: 'Tap again to confirm reset',
    hi: 'पुष्टि के लिए फिर दबाएँ',
    ta: 'உறுதிப்படுத்த மீண்டும் தட்டவும்',
    kn: 'ಖಚಿತಪಡಿಸಲು ಮತ್ತೆ ಒತ್ತಿರಿ',
  },
  preparationTitle: {
    te: 'సన్నాహం & భద్రత',
    en: 'Preparation & Safety',
    hi: 'तैयारी और सुरक्षा',
    ta: 'தயாரிப்பு & பாதுகாப்பு',
    kn: 'ಸಿದ್ಧತೆ ಮತ್ತು ಸುರಕ್ಷತೆ',
  },
  materialsNeeded: {
    te: 'కావలసిన వస్తువులు',
    en: 'Materials Needed',
    hi: 'आवश्यक सामग्री',
    ta: 'தேவையான பொருட்கள்',
    kn: 'ಬೇಕಾದ ಸಾಮಗ್ರಿಗಳು',
  },
  safetyNoteLabel: {
    te: 'భద్రతా సూచన',
    en: 'Safety Guidance',
    hi: 'सुरक्षा निर्देश',
    ta: 'பாதுகாப்பு குறிப்பு',
    kn: 'ಸುರಕ್ಷತಾ ಸಲಹೆ',
  },
  nextAddVoice: {
    te: 'తర్వాత: అమ్మ గొంతు జతచేయి',
    en: "Next: Add Amma's Voice",
    hi: 'आगे: माँ की आवाज़ जोड़ें',
    ta: 'அடுத்து: அம்மாவின் குரல்',
    kn: 'ಮುಂದೆ: ಅಮ್ಮನ ಧ್ವನಿ ಸೇರಿಸಿ',
  },
  voiceTitle: {
    te: 'అమ్మ గొంతు జతచేయండి',
    en: "Add Amma's Voice",
    hi: 'माँ की आवाज़ जोड़ें',
    ta: 'அம்மாவின் குரலைச் சேர்க்கவும்',
    kn: 'ಅಮ್ಮನ ಧ್ವನಿ ಸೇರಿಸಿ',
  },
  voiceSubtitle: {
    te: 'అమ్మ ఆశీస్సును రికార్డ్ చేయండి, ఆడియో అప్‌లోడ్ చేయండి లేదా గైడెడ్ వాయిస్ వాడండి.',
    en: 'Record a loving blessing, upload a voice note, or continue with guided voice.',
    hi: 'स्नेह भरा आशीर्वाद रिकॉर्ड करें, ऑडियो चुनें, या गाइडेड आवाज़ के साथ आगे बढ़ें।',
    ta: 'அம்மாவின் ஆசீர்வாதத்தைப் பதிவு செய்யுங்கள் அல்லது வழிகாட்டுதல் குரலைத் தேர்ந்தெடுங்கள்.',
    kn: 'ಅಮ್ಮನ ಆಶೀರ್ವಾದವನ್ನು ರೆಕಾರ್ಡ್ ಮಾಡಿ ಅಥವಾ ಮಾರ್ಗದರ್ಶಿತ ಧ್ವನಿಯೊಂದಿಗೆ ಮುಂದುವರಿಯಿರಿ.',
  },
  recordVoice: {
    te: 'రికార్డ్ ప్రారంభించు',
    en: 'Record Blessing',
    hi: 'रिकॉर्ड शुरू करें',
    ta: 'பதிவு செய்',
    kn: 'ರೆಕಾರ್ಡ್ ಪ್ರಾರಂಭಿಸಿ',
  },
  stopRecording: {
    te: 'రికార్డింగ్ ఆపు',
    en: 'Stop Recording',
    hi: 'रिकॉर्डिंग रोकें',
    ta: 'பதிவை நிறுத்து',
    kn: 'ರೆಕಾರ್ಡಿಂಗ್ ನಿಲ್ಲಿಸಿ',
  },
  uploadAudio: {
    te: 'ఆడియో ఫైల్ ఎంచుకోండి',
    en: 'Upload Audio File',
    hi: 'ऑडियो फ़ाइल चुनें',
    ta: 'ஆடியோ கோப்பைத் தேர்ந்தெடு',
    kn: 'ಆಡಿಯೋ ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ',
  },
  useGuidedVoice: {
    te: 'అంతర్నిర్మిత గైడెడ్ వాయిస్ వాడు',
    en: 'Use Guided Voice Synthesis',
    hi: 'गाइडेड आवाज़ का उपयोग करें',
    ta: 'வழிகாட்டல் குரலைப் பயன்படுத்து',
    kn: 'ಮಾರ್ಗದರ್ಶಿತ ಧ್ವನಿ ಬಳಸಿ',
  },
  micDeniedNotice: {
    te: 'మైక్రోఫోన్ అనుమతి అందుబాటులో లేదు. మీరు ఆడియో ఫైల్ అప్‌లోడ్ చేయవచ్చు లేదా గైడెడ్ వాయిస్ వాడవచ్చు.',
    en: 'Microphone permission unavailable. You can upload an audio file or continue with guided voice.',
    hi: 'माइक्रोफ़ोन अनुमति उपलब्ध नहीं है। आप ऑडियो फ़ाइल अपलोड कर सकते हैं या गाइडेड आवाज़ चुन सकते हैं।',
    ta: 'மைக்ரோஃபோன் அனுமதி இல்லை. ஆடியோ கோப்பைச் சேர்க்கலாம் அல்லது வழிகாட்டல் குரலைப் பயன்படுத்தலாம்.',
    kn: 'ಮೈಕ್ರೋಫೋನ್ ಅನುಮತಿ ಲಭ್ಯವಿಲ್ಲ. ನೀವು ಆಡಿಯೋ ಫೈಲ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಬಹುದು ಅಥವಾ ಮಾರ್ಗದರ್ಶಿತ ಧ್ವನಿ ಬಳಸಬಹುದು.',
  },
  noRecordingNotice: {
    te: 'కస్టమ్ రికార్డింగ్ ఇంకా లేదు — అంతర్నిర్మిత అమ్మ గైడెడ్ వాయిస్ సిద్ధంగా ఉంది.',
    en: 'No custom recording saved yet — guided voice will accompany your ritual.',
    hi: 'अभी कोई कस्टम रिकॉर्डिंग नहीं है — गाइडेड आवाज़ साथ चलेगी।',
    ta: 'தனிப்பட்ட குரல் பதிவு இல்லை — வழிகாட்டல் குரல் துணையாக இருக்கும்.',
    kn: 'ಯಾವುದೇ ಕಸ್ಟಮ್ ಧ್ವನಿ ಮುದ್ರಣ ಇಲ್ಲ — ಮಾರ್ಗದರ್ಶಿತ ಧ್ವನಿ ಜೊತೆಯಾಗುತ್ತದೆ.',
  },
  nextPositioning: {
    te: 'తర్వాత: నిలబడే విధానం',
    en: 'Next: Positioning',
    hi: 'आगे: सही स्थिति',
    ta: 'அடுத்து: நிற்கும் நிலை',
    kn: 'ಮುಂದೆ: ನಿಲ್ಲುವ ಭಂಗಿ',
  },
  positioningTitle: {
    te: 'ప్రశాంతంగా నిలబడండి',
    en: 'Stand Comfortably & Center Yourself',
    hi: 'आराम से खड़े हों',
    ta: 'அமைதியாக நேராக நில்லுங்கள்',
    kn: 'ಆರಾಮವಾಗಿ ನೇರವಾಗಿ ನಿಲ್ಲಿ',
  },
  positioningSubtitle: {
    te: 'మొదలుపెట్టే ముందు వస్తువును కుడి చేతిలో పట్టుకుని ఫోన్‌ను ఎదురుగా ఉంచండి.',
    en: 'Hold the offering gently in your right hand at chest height before starting.',
    hi: 'शुरू करने से पहले सामग्री को दाहिने हाथ में पकड़ें और आराम से खड़े रहें।',
    ta: 'தொடங்குவதற்கு முன் பொருளை வலது கையில் பிடித்து நேராக நில்லுங்கள்.',
    kn: 'ಪ್ರಾರಂಭಿಸುವ ಮೊದಲು ಸಾಮಗ್ರಿಯನ್ನು ಬಲಗೈಯಲ್ಲಿ ಹಿಡಿದು ನೇರವಾಗಿ ನಿಲ್ಲಿ.',
  },
  positioningChecklist1: {
    te: 'ఎడమ మరియు కుడి వైపులు స్క్రీన్‌కు అనుగుణంగా ఉండేలా చూసుకోండి.',
    en: 'Align Left and Right sides with the on-screen guide.',
    hi: 'बाएँ और दाएँ दिशा को स्क्रीन के अनुसार मिलाएँ।',
    ta: 'திரையில் உள்ள இடது மற்றும் வலது திசையைச் சரிபார்க்கவும்.',
    kn: 'ಪರದೆಯ ಮೇಲಿನ ಎಡ ಮತ್ತು ಬಲ ದಿಕ್ಕುಗಳನ್ನು ಗಮನಿಸಿ.',
  },
  positioningChecklist2: {
    te: 'వస్తువును సురక్షితంగా కుడి చేతిలో పట్టుకోండి.',
    en: 'Hold the ritual offering steadily in your right hand.',
    hi: 'सामग्री को दाहिने हाथ में सुरक्षित पकड़ें।',
    ta: 'சடங்குப் பொருளை வலது கையில் பாதுகாப்பாகப் பிடிக்கவும்.',
    kn: 'ಸಾಮಗ್ರಿಯನ್ನು ಬಲಗೈಯಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ ಹಿಡಿಯಿರಿ.',
  },
  positioningChecklist3: {
    te: 'సౌండ్ ఆన్‌లో ఉందో లేదో సరిచూసి ప్రశాంతంగా శ్వాస తీసుకోండి.',
    en: 'Ensure sound is on and take one calm breath.',
    hi: 'आवाज़ चालू रखें और एक गहरी शांत साँस लें।',
    ta: 'ஒலி இயக்கத்தில் உள்ளதா எனச் சரிபார்த்து அமைதியாக மூச்சு விடுங்கள்.',
    kn: 'ಧ್ವನಿ ಆನ್ ಆಗಿದೆಯೇ ಎಂದು ನೋಡಿ ಶಾಂತವಾಗಿ ಉಸಿರಾಡಿ.',
  },
  startDishtiBtn: {
    te: 'దిష్టి మొదలుపెట్టు',
    en: 'Start Dishti Ritual',
    hi: 'दृष्टि शुरू करें',
    ta: 'திருஷ்டி தொடங்கு',
    kn: 'ದೃಷ್ಟಿ ಪ್ರಾರಂಭಿಸಿ',
  },
  leftLabel: {
    te: 'ఎడమ',
    en: 'Left',
    hi: 'बाएँ',
    ta: 'இடது',
    kn: 'ಎಡ',
  },
  rightLabel: {
    te: 'కుడి',
    en: 'Right',
    hi: 'दाएँ',
    ta: 'வலது',
    kn: 'ಬಲ',
  },
  pauseLabel: {
    te: 'ఆపు',
    en: 'Pause',
    hi: 'रोकें',
    ta: 'இடைநிறுத்து',
    kn: 'ನಿಲ್ಲಿಸಿ',
  },
  resumeLabel: {
    te: 'కొనసాగించు',
    en: 'Resume',
    hi: 'जारी रखें',
    ta: 'தொடர்',
    kn: 'ಮುಂದುವರಿಸಿ',
  },
  pausedBanner: {
    te: 'దిష్టి ఆపబడింది',
    en: 'Ritual Paused',
    hi: 'विधि रुकी हुई है',
    ta: 'சடங்கு நிறுத்தப்பட்டது',
    kn: 'ಆಚರಣೆ ನಿಲ್ಲಿಸಲಾಗಿದೆ',
  },
  aroundYourHead: {
    te: 'తల చుట్టూ',
    en: 'Around your head',
    hi: 'सिर के चारों ओर',
    ta: 'தலையைச் சுற்றி',
    kn: 'ತಲೆಯ ಸುತ್ತಲೂ',
  },
  leftSideTitle: {
    te: 'ఎడమ వైపు కదలిక',
    en: 'Left-side movement',
    hi: 'बाएँ हिस्से पर घुमाएँ',
    ta: 'இடது பக்க அசைவு',
    kn: 'ಎಡಭಾಗದ ಚಲನೆ',
  },
  rightSideTitle: {
    te: 'కుడి వైపు కదలిక',
    en: 'Right-side movement',
    hi: 'दाएँ हिस्से पर घुमाएँ',
    ta: 'வலது பக்க அசைவு',
    kn: 'ಬಲಭಾಗದ ಚಲನೆ',
  },
  finalGestureTitle: {
    te: 'తుది దిష్టి సంజ్ఞ',
    en: 'Final cleansing gesture',
    hi: 'अंतिम उतारने की मुद्रा',
    ta: 'இறுதி சுழற்று சைகை',
    kn: 'ಅಂತಿಮ ದೃಷ್ಟಿ ಸನ್ನೆ',
  },
  finalInstructionTitle: {
    te: 'తుది ఆచార సూచన',
    en: 'Final ritual instruction',
    hi: 'अंतिम विसर्जन निर्देश',
    ta: 'இறுதி சடங்கு வழிமுறை',
    kn: 'ಅಂತಿಮ ಆಚರಣಾ ಸೂಚನೆ',
  },
  completeRitualBtn: {
    te: 'దిష్టి పూర్తి చేయి',
    en: 'Complete Ritual',
    hi: 'विधि पूर्ण करें',
    ta: 'சடங்கை முடி',
    kn: 'ಆಚರಣೆ ಪೂರ್ಣಗೊಳಿಸಿ',
  },
  nextStepBtn: {
    te: 'తర్వాత',
    en: 'Next',
    hi: 'अगला',
    ta: 'அடுத்து',
    kn: 'ಮುಂದೆ',
  },
  prevStepBtn: {
    te: 'వెనుకకు',
    en: 'Prev',
    hi: 'पिछला',
    ta: 'முன்',
    kn: 'ಹಿಂದೆ',
  },
  ritualCompleteLabel: {
    te: 'దిష్టి పూర్తయింది',
    en: 'Ritual Complete',
    hi: 'विधि पूर्ण हुई',
    ta: 'சடங்கு நிறைவடைந்தது',
    kn: 'ಆಚರಣೆ ಪೂರ್ಣಗೊಂಡಿದೆ',
  },
  blessedBadge: {
    te: 'శుభం',
    en: 'Blessed',
    hi: 'आशीर्वादित',
    ta: 'ஆசீர்வதிக்கப்பட்டது',
    kn: 'ಆಶೀರ್ವದಿಸಲಾಗಿದೆ',
  },
  completionHeadline: {
    te: 'అయిపోయింది కన్నా. హాయిగా ఉండు.',
    en: 'All done, dear. Be happy.',
    hi: 'सब अच्छा हो गया बेटा। खुश रहो।',
    ta: 'எல்லாம் நல்லபடியாக முடிந்தது கண்ணா. மகிழ்ச்சியாக இரு.',
    kn: 'ಎಲ್ಲವೂ ಒಳ್ಳೆಯದಾಯಿತು ಕಂದ. ಸಂತೋಷವಾಗಿರು.',
  },
  playAmmasVoice: {
    te: 'అమ్మ గొంతు విను',
    en: "Play Amma's Voice",
    hi: 'माँ की आवाज़ सुनें',
    ta: 'அம்மாவின் குரலைக் கேள்',
    kn: 'ಅಮ್ಮನ ಧ್ವನಿ ಕೇಳಿ',
  },
  tapToHearBlessing: {
    te: 'ఆశీర్వాదం వినడానికి నొక్కండి',
    en: 'Tap to hear her closing blessing',
    hi: 'आशीर्वाद सुनने के लिए टैप करें',
    ta: 'ஆசீர்வாதத்தைக் கேட்க தட்டவும்',
    kn: 'ಆಶೀರ್ವಾದ ಕೇಳಲು ಒತ್ತಿರಿ',
  },
  playingBlessing: {
    te: 'అమ్మ ఆశీర్వాదం వినిపిస్తోంది...',
    en: "Playing Amma's closing blessing...",
    hi: 'माँ का आशीर्वाद चल रहा है...',
    ta: 'அம்மாவின் ஆசீர்வாதம் ஒலிக்கிறது...',
    kn: 'ಅಮ್ಮನ ಆಶೀರ್ವಾದ ಕೇಳಿಸುತ್ತಿದೆ...',
  },
  repeatRitual: {
    te: 'మళ్ళీ చేయి',
    en: 'Repeat Ritual',
    hi: 'फिर से करें',
    ta: 'மீண்டும் செய்',
    kn: 'ಮತ್ತೆ ಮಾಡಿ',
  },
  chooseAnother: {
    te: 'వేరే దిష్టి ఎంచుకో',
    en: 'Choose Another',
    hi: 'दूसरी विधि चुनें',
    ta: 'வேறொன்று தேர்ந்தெடு',
    kn: 'ಬೇರೊಂದನ್ನು ಆರಿಸಿ',
  },
  returnHome: {
    te: 'హోమ్‌కు వెళ్ళు',
    en: 'Return Home',
    hi: 'होम पर लौटें',
    ta: 'முகப்புக்குச் செல்',
    kn: 'ಹೋಮ್‌ಗೆ ಹಿಂತಿರುಗಿ',
  },
  demoFullSequence: {
    te: 'పూర్తి క్రమం',
    en: 'Full Sequence',
    hi: 'पूर्ण क्रम',
    ta: 'முழு வரிசை',
    kn: 'ಪೂರ್ಣ ಕ್ರಮ',
  },
  demoRightHand: {
    te: 'కుడి చేయి',
    en: 'Right Hand',
    hi: 'दायाँ हाथ',
    ta: 'வலது கை',
    kn: 'ಬಲಗೈ',
  },
  demoTransfer: {
    te: 'చేతి మార్పు',
    en: 'Transfer',
    hi: 'हस्तांतरण',
    ta: 'கை மாற்றம்',
    kn: 'ವರ್ಗಾವಣೆ',
  },
  demoLeftHand: {
    te: 'ఎడమ చేయి',
    en: 'Left Hand',
    hi: 'बायाँ हाथ',
    ta: 'இடது கை',
    kn: 'ಎಡಗೈ',
  },
};
