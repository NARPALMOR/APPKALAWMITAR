import React, { createContext, useContext, useState, useCallback } from 'react';

type Language = 'en' | 'hi' | 'mr' | 'ta';

interface Translations {
  [key: string]: {
    en: string;
    hi: string;
    mr: string;
    ta: string;
  };
}

const translations: Translations = {
  // Navigation
  'nav.home': { en: 'Home', hi: 'होम', mr: 'होम', ta: 'முகப்பு' },
  'nav.submitCase': { en: 'Submit Case', hi: 'केस दर्ज करें', mr: 'केस दाखल करा', ta: 'வழக்கு சமர்ப்பிக்க' },
  'nav.documents': { en: 'Documents', hi: 'दस्तावेज़', mr: 'कागदपत्रे', ta: 'ஆவணங்கள்' },
  'nav.learn': { en: 'Learn', hi: 'सीखें', mr: 'शिका', ta: 'கற்றுக்கொள்' },
  'nav.dashboard': { en: 'Dashboard', hi: 'डैशबोर्ड', mr: 'डॅशबोर्ड', ta: 'டாஷ்போர்ட்' },
  'nav.getStarted': { en: 'Get Started', hi: 'शुरू करें', mr: 'सुरू करा', ta: 'தொடங்கு' },
  
  // Hero Section
  'hero.badge': { en: 'AI-Powered Legal Assistance for India', hi: 'भारत के लिए AI-संचालित कानूनी सहायता', mr: 'भारतासाठी AI-संचालित कायदेशीर सहाय्य', ta: 'இந்தியாவுக்கான AI-இயக்கப்படும் சட்ட உதவி' },
  'hero.title1': { en: 'Understand Your', hi: 'अपने', mr: 'तुमचे', ta: 'உங்கள்' },
  'hero.title2': { en: 'Legal Rights', hi: 'कानूनी अधिकार', mr: 'कायदेशीर अधिकार', ta: 'சட்ட உரிமைகள்' },
  'hero.title3': { en: 'in Simple Language', hi: 'सरल भाषा में समझें', mr: 'सोप्या भाषेत समजून घ्या', ta: 'எளிய மொழியில் புரிந்துகொள்ளுங்கள்' },
  'hero.subtitle': { en: 'NyayaSahay helps you navigate Indian law, understand your rights, and prepare legal documents — all in the language you understand.', hi: 'न्याय सहाय आपको भारतीय कानून को समझने, अपने अधिकारों को जानने और कानूनी दस्तावेज़ तैयार करने में मदद करता है।', mr: 'न्यायसहाय तुम्हाला भारतीय कायदा समजून घेण्यात, तुमचे हक्क जाणून घेण्यात आणि कायदेशीर कागदपत्रे तयार करण्यात मदत करते.', ta: 'நியாயசகாய் இந்திய சட்டத்தை புரிந்துகொள்ளவும், உங்கள் உரிமைகளை அறியவும், சட்ட ஆவணங்களை தயாரிக்கவும் உதவுகிறது.' },
  'hero.submitCase': { en: 'Submit Your Case', hi: 'अपना केस दर्ज करें', mr: 'तुमचा केस दाखल करा', ta: 'உங்கள் வழக்கை சமர்ப்பிக்கவும்' },
  'hero.learnLaw': { en: 'Learn About Law', hi: 'कानून के बारे में जानें', mr: 'कायद्याबद्दल जाणून घ्या', ta: 'சட்டத்தைப் பற்றி அறிக' },
  'hero.confidential': { en: '100% Confidential', hi: '100% गोपनीय', mr: '100% गोपनीय', ta: '100% ரகசியம்' },
  'hero.usersHelped': { en: '50,000+ Users Helped', hi: '50,000+ उपयोगकर्ताओं की मदद', mr: '50,000+ वापरकर्त्यांना मदत', ta: '50,000+ பயனர்களுக்கு உதவியது' },
  'hero.multilingual': { en: 'Multilingual Support', hi: 'बहुभाषी समर्थन', mr: 'बहुभाषिक समर्थन', ta: 'பல மொழி ஆதரவு' },
  
  // Disclaimer
  'disclaimer.title': { en: 'Disclaimer', hi: 'अस्वीकरण', mr: 'अस्वीकरण', ta: 'மறுப்பு' },
  'disclaimer.text': { en: 'NyayaSahay provides legal information and guidance, NOT legal advice. This platform does not replace consultation with a qualified advocate. For critical legal matters, always consult a licensed lawyer.', hi: 'न्याय सहाय कानूनी जानकारी और मार्गदर्शन प्रदान करता है, कानूनी सलाह नहीं। यह प्लेटफ़ॉर्म किसी योग्य वकील से परामर्श का विकल्प नहीं है।', mr: 'न्यायसहाय कायदेशीर माहिती आणि मार्गदर्शन प्रदान करते, कायदेशीर सल्ला नाही. हे व्यासपीठ पात्र वकीलाशी सल्लामसलत करण्याची जागा घेत नाही.', ta: 'நியாயசகாய் சட்ட தகவல் மற்றும் வழிகாட்டுதலை வழங்குகிறது, சட்ட ஆலோசனை அல்ல. இந்த தளம் தகுதியான வழக்கறிஞருடன் கலந்தாலோசிப்பதை மாற்றாது.' },
  
  // Case Intake
  'caseIntake.title': { en: 'Tell Us About Your Legal Situation', hi: 'अपनी कानूनी स्थिति के बारे में बताएं', mr: 'तुमच्या कायदेशीर परिस्थितीबद्दल सांगा', ta: 'உங்கள் சட்ட நிலைமையைப் பற்றி சொல்லுங்கள்' },
  'caseIntake.subtitle': { en: 'Describe your issue in your own words. Our AI will analyze and provide relevant laws, remedies, and next steps.', hi: 'अपनी समस्या को अपने शब्दों में बताएं। हमारी AI विश्लेषण करेगी और संबंधित कानून, उपाय और अगले कदम बताएगी।', mr: 'तुमची समस्या तुमच्या शब्दात सांगा. आमचे AI विश्लेषण करेल आणि संबंधित कायदे, उपाय आणि पुढील पावले सांगेल.', ta: 'உங்கள் பிரச்சினையை உங்கள் சொந்த வார்த்தைகளில் விவரிக்கவும். எங்கள் AI பகுப்பாய்வு செய்து தொடர்புடைய சட்டங்கள், தீர்வுகள் மற்றும் அடுத்த படிகளை வழங்கும்.' },
  'caseIntake.selectCategory': { en: 'Select a Category (Optional)', hi: 'श्रेणी चुनें (वैकल्पिक)', mr: 'श्रेणी निवडा (पर्यायी)', ta: 'வகையைத் தேர்ந்தெடுக்கவும் (விருப்பம்)' },
  'caseIntake.describeYour': { en: 'Describe Your Situation', hi: 'अपनी स्थिति का वर्णन करें', mr: 'तुमची परिस्थिती वर्णन करा', ta: 'உங்கள் நிலைமையை விவரிக்கவும்' },
  'caseIntake.analyzeCase': { en: 'Analyze My Case', hi: 'मेरा केस विश्लेषण करें', mr: 'माझा केस विश्लेषण करा', ta: 'என் வழக்கை பகுப்பாய்வு செய்' },
  'caseIntake.analyzing': { en: 'Analyzing your case...', hi: 'आपका केस विश्लेषण हो रहा है...', mr: 'तुमचा केस विश्लेषण होत आहे...', ta: 'உங்கள் வழக்கை பகுப்பாய்வு செய்கிறது...' },
  
  // Categories
  'category.criminal': { en: 'Criminal', hi: 'आपराधिक', mr: 'फौजदारी', ta: 'குற்றவியல்' },
  'category.civil': { en: 'Civil', hi: 'सिविल', mr: 'दिवाणी', ta: 'சிவில்' },
  'category.consumer': { en: 'Consumer', hi: 'उपभोक्ता', mr: 'ग्राहक', ta: 'நுகர்வோர்' },
  'category.family': { en: 'Family', hi: 'पारिवारिक', mr: 'कौटुंबिक', ta: 'குடும்பம்' },
  'category.property': { en: 'Property', hi: 'संपत्ति', mr: 'मालमत्ता', ta: 'சொத்து' },
  'category.employment': { en: 'Employment', hi: 'रोजगार', mr: 'रोजगार', ta: 'வேலைவாய்ப்பு' },
  'category.cyber': { en: 'Cyber Crime', hi: 'साइबर अपराध', mr: 'सायबर गुन्हा', ta: 'சைபர் குற்றம்' },
  
  // Results
  'results.success': { en: 'Case Analyzed Successfully', hi: 'केस का सफलतापूर्वक विश्लेषण', mr: 'केसचे यशस्वी विश्लेषण', ta: 'வழக்கு வெற்றிகரமாக பகுப்பாய்வு செய்யப்பட்டது' },
  'results.relevantLaws': { en: 'Relevant Laws', hi: 'संबंधित कानून', mr: 'संबंधित कायदे', ta: 'தொடர்புடைய சட்டங்கள்' },
  'results.remedies': { en: 'Possible Remedies', hi: 'संभावित उपाय', mr: 'संभाव्य उपाय', ta: 'சாத்தியமான தீர்வுகள்' },
  'results.nextSteps': { en: 'Next Steps', hi: 'अगले कदम', mr: 'पुढील पावले', ta: 'அடுத்த படிகள்' },
  'results.documents': { en: 'Required Documents', hi: 'आवश्यक दस्तावेज़', mr: 'आवश्यक कागदपत्रे', ta: 'தேவையான ஆவணங்கள்' },
  'results.generateDocs': { en: 'Generate Legal Documents', hi: 'कानूनी दस्तावेज़ बनाएं', mr: 'कायदेशीर कागदपत्रे तयार करा', ta: 'சட்ட ஆவணங்களை உருவாக்கு' },
  
  // Common
  'common.loading': { en: 'Loading...', hi: 'लोड हो रहा है...', mr: 'लोड होत आहे...', ta: 'ஏற்றுகிறது...' },
  'common.error': { en: 'An error occurred', hi: 'एक त्रुटि हुई', mr: 'एक त्रुटी आली', ta: 'பிழை ஏற்பட்டது' },
  'common.tryAgain': { en: 'Try Again', hi: 'पुनः प्रयास करें', mr: 'पुन्हा प्रयत्न करा', ta: 'மீண்டும் முயற்சிக்கவும்' },
  'common.responseLanguage': { en: 'Response language', hi: 'प्रतिक्रिया भाषा', mr: 'प्रतिसाद भाषा', ta: 'பதில் மொழி' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = useCallback((key: string): string => {
    const translation = translations[key];
    if (!translation) {
      console.warn(`Translation missing for key: ${key}`);
      return key;
    }
    return translation[language] || translation.en || key;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
