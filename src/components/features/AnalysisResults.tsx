import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { DocumentAnalysis } from '@/types';
import { 
  CLAUSE_TYPE_LABELS, 
  CLAUSE_TYPE_COLORS, 
  RISK_LEVEL_COLORS,
  RISK_LEVEL_BG 
} from '@/constants';
import { AlertTriangle, DollarSign, FileCheck, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

interface AnalysisResultsProps {
  analysis: DocumentAnalysis;
  onClauseClick?: (clauseId: string) => void;
}

const clauseIcons = {
  risk: AlertTriangle,
  payment: DollarSign,
  obligation: FileCheck,
  expiry: Clock,
};

export const AnalysisResults = ({ analysis, onClauseClick }: AnalysisResultsProps) => {
  const [expandedClauses, setExpandedClauses] = useState<Set<string>>(new Set());

  const toggleClause = (clauseId: string) => {
    setExpandedClauses(prev => {
      const next = new Set(prev);
      if (next.has(clauseId)) {
        next.delete(clauseId);
      } else {
        next.add(clauseId);
      }
      return next;
    });
  };

  return (
    <div className="space-y-6">
      {/* Summary Card */}
      <Card className="glass-effect p-6">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-lg font-semibold">Document Summary</h3>
          <Badge className={`${RISK_LEVEL_BG[analysis.riskScore]} ${RISK_LEVEL_COLORS[analysis.riskScore]}`}>
            {analysis.riskScore.toUpperCase()} RISK
          </Badge>
        </div>
        
        <p className="text-muted-foreground mb-4">{analysis.summary}</p>
        
        <div className="flex items-center gap-2 text-sm">
          <Badge variant="outline">{analysis.industry}</Badge>
          <span className="text-muted-foreground">
            {analysis.clauses.length} clauses detected
          </span>
        </div>
      </Card>

      {/* Key Findings */}
      {analysis.keyFindings && analysis.keyFindings.length > 0 && (
        <Card className="glass-effect p-6">
          <h3 className="text-lg font-semibold mb-3">Key Findings</h3>
          <ul className="space-y-2">
            {analysis.keyFindings.map((finding, index) => (
              <li key={index} className="flex items-start gap-2 text-sm">
                <span className="text-primary mt-1">•</span>
                <span>{finding}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {/* Detected Clauses */}
      <Card className="glass-effect p-6">
        <h3 className="text-lg font-semibold mb-4">Detected Clauses</h3>
        <div className="space-y-3">
          {analysis.clauses.map((clause) => {
            const Icon = clauseIcons[clause.type];
            const isExpanded = expandedClauses.has(clause.id);

            return (
              <div
                key={clause.id}
                className={`
                  clause-highlight ${clause.type}
                  rounded-lg p-4 cursor-pointer transition-all
                  hover:shadow-md
                `}
                onClick={() => {
                  toggleClause(clause.id);
                  onClauseClick?.(clause.id);
                }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 flex-1">
                    <Icon className={`w-5 h-5 ${CLAUSE_TYPE_COLORS[clause.type]} flex-shrink-0 mt-0.5`} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-medium text-sm">{CLAUSE_TYPE_LABELS[clause.type]}</p>
                        <Badge 
                          variant="outline" 
                          className={`${RISK_LEVEL_BG[clause.riskLevel]} ${RISK_LEVEL_COLORS[clause.riskLevel]} text-xs`}
                        >
                          {clause.riskLevel}
                        </Badge>
                      </div>
                      
                      {isExpanded && (
                        <div className="mt-2 space-y-2 text-sm">
                          <p className="text-muted-foreground italic border-l-2 border-muted pl-3">
                            "{clause.text}"
                          </p>
                          <p>{clause.explanation}</p>
                          {clause.recommendation && (
                            <div className="bg-primary/5 rounded p-2 mt-2">
                              <p className="text-xs font-medium text-primary mb-1">Recommendation:</p>
                              <p className="text-xs">{clause.recommendation}</p>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <Button variant="ghost" size="sm" className="flex-shrink-0">
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Actionable Steps */}
      {analysis.actionableSteps && analysis.actionableSteps.length > 0 && (
        <Card className="glass-effect p-6 bg-primary/5">
          <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
            <FileCheck className="w-5 h-5 text-primary" />
            Next Steps
          </h3>
          <ol className="space-y-2">
            {analysis.actionableSteps.map((step, index) => (
              <li key={index} className="flex items-start gap-2 text-sm">
                <span className="font-semibold text-primary">{index + 1}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </Card>
      )}

      {/* Compliance Hints */}
      {analysis.complianceHints && analysis.complianceHints.length > 0 && (
        <Card className="glass-effect p-6">
          <h3 className="text-lg font-semibold mb-3">Compliance Notes</h3>
          <ul className="space-y-2">
            {analysis.complianceHints.map((hint, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="text-primary">→</span>
                <span>{hint}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
};
