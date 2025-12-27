import { useState } from 'react';
import { invokeEdgeFunction } from '@/lib/api';

export const useLegalChat = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = async (
    messages: Array<{ role: 'user' | 'assistant'; content: string }>,
    documentText: string
  ): Promise<string | null> => {
    setIsLoading(true);
    setError(null);

    try {
      const { data, error: apiError } = await invokeEdgeFunction<{ reply: string }>(
        'legal-chat',
        { messages, documentText }
      );

      if (apiError) {
        setError(apiError);
        return null;
      }

      return data?.reply || null;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Chat request failed';
      setError(message);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return { sendMessage, isLoading, error };
};
