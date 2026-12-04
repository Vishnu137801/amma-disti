import type { AppLanguage, LocalizedText } from './i18n';

export type RitualId =
  | 'coconut-camphor'
  | 'rock-salt'
  | 'chillies-salt'
  | 'aarathi-water'
  | 'lemon';

export interface RitualOffering {
  id: RitualId;
  name: LocalizedText;
  subtitle: LocalizedText;
  occasion: LocalizedText;
  durationLabel: string;
  imageSrc: string;
  imageAlt: string;
  materials: Record<AppLanguage, string[]>;
  safetyNote: LocalizedText;
  leftSideInstruction: LocalizedText;
  rightSideInstruction: LocalizedText;
  finalGestureInstruction: LocalizedText;
  finalRitualInstruction: LocalizedText;
  closingBlessing: LocalizedText;
}

export type DishtiStagePhase =
  | 'head-rotation'
  | 'right-side'
  | 'transfer-to-left'
  | 'left-side'
  | 'transfer-to-right'
  | 'mouth-gesture'
  | 'back-movement'
  | 'completion-pose';

export interface DishtiStepMeta {
  index: number; // 0..7
  phase: DishtiStagePhase;
  badgeLabel: string;
  stageNumber: 1 | 2 | 3 | 4 | 5;
  progressPercent: number;
  activeDirection: 'left' | 'right' | 'bottom' | 'center';
  activeHand: 'right' | 'left' | 'transfer' | 'rest';
  beatCount: 1 | 3;
  durationSec: number;
}

export const ASSETS = {
  womanBody: '/src/assets/images/dishti_woman_body_1796298456133.jpg',
  ammaPortrait: '/src/assets/images/amma_portrait_1796298456850.jpg',
  coconutCamphor: '/src/assets/images/ritual_coconut_camphor_1796298457170.jpg',
  rockSalt: '/src/assets/images/ritual_rock_salt_1796361192064.jpg',
  chilliesSalt: '/src/assets/images/ritual_chillies_salt_1796298458265.jpg',
  aarathiWater: '/src/assets/images/ritual_aarathi_water_1796361192591.jpg',
  lemon: '/src/assets/images/ritual_lemon_turmeric_1796298457517.jpg',
} as const;

export const RITUAL_OFFERINGS: RitualOffering[] = [
  {
    id: 'coconut-camphor',
    name: {
      te: 'కొబ్బరికాయ & కర్పూరం',
      en: 'Coconut & Camphor',
      hi: 'नारियल और कपूर',
      ta: 'தேங்காய் & கற்பூரம்',
      kn: 'ತೆಂಗಿನಕಾಯಿ & ಕರ್ಪೂರ',
    },
    subtitle: {
      te: 'శుభారంభం, మనశ్శాంతి మరియు సంపూర్ణ రక్షణ కోసం సంప్రదాయ దిష్టి.',
      en: 'Traditional grounding blessing for clarity, auspicious beginnings, and calm.',
      hi: 'शुभ शुरुआत, मन की शांति और सुरक्षा के लिए पारंपरिक दृष्टि।',
      ta: 'நல்ல தொடக்கம், மன அமைதி மற்றும் பாதுகாப்பிற்கான பாரம்பரிய திருஷ்டி.',
      kn: 'ಶುಭಾರಂಭ, ಮನಃಶಾಂತಿ ಮತ್ತು ರಕ್ಷಣೆಗಾಗಿ ಸಾಂಪ್ರದಾಯಿಕ ದೃಷ್ಟಿ.',
    },
    occasion: {
      te: 'శుభకార్యాలు & వారాంతపు శాంతి',
      en: 'Milestones & Weekly Peace',
      hi: 'शुभ अवसर और साप्ताहिक शांति',
      ta: 'சுப நிகழ்வுகள் & வாராந்திர அமைதி',
      kn: 'ಶುಭ ಕಾರ್ಯಗಳು & ವಾರದ ಶಾಂತಿ',
    },
    durationLabel: '5 Stages · 3 min',
    imageSrc: ASSETS.coconutCamphor,
    imageAlt: 'Coconut and camphor on a brass plate',
    materials: {
      te: ['ఒక శుభ్రమైన కొబ్బరికాయ', '2–3 చిన్న కర్పూరం బిళ్ళలు', 'చిటికెడు పసుపు, కుంకుమ మరియు చిన్న ఇత్తడి ప్లేట్'],
      en: ['1 whole brown coconut (husked)', '2–3 small camphor cubes', 'Pinch of turmeric & kumkum on a small brass plate'],
      hi: ['1 साबुत नारियल', '2–3 छोटे कपूर के टुकड़े', 'चुटकी भर हल्दी, कुमकुम और छोटी पीतल की थाली'],
      ta: ['1 முழு தேங்காய்', '2–3 சிறிய கற்பூரக் கட்டிகள்', 'சிறிது மஞ்சள், குங்குமம் மற்றும் பித்தளைத் தட்டு'],
      kn: ['1 ಪೂರ್ಣ ತೆಂಗಿನಕಾಯಿ', '2–3 ಸಣ್ಣ ಕರ್ಪೂರದ ತುಂಡುಗಳು', 'ಸ್ವಲ್ಪ ಅರಿಶಿನ, ಕುಂಕುಮ ಮತ್ತು ಸಣ್ಣ ಹಿತ್ತಾಳೆ ತಟ್ಟೆ'],
    },
    safetyNote: {
      te: 'రొటేషన్ పూర్తయిన తర్వాతే బయట బహిరంగ ప్రదేశంలో కర్పూరం వెలిగించండి. వస్త్రాలకు దూరంగా ఉంచండి.',
      en: 'Keep camphor unlit during head rotations. Light it only outdoors on a heat-safe surface away from clothing.',
      hi: 'सिर घुमाते समय कपूर न जलाएँ। विधि के बाद बाहर सुरक्षित स्थान पर ही जलाएँ।',
      ta: 'சுழற்றும்போது கற்பூரம் ஏற்ற வேண்டாம். முடிந்த பிறகு வெளியே பாதுகாப்பான இடத்தில் ஏற்றவும்.',
      kn: 'ಸುತ್ತುವಾಗ ಕರ್ಪೂರ ಹಚ್ಚಬೇಡಿ. ಕೊನೆಯಲ್ಲಿ ಹೊರಗೆ ಸುರಕ್ಷಿತ ಜಾಗದಲ್ಲಿ ಮಾತ್ರ ಹಚ್ಚಿರಿ.',
    },
    leftSideInstruction: {
      te: 'కొబ్బరికాయను ఎడమ భుజం నుండి పాదాల వరకు నెమ్మదిగా కిందకు దించండి.',
      en: 'Sweep the coconut & camphor gently down the left side from shoulder to feet.',
      hi: 'नारियल को बाएँ कंधे से पैरों की ओर धीरे-धीरे नीचे उतारें।',
      ta: 'தேங்காயை இடது தோளிலிருந்து பாதம் வரை மெதுவாகக் கீழே இறக்கவும்.',
      kn: 'ತೆಂಗಿನಕಾಯಿಯನ್ನು ಎಡ ಭುಜದಿಂದ ಪಾದಗಳವರೆಗೆ ನಿಧಾನವಾಗಿ ಕೆಳಕ್ಕೆ ಇಳಿಸಿ.',
    },
    rightSideInstruction: {
      te: 'ఇప్పుడు కుడి భుజం నుండి పాదాల వరకు సున్నితంగా దించి సమతుల్యత తీసుకురండి.',
      en: 'Now sweep smoothly down the right side from shoulder to feet.',
      hi: 'अब दाएँ कंधे से पैरों तक आराम से उतारकर संतुलन पूरा करें।',
      ta: 'இப்போது வலது தோளிலிருந்து பாதம் வரை மெதுவாகக் கீழே இறக்கவும்.',
      kn: 'ಈಗ ಬಲ ಭುಜದಿಂದ ಪಾದಗಳವರೆಗೆ ನಿಧಾನವಾಗಿ ಕೆಳಕ್ಕೆ ಇಳಿಸಿ.',
    },
    finalGestureInstruction: {
      te: 'బరువును బయటకు వదిలేసినట్లు చేతులను తల పైనుంచి ముందుకు సున్నితంగా జారవిడవండి.',
      en: 'Bring the offering forward and release downward toward the threshold with a calm sigh.',
      hi: 'सामग्री को आगे लाकर शांति से बाहर की ओर छोड़ने की मुद्रा करें।',
      ta: 'பொருளை முன்னால் கொண்டு வந்து அமைதியாக வெளியே விடுவிக்கும் சைகை செய்யவும்.',
      kn: 'ಸಾಮಗ್ರಿಯನ್ನು ಮುಂದಕ್ಕೆ ತಂದು ಶಾಂತವಾಗಿ ಹೊರಕ್ಕೆ ಬಿಡುವ ಸನ್ನೆ ಮಾಡಿ.',
    },
    finalRitualInstruction: {
      te: 'బయట వాకిలి దగ్గర కర్పూరం వెలిగించి కొబ్బరికాయను కొట్టి నీరు పోయండి, చేతులు కడుక్కుని లోపలికి రండి.',
      en: 'Step outside the threshold, safely light the camphor on the coconut, break it outdoors, and wash hands before re-entering.',
      hi: 'मुख्य द्वार के बाहर सुरक्षित स्थान पर कपूर जलाकर नारियल फोड़ें और हाथ धोकर भीतर आएँ।',
      ta: 'வாசலுக்கு வெளியே பாதுகாப்பாக கற்பூரம் ஏற்றி தேங்காயை உடைத்து, கை கழுவி உள்ளே வரவும்.',
      kn: 'ಹೊಸ್ತಿಲ ಹೊರಗೆ ಸುರಕ್ಷಿತವಾಗಿ ಕರ್ಪೂರ ಹಚ್ಚಿ ತೆಂಗಿನಕಾಯಿ ಒಡೆದು, ಕೈ ತೊಳೆದು ಒಳಗೆ ಬನ್ನಿ.',
    },
    closingBlessing: {
      te: 'అయిపోయింది కన్నా. దిష్టి అంతా పోయింది. హాయిగా ఉండు.',
      en: 'All done, dear. Every lingering shadow is lifted. Stay peaceful and bright.',
      hi: 'सब नज़र उतर गई बेटा। अब निश्चिंत और प्रसन्न रहो।',
      ta: 'எல்லா திருஷ்டியும் விலகிவிட்டது கண்ணா. அமைதியாகவும் மகிழ்ச்சியாகவும் இரு.',
      kn: 'ಎಲ್ಲಾ ದೃಷ್ಟಿ ನಿವಾರಣೆಯಾಯಿತು ಕಂದ. ಶಾಂತವಾಗಿ ಮತ್ತು ಸಂತೋಷವಾಗಿರು.',
    },
  },
  {
    id: 'rock-salt',
    name: {
      te: 'కళ్ళుప్పు దిష్టి',
      en: 'Rock Salt',
      hi: 'खड़ा नमक (सेंधा)',
      ta: 'கல் உப்பு',
      kn: 'ಕಲ್ಲುಪ್ಪು',
    },
    subtitle: {
      te: 'అలసట, మనస్సు బరువు మరియు నజర్ తగ్గించేందుకు సులభమైన ఉప్పు దిష్టి.',
      en: 'Simple crystal sea salt cleansing to absorb fatigue and heavy energy.',
      hi: 'थकान और भारीपन दूर करने के लिए शुद्ध खड़े नमक की दृष्टि।',
      ta: 'சோர்வும் கனமும் நீங்க எளிய கல் உப்பு திருஷ்டி.',
      kn: 'ಆಯಾಸ ಮತ್ತು ಮನಸ್ಸಿನ ಭಾರ ಕಳೆಯಲು ಸರಳ ಕಲ್ಲುಪ್ಪಿನ ದೃಷ್ಟಿ.',
    },
    occasion: {
      te: 'రోజువారీ అలసట & విశ్రాంతి',
      en: 'Daily Fatigue & Rest',
      hi: 'दैनिक थकान और विश्राम',
      ta: 'தினசரி சோர்வு & ஓய்வு',
      kn: 'ದಿನನಿತ್ಯದ ಆಯಾಸ & ವಿಶ್ರಾಂತಿ',
    },
    durationLabel: '5 Stages · 2 min',
    imageSrc: ASSETS.rockSalt,
    imageAlt: 'Coarse crystal rock salt in a brass bowl',
    materials: {
      te: ['గుప్పెడు సహజమైన కళ్ళుప్పు (రాతి ఉప్పు)', 'చిటికెడు పసుపు', 'చిన్న గిన్నె లేదా పిడికిలి'],
      en: ['1 handful of coarse crystal rock salt', 'A tiny pinch of turmeric', 'Small dry bowl or cupped palm'],
      hi: ['एक मुट्ठी खड़ा समुद्री या सेंधा नमक', 'चुटकी भर हल्दी', 'छोटी सूखी कटोरी'],
      ta: ['ஒரு கைப்பிடி கல் உப்பு', 'சிறிது மஞ்சள் தூள்', 'சிறிய உலர்ந்த கிண்ணம்'],
      kn: ['ಒಂದು ಹಿಡಿ ಹರಳು ಕಲ್ಲುಪ್ಪು', 'ಸ್ವಲ್ಪ ಅರಿಶಿನ ಪುಡಿ', 'ಸಣ್ಣ ಒಣ ಬಟ್ಟಲು'],
    },
    safetyNote: {
      te: 'పిడికిలిలో పట్టుకున్నప్పుడు కళ్ళలోకి ఉప్పు వెళ్ళకుండా చూసుకోండి. ఉప్పును నేరుగా ప్రవహించే నీటిలో కరిగించండి.',
      en: 'Keep salt away from eyes while circling. Dissolve used salt completely in running sink water.',
      hi: 'घुमाते समय नमक आँखों से दूर रखें। अंत में नमक को बहते पानी में घोल दें।',
      ta: 'சுற்றும்போது உப்பு கண்களில் படாமல் கவனமாக இருங்கள். முடிவில் ஓடும் நீரில் கரைக்கவும்.',
      kn: 'ಸುತ್ತುವಾಗ ಉಪ್ಪು ಕಣ್ಣಿಗೆ ತಾಗದಂತೆ ನೋಡಿಕೊಳ್ಳಿ. ಕೊನೆಯಲ್ಲಿ ಹರಿಯುವ ನೀರಿನಲ್ಲಿ ಕರಗಿಸಿ.',
    },
    leftSideInstruction: {
      te: 'ఉప్పు గిన్నెను ఎడమ భుజం నుండి పాదాల వరకు మృదువుగా కిందకు తీసుకురండి.',
      en: 'Bring the rock salt gently down along the left side from shoulder to feet.',
      hi: 'नमक को बाएँ हिस्से पर कंधे से पैरों तक धीरे-धीरे नीचे लाएँ।',
      ta: 'கல் உப்பை இடது தோளிலிருந்து பாதம் வரை மெதுவாகக் கீழே கொண்டு வரவும்.',
      kn: 'ಕಲ್ಲುಪ್ಪನ್ನು ಎಡ ಭುಜದಿಂದ ಪಾದಗಳವರೆಗೆ ನಿಧಾನವಾಗಿ ಕೆಳಕ್ಕೆ ತನ್ನಿ.',
    },
    rightSideInstruction: {
      te: 'కుడి భుజం నుండి పాదాల వరకు సున్నితంగా దించి చుట్టుపక్కల ఉన్న బరువును సేకరించండి.',
      en: 'Sweep smoothly down the right side from shoulder to feet.',
      hi: 'दाएँ हिस्से पर कंधे से पैरों तक शांति से नीचे उतारें।',
      ta: 'வலது தோளிலிருந்து பாதம் வரை மெதுவாக இறக்கவும்.',
      kn: 'ಬಲ ಭುಜದಿಂದ ಪಾದಗಳವರೆಗೆ ನಿಧಾನವಾಗಿ ಕೆಳಕ್ಕೆ ಇಳಿಸಿ.',
    },
    finalGestureInstruction: {
      te: 'ఉప్పుతో రెండు చేతులను కిందకు దించి, బరువంతా ఉప్పులో కరిగిపోయినట్లు భావించండి.',
      en: 'Lower the salt bowl gently outward as if all weariness has settled into the crystals.',
      hi: 'नमक के कटोरे को नीचे की ओर लाएँ और मानें कि सारी थकान इसमें समा गई है।',
      ta: 'கிண்ணத்தைக் கீழே இறக்கி சோர்வெல்லாம் உப்பில் கரைந்ததாக உணரவும்.',
      kn: 'ಬಟ್ಟಲನ್ನು ಕೆಳಕ್ಕೆ ಇಳಿಸಿ ಎಲ್ಲಾ ಆಯಾಸ ಉಪ್ಪಿನಲ್ಲಿ ಕರಗಿದೆ ಎಂದು ಭಾವಿಸಿ.',
    },
    finalRitualInstruction: {
      te: 'ఉప్పును సింక్‌లో ప్రవహించే నీటి కింద పూర్తిగా కరిగించి, ఆ గిన్నెను తిరిగి చూడకుండా కడిగివేయండి.',
      en: 'Pour the rock salt directly into running tap water until completely dissolved, then rinse your hands cleanly.',
      hi: 'इस नमक को बहते नल के पानी में पूरी तरह घोल दें और हाथ धो लें।',
      ta: 'உப்பை ஓடும் குழாய் நீரில் முழுமையாகக் கரைத்துவிட்டு கைகளைக் கழுவவும்.',
      kn: 'ಕಲ್ಲುಪ್ಪನ್ನು ಹರಿಯುವ ನಲ್ಲಿ ನೀರಿನಲ್ಲಿ ಸಂಪೂರ್ಣವಾಗಿ ಕರಗಿಸಿ ಕೈ ತೊಳೆಯಿರಿ.',
    },
    closingBlessing: {
      te: 'అయిపోయింది కన్నా. ఉప్పులా భారమంతా కరిగిపోయింది. హాయిగా ఉండు.',
      en: 'All heaviness has dissolved away, dear. Rest lightly and peacefully.',
      hi: 'सारा भारीपन नमक की तरह घुल गया बेटा। शांत और हल्का महसूस करो।',
      ta: 'கனமெல்லாம் உப்பு போலக் கரைந்துவிட்டது கண்ணா. நிம்மதியாக இரு.',
      kn: 'ಎಲ್ಲಾ ಭಾರ ಉಪ್ಪಿನಂತೆ ಕರಗಿಹೋಯಿತು ಕಂದ. ನೆಮ್ಮದಿಯಿಂದಿರು.',
    },
  },
  {
    id: 'chillies-salt',
    name: {
      te: 'ఎండుమిర్చి & ఉప్పు',
      en: 'Dry Chillies & Salt',
      hi: 'सूखी लाल मिर्च और नमक',
      ta: 'காய்ந்த மிளகாய் & உப்பு',
      kn: 'ಒಣ ಮೆಣಸಿನಕಾಯಿ & ಉಪ್ಪು',
    },
    subtitle: {
      te: 'గాఢమైన దిష్టి మరియు బయటి నుండి వచ్చిన అలసట తొలగించే అమ్మ సంప్రదాయ పద్ధతి.',
      en: 'Classic Amma home protection ritual with red chillies and crystal salt.',
      hi: 'तीव्र नज़र और बाहरी थकान दूर करने के लिए माँ की पारंपरिक विधि।',
      ta: 'கண் திருஷ்டி மற்றும் அசதியை நீக்கும் அம்மாவின் பாரம்பரிய முறை.',
      kn: 'ತೀವ್ರ ದೃಷ್ಟಿ ಮತ್ತು ಹೊರಗಿನ ಆಯಾಸ ನಿವಾರಿಸುವ ಅಮ್ಮನ ಸಾಂಪ್ರದಾಯಿಕ ವಿಧಾನ.',
    },
    occasion: {
      te: 'సాయంత్రపు దిష్టి & రక్షణ',
      en: 'Evening Reset & Protection',
      hi: 'शाम की सुरक्षा विधि',
      ta: 'மாலை நேரப் பாதுகாப்பு',
      kn: 'ಸಂಜೆಯ ರಕ್ಷಣೆ',
    },
    durationLabel: '5 Stages · 3 min',
    imageSrc: ASSETS.chilliesSalt,
    imageAlt: 'Dried red chillies and coarse rock salt in a brass bowl',
    materials: {
      te: ['3 లేదా 5 ఎండుమిర్చి (తొడిమలతో)', 'ఒక చెంచా కళ్ళుప్పు', 'చిన్న వేప ఆకు రెమ్మ (ఐచ్ఛికం)'],
      en: ['3 or 5 whole dried red chillies (with stems)', '1 tablespoon coarse rock salt', 'Small sprig of neem leaves (optional)'],
      hi: ['3 या 5 साबुत सूखी लाल मिर्च', '1 चम्मच खड़ा नमक', 'नीम की छोटी टहनी (वैकल्पिक)'],
      ta: ['3 அல்லது 5 முழு காய்ந்த மிளகாய்', '1 மேசைக்கரண்டி கல் உப்பு', 'சிறிய வேப்பிலை (விருப்பப்பட்டால்)'],
      kn: ['3 ಅಥವಾ 5 ಪೂರ್ಣ ಒಣ ಮೆಣಸಿನಕಾಯಿ', '1 ಚಮಚ ಕಲ್ಲುಪ್ಪು', 'ಸ್ವಲ್ಪ ಬೇವಿನ ಎಲೆ (ಐಚ್ಛಿಕ)'],
    },
    safetyNote: {
      te: 'మిర్చి పట్టుకున్న తర్వాత కళ్ళను ముట్టుకోవద్దు. పొగ ఇబ్బందిగా ఉంటే ఎండుమిర్చిని కాల్చకుండా చెత్తబుట్టలో/బయట పారవేయండి.',
      en: 'Do not touch your eyes after handling chillies. If indoors or smoke-sensitive, discard safely outdoors instead of burning.',
      hi: 'मिर्च छूने के बाद आँखों को न छुएँ। घर के अंदर धुआँ न करें; बाहर सुरक्षित विसर्जित करें।',
      ta: 'மிளகாயைத் தொட்ட பின் கண்களைத் தொடாதீர்கள். புகை ஒவ்வாமை இருந்தால் எரிக்காமல் வெளியே அப்புறப்படுத்தவும்.',
      kn: 'ಮೆಣಸಿನಕಾಯಿ ಮುಟ್ಟಿದ ನಂತರ ಕಣ್ಣುಗಳನ್ನು ಮುಟ್ಟಬೇಡಿ. ಹೊಗೆಯ ಬದಲು ಹೊರಗೆ ಸುರಕ್ಷಿತವಾಗಿ ವಿಲೇವಾರಿ ಮಾಡಿ.',
    },
    leftSideInstruction: {
      te: 'ఎండుమిర్చి, ఉప్పును ఎడమ భుజం నుండి పాదాల వరకు స్థిరంగా కిందకు తీసుకురండి.',
      en: 'Move the chillies & salt steadily down the left side from shoulder to feet.',
      hi: 'मिर्च और नमक को बाएँ कंधे से पैरों तक धीरे-धीरे नीचे लाएँ।',
      ta: 'மிளகாய் மற்றும் உப்பை இடது தோளிலிருந்து பாதம் வரை கீழே இறக்கவும்.',
      kn: 'ಮೆಣಸಿನಕಾಯಿ ಮತ್ತು ಉಪ್ಪನ್ನು ಎಡ ಭುಜದಿಂದ ಪಾದಗಳವರೆಗೆ ಕೆಳಕ್ಕೆ ತನ್ನಿ.',
    },
    rightSideInstruction: {
      te: 'కుడి భుజం నుండి పాదాల వరకు సున్నితంగా దించి వృత్తాన్ని పూర్తి చేయండి.',
      en: 'Sweep smoothly down the right side from shoulder to feet.',
      hi: 'दाएँ कंधे से पैरों तक आराम से नीचे लाएँ।',
      ta: 'வலது தோளிலிருந்து பாதம் வரை மெதுவாகக் கீழே இறக்கவும்.',
      kn: 'ಬಲ ಭುಜದಿಂದ ಪಾದಗಳವರೆಗೆ ನಿಧಾನವಾಗಿ ಕೆಳಕ್ಕೆ ಇಳಿಸಿ.',
    },
    finalGestureInstruction: {
      te: 'ముందుకు వంచి భూమి వైపు వదిలేసినట్లుగా సున్నితమైన సంజ్ఞ చేయండి.',
      en: 'Tap gently toward the ground outside your feet to seal the release.',
      hi: 'पैरों के पास भूमि की ओर हल्का संकेत कर सारी नकारात्मकता छोड़ दें।',
      ta: 'பாதங்களின் முன் தரையை நோக்கி மெதுவாகச் சைகை செய்து விடுவிக்கவும்.',
      kn: 'ಪಾದಗಳ ಮುಂದೆ ನೆಲದ ಕಡೆಗೆ ಮೃದುವಾಗಿ ಸನ್ನೆ ಮಾಡಿ ದೃಷ್ಟಿ ಬಿಡಿ.',
    },
    finalRitualInstruction: {
      te: 'వాడిపొయిన మిర్చి, ఉప్పును బయట చెత్తలో లేదా సురక్షిత బహిరంగ ప్రదేశంలో పారవేసి, సబ్బుతో చేతులు శుభ్రంగా కడుక్కోండి.',
      en: 'Dispose of the chillies & salt outside your doorway (or in safe outdoor waste without inhaling smoke) and wash hands thoroughly with soap.',
      hi: 'मिर्च और नमक को घर के बाहर सुरक्षित रूप से विसर्जित करें और साबुन से हाथ अच्छी तरह धो लें।',
      ta: 'மிளகாய் மற்றும் உப்பை வீட்டுக்கு வெளியே பாதுகாப்பாக அப்புறப்படுத்தி, கைகளைச் சோப்புப் போட்டு கழுவவும்.',
      kn: 'ಮೆಣಸಿನಕಾಯಿ ಮತ್ತು ಉಪ್ಪನ್ನು ಮನೆಯ ಹೊರಗೆ ಸುರಕ್ಷಿತವಾಗಿ ಹಾಕಿ, ಸಾಬೂನಿನಿಂದ ಕೈಗಳನ್ನು ಚೆನ್ನಾಗಿ ತೊಳೆಯಿರಿ.',
    },
    closingBlessing: {
      te: 'అయిపోయింది కన్నా. దిష్టి అంతా పోయింది. ప్రశాంతంగా నిద్రపో.',
      en: 'All heavy gaze has cleared, dear. Rest easy under Amma’s loving care.',
      hi: 'सारी बुरी नज़र दूर हो गई बेटा। अब शांति से आराम करो।',
      ta: 'கண் திருஷ்டி எல்லாம் நீங்கிவிட்டது கண்ணா. நிம்மதியாக இரு.',
      kn: 'ಎಲ್ಲಾ ದೃಷ್ಟಿ ದೂರವಾಯಿತು ಕಂದ. ನೆಮ್ಮದಿಯಿಂದ ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ.',
    },
  },
  {
    id: 'aarathi-water',
    name: {
      te: 'హారతి నీళ్ళు (ఎర్ర నీళ్ళు)',
      en: 'Aarathi Water',
      hi: 'आरती जल (कुमकुम जल)',
      ta: 'ஆரத்தி நீர்',
      kn: 'ಆರತಿ ನೀರು',
    },
    subtitle: {
      te: 'పసుపు, కుంకుమ కలిపిన ఎర్ర నీళ్ళతో శుభప్రదమైన హారతి దిష్టి.',
      en: 'Traditional crimson turmeric-kumkum water plate to welcome auspicious calm.',
      hi: 'हल्दी और कुमकुम मिले शुभ जल से पारंपरिक दृष्टि और स्वागत।',
      ta: 'மஞ்சள், குங்குமம் கலந்த மங்களகரமான ஆரத்தி நீர் திருஷ்டி.',
      kn: 'ಅರಿಶಿನ, ಕುಂಕುಮ ಬೆರೆಸಿದ ಮಂಗಳಕರ ಆರತಿ ನೀರಿನ ದೃಷ್ಟಿ.',
    },
    occasion: {
      te: 'ప్రయాణ రాక & పండుగలు',
      en: 'Homecoming & Celebrations',
      hi: 'घर वापसी और उत्सव',
      ta: 'வீடு திரும்புதல் & விழாக்கள்',
      kn: 'ಮನೆಗೆ ಆಗಮನ & ಹಬ್ಬಗಳು',
    },
    durationLabel: '5 Stages · 3 min',
    imageSrc: ASSETS.aarathiWater,
    imageAlt: 'Crimson kumkum and turmeric aarathi water on a brass plate',
    materials: {
      te: ['ఒక వెడల్పాటి ప్లేట్ లేదా పళ్ళెం', 'నీళ్ళు, చిటికెడు పసుపు మరియు కుంకుమ', 'రెండు చిన్న వత్తులు లేదా పూల రేకులు'],
      en: ['Wide brass or steel plate with clean water', 'Pinch of turmeric & crimson kumkum mixed in', 'Marigold petals (keep flames unlit while orbiting)'],
      hi: ['चौड़ी थाली में स्वच्छ जल', 'चुटकी भर हल्दी और कुमकुम', 'गेंदे की पंखुड़ियाँ (घुमाते समय लौ न जलाएँ)'],
      ta: ['அகலமான தட்டில் சுத்தமான நீர்', 'சிறிது மஞ்சள் & குங்குமம்', 'சாமந்தி இதழ்கள் (சுற்றும்போது தீபம் ஏற்ற வேண்டாம்)'],
      kn: ['ಅಗಲವಾದ ತಟ್ಟೆಯಲ್ಲಿ ಶುದ್ಧ ನೀರು', 'ಸ್ವಲ್ಪ ಅರಿಶಿನ ಮತ್ತು ಕುಂಕುಮ', 'ಚೆಂಡು ಹೂವಿನ ದಳಗಳು (ಸುತ್ತುವಾಗ ದೀಪ ಹಚ್ಚಬೇಡಿ)'],
    },
    safetyNote: {
      te: 'నీళ్ళు ఒలికి జారిపడకుండా పళ్ళెం రెండు చేతులతో లేదా స్థిరంగా పట్టుకోండి. తిప్పేటప్పుడు వత్తి వెలిగించకండి.',
      en: 'Hold the water plate steadily so it does not spill or make the floor slippery. Avoid lit flames during rotation.',
      hi: 'पानी छलककर फिसलन न हो, इसलिए थाली स्थिर पकड़ें। घुमाते समय लौ न जलाएँ।',
      ta: 'தண்ணீர் சிந்தி வழுக்காமல் இருக்கத் தட்டைச் சமமாகப் பிடிக்கவும். சுற்றும்போது தீபம் வேண்டாம்.',
      kn: 'ನೀರು ಚೆಲ್ಲಿ ಜಾರದಂತೆ ತಟ್ಟೆಯನ್ನು ಸ್ಥಿರವಾಗಿ ಹಿಡಿಯಿರಿ. ಸುತ್ತುವಾಗ ದೀಪ ಹಚ್ಚಬೇಡಿ.',
    },
    leftSideInstruction: {
      te: 'ఎర్ర నీళ్ళ పళ్ళెం ఒలకకుండా ఎడమ వైపు నెమ్మదిగా కిందకు తీసుకురండి.',
      en: 'Glide the aarathi plate steadily down the left side without spilling.',
      hi: 'आरती जल की थाली को बिना छलकाए बाएँ हिस्से से नीचे लाएँ।',
      ta: 'ஆரத்தித் தட்டைச் சிந்தாமல் இடது பக்கமாக மெதுவாகக் கீழே இறக்கவும்.',
      kn: 'ಆರತಿ ತಟ್ಟೆಯನ್ನು ಚೆಲ್ಲದಂತೆ ಎಡಭಾಗದಲ್ಲಿ ನಿಧಾನವಾಗಿ ಕೆಳಕ್ಕೆ ತನ್ನಿ.',
    },
    rightSideInstruction: {
      te: 'కుడి వైపు కూడా సమానంగా కిందకు దించి హారతి ఆశీస్సును పూర్తి చేయండి.',
      en: 'Glide the plate smoothly down the right side to balance the blessing.',
      hi: 'दाएँ हिस्से से भी थाली को समान रूप से नीचे लाएँ।',
      ta: 'வலது பக்கமும் சமமாகக் கீழே இறக்கி முழுமையாக்கவும்.',
      kn: 'ಬಲಭಾಗದಲ್ಲೂ ಸಮವಾಗಿ ಕೆಳಕ್ಕೆ ಇಳಿಸಿ ಆಶೀರ್ವಾದ ಪೂರ್ಣಗೊಳಿಸಿ.',
    },
    finalGestureInstruction: {
      te: 'బొటనవేలుతో ఎర్ర నీళ్ళను తాకి నుదుటికి బొట్టుగా పెట్టినట్లు భావించండి.',
      en: 'Touch a tiny drop to your forehead lightly, then hold the plate toward the doorway.',
      hi: 'जल का हल्का स्पर्श माथे पर लगाकर थाली को द्वार की ओर लाएँ।',
      ta: 'ஒரு துளியை நெற்றியில் மெதுவாகத் தொட்டு, தட்டை வாசலை நோக்கிப் பிடிக்கவும்.',
      kn: 'ಒಂದು ಹನಿಯನ್ನು ಹಣೆಗೆ ಮೆಲ್ಲನೆ ಹಚ್ಚಿ, ತಟ್ಟೆಯನ್ನು ಬಾಗಿಲ ಕಡೆಗೆ ಹಿಡಿಯಿರಿ.',
    },
    finalRitualInstruction: {
      te: 'హారతి నీళ్ళను ప్రధాన ద్వారం బయట పక్కగా నేలపై లేదా మొక్కల దగ్గర పోసి లోపలికి వెళ్ళండి.',
      en: 'Pour the aarathi water gently to the side outside your front threshold (or into soil away from walkways).',
      hi: 'आरती जल को मुख्य द्वार के बाहर किनारे या पौधों के पास धीरे से अर्पित करें।',
      ta: 'ஆரத்தி நீரை வீட்டு வாசலுக்கு வெளியே ஓரமாக அல்லது செடிகளுக்கு அருகே ஊற்றவும்.',
      kn: 'ಆರತಿ ನೀರನ್ನು ಮನೆಯ ಹೊಸ್ತಿಲ ಹೊರಗೆ ಪಕ್ಕದಲ್ಲಿ ಅಥವಾ ಗಿಡಗಳ ಬಳಿ ಸುರಿಯಿರಿ.',
    },
    closingBlessing: {
      te: 'అయిపోయింది కన్నా. శుభం కలుగును గాక, హాయిగా ఉండు.',
      en: 'You are welcomed and protected, dear. May every blessing brighten your home.',
      hi: 'आपका स्वागत और रक्षा हो बेटा। घर में सदा मंगल रहे।',
      ta: 'மங்களம் உண்டாகட்டும் கண்ணா. மகிழ்ச்சியாகவும் பாதுகாப்பாகவும் இரு.',
      kn: 'ಶುಭವಾಗಲಿ ಕಂದ. ಮನೆಯಲ್ಲಿ ಸದಾ ಮಂಗಳ ಮತ್ತು ನೆಮ್ಮದಿ ಇರಲಿ.',
    },
  },
  {
    id: 'lemon',
    name: {
      te: 'నిమ్మకాయ దిష్టి',
      en: 'Lemon',
      hi: 'नींबू (हल्दी-कुमकुम)',
      ta: 'எலுமிச்சை',
      kn: 'ನಿಂಬೆಹಣ್ಣು',
    },
    subtitle: {
      te: 'ప్రయాణాలు, కొత్త పనులు మరియు ఆరోగ్య రక్షణకు పసుపు-కుంకుమ నిమ్మకాయ దిష్టి.',
      en: 'Auspicious turmeric-kumkum lemon ritual for journeys and new ventures.',
      hi: 'यात्रा और नए कार्यों की सफलता के लिए हल्दी-कुमकुम लगे नींबू की दृष्टि।',
      ta: 'பயணம் மற்றும் புதிய முயற்சிகளுக்கான மஞ்சள்-குங்கும எலுமிச்சை திருஷ்டி.',
      kn: 'ಪ್ರಯಾಣ ಮತ್ತು ಹೊಸ ಕೆಲಸಗಳ ರಕ್ಷಣೆಗೆ ಅರಿಶಿನ-ಕುಂಕುಮ ನಿಂಬೆಹಣ್ಣಿನ ದೃಷ್ಟಿ.',
    },
    occasion: {
      te: 'ప్రయాణాలు & కొత్త ఆరంభం',
      en: 'Travel & New Ventures',
      hi: 'यात्रा और नई शुरुआत',
      ta: 'பயணம் & புதிய தொடக்கம்',
      kn: 'ಪ್ರಯಾಣ & ಹೊಸ ಆರಂಭ',
    },
    durationLabel: '5 Stages · 2 min',
    imageSrc: ASSETS.lemon,
    imageAlt: 'Yellow lemon marked with turmeric and kumkum',
    materials: {
      te: ['ఒక తాజా పసుపు రంగు నిమ్మకాయ', 'చిటికెడు పసుపు మరియు కుంకుమ బొట్టు', 'కోయడానికి శుభ్రమైన కత్తి (తుది దశలో మాత్రమే)'],
      en: ['1 fresh yellow lemon', 'Pinch of turmeric & vermilion kumkum dot', 'Clean knife kept aside until the final step'],
      hi: ['1 ताज़ा पीला नींबू', 'चुटकी भर हल्दी और कुमकुम टीका', 'अंतिम चरण के लिए चाकू अलग रखें'],
      ta: ['1 புதிய மஞ்சள் எலுமிச்சை', 'சிறிது மஞ்சள் மற்றும் குங்குமப் பொட்டு', 'இறுதி நிலைக்கு மட்டும் கத்தி தனியே வைக்கவும்'],
      kn: ['1 ತಾಜಾ ಹಳದಿ ನಿಂಬೆಹಣ್ಣು', 'ಸ್ವಲ್ಪ ಅರಿಶಿನ ಮತ್ತು ಕುಂಕುಮ ಬೊಟ್ಟು', 'ಕೊನೆಯ ಹಂತಕ್ಕಾಗಿ ಚಾಕುವನ್ನು ಪಕ್ಕದಲ್ಲಿಡಿ'],
    },
    safetyNote: {
      te: 'దిష్టి తిప్పేటప్పుడు కత్తిని చేతిలో ఉంచుకోకండి. తుది దశలో మాత్రమే నిమ్మకాయను జాగ్రత్తగా కత్తిరించండి.',
      en: 'Never hold a knife while rotating the lemon. Cut the lemon carefully on a flat surface only at the final step.',
      hi: 'घुमाते समय चाकू हाथ में न रखें। अंतिम चरण में ही समतल सतह पर सावधानी से काटें।',
      ta: 'சுற்றும்போது கத்தியைக் கையில் வைத்திருக்காதீர்கள். இறுதி நிலையில் மட்டுமே கவனமாக வெட்டவும்.',
      kn: 'ಸುತ್ತುವಾಗ ಚಾಕುವನ್ನು ಕೈಯಲ್ಲಿ ಹಿಡಿಯಬೇಡಿ. ಕೊನೆಯ ಹಂತದಲ್ಲಿ ಮಾತ್ರ ಸಮತಟ್ಟಾದ ಜಾಗದಲ್ಲಿ ಜಾಗರೂಕತೆಯಿಂದ ಕತ್ತರಿಸಿ.',
    },
    leftSideInstruction: {
      te: 'నిమ్మకాయను ఎడమ భుజం నుండి పాదాల వరకు సున్నితంగా కిందకు తీసుకురండి.',
      en: 'Trace the lemon gently down the left side from shoulder to feet.',
      hi: 'नींबू को बाएँ कंधे से पैरों तक धीरे-धीरे नीचे लाएँ।',
      ta: 'எலுமிச்சையை இடது தோளிலிருந்து பாதம் வரை மெதுவாகக் கீழே இறக்கவும்.',
      kn: 'ನಿಂಬೆಹಣ್ಣನ್ನು ಎಡ ಭುಜದಿಂದ ಪಾದಗಳವರೆಗೆ ನಿಧಾನವಾಗಿ ಕೆಳಕ್ಕೆ ತನ್ನಿ.',
    },
    rightSideInstruction: {
      te: 'కుడి భుజం నుండి పాదాల వరకు దించి శుభరక్షణను పూర్తి చేయండి.',
      en: 'Trace smoothly down the right side from shoulder to feet.',
      hi: 'दाएँ कंधे से पैरों तक आराम से नीचे लाएँ।',
      ta: 'வலது தோளிலிருந்து பாதம் வரை மெதுவாகக் கீழே இறக்கவும்.',
      kn: 'ಬಲ ಭುಜದಿಂದ ಪಾದಗಳವರೆಗೆ ನಿಧಾನವಾಗಿ ಕೆಳಕ್ಕೆ ಇಳಿಸಿ.',
    },
    finalGestureInstruction: {
      te: 'నిమ్మకాయను తల పైనుంచి ముందుకు తెచ్చి బయట పెట్టడానికి సిద్ధం చేయండి.',
      en: 'Hold the lemon forward in both palms briefly, letting go of any worry.',
      hi: 'नींबू को दोनों हाथों में आगे लाकर सारी चिंता छोड़ दें।',
      ta: 'எலுமிச்சையை இரு கைகளாலும் முன்னால் பிடித்து கவலைகளை விடுவிக்கவும்.',
      kn: 'ನಿಂಬೆಹಣ್ಣನ್ನು ಎರಡೂ ಕೈಗಳಿಂದ ಮುಂದಕ್ಕೆ ಹಿಡಿದು ಚಿಂತೆಗಳನ್ನು ಬಿಟ್ಟುಬಿಡಿ.',
    },
    finalRitualInstruction: {
      te: 'బయట వాకిలి పక్కన నిమ్మకాయను రెండు ముక్కలుగా కోసి చెరో దిక్కుకు ఉంచి, చేతులు కడుక్కుని లోపలికి రండి.',
      en: 'Cut the lemon into halves on a safe flat board outside, place the halves apart outdoors, and wash your hands.',
      hi: 'बाहर सुरक्षित स्थान पर नींबू को दो भागों में काटकर अलग-अलग दिशा में रखें और हाथ धो लें।',
      ta: 'வெளியே பாதுகாப்பாக எலுமிச்சையை இரண்டாக வெட்டி இரு பக்கமும் வைத்து, கை கழுவவும்.',
      kn: 'ಹೊರಗೆ ಸುರಕ್ಷಿತವಾಗಿ ನಿಂಬೆಹಣ್ಣನ್ನು ಎರಡು ಭಾಗವಾಗಿ ಕತ್ತರಿಸಿ ಎರಡೂ ಬದಿಗಿಟ್ಟು ಕೈ ತೊಳೆಯಿರಿ.',
    },
    closingBlessing: {
      te: 'అయిపోయింది కన్నా. నీ ప్రయాణం, నీ అడుగులన్నీ శుభప్రదంగా ఉండును గాక.',
      en: 'May every step ahead be bright and protected, dear. Go with a joyful heart.',
      hi: 'तुम्हारी हर राह शुभ और सुरक्षित रहे बेटा। प्रसन्न मन से आगे बढ़ो।',
      ta: 'உன் ஒவ்வொரு அடியும் பாதுகாப்பாகவும் மங்களமாகவும் அமையட்டும் கண்ணா.',
      kn: 'ನಿನ್ನ ಪ್ರತಿ ಹೆಜ್ಜೆಯೂ ಶುಭ ಮತ್ತು ಸುರಕ್ಷಿತವಾಗಿರಲಿ ಕಂದ. ಸಂತೋಷದಿಂದ ಮುಂದೆ ಸಾಗು.',
    },
  },
];

export const DISHTI_STEPS: DishtiStepMeta[] = [
  {
    index: 0,
    phase: 'head-rotation',
    badgeLabel: 'HEAD 1/3',
    stageNumber: 1,
    progressPercent: 18,
    activeDirection: 'right',
    activeHand: 'right',
    beatCount: 3,
    durationSec: 7.2,
  },
  {
    index: 1,
    phase: 'right-side',
    badgeLabel: 'RIGHT 1/3',
    stageNumber: 2,
    progressPercent: 34,
    activeDirection: 'right',
    activeHand: 'right',
    beatCount: 3,
    durationSec: 7.2,
  },
  {
    index: 2,
    phase: 'transfer-to-left',
    badgeLabel: 'R → L',
    stageNumber: 2,
    progressPercent: 46,
    activeDirection: 'center',
    activeHand: 'transfer',
    beatCount: 1,
    durationSec: 2.8,
  },
  {
    index: 3,
    phase: 'left-side',
    badgeLabel: 'LEFT 1/3',
    stageNumber: 3,
    progressPercent: 62,
    activeDirection: 'left',
    activeHand: 'left',
    beatCount: 3,
    durationSec: 7.2,
  },
  {
    index: 4,
    phase: 'transfer-to-right',
    badgeLabel: 'L → R',
    stageNumber: 3,
    progressPercent: 72,
    activeDirection: 'center',
    activeHand: 'transfer',
    beatCount: 1,
    durationSec: 2.8,
  },
  {
    index: 5,
    phase: 'mouth-gesture',
    badgeLabel: 'MOUTH 1/3',
    stageNumber: 4,
    progressPercent: 84,
    activeDirection: 'center',
    activeHand: 'right',
    beatCount: 3,
    durationSec: 5.4,
  },
  {
    index: 6,
    phase: 'back-movement',
    badgeLabel: 'BACK ARC',
    stageNumber: 4,
    progressPercent: 93,
    activeDirection: 'right',
    activeHand: 'right',
    beatCount: 1,
    durationSec: 4.0,
  },
  {
    index: 7,
    phase: 'completion-pose',
    badgeLabel: 'FINAL 8/8',
    stageNumber: 5,
    progressPercent: 100,
    activeDirection: 'center',
    activeHand: 'rest',
    beatCount: 1,
    durationSec: 3.4,
  },
];

export interface StepCopy {
  heading: string;
  subheading: string;
  stageLabel: string;
  counterLabel: string;
  badgeText: string;
  instruction: string;
  voiceCue: string;
}

export function getDishtiStepCopy(
  step: DishtiStepMeta,
  offering: RitualOffering,
  lang: AppLanguage,
  subBeat: 1 | 2 | 3 = 1
): StepCopy {
  const beatWord =
    subBeat === 1 ? 'ONE' : subBeat === 2 ? 'TWO' : 'THREE';

  if (step.phase === 'head-rotation') {
    const heading: LocalizedText = {
      te: 'తల చుట్టూ',
      en: 'Around your head',
      hi: 'सिर के चारों ओर',
      ta: 'தலையைச் சுற்றி',
      kn: 'ತಲೆಯ ಸುತ್ತಲೂ',
    };
    const sub: LocalizedText = {
      te: 'కుడి చేతితో మూడు సార్లు నెమ్మదిగా తిప్పండి.',
      en: 'Right hand circles smoothly 3 times.',
      hi: 'दाएँ हाथ से तीन बार धीरे-धीरे घुमाएँ।',
      ta: 'வலது கையால் மூன்று முறை மெதுவாகச் சுற்றவும்.',
      kn: 'ಬಲಗೈಯಿಂದ ಮೂರು ಬಾರಿ ನಿಧಾನವಾಗಿ ಸುತ್ತಿರಿ.',
    };
    const instByBeat: Record<1 | 2 | 3, LocalizedText> = {
      1: {
        te: '1/3: కుడి చేతితో తల చుట్టూ మొదటి వృత్తం తిప్పండి.',
        en: '1/3: Right hand sweeps the first full circle around the head.',
        hi: '1/3: दाएँ हाथ से सिर के चारों ओर पहला चक्र घुमाएँ।',
        ta: '1/3: வலது கையால் தலையைச் சுற்றி முதல் சுற்று.',
        kn: '1/3: ಬಲಗೈಯಿಂದ ತಲೆಯ ಸುತ್ತ ಮೊದಲ ಸುತ್ತು.',
      },
      2: {
        te: '2/3: స్థిరంగా రెండవ వృత్తం తిప్పండి.',
        en: '2/3: Steady second revolution around the head.',
        hi: '2/3: समान गति से दूसरा चक्र पूरा करें।',
        ta: '2/3: சீராக இரண்டாவது சுற்று.',
        kn: '2/3: ಒಂದೇ ವೇಗದಲ್ಲಿ ಎರಡನೇ ಸುತ್ತು.',
      },
      3: {
        te: '3/3: మూడవ వృత్తం — తల చుట్టూ పూర్తవుతోంది.',
        en: '3/3: Third revolution completing the head circle.',
        hi: '3/3: तीसरा चक्र — सिर का घुमाव पूर्ण हो रहा है।',
        ta: '3/3: மூன்றாவது சுற்று நிறைவடைகிறது.',
        kn: '3/3: ಮೂರನೇ ಸುತ್ತು ಪೂರ್ಣಗೊಳ್ಳುತ್ತಿದೆ.',
      },
    };
    const stage: LocalizedText = {
      te: 'దశ 1 / 5 • తల చుట్టూ తిప్పుట',
      en: 'Stage 1 of 5 • Head Rotation',
      hi: 'चरण 1 / 5 • सिर पर घुमाव',
      ta: 'நிலை 1 / 5 • தலைச் சுற்று',
      kn: 'ಹಂತ 1 / 5 • ತಲೆ ಸುತ್ತುವಿಕೆ',
    };
    return {
      heading: heading[lang],
      subheading: sub[lang],
      stageLabel: stage[lang],
      counterLabel: `${subBeat} / 3`,
      badgeText: `${beatWord} ${subBeat}/3`,
      instruction: instByBeat[subBeat][lang],
      voiceCue: instByBeat[1][lang],
    };
  }

  if (step.phase === 'right-side') {
    const heading: LocalizedText = {
      te: 'కుడి వైపు',
      en: 'Right-side sweep',
      hi: 'दायाँ हिस्सा',
      ta: 'வலது பக்கம்',
      kn: 'ಬಲಭಾಗ',
    };
    const sub: LocalizedText = {
      te: 'కుడి చేతితో తల నుండి పాదాల వరకు 3 సార్లు.',
      en: 'Right hand sweeps head to foot 3 times · Left arm rests.',
      hi: 'दाएँ हाथ से सिर से पैरों तक 3 बार; बायाँ हाथ स्थिर।',
      ta: 'வலது கையால் தலையிலிருந்து பாதம் வரை 3 முறை.',
      kn: 'ಬಲಗೈಯಿಂದ ತಲೆಯಿಂದ ಪಾದದವರೆಗೆ 3 ಬಾರಿ.',
    };
    const stage: LocalizedText = {
      te: 'దశ 2 / 5 • కుడి చేయి కదలిక',
      en: 'Stage 2 of 5 • Right-Side Sweep',
      hi: 'चरण 2 / 5 • दायाँ उतार',
      ta: 'நிலை 2 / 5 • வலது பக்க அசைவு',
      kn: 'ಹಂತ 2 / 5 • ಬಲಭಾಗದ ಚಲನೆ',
    };
    return {
      heading: heading[lang],
      subheading: sub[lang],
      stageLabel: stage[lang],
      counterLabel: `${subBeat} / 3`,
      badgeText: `RIGHT ${subBeat}/3`,
      instruction: offering.rightSideInstruction[lang],
      voiceCue: offering.rightSideInstruction[lang],
    };
  }

  if (step.phase === 'transfer-to-left') {
    const heading: LocalizedText = {
      te: 'చేతి మార్పిడి',
      en: 'Pass to left hand',
      hi: 'बाएँ हाथ में बदलाव',
      ta: 'இடது கைக்கு மாற்றம்',
      kn: 'ಎಡಗೈಗೆ ವರ್ಗಾವಣೆ',
    };
    const sub: LocalizedText = {
      te: 'కుడి చేతి నుండి ఎడమ చేతికి వస్తువును మార్చండి.',
      en: 'Right hand brings the offering to meet the left palm.',
      hi: 'दाएँ हाथ से सामग्री को बाएँ हाथ में दें।',
      ta: 'வலது கையிலிருந்து பொருளை இடது கைக்கு மாற்றவும்.',
      kn: 'ಬಲಗೈಯಿಂದ ವಸ್ತುವನ್ನು ಎಡಗೈಗೆ ವರ್ಗಾಯಿಸಿ.',
    };
    const stage: LocalizedText = {
      te: 'దశ 2 / 5 • ఎడమ చేతికి మార్పు',
      en: 'Stage 2 of 5 • Hand-to-Hand Transfer',
      hi: 'चरण 2 / 5 • हाथ से हाथ में बदलाव',
      ta: 'நிலை 2 / 5 • கை மாற்றம்',
      kn: 'ಹಂತ 2 / 5 • ಕೈ ಬದಲಾವಣೆ',
    };
    return {
      heading: heading[lang],
      subheading: sub[lang],
      stageLabel: stage[lang],
      counterLabel: 'R → L',
      badgeText: 'R → L',
      instruction: sub[lang],
      voiceCue: sub[lang],
    };
  }

  if (step.phase === 'left-side') {
    const heading: LocalizedText = {
      te: 'ఎడమ వైపు',
      en: 'Left-side sweep',
      hi: 'बायाँ हिस्सा',
      ta: 'இடது பக்கம்',
      kn: 'ಎಡಭಾಗ',
    };
    const sub: LocalizedText = {
      te: 'ఎడమ చేతితో తల నుండి పాదాల వరకు 3 సార్లు.',
      en: 'Left hand sweeps head to foot 3 times · Right arm rests.',
      hi: 'बाएँ हाथ से सिर से पैरों तक 3 बार; दायाँ हाथ स्थिर।',
      ta: 'இடது கையால் தலையிலிருந்து பாதம் வரை 3 முறை.',
      kn: 'ಎಡಗೈಯಿಂದ ತಲೆಯಿಂದ ಪಾದದವರೆಗೆ 3 ಬಾರಿ.',
    };
    const stage: LocalizedText = {
      te: 'దశ 3 / 5 • ఎడమ చేయి కదలిక',
      en: 'Stage 3 of 5 • Left-Side Sweep',
      hi: 'चरण 3 / 5 • बायाँ उतार',
      ta: 'நிலை 3 / 5 • இடது பக்க அசைவு',
      kn: 'ಹಂತ 3 / 5 • ಎಡಭಾಗದ ಚಲನೆ',
    };
    return {
      heading: heading[lang],
      subheading: sub[lang],
      stageLabel: stage[lang],
      counterLabel: `${subBeat} / 3`,
      badgeText: `LEFT ${subBeat}/3`,
      instruction: offering.leftSideInstruction[lang],
      voiceCue: offering.leftSideInstruction[lang],
    };
  }

  if (step.phase === 'transfer-to-right') {
    const heading: LocalizedText = {
      te: 'తిరిగి కుడి చేతికి',
      en: 'Return to right hand',
      hi: 'दाएँ हाथ में वापसी',
      ta: 'வலது கைக்கு மாற்றம்',
      kn: 'ಬಲಗೈಗೆ ವಾಪಸ್',
    };
    const sub: LocalizedText = {
      te: 'ఎడమ చేతి నుండి వస్తువును తిరిగి కుడి చేతిలోకి తీసుకోండి.',
      en: 'Left hand passes the offering gently back to the right hand.',
      hi: 'बाएँ हाथ से सामग्री को वापस दाएँ हाथ में लें।',
      ta: 'இடது கையிலிருந்து பொருளை மீண்டும் வலது கையில் பெறவும்.',
      kn: 'ಎಡಗೈಯಿಂದ ವಸ್ತುವನ್ನು ಮತ್ತೆ ಬಲಗೈಗೆ ತೆಗೆದುಕೊಳ್ಳಿ.',
    };
    const stage: LocalizedText = {
      te: 'దశ 3 / 5 • కుడి చేతికి మార్పు',
      en: 'Stage 3 of 5 • Transfer Back',
      hi: 'चरण 3 / 5 • वापस बदलाव',
      ta: 'நிலை 3 / 5 • மீள் மாற்றம்',
      kn: 'ಹಂತ 3 / 5 • ಮರು ವರ್ಗಾವಣೆ',
    };
    return {
      heading: heading[lang],
      subheading: sub[lang],
      stageLabel: stage[lang],
      counterLabel: 'L → R',
      badgeText: 'L → R',
      instruction: sub[lang],
      voiceCue: sub[lang],
    };
  }

  if (step.phase === 'mouth-gesture') {
    const heading: LocalizedText = {
      te: 'నోటి దగ్గర ఆశీస్సు సంజ్ఞ',
      en: 'Three symbolic gestures',
      hi: 'मुख के पास तीन मुद्राएँ',
      ta: 'மூன்று ஆசி சைகைகள்',
      kn: 'ಮೂರು ಆಶೀರ್ವಾದ ಸನ್ನೆಗಳು',
    };
    const sub: LocalizedText = {
      te: 'అమ్మ ఆశీస్సుతో 3 మృదువైన సంజ్ఞలు.',
      en: 'Three gentle mouth-to-release gestures synced with voice beats.',
      hi: 'वाणी के साथ मुख के पास तीन कोमल मुद्राएँ।',
      ta: 'குரலுடன் இணைந்த மூன்று மென்மையான சைகைகள்.',
      kn: 'ಧ್ವನಿಯೊಂದಿಗೆ ಹೊಂದಿಕೆಯಾದ ಮೂರು ಮೃದು ಸನ್ನೆಗಳು.',
    };
    const stage: LocalizedText = {
      te: 'దశ 4 / 5 • మూడు సంజ్ఞలు',
      en: 'Stage 4 of 5 • Mouth Gestures',
      hi: 'चरण 4 / 5 • तीन मुद्राएँ',
      ta: 'நிலை 4 / 5 • மூன்று சைகைகள்',
      kn: 'ಹಂತ 4 / 5 • ಮೂರು ಸನ್ನೆಗಳು',
    };
    return {
      heading: heading[lang],
      subheading: sub[lang],
      stageLabel: stage[lang],
      counterLabel: `${subBeat} / 3`,
      badgeText: `BEAT ${subBeat}/3`,
      instruction: offering.finalGestureInstruction[lang],
      voiceCue: offering.finalGestureInstruction[lang],
    };
  }

  if (step.phase === 'back-movement') {
    const heading: LocalizedText = {
      te: 'వెనుక భాగం వృత్తం',
      en: 'Back protection arc',
      hi: 'पीठ के पीछे घुमाव',
      ta: 'பின்புற வளைவு',
      kn: 'ಬೆನ್ನಿನ ಹಿಂದಿನ ಚಲನೆ',
    };
    const sub: LocalizedText = {
      te: 'కుడి చేతితో శరీరం వెనుక వైపు మృదువైన వృత్తాకార కదలిక.',
      en: 'Right hand sweeps smoothly in a protective arc behind the body.',
      hi: 'दायाँ हाथ शरीर के पीछे से कोमल चक्र में घूमता है।',
      ta: 'வலது கை உடலின் பின்புறமாக மெதுவாக வளைந்து செல்கிறது.',
      kn: 'ಬಲಗೈ ದೇಹದ ಹಿಂಭಾಗದಲ್ಲಿ ಮೃದುವಾಗಿ ಸಾಗುತ್ತದೆ.',
    };
    const stage: LocalizedText = {
      te: 'దశ 4 / 5 • వెనుక కదలిక',
      en: 'Stage 4 of 5 • Behind-Body Arc',
      hi: 'चरण 4 / 5 • पीछे की गति',
      ta: 'நிலை 4 / 5 • பின்புற அசைவு',
      kn: 'ಹಂತ 4 / 5 • ಹಿಂಭಾಗದ ಚಲನೆ',
    };
    return {
      heading: heading[lang],
      subheading: sub[lang],
      stageLabel: stage[lang],
      counterLabel: '7 / 8',
      badgeText: 'BACK ARC',
      instruction: sub[lang],
      voiceCue: sub[lang],
    };
  }

  const heading: LocalizedText = {
    te: 'విశ్రాంతి భంగిమ & తుది సూచన',
    en: 'Final rest & instruction',
    hi: 'विश्राम मुद्रा और अंतिम निर्देश',
    ta: 'நிறைவு நிலை & வழிமுறை',
    kn: 'ವಿಶ್ರಾಂತಿ ಭಂಗಿ & ಅಂತಿಮ ಸೂಚನೆ',
  };
  const sub: LocalizedText = {
    te: offering.name[lang],
    en: offering.name[lang],
    hi: offering.name[lang],
    ta: offering.name[lang],
    kn: offering.name[lang],
  };
  const stage: LocalizedText = {
    te: 'దశ 5 / 5 • తుది విసర్జన',
    en: 'Stage 5 of 5 • Completion Pose',
    hi: 'चरण 5 / 5 • अंतिम स्थिति',
    ta: 'நிலை 5 / 5 • நிறைவு நிலை',
    kn: 'ಹಂತ 5 / 5 • ಅಂತಿಮ ಸ್ಥಿತಿ',
  };
  return {
    heading: heading[lang],
    subheading: sub[lang],
    stageLabel: stage[lang],
    counterLabel: '8 / 8',
    badgeText: 'FINAL 8/8',
    instruction: offering.finalRitualInstruction[lang],
    voiceCue: offering.finalRitualInstruction[lang],
  };
}

