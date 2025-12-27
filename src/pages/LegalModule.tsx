import { useState, useEffect } from 'react';
import { DocumentUploader } from '@/components/features/DocumentUploader';
import { ProcessingPipeline } from '@/components/features/ProcessingPipeline';
import { AnalysisResults } from '@/components/features/AnalysisResults';
import { VoiceAssistant } from '@/components/features/VoiceAssistant';
import { useDocumentAnalysis } from '@/hooks/useDocumentAnalysis';
import { useTextToSpeech } from '@/hooks/useTextToSpeech';
import type { LegalDocument, ProcessingStage } from '@/types';
import { useToast } from '@/hooks/use-toast';

export const LegalModule = () => {
  const [document, setDocument] = useState<LegalDocument | null>(null);
  const [completedStages, setCompletedStages] = useState<ProcessingStage[]>([]);
  const { analyzeDocument, isAnalyzing } = useDocumentAnalysis();
  const { speak } = useTextToSpeech();
  const { toast } = useToast();

  const simulateStages = async (callback: () => Promise<void>) => {
    const stages: ProcessingStage[] = ['upload', 'ocr', 'analysis', 'clause-detection', 'summary'];
    
    for (let i = 0; i < stages.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 800));
      setCompletedStages(stages.slice(0, i + 1));
      
      if (i === stages.length - 1) {
        await callback();
      }
    }
  };

  const handleUpload = async (file: File, text: string) => {
    const newDoc: LegalDocument = {
      id: `doc-${Date.now()}`,
      filename: file.name,
      uploadedAt: new Date(),
      status: 'processing',
      currentStage: 'upload',
      rawText: text,
    };

    setDocument(newDoc);
    setCompletedStages([]);

    await simulateStages(async () => {
      const analysis = await analyzeDocument(text, file.name);
      
      if (analysis) {
        setDocument(prev => prev ? {
          ...prev,
          status: 'completed',
          analysis,
        } : null);

        // Auto-speak high-risk findings
        if (analysis.riskScore === 'high') {
          const riskClauses = analysis.clauses.filter(c => c.riskLevel === 'high');
          if (riskClauses.length > 0) {
            const voiceMessage = `I found ${riskClauses.length} high-risk clause${riskClauses.length > 1 ? 's' : ''} in this document. ${riskClauses[0].explanation}. ${riskClauses[0].recommendation || 'Please review carefully before signing.'}`;
            setTimeout(() => speak(voiceMessage), 1000);
          }
        }

        toast({
          title: 'Analysis complete',
          description: `Document analyzed successfully with ${analysis.riskScore} risk level`,
        });
      } else {
        setDocument(prev => prev ? { ...prev, status: 'failed' } : null);
        toast({
          title: 'Analysis failed',
          description: 'Please try again or upload a different document',
          variant: 'destructive',
        });
      }
    });
  };

  return (
    <div className="space-y-6">
      {!document && (
        <DocumentUploader onUpload={handleUpload} />
      )}

      {document && document.status === 'processing' && (
        <ProcessingPipeline
          currentStage={completedStages[completedStages.length - 1] || 'upload'}
          completedStages={completedStages}
        />
      )}

      {document && document.status === 'completed' && document.analysis && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <AnalysisResults analysis={document.analysis} />
          </div>
          <div>
            <VoiceAssistant documentText={document.rawText || ''} />
          </div>
        </div>
      )}

      {document && document.status === 'completed' && (
        <div className="flex justify-center">
          <button
            onClick={() => {
              setDocument(null);
              setCompletedStages([]);
            }}
            className="text-sm text-primary hover:underline"
          >
            Analyze Another Document
          </button>
        </div>
      )}
    </div>
  );
};
