import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { 
  FileText, Download, Edit3, Eye, AlertTriangle, Check, 
  FileWarning, Mail, ScrollText, ClipboardList
} from "lucide-react";

const documentTypes = [
  {
    id: "fir",
    icon: FileWarning,
    title: "FIR Draft",
    description: "First Information Report for police complaint",
    category: "Criminal",
  },
  {
    id: "legal-notice",
    icon: Mail,
    title: "Legal Notice",
    description: "Formal demand letter before legal action",
    category: "Civil",
  },
  {
    id: "consumer-complaint",
    icon: ClipboardList,
    title: "Consumer Complaint",
    description: "Complaint for consumer forum submission",
    category: "Consumer",
  },
  {
    id: "authority-complaint",
    icon: ScrollText,
    title: "Authority Complaint",
    description: "Complaint to government authorities",
    category: "General",
  },
];

const sampleDraft = `
LEGAL NOTICE

To,
[Employer Name]
[Company Address]
[City, State - PIN]

Subject: Demand for Payment of Outstanding Salary - Non-payment for 3 months

Dear Sir/Madam,

Under instructions and on behalf of my client, [Your Name], residing at [Your Address], I hereby serve upon you the following Legal Notice:

1. That my client was employed with your organization as [Designation] since [Date of Joining].

2. That my client has been regularly performing his/her duties diligently and in accordance with the terms of employment.

3. That despite repeated requests, you have failed and neglected to pay my client's salary for the months of [Month 1], [Month 2], and [Month 3], amounting to a total of Rs. [Amount]/- (Rupees [Amount in Words] Only).

4. That this non-payment is in clear violation of:
   a) The Payment of Wages Act, 1936
   b) The terms of employment
   c) Your legal obligations as an employer

5. That my client hereby demands the following:
   a) Immediate payment of all outstanding dues
   b) Interest on delayed payment at 18% per annum
   c) Compensation for mental harassment caused

6. That if the above demands are not complied with within 15 days from the receipt of this notice, my client shall be constrained to initiate appropriate legal proceedings before the Labour Court/Civil Court, at your risk, cost, and consequences.

You are hereby advised to treat this notice as final and comply with the demands herein to avoid unnecessary litigation.

Dated: [Date]
Place: [City]

[Advocate Name]
Advocate
[Bar Council No.]
`;

const Documents = () => {
  const [selectedDoc, setSelectedDoc] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Header */}
          <div className="text-center mb-12">
            <span className="text-secondary font-medium text-sm uppercase tracking-wider">Document Generator</span>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
              Generate Legal Documents
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Create professionally drafted legal documents tailored to your case. Edit, download, and use them as needed.
            </p>
          </div>

          {/* Disclaimer */}
          <div className="p-4 rounded-xl bg-secondary/10 border border-secondary/30 flex items-start gap-3 mb-8">
            <AlertTriangle className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Important:</strong> These drafts are templates for guidance only. 
              Have them reviewed by a qualified advocate before submission for legal proceedings.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Document Types */}
            <div className="lg:col-span-1 space-y-4">
              <h2 className="font-semibold text-foreground mb-4">Select Document Type</h2>
              {documentTypes.map((doc) => (
                <button
                  key={doc.id}
                  onClick={() => {
                    setSelectedDoc(doc.id);
                    setShowPreview(true);
                  }}
                  className={`w-full p-4 rounded-xl text-left transition-all border ${
                    selectedDoc === doc.id
                      ? "bg-primary/5 border-primary shadow-soft"
                      : "bg-card border-border hover:border-primary/30 hover:shadow-soft"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      selectedDoc === doc.id ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                    }`}>
                      <doc.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-foreground">{doc.title}</h3>
                      <p className="text-sm text-muted-foreground">{doc.description}</p>
                      <span className="inline-block mt-2 text-xs px-2 py-0.5 rounded-full bg-muted">
                        {doc.category}
                      </span>
                    </div>
                    {selectedDoc === doc.id && (
                      <Check className="w-5 h-5 text-primary" />
                    )}
                  </div>
                </button>
              ))}
            </div>

            {/* Preview / Editor */}
            <div className="lg:col-span-2">
              {showPreview && selectedDoc ? (
                <div className="bg-card rounded-2xl border border-border shadow-soft animate-fade-up">
                  {/* Toolbar */}
                  <div className="flex items-center justify-between p-4 border-b border-border">
                    <div className="flex items-center gap-2">
                      <FileText className="w-5 h-5 text-primary" />
                      <span className="font-medium text-foreground">
                        {documentTypes.find(d => d.id === selectedDoc)?.title}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Edit3 className="w-4 h-4" />
                        Edit
                      </Button>
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4" />
                        Preview
                      </Button>
                      <Button variant="default" size="sm">
                        <Download className="w-4 h-4" />
                        Download PDF
                      </Button>
                    </div>
                  </div>

                  {/* Document Content */}
                  <div className="p-6 max-h-[600px] overflow-y-auto">
                    <div className="bg-background p-8 rounded-lg border border-border font-mono text-sm whitespace-pre-wrap leading-relaxed">
                      {sampleDraft}
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="p-4 border-t border-border bg-muted/30 rounded-b-2xl">
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-muted-foreground">
                        📝 Fill in the placeholders marked with [brackets] before downloading.
                      </p>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm">
                          Download as Word
                        </Button>
                        <Button variant="hero" size="sm">
                          Download as PDF
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="h-full flex items-center justify-center bg-card rounded-2xl border border-dashed border-border p-12">
                  <div className="text-center">
                    <FileText className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      Select a document type to preview and generate
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Documents;
