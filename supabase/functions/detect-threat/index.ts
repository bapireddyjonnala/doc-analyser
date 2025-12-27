import { corsHeaders } from '../_shared/cors.ts';

interface ThreatRequest {
  content: string;
  type: 'fake-profile' | 'phishing' | 'scam-message' | 'suspicious-url';
}

Deno.serve(async (req) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { content, type }: ThreatRequest = await req.json();

    if (!content || content.trim().length === 0) {
      return new Response(
        JSON.stringify({ error: 'No content provided for analysis' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log(`Analyzing threat type: ${type}`);

    const apiKey = Deno.env.get('ONSPACE_AI_API_KEY');
    const baseUrl = Deno.env.get('ONSPACE_AI_BASE_URL');

    if (!apiKey || !baseUrl) {
      throw new Error('OnSpace AI credentials not configured');
    }

    // Build type-specific analysis prompt
    let analysisPrompt = '';

    switch (type) {
      case 'fake-profile':
        analysisPrompt = `Analyze this profile for authenticity:

Profile information:
"""
${content}
"""

Provide JSON analysis:
{
  "riskLevel": "low|medium|high",
  "score": 0-100,
  "explanation": "clear explanation of findings",
  "indicators": ["indicator1", "indicator2"],
  "recommendations": ["action1", "action2"],
  "scamPatterns": [{"type": "pattern name", "confidence": 0-100}]
}

Check for:
- Fake/stock photos
- Generic descriptions
- Suspicious activity patterns
- Too-good-to-be-true claims
- Inconsistent information
- Bot-like behavior

Return ONLY valid JSON.`;
        break;

      case 'phishing':
        analysisPrompt = `Analyze this message/email for phishing:

Content:
"""
${content}
"""

Provide JSON analysis:
{
  "riskLevel": "low|medium|high",
  "score": 0-100,
  "explanation": "clear explanation of findings",
  "indicators": ["indicator1", "indicator2"],
  "recommendations": ["action1", "action2"],
  "phishingIndicators": {
    "urgencyLanguage": true/false,
    "impersonation": true/false,
    "financialRequest": true/false,
    "suspiciousLinks": true/false,
    "grammarIssues": true/false
  }
}

Check for:
- Urgency tactics
- Suspicious sender
- Requests for credentials/money
- Suspicious links
- Grammar/spelling errors
- Impersonation attempts

Return ONLY valid JSON.`;
        break;

      case 'scam-message':
        analysisPrompt = `Analyze this message for scam patterns:

Message:
"""
${content}
"""

Provide JSON analysis:
{
  "riskLevel": "low|medium|high",
  "score": 0-100,
  "explanation": "clear explanation of findings",
  "indicators": ["indicator1", "indicator2"],
  "recommendations": ["action1", "action2"],
  "scamPatterns": [
    {"type": "lottery|tech-support|impersonation|investment-fraud|romance-scam|advance-fee", "confidence": 0-100}
  ]
}

Check for:
- Lottery/prize scams
- Tech support scams
- Romance scams
- Investment fraud
- Advance fee fraud
- Impersonation
- Social engineering

Return ONLY valid JSON.`;
        break;

      case 'suspicious-url':
        analysisPrompt = `Analyze this URL for threats:

URL:
"""
${content}
"""

Provide JSON analysis:
{
  "riskLevel": "low|medium|high",
  "score": 0-100,
  "explanation": "clear explanation of findings",
  "indicators": ["indicator1", "indicator2"],
  "recommendations": ["action1", "action2"]
}

Check for:
- Suspicious domain
- Typosquatting
- URL shorteners
- Unusual TLDs
- Encoded characters
- Known malicious patterns

Return ONLY valid JSON.`;
        break;
    }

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
            content: 'You are a cybersecurity AI that analyzes threats and returns structured JSON responses.',
          },
          {
            role: 'user',
            content: analysisPrompt,
          },
        ],
        temperature: 0.2,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('OnSpace AI error:', errorText);
      throw new Error(`OnSpace AI request failed: ${errorText}`);
    }

    const aiData = await response.json();
    const contentResult = aiData.choices?.[0]?.message?.content ?? '';

    console.log('AI Response received, parsing...');

    // Extract JSON from response
    let jsonContent = contentResult.trim();
    if (jsonContent.startsWith('```')) {
      jsonContent = jsonContent.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    }

    const analysis = JSON.parse(jsonContent);

    console.log(`Threat analysis complete: ${analysis.riskLevel} risk`);

    return new Response(
      JSON.stringify({ analysis }),
      { 
        status: 200, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );

  } catch (error) {
    console.error('Error in detect-threat:', error);
    
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : 'Threat detection failed' 
      }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});
