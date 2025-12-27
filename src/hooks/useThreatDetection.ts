import { useState } from 'react';
import { invokeEdgeFunction } from '@/lib/api';
import type { ThreatAnalysis, ThreatType } from '@/types';

export const useThreatDetection = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const analyzeThreat = async (
    content: string,
    type: ThreatType
  ): Promise<Omit<ThreatAnalysis, 'id' | 'timestamp'> | null> => {
    setIsAnalyzing(true);
    setError(null);

    try {
      const { data, error: apiError } = await invokeEdgeFunction<{ 
        analysis: Omit<ThreatAnalysis, 'id' | 'timestamp' | 'content' | 'type'> 
      }>(
        'detect-threat',
        { content, type }
      );

      if (apiError) {
        setError(apiError);
        return null;
      }

      if (!data?.analysis) {
        return null;
      }

      return {
        type,
        content,
        ...data.analysis,
      };
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Threat detection failed';
      setError(message);
      return null;
    } finally {
      setIsAnalyzing(false);
    }
  };

  return { analyzeThreat, isAnalyzing, error };
};
