import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import {
  GraduationCap, Shield, FileWarning, Users, AlertTriangle,
  BookOpen, Scale, ChevronRight, Send, Loader2, Building2,
  UserX, ClipboardList, MessageSquare, Heart, Wallet
} from "lucide-react";

const mruCategories = [
  {
    id: "ragging",
    title: "Ragging & Harassment",
    titleHi: "रैगिंग और उत्पीड़न",
    icon: Shield,
    color: "bg-red-500/10 text-red-600 border-red-200",
    description: "Anti-ragging complaints, harassment by seniors, mental/physical abuse",
    descriptionHi: "रैगिंग-विरोधी शिकायतें, वरिष्ठों द्वारा उत्पीड़न, मानसिक/शारीरिक दुर्व्यवहार"
  },
  {
    id: "ufm",
    title: "UFM / Unfair Means",
    titleHi: "अनुचित साधन (UFM)",
    icon: FileWarning,
    color: "bg-orange-500/10 text-orange-600 border-orange-200",
    description: "Cheating allegations, exam malpractice, UFM committee procedures",
    descriptionHi: "नकल के आरोप, परीक्षा में अनुचित व्यवहार, UFM समिति प्रक्रियाएं"
  },
  {
    id: "discrimination",
    title: "Discrimination",
    titleHi: "भेदभाव",
    icon: UserX,
    color: "bg-purple-500/10 text-purple-600 border-purple-200",
    description: "Caste, gender, religion, disability-based discrimination",
    descriptionHi: "जाति, लिंग, धर्म, विकलांगता आधारित भेदभाव"
  },
  {
    id: "faculty-issues",
    title: "Faculty Disputes",
    titleHi: "फैकल्टी विवाद",
    icon: Users,
    color: "bg-blue-500/10 text-blue-600 border-blue-200",
    description: "Teacher misconduct, unfair grading, harassment by faculty",
    descriptionHi: "शिक्षक का दुर्व्यवहार, अनुचित ग्रेडिंग, फैकल्टी द्वारा उत्पीड़न"
  },
  {
    id: "hostel",
    title: "Hostel Issues",
    titleHi: "छात्रावास मुद्दे",
    icon: Building2,
    color: "bg-teal-500/10 text-teal-600 border-teal-200",
    description: "Warden complaints, room allocation, mess issues, curfew disputes",
    descriptionHi: "वार्डन शिकायतें, कमरा आवंटन, मेस मुद्दे, कर्फ्यू विवाद"
  },
  {
    id: "fees",
    title: "Fee Disputes",
    titleHi: "शुल्क विवाद",
    icon: Wallet,
    color: "bg-green-500/10 text-green-600 border-green-200",
    description: "Refund issues, hidden charges, scholarship problems",
    descriptionHi: "रिफंड मुद्दे, छिपे शुल्क, छात्रवृत्ति समस्याएं"
  },
  {
    id: "attendance",
    title: "Attendance Issues",
    titleHi: "उपस्थिति मुद्दे",
    icon: ClipboardList,
    color: "bg-amber-500/10 text-amber-600 border-amber-200",
    description: "Unfair attendance marking, detention, proxy attendance accusations",
    descriptionHi: "अनुचित उपस्थिति अंकन, डिटेंशन, प्रॉक्सी उपस्थिति आरोप"
  },
  {
    id: "placement",
    title: "Placement Disputes",
    titleHi: "प्लेसमेंट विवाद",
    icon: Heart,
    color: "bg-pink-500/10 text-pink-600 border-pink-200",
    description: "Unfair placement policies, company blacklisting issues",
    descriptionHi: "अनुचित प्लेसमेंट नीतियां, कंपनी ब्लैकलिस्टिंग मुद्दे"
  }
];

const translations = {
  en: {
    title: "MRU College Dispute Resolution",
    subtitle: "Manav Rachna University",
    description: "Get guidance on resolving common college disputes at MRU. Select your issue category below.",
    disclaimer: "This guidance is for educational purposes. For serious matters, approach the official grievance cell.",
    selectCategory: "Select Your Issue",
    describeIssue: "Describe Your Issue",
    placeholder: "Explain your situation in detail. Include dates, names (if comfortable), and any evidence you have...",
    analyzing: "Analyzing your case...",
    getGuidance: "Get AI Guidance",
    yourRole: "Your Role",
    student: "Student",
    faculty: "Faculty",
    staff: "Staff",
    parent: "Parent/Guardian",
    resources: "MRU Resources",
    antiRagging: "Anti-Ragging Committee",
    grievanceCell: "Student Grievance Cell",
    icc: "Internal Complaints Committee"
  },
  hi: {
    title: "MRU कॉलेज विवाद समाधान",
    subtitle: "मानव रचना विश्वविद्यालय",
    description: "MRU में आम कॉलेज विवादों को हल करने पर मार्गदर्शन प्राप्त करें। नीचे अपनी समस्या श्रेणी चुनें।",
    disclaimer: "यह मार्गदर्शन शैक्षिक उद्देश्यों के लिए है। गंभीर मामलों के लिए, आधिकारिक शिकायत प्रकोष्ठ से संपर्क करें।",
    selectCategory: "अपनी समस्या चुनें",
    describeIssue: "अपनी समस्या का वर्णन करें",
    placeholder: "अपनी स्थिति विस्तार से बताएं। तारीखें, नाम (यदि सहज हों) और कोई भी सबूत शामिल करें...",
    analyzing: "आपके मामले का विश्लेषण हो रहा है...",
    getGuidance: "AI मार्गदर्शन प्राप्त करें",
    yourRole: "आपकी भूमिका",
    student: "छात्र",
    faculty: "फैकल्टी",
    staff: "स्टाफ",
    parent: "अभिभावक",
    resources: "MRU संसाधन",
    antiRagging: "रैगिंग-विरोधी समिति",
    grievanceCell: "छात्र शिकायत प्रकोष्ठ",
    icc: "आंतरिक शिकायत समिति"
  },
  mr: {
    title: "MRU कॉलेज विवाद निराकरण",
    subtitle: "मानव रचना विद्यापीठ",
    description: "MRU मध्ये सामान्य कॉलेज विवाद सोडवण्यासाठी मार्गदर्शन मिळवा.",
    disclaimer: "हे मार्गदर्शन शैक्षणिक उद्देशांसाठी आहे.",
    selectCategory: "आपली समस्या निवडा",
    describeIssue: "आपली समस्या वर्णन करा",
    placeholder: "आपली परिस्थिती तपशीलवार सांगा...",
    analyzing: "तुमच्या केसचे विश्लेषण होत आहे...",
    getGuidance: "AI मार्गदर्शन मिळवा",
    yourRole: "तुमची भूमिका",
    student: "विद्यार्थी",
    faculty: "शिक्षक",
    staff: "कर्मचारी",
    parent: "पालक",
    resources: "MRU संसाधने",
    antiRagging: "रॅगिंग विरोधी समिती",
    grievanceCell: "विद्यार्थी तक्रार कक्ष",
    icc: "अंतर्गत तक्रार समिती"
  },
  ta: {
    title: "MRU கல்லூரி தகராறு தீர்வு",
    subtitle: "மானவ் ரச்னா பல்கலைக்கழகம்",
    description: "MRU-ல் பொதுவான கல்லூரி தகராறுகளை தீர்க்க வழிகாட்டுதல் பெறுங்கள்.",
    disclaimer: "இந்த வழிகாட்டுதல் கல்வி நோக்கங்களுக்கானது.",
    selectCategory: "உங்கள் பிரச்சனையைத் தேர்ந்தெடுக்கவும்",
    describeIssue: "உங்கள் பிரச்சனையை விவரிக்கவும்",
    placeholder: "உங்கள் நிலைமையை விரிவாக விளக்கவும்...",
    analyzing: "உங்கள் வழக்கை பகுப்பாய்வு செய்கிறது...",
    getGuidance: "AI வழிகாட்டுதல் பெறுங்கள்",
    yourRole: "உங்கள் பங்கு",
    student: "மாணவர்",
    faculty: "ஆசிரியர்",
    staff: "ஊழியர்",
    parent: "பெற்றோர்",
    resources: "MRU வளங்கள்",
    antiRagging: "ராக்கிங் எதிர்ப்பு குழு",
    grievanceCell: "மாணவர் குறை தீர்ப்பு அலகு",
    icc: "உள் புகார் குழு"
  }
};

const MRUDisputes = () => {
  const { language } = useLanguage();
  const t = translations[language as keyof typeof translations] || translations.en;
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [userRole, setUserRole] = useState<string>("student");
  const [description, setDescription] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);

  const handleSubmit = async () => {
    if (!selectedCategory || !description.trim()) {
      toast({
        title: "Missing Information",
        description: "Please select a category and describe your issue.",
        variant: "destructive"
      });
      return;
    }

    setIsAnalyzing(true);
    setAnalysis(null);

    try {
      const categoryInfo = mruCategories.find(c => c.id === selectedCategory);
      
      const { data, error } = await supabase.functions.invoke('analyze-case', {
        body: {
          category: `MRU College Dispute - ${categoryInfo?.title}`,
          description: `Role: ${userRole}\n\nIssue Category: ${categoryInfo?.title}\n\nDescription: ${description}`,
          language: language,
          context: "college_dispute"
        }
      });

      if (error) throw error;
      setAnalysis(data);
    } catch (error: any) {
      toast({
        title: "Analysis Failed",
        description: error.message || "Please try again later.",
        variant: "destructive"
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/30 mb-4">
              <GraduationCap className="w-5 h-5 text-secondary" />
              <span className="text-sm font-medium text-secondary">{t.subtitle}</span>
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              {t.title}
            </h1>
            <p className="text-muted-foreground mb-4">{t.description}</p>
            <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-sm">
              <AlertTriangle className="w-4 h-4 inline mr-2" />
              {t.disclaimer}
            </div>
          </div>

          {/* Role Selection */}
          <div className="max-w-2xl mx-auto mb-8">
            <label className="block text-sm font-medium text-foreground mb-3">{t.yourRole}</label>
            <div className="flex flex-wrap gap-3">
              {[
                { id: "student", label: t.student },
                { id: "faculty", label: t.faculty },
                { id: "staff", label: t.staff },
                { id: "parent", label: t.parent }
              ].map((role) => (
                <button
                  key={role.id}
                  onClick={() => setUserRole(role.id)}
                  className={`px-4 py-2 rounded-full border transition-all ${
                    userRole === role.id
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-card border-border hover:border-primary/50"
                  }`}
                >
                  {role.label}
                </button>
              ))}
            </div>
          </div>

          {/* Category Grid */}
          <div className="max-w-4xl mx-auto mb-8">
            <label className="block text-sm font-medium text-foreground mb-4">{t.selectCategory}</label>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {mruCategories.map((category) => {
                const Icon = category.icon;
                const isSelected = selectedCategory === category.id;
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      isSelected
                        ? "border-primary bg-primary/5 shadow-md"
                        : `${category.color} hover:shadow-md`
                    }`}
                  >
                    <Icon className="w-6 h-6 mb-2" />
                    <h3 className="font-semibold text-sm text-foreground">
                      {language === 'hi' ? category.titleHi : category.title}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                      {language === 'hi' ? category.descriptionHi : category.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Description Input */}
          {selectedCategory && (
            <div className="max-w-2xl mx-auto mb-8 animate-in fade-in slide-in-from-bottom-4">
              <label className="block text-sm font-medium text-foreground mb-2">
                {t.describeIssue}
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={t.placeholder}
                className="w-full p-4 rounded-xl border border-border bg-card min-h-[150px] focus:ring-2 focus:ring-ring focus:border-transparent"
              />
              <Button
                onClick={handleSubmit}
                disabled={isAnalyzing || !description.trim()}
                className="mt-4 w-full"
                size="lg"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    {t.analyzing}
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    {t.getGuidance}
                  </>
                )}
              </Button>
            </div>
          )}

          {/* AI Analysis Result */}
          {analysis && (
            <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4">
              <div className="p-6 rounded-2xl bg-card border border-border shadow-elevated">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Scale className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-foreground">
                    AI Guidance
                  </h3>
                </div>
                
                <div className="prose prose-sm max-w-none">
                  <div className="whitespace-pre-wrap text-muted-foreground leading-relaxed">
                    {analysis.analysis}
                  </div>
                </div>

                {analysis.relevantLaws && analysis.relevantLaws.length > 0 && (
                  <div className="mt-6 pt-6 border-t border-border">
                    <h4 className="font-semibold text-foreground mb-3">Relevant Rules & Regulations</h4>
                    <div className="flex flex-wrap gap-2">
                      {analysis.relevantLaws.map((law: string, index: number) => (
                        <span
                          key={index}
                          className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm"
                        >
                          {law}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* MRU Resources */}
          <div className="max-w-3xl mx-auto mt-12">
            <h3 className="font-semibold text-foreground mb-4 text-center">{t.resources}</h3>
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-center">
                <Shield className="w-6 h-6 text-red-600 mx-auto mb-2" />
                <h4 className="font-medium text-red-800 text-sm">{t.antiRagging}</h4>
                <p className="text-xs text-red-600 mt-1">1800-180-5522</p>
              </div>
              <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-center">
                <MessageSquare className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                <h4 className="font-medium text-blue-800 text-sm">{t.grievanceCell}</h4>
                <p className="text-xs text-blue-600 mt-1">grievance@mru.edu.in</p>
              </div>
              <div className="p-4 rounded-xl bg-purple-50 border border-purple-200 text-center">
                <Users className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                <h4 className="font-medium text-purple-800 text-sm">{t.icc}</h4>
                <p className="text-xs text-purple-600 mt-1">icc@mru.edu.in</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default MRUDisputes;
