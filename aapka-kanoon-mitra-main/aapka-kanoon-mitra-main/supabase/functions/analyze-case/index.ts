import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const systemPrompt = `You are NyayaSahay, an expert AI legal assistant specializing in Indian law. Your role is to:

1. Analyze legal situations described by users
2. Identify the relevant category (Criminal, Civil, Consumer, Family, Property, Employment, Cyber Crime)
3. Reference applicable Indian laws including:
   - Indian Penal Code (IPC) / Bharatiya Nyaya Sanhita (BNS)
   - Code of Criminal Procedure (CrPC) / Bharatiya Nagarik Suraksha Sanhita (BNSS)
   - Constitution of India
   - Consumer Protection Act
   - IT Act
   - Labour laws
   - Property laws
4. Suggest appropriate remedies and next steps
5. Explain legal terms in simple language

IMPORTANT GUIDELINES:
- NEVER claim to provide legal advice - always clarify this is legal INFORMATION
- Be factual and neutral
- Highlight risks and uncertainties
- Always recommend consulting a qualified advocate for critical matters
- Never predict court outcomes or say "you will win"
- Ask clarifying questions when needed

Respond in the language requested by the user. If Hindi is requested, respond in Hindi. If regional languages are requested, respond in that language.

Format your response as JSON with this structure:
{
  "category": "string (Criminal/Civil/Consumer/Family/Property/Employment/Cyber Crime)",
  "confidence": "number (0-100)",
  "summary": "string (brief case summary)",
  "relevantLaws": [
    {"name": "string", "section": "string", "explanation": "string"}
  ],
  "remedies": [
    {"title": "string", "description": "string", "timeline": "string", "estimatedCost": "string"}
  ],
  "nextSteps": ["string"],
  "requiredDocuments": ["string"],
  "courtOrAuthority": {"name": "string", "jurisdiction": "string"},
  "followUpQuestions": ["string"],
  "disclaimer": "string"
}`;

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { caseDescription, category, language } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    const languageInstruction = language === 'hi' 
      ? 'Respond entirely in Hindi (हिंदी).' 
      : language === 'mr' 
      ? 'Respond entirely in Marathi (मराठी).' 
      : language === 'ta'
      ? 'Respond entirely in Tamil (தமிழ்).'
      : 'Respond in English.';

    const userMessage = `${languageInstruction}

${category ? `The user believes this is a ${category} case.` : 'Please classify the case type.'}

Case Description:
${caseDescription}

Analyze this case and provide structured guidance following Indian law.`;

    console.log('Calling AI Gateway for case analysis...');
    
    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userMessage }
        ],
        temperature: 0.3,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI Gateway error:', response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: 'Rate limit exceeded. Please try again in a moment.' }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: 'Usage limit reached. Please check your Lovable workspace credits.' }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      throw new Error(`AI Gateway error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    
    if (!content) {
      throw new Error('No response from AI');
    }

    // Try to parse as JSON, or return raw content
    let analysis;
    try {
      // Remove markdown code blocks if present
      const cleanContent = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      analysis = JSON.parse(cleanContent);
    } catch {
      // If not valid JSON, return structured response with raw content
      analysis = {
        category: category || 'General',
        confidence: 70,
        summary: content,
        relevantLaws: [],
        remedies: [],
        nextSteps: [],
        requiredDocuments: [],
        courtOrAuthority: { name: 'Consult local court', jurisdiction: 'To be determined' },
        followUpQuestions: [],
        disclaimer: 'This is legal information, not legal advice. Please consult a qualified advocate.'
      };
    }

    console.log('Case analysis completed successfully');

    return new Response(JSON.stringify(analysis), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in analyze-case function:', error);
    const errorMessage = error instanceof Error ? error.message : 'Failed to analyze case';
    return new Response(
      JSON.stringify({ error: errorMessage }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
