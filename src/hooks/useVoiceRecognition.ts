import { useState, useCallback, useEffect, useRef } from 'react';
import { useAppStore } from '@/stores/appStore';

interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList;
  resultIndex: number;
}

interface SpeechRecognitionResultList {
  length: number;
  item(index: number): SpeechRecognitionResult;
  [index: number]: SpeechRecognitionResult;
}

interface SpeechRecognitionResult {
  length: number;
  item(index: number): SpeechRecognitionAlternative;
  [index: number]: SpeechRecognitionAlternative;
  isFinal: boolean;
}

interface SpeechRecognitionAlternative {
  transcript: string;
  confidence: number;
}

interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: Event) => void) | null;
  onend: (() => void) | null;
}

declare global {
  interface Window {
    SpeechRecognition: new () => SpeechRecognition;
    webkitSpeechRecognition: new () => SpeechRecognition;
  }
}

export const useVoiceRecognition = (onTranscript: (text: string) => void) => {
  const [isSupported, setIsSupported] = useState(false);
  const { isVoiceRecording, setIsVoiceRecording } = useAppStore();
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (SpeechRecognition) {
      setIsSupported(true);
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: SpeechRecognitionEvent) => {
        const transcript = event.results[0][0].transcript;
        console.log('Voice transcript:', transcript);
        onTranscript(transcript);
      };

      recognitionRef.current.onerror = (event: Event) => {
        console.error('Speech recognition error:', event);
        setIsVoiceRecording(false);
      };

      recognitionRef.current.onend = () => {
        setIsVoiceRecording(false);
      };
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, [onTranscript, setIsVoiceRecording]);

  const startRecording = useCallback(() => {
    if (recognitionRef.current && !isVoiceRecording) {
      try {
        recognitionRef.current.start();
        setIsVoiceRecording(true);
      } catch (error) {
        console.error('Failed to start recording:', error);
      }
    }
  }, [isVoiceRecording, setIsVoiceRecording]);

  const stopRecording = useCallback(() => {
    if (recognitionRef.current && isVoiceRecording) {
      recognitionRef.current.stop();
      setIsVoiceRecording(false);
    }
  }, [isVoiceRecording, setIsVoiceRecording]);

  return { isSupported, isVoiceRecording, startRecording, stopRecording };
};
