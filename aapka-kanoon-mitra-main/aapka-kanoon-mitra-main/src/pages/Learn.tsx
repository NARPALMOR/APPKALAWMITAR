import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  BookOpen, Search, ChevronRight, Scale, Lightbulb, 
  MessageCircle, Video, ArrowRight, ChevronDown, X
} from "lucide-react";

const legalTopics = [
  {
    id: "know-your-rights",
    title: "Know Your Rights",
    titleHi: "अपने अधिकार जानें",
    description: "Fundamental rights every Indian citizen should know",
    descriptionHi: "भारतीय नागरिकों के मौलिक अधिकार",
    articles: [
      {
        title: "Right to Equality (Articles 14-18)",
        titleHi: "समानता का अधिकार",
        content: "Every person is equal before law. No discrimination based on religion, race, caste, sex, or birthplace. Untouchability is abolished. No titles except military/academic.",
        contentHi: "हर व्यक्ति कानून के समक्ष समान है। धर्म, जाति, लिंग के आधार पर कोई भेदभाव नहीं।",
        simple: "The law treats everyone the same way - like how a teacher should treat all students equally in class, regardless of who their parents are."
      },
      {
        title: "Right to Freedom (Articles 19-22)",
        titleHi: "स्वतंत्रता का अधिकार",
        content: "Freedom of speech, assembly, movement, residence, profession. Protection from arbitrary arrest. Right to life and personal liberty.",
        contentHi: "भाषण, सभा, आंदोलन, निवास, पेशे की स्वतंत्रता। मनमानी गिरफ्तारी से सुरक्षा।",
        simple: "You can speak your mind, move around India freely, choose any job, and nobody can arrest you without a good reason."
      },
      {
        title: "Right against Exploitation (Articles 23-24)",
        titleHi: "शोषण के विरुद्ध अधिकार",
        content: "Human trafficking and forced labor prohibited. No child under 14 can work in factories, mines, or hazardous employment.",
        contentHi: "मानव तस्करी और बेगार प्रतिबंधित। 14 वर्ष से कम उम्र के बच्चों से खतरनाक काम नहीं करा सकते।",
        simple: "Nobody can force you to work for free, and kids should be in school, not working in dangerous places."
      }
    ]
  },
  {
    id: "police-procedures",
    title: "Police & FIR",
    titleHi: "पुलिस और FIR",
    description: "How to file an FIR and your rights at a police station",
    descriptionHi: "FIR कैसे दर्ज करें और पुलिस स्टेशन में आपके अधिकार",
    articles: [
      {
        title: "What is Zero FIR?",
        titleHi: "जीरो FIR क्या है?",
        content: "Zero FIR allows you to file a complaint at ANY police station, regardless of where the crime occurred. The police must register it and transfer to the correct jurisdiction.",
        contentHi: "जीरो FIR आपको किसी भी पुलिस स्टेशन में शिकायत दर्ज करने की अनुमति देती है।",
        simple: "If something bad happens to you in Delhi but you're in Mumbai, you can still file a report in Mumbai - they'll send it to the right place."
      },
      {
        title: "Rights During Arrest",
        titleHi: "गिरफ्तारी के दौरान अधिकार",
        content: "Right to know grounds of arrest. Right to inform family. Right to lawyer. Women cannot be arrested after sunset and before sunrise (except by woman officer). Right to medical examination.",
        contentHi: "गिरफ्तारी का कारण जानने का अधिकार। परिवार को सूचित करने का अधिकार। वकील का अधिकार।",
        simple: "Police must tell you WHY they're arresting you, let you call your family, and give you a lawyer if you can't afford one."
      },
      {
        title: "Bail Basics",
        titleHi: "जमानत की मूल बातें",
        content: "For bailable offenses, bail is a right. For non-bailable, it's at court's discretion. You can apply for anticipatory bail if you fear arrest.",
        contentHi: "जमानतीय अपराधों के लिए, जमानत अधिकार है। गैर-जमानती के लिए, यह अदालत के विवेक पर है।",
        simple: "For small crimes, you can get out of jail by paying money as promise to appear in court. For serious crimes, the judge decides."
      }
    ]
  },
  {
    id: "consumer-rights",
    title: "Consumer Protection",
    titleHi: "उपभोक्ता संरक्षण",
    description: "Your rights as a consumer and how to file complaints",
    descriptionHi: "उपभोक्ता के रूप में आपके अधिकार",
    articles: [
      {
        title: "Consumer Rights Under CPA 2019",
        titleHi: "CPA 2019 के तहत उपभोक्ता अधिकार",
        content: "Right to safety, information, choice, hearing, redressal, and consumer education. Covers goods and services including e-commerce.",
        contentHi: "सुरक्षा, सूचना, पसंद, सुनवाई, निवारण और उपभोक्ता शिक्षा का अधिकार।",
        simple: "When you buy something, you have the right to get what was promised, return defective items, and complain if cheated."
      },
      {
        title: "Filing Consumer Complaint",
        titleHi: "उपभोक्ता शिकायत दर्ज करना",
        content: "File online at consumerhelpline.gov.in or edaakhil.nic.in. District Forum for claims up to ₹1 crore, State Commission for ₹1-10 crore, National Commission above ₹10 crore.",
        contentHi: "consumerhelpline.gov.in पर ऑनलाइन दाखिल करें।",
        simple: "You can complain online for free! Small claims go to local court, big ones to state or national level."
      }
    ]
  },
  {
    id: "property-law",
    title: "Property & Rent",
    titleHi: "संपत्ति और किराया",
    description: "Tenant rights, property transfers, and disputes",
    descriptionHi: "किरायेदार अधिकार, संपत्ति हस्तांतरण",
    articles: [
      {
        title: "Tenant Rights",
        titleHi: "किरायेदार अधिकार",
        content: "Landlord cannot enter without notice. Security deposit limits vary by state. Eviction needs proper legal notice. Rent receipt is mandatory.",
        contentHi: "मकान मालिक बिना सूचना के प्रवेश नहीं कर सकता। बेदखली के लिए उचित कानूनी नोटिस चाहिए।",
        simple: "Your landlord can't just barge in or kick you out. They need to give proper notice and follow rules."
      },
      {
        title: "Rent Agreement Essentials",
        titleHi: "किराया समझौते की अनिवार्यताएं",
        content: "Should include rent amount, security deposit, lock-in period, maintenance charges, notice period, and terms for renewal. Always register agreements over 11 months.",
        contentHi: "किराया राशि, सुरक्षा जमा, लॉक-इन अवधि शामिल होनी चाहिए।",
        simple: "Get everything in writing - how much rent, when you can leave, and what happens to your deposit."
      }
    ]
  },
  {
    id: "cyber-law",
    title: "Cyber Law Basics",
    titleHi: "साइबर कानून",
    description: "Online fraud, privacy, and digital rights",
    descriptionHi: "ऑनलाइन धोखाधड़ी, गोपनीयता",
    articles: [
      {
        title: "Reporting Cyber Crime",
        titleHi: "साइबर अपराध की रिपोर्ट",
        content: "File at cybercrime.gov.in. Keep screenshots, transaction records. Report financial fraud within 24 hours to bank and police. Preserve all evidence.",
        contentHi: "cybercrime.gov.in पर दर्ज करें। स्क्रीनशॉट रखें।",
        simple: "If you're scammed online, take screenshots immediately, call your bank to freeze your account, and report on the cybercrime website."
      },
      {
        title: "Online Harassment Laws",
        titleHi: "ऑनलाइन उत्पीड़न कानून",
        content: "IT Act Section 66A (struck down), 67 (obscene content), 67A (sexually explicit), 67B (child pornography). IPC sections also apply.",
        contentHi: "IT अधिनियम धारा 67, 67A, 67B लागू।",
        simple: "Sending threatening messages, sharing someone's private photos, or online bullying are crimes with jail time."
      }
    ]
  },
  {
    id: "family-law",
    title: "Family Matters",
    titleHi: "पारिवारिक मामले",
    description: "Marriage, divorce, custody, and maintenance",
    descriptionHi: "विवाह, तलाक, अभिरक्षा",
    articles: [
      {
        title: "Divorce Procedures",
        titleHi: "तलाक प्रक्रियाएं",
        content: "Mutual consent divorce takes 6-18 months. Contested divorce can take years. Grounds include cruelty, desertion, adultery, mental disorder.",
        contentHi: "आपसी सहमति से तलाक में 6-18 महीने लगते हैं।",
        simple: "If both agree, divorce is faster. If not, you need to prove why in court, which takes longer."
      },
      {
        title: "Child Custody",
        titleHi: "बाल अभिरक्षा",
        content: "Court considers child's welfare primarily. Mother usually gets custody of children under 5. Child's preference matters after age 9. Joint custody possible.",
        contentHi: "अदालत मुख्य रूप से बच्चे के कल्याण पर विचार करती है।",
        simple: "The judge decides based on what's best for the kid, not who 'wins'. Usually mom gets young kids."
      },
      {
        title: "Maintenance Rights",
        titleHi: "भरण-पोषण अधिकार",
        content: "Wife can claim maintenance under Section 125 CrPC regardless of religion. Amount based on husband's income and wife's needs. Can claim during and after marriage.",
        contentHi: "पत्नी धारा 125 CrPC के तहत भरण-पोषण का दावा कर सकती है।",
        simple: "A wife (or husband in some cases) can ask for monthly money for living expenses during separation or divorce."
      }
    ]
  }
];

const legalTerms = [
  { term: "Cognizable Offense", termHi: "संज्ञेय अपराध", simple: "A crime where police can arrest without a warrant", simpleHi: "ऐसा अपराध जहां पुलिस बिना वारंट गिरफ्तार कर सकती है" },
  { term: "Bail", termHi: "जमानत", simple: "Temporary release from jail while your case is pending", simpleHi: "मामला लंबित रहने तक जेल से अस्थायी रिहाई" },
  { term: "FIR", termHi: "प्रथम सूचना रिपोर्ट", simple: "First Information Report - the first step to report a crime to police", simpleHi: "अपराध की पुलिस को पहली रिपोर्ट" },
  { term: "Writ Petition", termHi: "रिट याचिका", simple: "A request to High Court or Supreme Court to protect your rights", simpleHi: "अधिकारों की रक्षा के लिए उच्च न्यायालय से अनुरोध" },
  { term: "Affidavit", termHi: "शपथ पत्र", simple: "A written statement confirmed by oath", simpleHi: "शपथ द्वारा पुष्टि किया गया लिखित बयान" },
  { term: "Injunction", termHi: "निषेधाज्ञा", simple: "Court order to stop someone from doing something", simpleHi: "किसी को कुछ करने से रोकने का न्यायालय आदेश" },
  { term: "Caveat", termHi: "कैवियट", simple: "A notice to court asking to be heard before any order is passed", simpleHi: "आदेश से पहले सुनवाई की मांग करने वाला नोटिस" },
  { term: "Quash", termHi: "रद्द करना", simple: "To cancel or invalidate a legal order or proceedings", simpleHi: "कानूनी आदेश को रद्द करना" }
];

const translations = {
  en: {
    title: "Learn About Indian Law",
    subtitle: "Legal Education",
    description: "Understand your legal rights in simple, everyday language.",
    simpleMode: '"Explain Like I\'m 15" Mode',
    searchPlaceholder: "Search topics, laws, or legal terms...",
    dictionary: "Legal Terms Dictionary",
    dictionaryDesc: "Complex terms explained simply",
    needHelp: "Need More Help?",
    helpDesc: "Access additional resources to better understand your legal situation.",
    watchTutorials: "Watch Tutorials",
    askAI: "Ask AI Assistant",
    submitCase: "Submit Your Case",
    readMore: "Read More",
    articles: "articles"
  },
  hi: {
    title: "भारतीय कानून सीखें",
    subtitle: "कानूनी शिक्षा",
    description: "सरल भाषा में अपने कानूनी अधिकार समझें।",
    simpleMode: '"15 साल के बच्चे को समझाएं" मोड',
    searchPlaceholder: "विषय, कानून, या कानूनी शब्द खोजें...",
    dictionary: "कानूनी शब्दकोश",
    dictionaryDesc: "जटिल शब्द सरलता से समझाएं",
    needHelp: "और मदद चाहिए?",
    helpDesc: "अपनी कानूनी स्थिति को बेहतर समझने के लिए अतिरिक्त संसाधन।",
    watchTutorials: "ट्यूटोरियल देखें",
    askAI: "AI सहायक से पूछें",
    submitCase: "अपना केस जमा करें",
    readMore: "और पढ़ें",
    articles: "लेख"
  },
  mr: {
    title: "भारतीय कायदा शिका",
    subtitle: "कायदेशीर शिक्षण",
    description: "सोप्या भाषेत तुमचे कायदेशीर हक्क समजून घ्या.",
    simpleMode: '"15 वर्षाच्या मुलाला समजावून सांगा" मोड',
    searchPlaceholder: "विषय, कायदे किंवा कायदेशीर शब्द शोधा...",
    dictionary: "कायदेशीर शब्दकोश",
    dictionaryDesc: "गुंतागुंतीचे शब्द सोप्या पद्धतीने",
    needHelp: "आणखी मदत हवी?",
    helpDesc: "तुमची कायदेशीर परिस्थिती समजून घेण्यासाठी अतिरिक्त संसाधने.",
    watchTutorials: "ट्यूटोरियल पहा",
    askAI: "AI सहाय्यकाला विचारा",
    submitCase: "तुमचा केस सबमिट करा",
    readMore: "अधिक वाचा",
    articles: "लेख"
  },
  ta: {
    title: "இந்திய சட்டத்தைப் பற்றி அறிக",
    subtitle: "சட்டக் கல்வி",
    description: "எளிய மொழியில் உங்கள் சட்ட உரிமைகளைப் புரிந்து கொள்ளுங்கள்.",
    simpleMode: '"15 வயது குழந்தைக்கு விளக்குவது போல்" முறை',
    searchPlaceholder: "தலைப்புகள், சட்டங்கள் அல்லது சட்ட சொற்களைத் தேடுங்கள்...",
    dictionary: "சட்ட சொற்கள் அகராதி",
    dictionaryDesc: "சிக்கலான சொற்கள் எளிமையாக விளக்கப்பட்டவை",
    needHelp: "மேலும் உதவி வேண்டுமா?",
    helpDesc: "உங்கள் சட்ட நிலையை நன்கு புரிந்து கொள்ள கூடுதல் ஆதாரங்கள்.",
    watchTutorials: "பயிற்சிகளைப் பாருங்கள்",
    askAI: "AI உதவியாளரிடம் கேளுங்கள்",
    submitCase: "உங்கள் வழக்கைச் சமர்ப்பிக்கவும்",
    readMore: "மேலும் படிக்க",
    articles: "கட்டுரைகள்"
  }
};

const Learn = () => {
  const { language } = useLanguage();
  const t = translations[language as keyof typeof translations] || translations.en;
  
  const [searchQuery, setSearchQuery] = useState("");
  const [simpleMode, setSimpleMode] = useState(true);
  const [expandedTopic, setExpandedTopic] = useState<string | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<any>(null);

  const filteredTopics = legalTopics.filter(topic => {
    const searchLower = searchQuery.toLowerCase();
    return (
      topic.title.toLowerCase().includes(searchLower) ||
      topic.description.toLowerCase().includes(searchLower) ||
      topic.articles.some(a => a.title.toLowerCase().includes(searchLower))
    );
  });

  const filteredTerms = legalTerms.filter(item =>
    item.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.simple.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <span className="text-secondary font-medium text-sm uppercase tracking-wider">{t.subtitle}</span>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
              {t.title}
            </h1>
            <p className="text-muted-foreground">{t.description}</p>
          </div>

          {/* Search */}
          <div className="max-w-xl mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder={t.searchPlaceholder}
                className="w-full pl-12 pr-4 py-4 rounded-xl bg-card border border-border shadow-soft focus:ring-2 focus:ring-ring focus:border-transparent"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Simple Mode Toggle */}
          <div className="flex justify-center mb-12">
            <button
              onClick={() => setSimpleMode(!simpleMode)}
              className={`inline-flex items-center gap-3 px-6 py-3 rounded-full border transition-all ${
                simpleMode 
                  ? "bg-accent text-accent-foreground border-accent" 
                  : "bg-accent/10 border-accent/30 text-foreground"
              }`}
            >
              <Lightbulb className={`w-5 h-5 ${simpleMode ? "text-accent-foreground" : "text-accent"}`} />
              <span className="text-sm font-medium">{t.simpleMode}</span>
              <div className={`w-11 h-6 rounded-full relative transition-all ${simpleMode ? "bg-accent-foreground/20" : "bg-muted"}`}>
                <div className={`absolute top-[2px] h-5 w-5 bg-white rounded-full transition-all ${simpleMode ? "left-[22px]" : "left-[2px]"}`}></div>
              </div>
            </button>
          </div>

          {/* Topics Accordion */}
          <div className="max-w-4xl mx-auto mb-16 space-y-4">
            {filteredTopics.map((topic) => (
              <div
                key={topic.id}
                className="rounded-2xl bg-card border border-border shadow-soft overflow-hidden"
              >
                <button
                  onClick={() => setExpandedTopic(expandedTopic === topic.id ? null : topic.id)}
                  className="w-full p-6 flex items-center justify-between text-left hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <BookOpen className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-foreground">
                        {language === 'hi' ? topic.titleHi : topic.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {language === 'hi' ? topic.descriptionHi : topic.description}
                      </p>
                    </div>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform ${expandedTopic === topic.id ? "rotate-180" : ""}`} />
                </button>
                
                {expandedTopic === topic.id && (
                  <div className="px-6 pb-6 space-y-3 animate-in fade-in slide-in-from-top-2">
                    {topic.articles.map((article, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedArticle(article)}
                        className="w-full p-4 rounded-xl bg-muted/50 hover:bg-muted text-left transition-colors flex items-center justify-between group"
                      >
                        <div>
                          <h4 className="font-medium text-foreground">
                            {language === 'hi' ? article.titleHi : article.title}
                          </h4>
                          <p className="text-sm text-muted-foreground line-clamp-1 mt-1">
                            {simpleMode ? article.simple : (language === 'hi' ? article.contentHi : article.content)}
                          </p>
                        </div>
                        <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Article Modal */}
          {selectedArticle && (
            <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedArticle(null)}>
              <div 
                className="bg-card rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto shadow-elevated animate-in fade-in zoom-in-95"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                        <Scale className="w-5 h-5 text-primary" />
                      </div>
                      <h2 className="font-display text-xl font-bold text-foreground">
                        {language === 'hi' ? selectedArticle.titleHi : selectedArticle.title}
                      </h2>
                    </div>
                    <button onClick={() => setSelectedArticle(null)} className="p-2 hover:bg-muted rounded-lg">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    {simpleMode && (
                      <div className="p-4 rounded-xl bg-accent/10 border border-accent/30">
                        <div className="flex items-center gap-2 mb-2">
                          <Lightbulb className="w-4 h-4 text-accent" />
                          <span className="text-sm font-medium text-accent">Simple Explanation</span>
                        </div>
                        <p className="text-foreground">{selectedArticle.simple}</p>
                      </div>
                    )}
                    
                    <div>
                      <h4 className="font-medium text-foreground mb-2">Detailed Explanation</h4>
                      <p className="text-muted-foreground leading-relaxed">
                        {language === 'hi' ? selectedArticle.contentHi : selectedArticle.content}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Legal Terms Dictionary */}
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="font-display text-2xl font-bold text-foreground mb-2">{t.dictionary}</h2>
              <p className="text-muted-foreground">{t.dictionaryDesc}</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {filteredTerms.map((item) => (
                <div key={item.term} className="p-4 rounded-xl bg-card border border-border hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-2 mb-2">
                    <Scale className="w-4 h-4 text-primary" />
                    <span className="font-semibold text-foreground">
                      {language === 'hi' ? item.termHi : item.term}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {language === 'hi' ? item.simpleHi : item.simple}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Resources CTA */}
          <div className="mt-16 p-8 rounded-2xl gradient-hero text-primary-foreground">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-display text-2xl font-bold mb-4">{t.needHelp}</h2>
              <p className="text-primary-foreground/80 mb-8">{t.helpDesc}</p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button variant="glass" className="text-primary-foreground border-primary-foreground/20">
                  <Video className="w-5 h-5" />
                  {t.watchTutorials}
                </Button>
                <Link to="/case-intake">
                  <Button variant="glass" className="text-primary-foreground border-primary-foreground/20">
                    <MessageCircle className="w-5 h-5" />
                    {t.askAI}
                  </Button>
                </Link>
                <Link to="/case-intake">
                  <Button variant="hero">
                    {t.submitCase}
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Learn;
