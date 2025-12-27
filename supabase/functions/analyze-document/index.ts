import { corsHeaders } from '../_shared/cors.ts';

interface AnalysisRequest {
  text: string;
  filename: string;
}

interface ClauseDetection {
  type: 'risk' | 'payment' | 'obligation' | 'expiry';
  text: string;
  riskLevel: 'low' | 'medium' | 'high';
  explanation: string;
  recommendation?: string;
  startIndex: number;
  endIndex: number;
}

Deno.serve(async (req) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { text, filename }: AnalysisRequest = await req.json();

    if (!text || text.trim().length === 0) {
      return new Response(
        JSON.stringify({ error: 'No text provided for analysis' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log(`Analyzing document: ${filename} (${text.length} chars)`);

    const apiKey = Deno.env.get('ONSPACE_AI_API_KEY');
    const baseUrl = Deno.env.get('ONSPACE_AI_BASE_URL');

    if (!apiKey || !baseUrl) {
      throw new Error('OnSpace AI credentials not configured');
    }

    // Build comprehensive analysis prompt
    const analysisPrompt = `You are an expert legal AI assistant analyzing a legal document. 

Document text:
"""
${text}
"""

Provide a comprehensive JSON analysis with the following structure:
{
  "summary": "Plain-language summary of the document (2-3 sentences)",
  "industry": "employment|rental|nda|business|general",
  "riskScore": "low|medium|high",
  "keyFindings": ["finding1", "finding2", "finding3"],
  "clauses": [
    {
      "type": "risk|payment|obligation|expiry",
      "text": "exact clause text from document",
      "riskLevel": "low|medium|high",
      "explanation": "why this clause matters in simple terms",
      "recommendation": "specific action to take",
      "startIndex": 0,
      "endIndex": 100
    }
  ],
  "complianceHints": ["compliance note 1", "compliance note 2"],
  "actionableSteps": ["step 1", "step 2", "step 3"]
}

Rules:
- Identify ALL important clauses (risk, payment terms, obligations, termination/expiry)
- For risk clauses, highlight unlimited liability, unusual restrictions, unfair terms
- For payment clauses, note amounts, schedules, penalties
- For obligations, identify what the party MUST do
- For expiry clauses, note notice periods, termination conditions
- Provide startIndex and endIndex for each clause (character positions in original text)
- Make explanations simple and actionable
- Give specific recommendations, not generic advice
- Identify the most likely industry category
- Overall risk score should reflect the most concerning clauses

Return ONLY valid JSON, no additional text.`;

    // Call OnSpace AI
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'google/gemini-3-flash-preview',
        messages: [
          {
            role: 'system',
            content: 'You are a legal AI assistant that analyzes documents and returns structured JSON responses.',
          },
          {
            role: 'user',
            content: analysisPrompt,
          },
        ],
        temperature: 0.3,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('OnSpace AI error:', errorText);
      throw new Error(`OnSpace AI request failed: ${errorText}`);
    }

    const aiData = await response.json();
    const content = aiData.choices?.[0]?.message?.content ?? '';

    console.log('AI Response received, parsing...');

    // Extract JSON from response (handle markdown code blocks)
    let jsonContent = content.trim();
    if (jsonContent.startsWith('```')) {
      jsonContent = jsonContent.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    }

    const analysis = JSON.parse(jsonContent);

    // Add unique IDs to clauses
    if (analysis.clauses) {
      analysis.clauses = analysis.clauses.map((clause: ClauseDetection, index: number) => ({
        ...clause,
        id: `clause-${index}`,
      }));
    }

    console.log(`Analysis complete: ${analysis.clauses?.length || 0} clauses detected`);

    return new Response(
      JSON.stringify({ analysis }),
      { 
        status: 200, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );

  } catch (error) {
    console.error('Error in analyze-document:', error);
    
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : 'Analysis failed' 
      }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});
