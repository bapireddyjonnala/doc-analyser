import { useCallback } from 'react';
import { useAppStore } from '@/stores/appStore';

export const useTextToSpeech = () => {
  const { isSpeaking, setIsSpeaking } = useAppStore();

  const speak = useCallback((text: string, lang = 'en-US') => {
    if (!('speechSynthesis' in window)) {
      console.error('Text-to-speech not supported');
      return;
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.9;
    utterance.pitch = 1;

    utterance.onstart = () => {
      setIsSpeaking(true);
    };

    utterance.onend = () => {
      setIsSpeaking(false);
    };

    utterance.onerror = (event) => {
      console.error('Speech synthesis error:', event);
      setIsSpeaking(false);
    };

    window.speechSynthesis.speak(utterance);
  }, [setIsSpeaking]);

  const stop = useCallback(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, [setIsSpeaking]);

  return { speak, stop, isSpeaking, isSupported: 'speechSynthesis' in window };
};
