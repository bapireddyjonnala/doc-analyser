import { PROCESSING_STAGES } from '@/constants';
import type { ProcessingStage } from '@/types';
import { CheckCircle2, Loader2 } from 'lucide-react';

interface ProcessingPipelineProps {
  currentStage: ProcessingStage;
  completedStages: ProcessingStage[];
}

const stages: ProcessingStage[] = ['upload', 'ocr', 'analysis', 'clause-detection', 'summary'];

export const ProcessingPipeline = ({ currentStage, completedStages }: ProcessingPipelineProps) => {
  const currentIndex = stages.indexOf(currentStage);

  return (
    <div className="glass-effect rounded-lg p-6 mb-6">
      <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
        <Loader2 className="w-4 h-4 animate-spin text-primary" />
        Processing Document
      </h3>
      
      <div className="space-y-3">
        {stages.map((stage, index) => {
          const isCompleted = completedStages.includes(stage);
          const isCurrent = stage === currentStage;
          const isUpcoming = index > currentIndex;

          return (
            <div
              key={stage}
              className={`
                flex items-center gap-3 p-3 rounded-lg transition-all duration-300
                ${isCurrent ? 'bg-primary/10 border border-primary/30' : ''}
                ${isCompleted ? 'opacity-60' : ''}
                ${isUpcoming ? 'opacity-30' : ''}
              `}
            >
              <div className="flex-shrink-0">
                {isCompleted ? (
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                ) : isCurrent ? (
                  <Loader2 className="w-5 h-5 text-primary animate-spin" />
                ) : (
                  <div className="w-5 h-5 rounded-full border-2 border-muted" />
                )}
              </div>
              
              <div className="flex-1">
                <p className={`text-sm font-medium ${isCurrent ? 'text-primary' : ''}`}>
                  {PROCESSING_STAGES[stage]}
                </p>
              </div>
              
              {isCurrent && (
                <div className="flex-shrink-0">
                  <div className="h-1.5 w-20 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary animate-pulse" style={{ width: '60%' }} />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
