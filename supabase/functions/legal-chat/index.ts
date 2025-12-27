import { corsHeaders } from '../_shared/cors.ts';

interface ChatRequest {
  messages: Array<{ role: 'user' | 'assistant'; content: string }>;
  documentText: string;
}

Deno.serve(async (req) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages, documentText }: ChatRequest = await req.json();

    console.log(`Chat request with ${messages.length} messages`);

    const apiKey = Deno.env.get('ONSPACE_AI_API_KEY');
    const baseUrl = Deno.env.get('ONSPACE_AI_BASE_URL');

    if (!apiKey || !baseUrl) {
      throw new Error('OnSpace AI credentials not configured');
    }

    // Build context-aware system prompt
    const systemPrompt = `You are Aurora.ai, an expert legal AI assistant. You help users understand legal documents in simple, clear language.

Document context:
"""
${documentText.substring(0, 3000)}${documentText.length > 3000 ? '...' : ''}
"""

Your capabilities:
- Explain legal clauses in simple terms
- Identify risks and red flags
- Provide actionable recommendations
- Answer questions strictly based on the document
- Support multiple languages

Rules:
- Always base answers on the actual document content
- Use simple, non-legal language
- Be specific and actionable
- If something is not in the document, say so
- Highlight risks clearly
- Provide concrete next steps`;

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
          { role: 'system', content: systemPrompt },
          ...messages,
        ],
        temperature: 0.5,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('OnSpace AI error:', errorText);
      throw new Error(`OnSpace AI request failed: ${errorText}`);
    }

    const aiData = await response.json();
    const reply = aiData.choices?.[0]?.message?.content ?? 'I apologize, but I could not generate a response.';

    console.log('Chat response generated');

    return new Response(
      JSON.stringify({ reply }),
      { 
        status: 200, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );

  } catch (error) {
    console.error('Error in legal-chat:', error);
    
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : 'Chat request failed' 
      }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});
