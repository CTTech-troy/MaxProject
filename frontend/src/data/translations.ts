export type Language = 'en' | 'yo' | 'ha' | 'ig';

export interface TranslationStrings {
  // Common
  brandName: string;
  loading: string;
  back: string;
  continue: string;
  submit: string;
  cancel: string;
  disclaimer: string;

  // Navigation
  navHome: string;
  navScreening: string;
  navAbout: string;

  // Language Modal
  langModalTitle: string;
  langModalSubtitle: string;

  // Home Page
  heroTitle: string;
  heroDesc: string;
  heroCta: string;

  howItWorksTitle: string;
  howItWorks1Title: string;
  howItWorks1Desc: string;
  howItWorks2Title: string;
  howItWorks2Desc: string;
  howItWorks3Title: string;
  howItWorks3Desc: string;

  whyUseTitle: string;
  whyUseDesc: string;

  commonSymptomsTitle: string;
  commonSymptomsDesc: string;

  langAccessTitle: string;
  langAccessDesc: string;

  safetyTitle: string;
  safetyDesc: string;

  ctaTitle: string;
  ctaDesc: string;
  ctaButton: string;

  // Screening Page
  screenTitle: string;
  screenDesc: string;
  screenInputPlaceholder: string;
  screenRecordVoice: string;
  screenStopRecording: string;
  screenRecording: string;
  screenDeleteRecord: string;
  screenDetectedSymptoms: string;
  screenAnalyzeButton: string;
  screenNoSymptoms: string;

  // Results Page
  resultsTitle: string;
  resultsDesc: string;
  resultsAnalyzing: string;
  resultsAnalyzingDesc: string;
  resultsEmergencyTitle: string;
  resultsEmergencyDesc: string;
  resultsNoMatchTitle: string;
  resultsNoMatchDesc: string;
  resultsMatchConfidence: string;
  resultsMatchedSymptoms: string;
  resultsMissingSymptoms: string;
  resultsRecommendation: string;

  // About Page
  aboutTitle: string;
  aboutSubtitle: string;
  aboutWhatTitle: string;
  aboutWhatDesc: string;
  aboutWhyTitle: string;
  aboutWhyDesc: string;
  aboutWhoTitle: string;
  aboutWhoDesc: string;
  aboutHowTitle: string;
  aboutHowDesc: string;
  aboutLangTitle: string;
  aboutLangDesc: string;
  aboutSafetyTitle: string;
  aboutSafetyDesc: string;
}

export const translations: Record<Language, TranslationStrings> = {
  en: {
    brandName: 'AuraHealth',
    loading: 'Loading...',
    back: 'Back',
    continue: 'Continue',
    submit: 'Submit',
    cancel: 'Cancel',
    disclaimer:
    'AuraHealth is a pre-screening support tool, not a replacement for professional medical advice. Always consult a doctor for an accurate diagnosis.',

    navHome: 'Home',
    navScreening: 'Screening',
    navAbout: 'About',

    langModalTitle: 'Choose Your Language',
    langModalSubtitle:
    'Select the language you prefer to use for symptom screening.',

    heroTitle: 'Understand your symptoms safely before hospital.',
    heroDesc:
    'Describe how you feel in your own words or voice, and get safe, easy-to-understand guidance on what to do next.',
    heroCta: 'Start Symptom Screening',

    howItWorksTitle: 'How It Works',
    howItWorks1Title: '1. Describe Symptoms',
    howItWorks1Desc: 'Type or record a voice note explaining how you feel.',
    howItWorks2Title: '2. Review Matches',
    howItWorks2Desc:
    'Our system matches your symptoms with common health conditions.',
    howItWorks3Title: '3. Get Guidance',
    howItWorks3Desc:
    'Receive safe recommendations on whether to rest, visit a clinic, or seek urgent care.',

    whyUseTitle: 'Why use this before visiting the hospital?',
    whyUseDesc:
    'Hospitals can be overwhelming. Pre-screening helps you organize your thoughts, understand the urgency of your symptoms, and communicate better with your doctor when you arrive.',

    commonSymptomsTitle: 'Common Symptoms Checked',
    commonSymptomsDesc:
    'People frequently use AuraHealth to understand symptoms like fever, headaches, stomach pain, and fatigue before deciding their next steps.',

    langAccessTitle: 'Available in Your Language',
    langAccessDesc:
    'Healthcare information should be accessible to everyone. We support English, Yorùbá, Hausa, and Igbo to ensure you fully understand your health guidance.',

    safetyTitle: 'Safety First',
    safetyDesc:
    'This platform does not diagnose diseases. It is a tool to help you understand your symptoms and make informed decisions about seeking medical care.',

    ctaTitle: 'Ready to check your symptoms?',
    ctaDesc: 'Take a few minutes to understand how you are feeling.',
    ctaButton: 'Start Screening Now',

    screenTitle: 'Symptom Screening',
    screenDesc:
    'Describe your symptoms in detail. You can type or use the microphone to record a voice note.',
    screenInputPlaceholder:
    'E.g., I have a severe headache, slight fever, and my body aches...',
    screenRecordVoice: 'Record Voice',
    screenStopRecording: 'Stop Recording',
    screenRecording: 'Recording...',
    screenDeleteRecord: 'Clear',
    screenDetectedSymptoms: 'Detected Symptoms',
    screenAnalyzeButton: 'View Screening Results',
    screenNoSymptoms: 'Please describe your symptoms to continue.',

    resultsTitle: 'Screening Results',
    resultsDesc: 'Based on your symptoms, here are the most likely matches.',
    resultsAnalyzing: 'Analyzing Symptoms',
    resultsAnalyzingDesc: 'Comparing against medical knowledge base...',
    resultsEmergencyTitle: 'Emergency Symptoms Detected',
    resultsEmergencyDesc:
    'You reported symptoms that may indicate a medical emergency. Please seek immediate medical attention or call emergency services.',
    resultsNoMatchTitle: 'No Strong Matches Found',
    resultsNoMatchDesc:
    "We couldn't find a strong match for your specific combination of symptoms. If you are feeling unwell, please consult a healthcare professional.",
    resultsMatchConfidence: 'Confidence',
    resultsMatchedSymptoms: 'Matched Symptoms',
    resultsMissingSymptoms: 'Missing Key Symptoms',
    resultsRecommendation: 'Recommendation',

    aboutTitle: 'About AuraHealth',
    aboutSubtitle:
    'Empowering you to understand your health safely and clearly.',
    aboutWhatTitle: 'What is AuraHealth?',
    aboutWhatDesc:
    'AuraHealth is a simple symptom pre-screening platform designed to help individuals understand their health concerns before visiting a hospital. It matches user-described symptoms against a medical knowledge base to provide safe, preliminary guidance.',
    aboutWhyTitle: 'Why it exists',
    aboutWhyDesc:
    'Many people feel anxious or confused when they fall ill. They often rely on unverified internet searches that cause unnecessary panic. AuraHealth exists to provide calm, structured, and safe information to help people prepare for their doctor visits.',
    aboutWhoTitle: 'Who it is for',
    aboutWhoDesc:
    'This platform is for anyone experiencing mild to moderate symptoms who wants to understand the possible causes and urgency level before deciding to visit a clinic or hospital.',
    aboutHowTitle: 'How pre-screening helps',
    aboutHowDesc:
    'Pre-screening helps you articulate your symptoms clearly. When you eventually see a doctor, you will be better prepared to explain exactly how you feel, how long it has lasted, and what specific pains you are experiencing.',
    aboutLangTitle: 'Language Accessibility',
    aboutLangDesc:
    'We believe health information should not be restricted by language barriers. By supporting English, Yorùbá, Hausa, and Igbo, we ensure that more people can access and understand vital health guidance in their native tongue.',
    aboutSafetyTitle: 'Safety Limitations',
    aboutSafetyDesc:
    'AuraHealth is NOT a diagnostic tool. It cannot replace a doctor, laboratory tests, or professional medical advice. It is strictly a pre-screening support system. Always consult a certified healthcare professional for actual medical treatment.'
  },
  yo: {
    brandName: 'AuraHealth',
    loading: 'N gbejade...',
    back: 'Pada',
    continue: 'Tẹsiwaju',
    submit: 'Firanṣẹ',
    cancel: 'Fagile',
    disclaimer:
    'AuraHealth jẹ irinṣẹ fun ayẹwo iṣaaju, kii ṣe aropo fun imọran dokita. Kan si dokita nigbagbogbo fun ayẹwo to daju.',

    navHome: 'Ile',
    navScreening: 'Ayẹwo',
    navAbout: 'Nipa Wa',

    langModalTitle: 'Yan Ede Rẹ',
    langModalSubtitle: 'Yan ede ti o fẹ lo fun ayẹwo aisan rẹ.',

    heroTitle: 'Loye awọn aami aisan rẹ lailewu ṣaaju lilọ si ile-iwosan.',
    heroDesc:
    'Ṣe alaye bi o ṣe lero ninu awọn ọrọ rẹ tabi ohun rẹ, ki o gba itọsọna to daju lori ohun ti o yẹ ki o ṣe atẹle.',
    heroCta: 'Bẹrẹ Ayẹwo Aisan',

    howItWorksTitle: 'Bawo ni o ṣe n ṣiṣẹ',
    howItWorks1Title: '1. Ṣe alaye Aami Aisan',
    howItWorks1Desc: 'Tẹ tabi gba ohun silẹ lati ṣalaye bi o ṣe lero.',
    howItWorks2Title: '2. Ṣayẹwo Esi',
    howItWorks2Desc: 'Eto wa yoo fi aami aisan rẹ we awọn aisan to wọpọ.',
    howItWorks3Title: '3. Gba Itọsọna',
    howItWorks3Desc:
    'Gba imọran boya lati sinmi, lọ si ile-iwosan, tabi wa iranlọwọ pajawiri.',

    whyUseTitle: 'Kini idi ti o yẹ ki o lo eyi ṣaaju lilọ si ile-iwosan?',
    whyUseDesc:
    'Ile-iwosan le nira. Ayẹwo iṣaaju yoo ran ọ lọwọ lati ṣeto ero rẹ, loye bi aisan rẹ ṣe le to, ati ba dokita rẹ sọrọ daradara.',

    commonSymptomsTitle: 'Awọn Aami Aisan To Wọpọ',
    commonSymptomsDesc:
    'Awọn eniyan maa n lo AuraHealth lati loye awọn aami aisan bii iba, orififo, inu rirun, ati rirẹ ara.',

    langAccessTitle: 'O wa ni Ede Rẹ',
    langAccessDesc:
    'Alaye ilera yẹ ki o wa fun gbogbo eniyan. A ṣe atilẹyin Gẹẹsi, Yorùbá, Hausa, ati Igbo.',

    safetyTitle: 'Aabo Ni Akọkọ',
    safetyDesc:
    'Syeetẹẹmu yii kii ṣe fun ṣiṣe iwadii aisan. O jẹ irinṣẹ lati ran ọ lọwọ lati loye aami aisan rẹ.',

    ctaTitle: 'Ṣe o ti ṣetan lati ṣayẹwo aami aisan rẹ?',
    ctaDesc: 'Gba iṣẹju diẹ lati loye bi o ṣe lero.',
    ctaButton: 'Bẹrẹ Ayẹwo Bayi',

    screenTitle: 'Ayẹwo Aami Aisan',
    screenDesc:
    'Ṣe alaye aami aisan rẹ ni kikun. O le tẹ tabi lo gbohungbohun lati gba ohun silẹ.',
    screenInputPlaceholder:
    'Apeere: Mo ni orififo to le, iba diẹ, ati pe gbogbo ara n ro mi...',
    screenRecordVoice: 'Gba Ohun Silẹ',
    screenStopRecording: 'Duro Gbigba',
    screenRecording: 'N gba silẹ...',
    screenDeleteRecord: 'Paarẹ',
    screenDetectedSymptoms: 'Awọn Aami Aisan Ti A Ri',
    screenAnalyzeButton: 'Wo Esi Ayẹwo',
    screenNoSymptoms: 'Jọwọ ṣe alaye aami aisan rẹ lati tẹsiwaju.',

    resultsTitle: 'Esi Ayẹwo',
    resultsDesc: 'Da lori awọn aami aisan rẹ, iwọnyi ni awọn aisan to le jẹ.',
    resultsAnalyzing: 'N ṣayẹwo Awọn Aami Aisan',
    resultsAnalyzingDesc: 'N fi we data iṣoogun wa...',
    resultsEmergencyTitle: 'Aami Aisan Pajawiri',
    resultsEmergencyDesc:
    'O sọ awọn aami aisan to le jẹ pajawiri iṣoogun. Jọwọ wa iranlọwọ iṣoogun lẹsẹkẹsẹ.',
    resultsNoMatchTitle: 'Ko Si Esi To Daju',
    resultsNoMatchDesc:
    'A ko le ri esi to daju fun awọn aami aisan rẹ. Ti ara rẹ ko ba ya, jọwọ ri dokita.',
    resultsMatchConfidence: 'Idaniloju',
    resultsMatchedSymptoms: 'Awọn Aami Aisan Ti O Ba Mu',
    resultsMissingSymptoms: 'Awọn Aami Aisan Pataki Ti O Sonù',
    resultsRecommendation: 'Imọran',

    aboutTitle: 'Nipa AuraHealth',
    aboutSubtitle:
    'N fun ọ ni agbara lati loye ilera rẹ lailewu ati ni kedere.',
    aboutWhatTitle: 'Kini AuraHealth?',
    aboutWhatDesc:
    'AuraHealth jẹ pẹpẹ ayẹwo iṣaaju lati ran awọn eniyan lọwọ lati loye ilera wọn ṣaaju lilọ si ile-iwosan.',
    aboutWhyTitle: 'Kini idi ti o fi wa',
    aboutWhyDesc:
    'Ọpọlọpọ eniyan maa n bẹru nigbati wọn ba ṣaisan. AuraHealth wa lati pese alaye to daju ati ailewu lati ran eniyan lọwọ lati mura silẹ fun lilo si ile-iwosan.',
    aboutWhoTitle: 'Ta ni o wa fun',
    aboutWhoDesc:
    'Pẹpẹ yii wa fun ẹnikẹni ti o ni aami aisan ti o fẹ loye ohun to le fa a ṣaaju lilọ si ile-iwosan.',
    aboutHowTitle: 'Bawo ni ayẹwo iṣaaju ṣe n ṣe iranlọwọ',
    aboutHowDesc:
    'Ayẹwo iṣaaju n ran ọ lọwọ lati ṣalaye aami aisan rẹ ni kedere fun dokita rẹ.',
    aboutLangTitle: 'Wiwọle Ede',
    aboutLangDesc:
    'A gbagbọ pe alaye ilera ko yẹ ki o ni idiwọ ede. A ṣe atilẹyin Gẹẹsi, Yorùbá, Hausa, ati Igbo.',
    aboutSafetyTitle: 'Aala Aabo',
    aboutSafetyDesc:
    'AuraHealth KII ṢE irinṣẹ iwadii aisan. Ko le rọpo dokita tabi imọran iṣoogun. Kan si dokita nigbagbogbo fun itọju.'
  },
  ha: {
    brandName: 'AuraHealth',
    loading: 'Ana lodin...',
    back: 'Baya',
    continue: 'Ci gaba',
    submit: 'Aika',
    cancel: 'Soke',
    disclaimer:
    'AuraHealth kayan aiki ne na gwajin farko, ba madadin shawarar likita ba. Koyaushe tuntuɓi likita don ainihin ganewar asali.',

    navHome: 'Gida',
    navScreening: 'Gwajin Farko',
    navAbout: 'Game da Mu',

    langModalTitle: 'Zaɓi Harshenka',
    langModalSubtitle:
    'Zaɓi harshen da kake son amfani da shi don gwajin alamun cuta.',

    heroTitle: 'Fahimci alamun cutarka lafiya kafin zuwa asibiti.',
    heroDesc:
    'Bayyana yadda kake ji a cikin kalmominka ko muryarka, kuma sami jagora mai sauƙin fahimta kan abin da za ka yi na gaba.',
    heroCta: 'Fara Gwajin Alamun Cuta',

    howItWorksTitle: 'Yadda Yake Aiki',
    howItWorks1Title: '1. Bayyana Alamun Cuta',
    howItWorks1Desc: 'Rubuta ko yi rikodin murya don bayyana yadda kake ji.',
    howItWorks2Title: '2. Duba Sakamako',
    howItWorks2Desc:
    'Tsarinmu zai duba alamun cutarka da cututtukan da suka fi faruwa.',
    howItWorks3Title: '3. Sami Jagora',
    howItWorks3Desc:
    'Sami shawarwari kan ko ka huta, je asibiti, ko nemi taimakon gaggawa.',

    whyUseTitle: 'Me yasa za a yi amfani da wannan kafin zuwa asibiti?',
    whyUseDesc:
    'Asibitoci na iya zama masu wahala. Gwajin farko yana taimaka maka tsara tunaninka da sadarwa da kyau da likitanka.',

    commonSymptomsTitle: 'Alamun Cuta da Aka Fi Dubawa',
    commonSymptomsDesc:
    'Mutane suna yawan amfani da AuraHealth don fahimtar alamun cuta kamar zazzabi, ciwon kai, ciwon ciki, da gajiya.',

    langAccessTitle: 'Akwai a Cikin Harshenka',
    langAccessDesc:
    'Ya kamata bayanan kiwon lafiya su kasance ga kowa. Muna goyan bayan Turanci, Yarbanci, Hausa, da Ibo.',

    safetyTitle: 'Tsaro a Farko',
    safetyDesc:
    'Wannan dandamali ba ya gano cututtuka. Kayan aiki ne don taimaka maka fahimtar alamun cutarka.',

    ctaTitle: 'A shirye kake ka duba alamun cutarka?',
    ctaDesc: 'Ɗauki ƴan mintuna don fahimtar yadda kake ji.',
    ctaButton: 'Fara Gwaji Yanzu',

    screenTitle: 'Gwajin Alamun Cuta',
    screenDesc:
    'Bayyana alamun cutarka daki-daki. Zaka iya rubutawa ko amfani da makirufo don yin rikodin murya.',
    screenInputPlaceholder:
    'Misali: Ina da matsanancin ciwon kai, ɗan zazzabi, kuma jikina yana ciwo...',
    screenRecordVoice: 'Yi Rikodin Murya',
    screenStopRecording: 'Tsaya Rikodin',
    screenRecording: 'Ana Rikodin...',
    screenDeleteRecord: 'Goge',
    screenDetectedSymptoms: 'Alamun Cuta da Aka Gano',
    screenAnalyzeButton: 'Duba Sakamakon Gwaji',
    screenNoSymptoms: 'Da fatan za a bayyana alamun cutarka don ci gaba.',

    resultsTitle: 'Sakamakon Gwaji',
    resultsDesc: 'Bisa ga alamun cutarka, ga abubuwan da suka fi dacewa.',
    resultsAnalyzing: 'Ana Binciken Alamun Cuta',
    resultsAnalyzingDesc: 'Ana kwatantawa da bayanan kiwon lafiya...',
    resultsEmergencyTitle: 'An Gano Alamun Cuta na Gaggawa',
    resultsEmergencyDesc:
    'Ka bayar da rahoton alamun cuta da ka iya nuna gaggawar kiwon lafiya. Da fatan za a nemi taimakon likita nan take.',
    resultsNoMatchTitle: 'Ba A Sami Sakamako Mai Ƙarfi Ba',
    resultsNoMatchDesc:
    'Ba mu iya samun sakamako mai ƙarfi ga alamun cutarka ba. Idan ba ka jin daɗi, tuntuɓi likita.',
    resultsMatchConfidence: 'Tabbaci',
    resultsMatchedSymptoms: 'Alamun Cuta da Suka Dace',
    resultsMissingSymptoms: 'Muhimman Alamun Cuta da Suka Bace',
    resultsRecommendation: 'Shawarwari',

    aboutTitle: 'Game da AuraHealth',
    aboutSubtitle: 'Baka ikon fahimtar lafiyarka lafiya da kuma a fili.',
    aboutWhatTitle: 'Menene AuraHealth?',
    aboutWhatDesc:
    'AuraHealth dandamali ne na gwajin farko mai sauƙi don taimakawa mutane fahimtar matsalolin lafiyarsu kafin zuwa asibiti.',
    aboutWhyTitle: 'Me yasa yake wanzu',
    aboutWhyDesc:
    'Mutane da yawa suna jin tsoro idan sun yi rashin lafiya. AuraHealth yana nan don ba da bayanai masu aminci don taimakawa mutane su shirya don ziyarar likitansu.',
    aboutWhoTitle: 'Don waye',
    aboutWhoDesc:
    'Wannan dandamali na kowa ne da ke fuskantar alamun cuta masu sauƙi zuwa matsakaici wanda ke son fahimtar abubuwan da ke haifarwa.',
    aboutHowTitle: 'Yadda gwajin farko ke taimakawa',
    aboutHowDesc:
    'Gwajin farko yana taimaka maka bayyana alamun cutarka a fili ga likitanka.',
    aboutLangTitle: 'Samun Harshe',
    aboutLangDesc:
    'Mun yi imanin bayanan lafiya bai kamata su sami shingen harshe ba. Muna goyan bayan Turanci, Yarbanci, Hausa, da Ibo.',
    aboutSafetyTitle: 'Iyakokin Tsaro',
    aboutSafetyDesc:
    'AuraHealth BA kayan aikin gano cuta ba ne. Ba zai iya maye gurbin likita ba. Koyaushe tuntuɓi likita don magani.'
  },
  ig: {
    brandName: 'AuraHealth',
    loading: 'Na-ebu...',
    back: 'Laghachi',
    continue: "Gaa n'ihu",
    submit: 'Nyefee',
    cancel: 'Kagbuo',
    disclaimer:
    'AuraHealth bụ ngwa nyocha mbụ, ọ bụghị ihe nnọchi anya ndụmọdụ dọkịta. Gakwuru dọkịta mgbe niile maka nchoputa ziri ezi.',

    navHome: 'Ụlọ',
    navScreening: 'Nyocha',
    navAbout: 'Gbasara Anyị',

    langModalTitle: 'Họrọ Asụsụ Gị',
    langModalSubtitle: 'Họrọ asụsụ ịchọrọ iji maka nyocha mgbaàmà gị.',

    heroTitle: "Ghọta mgbaàmà gị n'enweghị nsogbu tupu ị gaa ụlọ ọgwụ.",
    heroDesc:
    "Kọwaa otú ọ dị gị n'okwu gị ma ọ bụ olu gị, wee nweta nduzi dị mfe ịghọta maka ihe ị ga-eme ọzọ.",
    heroCta: 'Malite Nyocha Mgbaàmà',

    howItWorksTitle: 'Otu Ọ Si Arụ Ọrụ',
    howItWorks1Title: '1. Kọwaa Mgbaàmà',
    howItWorks1Desc: 'Pịnye ma ọ bụ dekọọ olu iji kọwaa otú ọ dị gị.',
    howItWorks2Title: '2. Nyochaa Nsonaazụ',
    howItWorks2Desc:
    'Usoro anyị ga-atụnyere mgbaàmà gị na ọrịa ndị a na-ahụkarị.',
    howItWorks3Title: '3. Nweta Nduzi',
    howItWorks3Desc:
    'Nweta ndụmọdụ ma ị ga-ezu ike, gaa ụlọ ọgwụ, ma ọ bụ chọọ enyemaka mberede.',

    whyUseTitle: 'Gịnị mere ị ga-eji jiri nke a tupu ị gaa ụlọ ọgwụ?',
    whyUseDesc:
    'Ụlọ ọgwụ nwere ike inye nsogbu. Nyocha mbụ na-enyere gị aka ịhazi echiche gị na ịkọwara dọkịta gị nke ọma.',

    commonSymptomsTitle: 'Mgbaàmà Ndị A Na-enyochakarị',
    commonSymptomsDesc:
    'Ndị mmadụ na-ejikarị AuraHealth aghọta mgbaàmà dị ka ahụ ọkụ, isi ọwụwa, afọ mgbu, na ike ọgwụgwụ.',

    langAccessTitle: "Ọ Dị N'asụsụ Gị",
    langAccessDesc:
    'Ozi ahụike kwesịrị ịdịịrị onye ọ bụla. Anyị na-akwado Bekee, Yoruba, Hausa, na Igbo.',

    safetyTitle: 'Nchekwa Mbụ',
    safetyDesc:
    'Ikpo okwu a anaghị achọpụta ọrịa. Ọ bụ ngwá ọrụ iji nyere gị aka ịghọta mgbaàmà gị.',

    ctaTitle: 'Ị dị njikere inyocha mgbaàmà gị?',
    ctaDesc: 'Wepụta nkeji ole na ole iji ghọta otú ọ dị gị.',
    ctaButton: 'Malite Nyocha Ugbu A',

    screenTitle: 'Nyocha Mgbaàmà',
    screenDesc:
    "Kọwaa mgbaàmà gị n'ụzọ zuru ezu. Ị nwere ike pịnye ma ọ bụ jiri igwe okwu dekọọ olu.",
    screenInputPlaceholder:
    'Dịka ọmụmaatụ: Enwere m oké isi ọwụwa, obere ahụ ọkụ, na ahụ m na-egbu m mgbu...',
    screenRecordVoice: 'Dekọọ Olu',
    screenStopRecording: 'Kwụsị Ịdekọ',
    screenRecording: 'Na-adekọ...',
    screenDeleteRecord: 'Hichapụ',
    screenDetectedSymptoms: 'Mgbaàmà A Chọpụtara',
    screenAnalyzeButton: 'Lelee Nsonaazụ Nyocha',
    screenNoSymptoms: "Biko kọwaa mgbaàmà gị iji gaa n'ihu.",

    resultsTitle: 'Nsonaazụ Nyocha',
    resultsDesc: 'Dabere na mgbaàmà gị, ndị a bụ ọrịa ndị nwere ike ịbụ.',
    resultsAnalyzing: 'Na-enyocha Mgbaàmà',
    resultsAnalyzingDesc: 'Na-atụnyere data ahụike anyị...',
    resultsEmergencyTitle: 'Mgbaàmà Mberede A Chọpụtara',
    resultsEmergencyDesc:
    'Ị kọrọ mgbaàmà nwere ike igosi mberede ahụike. Biko chọọ enyemaka ahụike ozugbo.',
    resultsNoMatchTitle: 'Enweghị Nsonaazụ Sighi Ike',
    resultsNoMatchDesc:
    'Anyị enweghị ike ịchọta nsonaazụ siri ike maka mgbaàmà gị. Ọ bụrụ na ahụ adịghị gị mma, biko hụ dọkịta.',
    resultsMatchConfidence: 'Ntụkwasị Obi',
    resultsMatchedSymptoms: 'Mgbaàmà Dakọtara',
    resultsMissingSymptoms: 'Mgbaàmà Dị Mkpa Na-efu',
    resultsRecommendation: 'Ndụmọdụ',

    aboutTitle: 'Gbasara AuraHealth',
    aboutSubtitle:
    "Na-enye gị ike ịghọta ahụike gị n'enweghị nsogbu na n'ụzọ doro anya.",
    aboutWhatTitle: 'Kedu ihe bụ AuraHealth?',
    aboutWhatDesc:
    'AuraHealth bụ ikpo okwu nyocha mbụ dị mfe iji nyere ndị mmadụ aka ịghọta nsogbu ahụike ha tupu ha agaa ụlọ ọgwụ.',
    aboutWhyTitle: 'Ihe kpatara o ji dị',
    aboutWhyDesc:
    'Ọtụtụ ndị mmadụ na-atụ egwu mgbe ha dara ọrịa. AuraHealth dị iji nye ozi dị nchebe iji nyere ndị mmadụ aka ịkwadebe maka nleta dọkịta ha.',
    aboutWhoTitle: 'Onye ọ bụ maka',
    aboutWhoDesc:
    "Ikpo okwu a bụ maka onye ọ bụla na-enwe mgbaàmà dị nro ruo n'ókè nke chọrọ ịghọta ihe nwere ike ịkpata ya.",
    aboutHowTitle: 'Otú nyocha mbụ si enyere aka',
    aboutHowDesc:
    'Nyocha mbụ na-enyere gị aka ịkọwa mgbaàmà gị nke ọma nye dọkịta gị.',
    aboutLangTitle: 'Nnweta Asụsụ',
    aboutLangDesc:
    'Anyị kwenyere na ozi ahụike ekwesịghị inwe ihe mgbochi asụsụ. Anyị na-akwado Bekee, Yoruba, Hausa, na Igbo.',
    aboutSafetyTitle: 'Oke Nchekwa',
    aboutSafetyDesc:
    'AuraHealth ABỤGHỊ ngwá ọrụ nchoputa. Ọ pụghị iwe ọnọdụ dọkịta. Gakwuru dọkịta mgbe niile maka ọgwụgwọ.'
  }
};