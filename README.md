# Aurora.ai

**Real-Time Legal Intelligence & Cybersecurity Threat Detection Platform with Voice AI**

Aurora.ai is a production-ready web platform that combines legal document analysis with cybersecurity threat detection, powered by real AI integrations using OnSpace AI and Google Gemini models.

---

## 🎯 Features

### 📄 Legal Document Intelligence System

- **Document Processing Pipeline**
  - Drag & drop upload for PDF, DOC, DOCX, TXT files
  - Real-time processing stages with visual feedback
  - OCR text extraction
  - AI-powered analysis using Google Gemini 3 Flash
  - Processing time: < 10 seconds
  - Auto-delete files after processing

- **AI Legal Analysis**
  - Plain-language summaries
  - Automated clause detection with 4 categories:
    - 🔴 Risk clauses (liability, restrictions, unfair terms)
    - 🟢 Payment terms (amounts, schedules, penalties)
    - 🔵 Obligations (requirements, duties)
    - 🟠 Expiry/Termination (notice periods, conditions)
  - Risk scoring: Low / Medium / High
  - Industry-aware analysis (Employment, Rental, NDA, Business, General)
  - Compliance hints
  - Actionable next steps

### 🎙️ Voice Assistant for Legal Guidance

- **Voice Capabilities**
  - Browser-based Speech-to-Text (Web Speech API)
  - Text-to-Speech for AI responses
  - Multilingual support
  - Voice commands for document analysis

- **Risk Clause Voice Guidance**
  - Automatic reading of high-risk clauses
  - Spoken explanations of risks and consequences
  - Voice-driven recommendations

- **Interactive Chat**
  - Text and voice Q&A
  - Context-aware responses grounded in uploaded document
  - Multilingual query support

### 🛡️ Cybersecurity Threat Detection Module

- **Threat Analysis Types**
  - Fake Profile Detection (behavioral & metadata analysis)
  - Phishing Detection (emails, messages, URLs)
  - Scam Message Analysis (lottery, tech support, impersonation, investment fraud)
  - Suspicious URL Analysis

- **AI-Powered Detection**
  - Pattern recognition using Google Gemini 3 Flash
  - Risk scoring (Low / Medium / High)
  - Confidence percentage
  - Detailed threat indicators
  - Actionable recommendations

---

## 🏗️ Architecture

### Backend

**Technology:** OnSpace Cloud Edge Functions (Deno runtime)

**Edge Functions:**
- `analyze-document` - Legal document analysis
- `legal-chat` - Context-aware chatbot
- `detect-threat` - Cybersecurity threat analysis

**AI Integration:**
- OnSpace AI (Google Gemini 3 Flash Preview)
- No API keys required from user
- Built-in rate limiting and error handling

### Frontend

**Framework:** React 18 + TypeScript + Vite

**State Management:** Zustand

**UI Components:**
- shadcn/ui (Radix UI primitives)
- Tailwind CSS with custom design system
- Lucide React icons

**Key Libraries:**
- `@supabase/supabase-js` - Backend API client
- `react-dropzone` - File upload
- `zustand` - State management

---

## 📁 Project Structure

```
aurora-ai/
├── src/
│   ├── components/
│   │   ├── ui/                 # shadcn/ui components
│   │   ├── layout/            # Header, ModuleSelector
│   │   └── features/          # Core feature components
│   │       ├── DocumentUploader.tsx
│   │       ├── ProcessingPipeline.tsx
│   │       ├── AnalysisResults.tsx
│   │       ├── VoiceAssistant.tsx
│   │       └── ThreatDetector.tsx
│   ├── pages/
│   │   ├── LegalModule.tsx    # Legal document page
│   │   └── SecurityModule.tsx # Cybersecurity page
│   ├── hooks/
│   │   ├── useDocumentAnalysis.ts
│   │   ├── useLegalChat.ts
│   │   ├── useThreatDetection.ts
│   │   ├── useVoiceRecognition.ts
│   │   └── useTextToSpeech.ts
│   ├── stores/
│   │   └── appStore.ts        # Zustand global state
│   ├── lib/
│   │   └── api.ts             # Supabase client & helpers
│   ├── types/
│   │   └── index.ts           # TypeScript types
│   ├── constants/
│   │   └── index.ts           # App constants
│   └── App.tsx
├── supabase/
│   └── functions/
│       ├── _shared/
│       │   └── cors.ts
│       ├── analyze-document/
│       │   └── index.ts
│       ├── legal-chat/
│       │   └── index.ts
│       └── detect-threat/
│           └── index.ts
└── README.md
```

---

## 🚀 Setup & Run Guide

### Prerequisites

- Node.js 18+ or Bun
- OnSpace account (automatically configured)

### Installation

```bash
# Clone the project (if applicable)
# No installation needed - dependencies auto-installed by OnSpace

# The app runs automatically in OnSpace preview
```

### Environment Variables

OnSpace automatically configures:
- `VITE_SUPABASE_URL` - OnSpace Cloud URL
- `VITE_SUPABASE_ANON_KEY` - Public API key
- `ONSPACE_AI_API_KEY` - AI service key (server-side)
- `ONSPACE_AI_BASE_URL` - AI service endpoint (server-side)

### Usage

1. **Legal Document Analysis:**
   - Click "Legal Intelligence" module
   - Upload a legal document (TXT, PDF, DOC, DOCX)
   - Wait for AI analysis (~5-10 seconds)
   - Review detected clauses and risk assessment
   - Ask questions via voice or text chat

2. **Cybersecurity Threat Detection:**
   - Click "Cybersecurity" module
   - Select threat type (Phishing, Fake Profile, Scam Message, URL)
   - Paste content to analyze
   - Click "Analyze Threat"
   - Review risk assessment and recommendations

---

## 🧠 AI Models & Algorithms

### Legal Document Analysis

**Model:** Google Gemini 3 Flash Preview

**Capabilities:**
- Multimodal input (text, PDF)
- 1M token context window
- Fast inference (~2-5 seconds)

**Algorithm:**
1. Text extraction from uploaded document
2. Structured prompt engineering for JSON output
3. Clause detection with regex-style pattern matching
4. Risk scoring based on clause severity
5. Industry classification using keyword analysis
6. Compliance checking against common legal standards

**Prompt Strategy:**
- System role: Legal AI assistant
- Few-shot examples embedded in prompt
- JSON schema enforcement
- Temperature: 0.3 (deterministic output)

### Cybersecurity Threat Detection

**Model:** Google Gemini 3 Flash Preview

**Capabilities:**
- Natural language understanding
- Pattern recognition
- Multi-language support

**Detection Algorithms:**

**Phishing Detection:**
- Urgency language analysis
- Sender verification patterns
- Link analysis (suspicious domains, URL shorteners)
- Grammar/spelling anomaly detection
- Impersonation indicators

**Fake Profile Detection:**
- Stock photo detection patterns
- Generic description analysis
- Activity pattern anomalies
- Too-good-to-be-true claim detection
- Consistency checking

**Scam Message Analysis:**
- Scam taxonomy classification:
  - Lottery/prize scams
  - Tech support scams
  - Romance scams
  - Investment fraud
  - Advance fee fraud
- Social engineering tactic detection
- Financial request pattern matching

**Prompt Strategy:**
- System role: Cybersecurity AI
- Type-specific analysis templates
- JSON schema for structured output
- Temperature: 0.2 (highly deterministic)

---

## 🎨 Design System

### Theme

**Primary Colors:**
- Blue (#3b82f6) - Primary brand color
- Purple (#8b5cf6) - Accent gradient
- Aurora gradient - Blue to purple animated gradient

**Risk Color Coding:**
- 🔴 High Risk: Red (#ef4444)
- 🟠 Medium Risk: Orange (#f59e0b)
- 🟢 Low Risk: Green (#10b981)

**Clause Type Colors:**
- 🔴 Risk: Red
- 🟢 Payment: Green
- 🔵 Obligation: Blue
- 🟠 Expiry: Orange

### Visual Effects

- Glassmorphism cards
- Gradient animations
- Ambient background blur effects
- Pulsing glow effects for active elements
- Smooth transitions and micro-interactions

---

## 📊 Dataset Suggestions (Cybersecurity)

For enhanced cybersecurity detection, consider training/fine-tuning with:

### Phishing Detection
- **PhishTank Database** - Community-verified phishing URLs
- **OpenPhish** - Phishing feed
- **MillerSmiles Archive** - Historical phishing emails

### Scam Message Detection
- **419 Scam Database** - Advance fee fraud examples
- **Reddit r/Scams** - Real user-reported scam messages
- **ScamWatch Australia** - Government scam reports

### Fake Profile Detection
- **Kaggle Fake News Dataset** - Profile and content patterns
- **Twitter Bot Dataset** - Automated account behaviors
- **This Person Does Not Exist** - AI-generated face detection training

### URL Analysis
- **URLhaus** - Malware URL database
- **Google Safe Browsing API** - Known malicious URLs
- **VirusTotal** - Multi-engine URL scanning data

---

## 🔐 Privacy & Security

- **Temporary Storage:** Documents processed in memory only
- **Auto-Delete:** No document retention after analysis
- **Encrypted Transport:** All API calls use HTTPS
- **No User Data Collection:** Analysis is stateless
- **Client-Side Voice:** Speech recognition runs in browser

---

## 💰 Cost Optimization

**Free Tier Usage:**
- OnSpace AI free tier (included with OnSpace Cloud)
- Browser APIs for voice (no cost)
- Edge Functions (OnSpace Cloud free tier)

**Optimization Strategies:**
- Efficient prompts to reduce token usage
- Client-side text extraction when possible
- Caching similar document patterns
- Rate limiting to prevent abuse

---

## 🧪 Example Code Snippets

### Document AI Analysis

```typescript
// Edge Function: analyze-document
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
        content: 'You are a legal AI assistant...',
      },
      {
        role: 'user',
        content: analysisPrompt,
      },
    ],
    temperature: 0.3,
  }),
});
```

### Voice Recognition

```typescript
// Client-side voice input
const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
recognition.continuous = false;
recognition.interimResults = false;
recognition.lang = 'en-US';

recognition.onresult = (event) => {
  const transcript = event.results[0][0].transcript;
  handleVoiceInput(transcript);
};

recognition.start();
```

### Text-to-Speech

```typescript
// Client-side voice output
const utterance = new SpeechSynthesisUtterance(text);
utterance.lang = 'en-US';
utterance.rate = 0.9;

window.speechSynthesis.speak(utterance);
```

### Threat Detection

```typescript
// Edge Function: detect-threat
const { data, error } = await invokeEdgeFunction('detect-threat', {
  content: messageText,
  type: 'phishing',
});

if (data?.analysis) {
  console.log('Risk Level:', data.analysis.riskLevel);
  console.log('Indicators:', data.analysis.indicators);
}
```

---

## 🎯 Use Cases

1. **Contract Review**
   - Employment agreements
   - Rental/lease contracts
   - NDA reviews
   - Business partnerships

2. **Legal Education**
   - Understanding legal terminology
   - Learning contract structures
   - Identifying common risks

3. **Cybersecurity Training**
   - Phishing awareness
   - Social engineering detection
   - Scam identification

4. **Personal Safety**
   - Email verification
   - Online dating safety
   - Investment fraud prevention

---

## 🚀 Deployment

**OnSpace Cloud (Current):**
- Automatic deployment on save
- Built-in CDN
- Global edge network
- Auto-scaling

**Custom Deployment:**
```bash
# Build for production
npm run build

# Deploy to Vercel/Netlify
# Set environment variables:
# - VITE_SUPABASE_URL
# - VITE_SUPABASE_ANON_KEY
```

---

## 🤝 Contributing

This is a production-ready demo application. For improvements:

1. Enhanced OCR integration (Google Document AI)
2. Multi-language document support
3. Advanced NLP models for clause detection
4. Machine learning model fine-tuning
5. Real-time collaboration features

---

## 📝 License

Built with OnSpace platform. For educational and demonstration purposes.

---

## 🙏 Acknowledgments

- **OnSpace AI** - AI infrastructure
- **Google Gemini** - AI models
- **shadcn/ui** - UI components
- **Tailwind CSS** - Styling framework
- **Lucide** - Icon library

---

## 📧 Support

For questions or issues:
- OnSpace Documentation: [docs.onspace.ai]
- OnSpace Support: contact@onspace.ai

---

**Built with ❤️ using OnSpace AI Platform**
