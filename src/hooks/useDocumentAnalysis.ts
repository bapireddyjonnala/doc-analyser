import { useState } from 'react';
import { invokeEdgeFunction } from '@/lib/api';
import type { DocumentAnalysis } from '@/types';

export const useDocumentAnalysis = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const analyzeDocument = async (text: string, filename: string): Promise<DocumentAnalysis | null> => {
    setIsAnalyzing(true);
    setError(null);

    try {
      const { data, error: apiError } = await invokeEdgeFunction<{ analysis: DocumentAnalysis }>(
        'analyze-document',
        { text, filename }
      );

      if (apiError) {
        setError(apiError);
        return null;
      }

      return data?.analysis || null;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Analysis failed';
      setError(message);
      return null;
    } finally {
      setIsAnalyzing(false);
    }
  };

  return { analyzeDocument, isAnalyzing, error };
};
