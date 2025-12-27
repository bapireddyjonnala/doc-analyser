export const PROCESSING_STAGES: Record<string, string> = {
  upload: 'Uploading Document',
  ocr: 'Extracting Text (OCR)',
  analysis: 'AI Analysis',
  'clause-detection': 'Detecting Clauses',
  summary: 'Generating Summary',
};

export const CLAUSE_TYPE_LABELS: Record<string, string> = {
  risk: 'Risk Clause',
  payment: 'Payment Terms',
  obligation: 'Obligations',
  expiry: 'Expiry/Termination',
};

export const CLAUSE_TYPE_COLORS: Record<string, string> = {
  risk: 'text-clause-risk',
  payment: 'text-clause-payment',
  obligation: 'text-clause-obligation',
  expiry: 'text-clause-expiry',
};

export const RISK_LEVEL_COLORS: Record<string, string> = {
  low: 'text-risk-low',
  medium: 'text-risk-medium',
  high: 'text-risk-high',
};

export const RISK_LEVEL_BG: Record<string, string> = {
  low: 'bg-risk-low/10',
  medium: 'bg-risk-medium/10',
  high: 'bg-risk-high/10',
};

export const THREAT_TYPE_LABELS: Record<string, string> = {
  'fake-profile': 'Fake Profile Detection',
  'phishing': 'Phishing Detection',
  'scam-message': 'Scam Message Analysis',
  'suspicious-url': 'Suspicious URL',
};

export const SCAM_PATTERNS = [
  'lottery',
  'tech-support',
  'impersonation',
  'investment-fraud',
  'romance-scam',
  'advance-fee',
];

export const VOICE_PROMPTS = {
  riskExplanation: 'Explain the risks in this document in simple terms.',
  clauseExplanation: 'Explain this specific clause to me.',
  summary: 'Provide a summary of this document.',
  recommendations: 'What should I do before signing this?',
  obligations: 'What are my obligations in this contract?',
  redFlags: 'Are there any red flags I should know about?',
};
