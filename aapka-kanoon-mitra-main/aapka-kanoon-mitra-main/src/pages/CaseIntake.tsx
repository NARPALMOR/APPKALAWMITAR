import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { 
  Gavel, Building, ShoppingCart, Heart, Home, Briefcase, Shield,
  Mic, Upload, Send, ArrowRight, AlertTriangle, CheckCircle2, Loader2,
  Scale, FileText, Clock
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const categories = [
  { id: "criminal", icon: Gavel, titleKey: "category.criminal", className: "category-criminal border-2" },
  { id: "civil", icon: Building, titleKey: "category.civil", className: "category-civil border-2" },
  { id: "consumer", icon: ShoppingCart, titleKey: "category.consumer", className: "category-consumer border-2" },
  { id: "family", icon: Heart, titleKey: "category.family", className: "category-family border-2" },
  { id: "property", icon: Home, titleKey: "category.property", className: "category-property border-2" },
  { id: "employment", icon: Briefcase, titleKey: "category.employment", className: "category-employment border-2" },
  { id: "cyber", icon: Shield, titleKey: "category.cyber", className: "category-cyber border-2" },
];

interface CaseAnalysis {
  category: string;
  confidence: number;
  summary: string;
  relevantLaws: Array<{ name: string; section: string; explanation: string }>;
  remedies: Array<{ title: string; description: string; timeline: string; estimatedCost: string }>;
  nextSteps: string[];
  requiredDocuments: string[];
  courtOrAuthority: { name: string; jurisdiction: string };
  followUpQuestions: string[];
  disclaimer: string;
}

const CaseIntake = () => {
  const [searchParams] = useSearchParams();
  const preselectedCategory = searchParams.get("category");
  const { t, language } = useLanguage();
  const { toast } = useToast();
  
  const [selectedCategory, setSelectedCategory] = useState<string | null>(preselectedCategory);
  const [caseDescription, setCaseDescription] = useState("");
  const [step, setStep] = useState(1);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<CaseAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!caseDescription.trim()) return;
    
    setIsAnalyzing(true);
    setError(null);
    
    try {
      const { data, error: fnError } = await supabase.functions.invoke('analyze-case', {
        body: {
          caseDescription,
          category: selectedCategory,
          language
        }
      });

      if (fnError) {
        throw new Error(fnError.message);
      }

      if (data.error) {
        throw new Error(data.error);
      }

      setAnalysis(data);
      setStep(2);
      
      toast({
        title: t('results.success'),
        description: `${t('category.' + (data.category?.toLowerCase() || 'civil'))} - ${data.confidence}% ${language === 'en' ? 'confidence' : 'विश्वास'}`,
      });
    } catch (err) {
      console.error('Analysis error:', err);
      setError(err instanceof Error ? err.message : 'Failed to analyze case');
      toast({
        title: t('common.error'),
        description: err instanceof Error ? err.message : t('common.tryAgain'),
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
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Header */}
          <div className="text-center mb-12">
            <span className="text-secondary font-medium text-sm uppercase tracking-wider">
              {t('nav.submitCase')}
            </span>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
              {t('caseIntake.title')}
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t('caseIntake.subtitle')}
            </p>
          </div>

          {/* Disclaimer */}
          <div className="p-4 rounded-xl bg-secondary/10 border border-secondary/30 flex items-start gap-3 mb-8">
            <AlertTriangle className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">{t('disclaimer.title')}:</strong> {t('disclaimer.text')}
            </p>
          </div>

          {step === 1 && (
            <div className="space-y-8 animate-fade-up">
              {/* Category Selection */}
              <div>
                <h2 className="font-semibold text-lg text-foreground mb-4">
                  1. {t('caseIntake.selectCategory')}
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id === selectedCategory ? null : cat.id)}
                      className={`p-4 rounded-xl transition-all ${cat.className} ${
                        selectedCategory === cat.id 
                          ? "scale-[1.02] shadow-elevated" 
                          : "border-transparent hover:border-current hover:shadow-soft"
                      }`}
                    >
                      <cat.icon className="w-6 h-6 mx-auto mb-2" />
                      <span className="text-sm font-medium">{t(cat.titleKey)}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Case Description */}
              <div>
                <h2 className="font-semibold text-lg text-foreground mb-4">
                  2. {t('caseIntake.describeYour')}
                </h2>
                <div className="relative">
                  <Textarea
                    placeholder={language === 'hi' 
                      ? "उदाहरण: मेरे नियोक्ता ने पिछले 3 महीनों से मेरा वेतन नहीं दिया है। मैं मुंबई की एक निजी कंपनी में काम करता हूं और 2 साल से कार्यरत हूं..."
                      : "Example: My employer has not paid my salary for the last 3 months. I work in a private company in Mumbai and have been employed for 2 years. I have email proof of my work but no formal contract..."
                    }
                    className="min-h-[200px] text-base p-4 resize-none"
                    value={caseDescription}
                    onChange={(e) => setCaseDescription(e.target.value)}
                  />
                  <div className="absolute bottom-4 right-4 flex gap-2">
                    <Button variant="ghost" size="icon" title="Voice input">
                      <Mic className="w-5 h-5 text-muted-foreground" />
                    </Button>
                    <Button variant="ghost" size="icon" title="Upload document">
                      <Upload className="w-5 h-5 text-muted-foreground" />
                    </Button>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  💡 {language === 'hi' 
                    ? 'टिप: स्थान, तारीखें, शामिल लोग और आपके पास मौजूद कोई भी दस्तावेज़ जैसे मुख्य विवरण शामिल करें।'
                    : 'Tip: Include key details like location, dates, people involved, and any documents you have.'
                  }
                </p>
              </div>

              {/* Error Display */}
              {error && (
                <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/30 text-destructive text-sm">
                  {error}
                </div>
              )}

              {/* Submit */}
              <Button 
                variant="hero" 
                size="xl" 
                className="w-full"
                onClick={handleSubmit}
                disabled={!caseDescription.trim() || isAnalyzing}
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    {t('caseIntake.analyzing')}
                  </>
                ) : (
                  <>
                    {t('caseIntake.analyzeCase')}
                    <Send className="w-5 h-5" />
                  </>
                )}
              </Button>
            </div>
          )}

          {step === 2 && analysis && (
            <div className="space-y-8 animate-fade-up">
              {/* Success Message */}
              <div className="p-6 rounded-2xl bg-accent/10 border border-accent/30">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{t('results.success')}</h3>
                    <p className="text-sm text-muted-foreground">
                      {t('category.' + analysis.category.toLowerCase())} - {analysis.confidence}% {language === 'en' ? 'confidence' : 'विश्वास'}
                    </p>
                  </div>
                </div>
                {analysis.summary && (
                  <p className="text-sm text-muted-foreground">{analysis.summary}</p>
                )}
              </div>

              {/* Follow-up Questions */}
              {analysis.followUpQuestions && analysis.followUpQuestions.length > 0 && (
                <div className="p-6 rounded-2xl bg-card border border-border shadow-soft">
                  <h3 className="font-semibold text-foreground mb-4">
                    {language === 'hi' ? 'AI अनुवर्ती प्रश्न' : 'AI Follow-up Questions'}
                  </h3>
                  <div className="p-4 rounded-lg bg-muted/50">
                    <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
                      {analysis.followUpQuestions.map((q, i) => (
                        <li key={i}>{q}</li>
                      ))}
                    </ol>
                  </div>
                </div>
              )}

              {/* Results Grid */}
              <div className="grid gap-6 md:grid-cols-2">
                {/* Relevant Laws */}
                {analysis.relevantLaws && analysis.relevantLaws.length > 0 && (
                  <div className="p-6 rounded-2xl bg-card border border-border shadow-soft">
                    <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                      <Scale className="w-5 h-5 text-primary" />
                      {t('results.relevantLaws')}
                    </h4>
                    <ul className="space-y-2 text-sm">
                      {analysis.relevantLaws.map((law, i) => (
                        <li key={i} className="p-2 rounded-lg bg-muted/50">
                          <strong>{law.name}</strong>
                          {law.section && <span className="text-muted-foreground"> - {law.section}</span>}
                          {law.explanation && <p className="text-muted-foreground mt-1">{law.explanation}</p>}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Remedies */}
                {analysis.remedies && analysis.remedies.length > 0 && (
                  <div className="p-6 rounded-2xl bg-card border border-border shadow-soft">
                    <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                      <ArrowRight className="w-5 h-5 text-accent" />
                      {t('results.remedies')}
                    </h4>
                    <ul className="space-y-2 text-sm">
                      {analysis.remedies.map((remedy, i) => (
                        <li key={i} className="p-2 rounded-lg bg-muted/50">
                          <strong>{remedy.title}</strong>
                          <p className="text-muted-foreground">{remedy.description}</p>
                          {remedy.timeline && (
                            <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                              <Clock className="w-3 h-3" />
                              {remedy.timeline}
                            </div>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Next Steps */}
                {analysis.nextSteps && analysis.nextSteps.length > 0 && (
                  <div className="p-6 rounded-2xl bg-card border border-border shadow-soft">
                    <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                      <Gavel className="w-5 h-5 text-secondary" />
                      {t('results.nextSteps')}
                    </h4>
                    <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
                      {analysis.nextSteps.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                  </div>
                )}

                {/* Required Documents */}
                {analysis.requiredDocuments && analysis.requiredDocuments.length > 0 && (
                  <div className="p-6 rounded-2xl bg-card border border-border shadow-soft">
                    <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                      <FileText className="w-5 h-5 text-primary" />
                      {t('results.documents')}
                    </h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      {analysis.requiredDocuments.map((doc, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                          {doc}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Court/Authority */}
              {analysis.courtOrAuthority && (
                <div className="p-4 rounded-xl bg-muted/50 text-center">
                  <p className="text-sm text-muted-foreground">
                    <strong>{language === 'hi' ? 'अनुशंसित प्राधिकरण' : 'Recommended Authority'}:</strong> {analysis.courtOrAuthority.name}
                    {analysis.courtOrAuthority.jurisdiction && ` (${analysis.courtOrAuthority.jurisdiction})`}
                  </p>
                </div>
              )}

              {/* Disclaimer */}
              {analysis.disclaimer && (
                <div className="p-4 rounded-xl bg-secondary/10 border border-secondary/30 text-center">
                  <p className="text-xs text-muted-foreground">⚠️ {analysis.disclaimer}</p>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button variant="outline" onClick={() => { setStep(1); setAnalysis(null); }}>
                  {language === 'hi' ? 'नया केस शुरू करें' : 'Start New Case'}
                </Button>
                <Link to="/documents">
                  <Button variant="hero" size="lg">
                    {t('results.generateDocs')}
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CaseIntake;
