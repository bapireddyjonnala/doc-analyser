import { create } from 'zustand';
import type { LegalDocument, ChatMessage, ThreatAnalysis } from '@/types';

interface AppState {
  currentDocument: LegalDocument | null;
  chatMessages: ChatMessage[];
  threatAnalyses: ThreatAnalysis[];
  isVoiceRecording: boolean;
  isSpeaking: boolean;
  activeModule: 'legal' | 'security';
  
  setCurrentDocument: (doc: LegalDocument | null) => void;
  addChatMessage: (message: ChatMessage) => void;
  clearChatMessages: () => void;
  addThreatAnalysis: (analysis: ThreatAnalysis) => void;
  setIsVoiceRecording: (recording: boolean) => void;
  setIsSpeaking: (speaking: boolean) => void;
  setActiveModule: (module: 'legal' | 'security') => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentDocument: null,
  chatMessages: [],
  threatAnalyses: [],
  isVoiceRecording: false,
  isSpeaking: false,
  activeModule: 'legal',
  
  setCurrentDocument: (doc) => set({ currentDocument: doc }),
  addChatMessage: (message) => set((state) => ({ 
    chatMessages: [...state.chatMessages, message] 
  })),
  clearChatMessages: () => set({ chatMessages: [] }),
  addThreatAnalysis: (analysis) => set((state) => ({ 
    threatAnalyses: [...state.threatAnalyses, analysis] 
  })),
  setIsVoiceRecording: (recording) => set({ isVoiceRecording: recording }),
  setIsSpeaking: (speaking) => set({ isSpeaking: speaking }),
  setActiveModule: (module) => set({ activeModule: module }),
}));
