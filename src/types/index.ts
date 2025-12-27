export interface LegalDocument {
  id: string;
  filename: string;
  uploadedAt: Date;
  status: ProcessingStatus;
  currentStage?: ProcessingStage;
  analysis?: DocumentAnalysis;
  rawText?: string;
}

export type ProcessingStatus = 'uploading' | 'processing' | 'completed' | 'failed';

export type ProcessingStage = 'upload' | 'ocr' | 'analysis' | 'clause-detection' | 'summary';

export interface DocumentAnalysis {
  summary: string;
  clauses: DetectedClause[];
  riskScore: RiskLevel;
  industry: IndustryType;
  complianceHints: string[];
  actionableSteps: string[];
  keyFindings: string[];
}

export interface DetectedClause {
  id: string;
  type: ClauseType;
  text: string;
  riskLevel: RiskLevel;
  explanation: string;
  recommendation?: string;
  startIndex: number;
  endIndex: number;
}

export type ClauseType = 'risk' | 'payment' | 'obligation' | 'expiry';

export type RiskLevel = 'low' | 'medium' | 'high';

export type IndustryType = 'employment' | 'rental' | 'nda' | 'business' | 'general';

export interface VoiceMessage {
  id: string;
  type: 'user' | 'assistant';
  text: string;
  timestamp: Date;
  isVoice?: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface ThreatAnalysis {
  id: string;
  type: ThreatType;
  content: string;
  riskLevel: RiskLevel;
  score: number;
  explanation: string;
  indicators: string[];
  recommendations: string[];
  timestamp: Date;
}

export type ThreatType = 'fake-profile' | 'phishing' | 'scam-message' | 'suspicious-url';

export interface ScamPattern {
  type: string;
  indicators: string[];
  confidence: number;
}

export interface PhishingIndicators {
  urgencyLanguage: boolean;
  impersonation: boolean;
  financialRequest: boolean;
  suspiciousLinks: boolean;
  grammarIssues: boolean;
}
