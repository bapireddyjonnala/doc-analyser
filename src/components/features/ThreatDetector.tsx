import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useThreatDetection } from '@/hooks/useThreatDetection';
import { THREAT_TYPE_LABELS, RISK_LEVEL_COLORS, RISK_LEVEL_BG } from '@/constants';
import type { ThreatType, ThreatAnalysis } from '@/types';
import { Shield, AlertTriangle, Loader2, CheckCircle2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export const ThreatDetector = () => {
  const [content, setContent] = useState('');
  const [threatType, setThreatType] = useState<ThreatType>('phishing');
  const [analysis, setAnalysis] = useState<ThreatAnalysis | null>(null);
  const { analyzeThreat, isAnalyzing } = useThreatDetection();
  const { toast } = useToast();

  const handleAnalyze = async () => {
    if (!content.trim()) {
      toast({
        title: 'No content provided',
        description: 'Please enter content to analyze',
        variant: 'destructive',
      });
      return;
    }

    const result = await analyzeThreat(content, threatType);

    if (result) {
      const fullAnalysis: ThreatAnalysis = {
        id: `threat-${Date.now()}`,
        timestamp: new Date(),
        ...result,
      };
      setAnalysis(fullAnalysis);
      
      toast({
        title: 'Analysis complete',
        description: `Risk level: ${result.riskLevel.toUpperCase()}`,
      });
    } else {
      toast({
        title: 'Analysis failed',
        description: 'Please try again',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Input Section */}
      <Card className="glass-effect p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-primary" />
          Threat Analysis
        </h3>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Analysis Type</label>
            <Select value={threatType} onValueChange={(val) => setThreatType(val as ThreatType)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(THREAT_TYPE_LABELS).map(([key, label]) => (
                  <SelectItem key={key} value={key}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Content to Analyze</label>
            <Textarea
              placeholder={
                threatType === 'phishing'
                  ? 'Paste email or message content...'
                  : threatType === 'fake-profile'
                  ? 'Paste profile information...'
                  : threatType === 'suspicious-url'
                  ? 'Enter URL to check...'
                  : 'Paste message content...'
              }
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={12}
              className="resize-none"
            />
          </div>

          <Button
            onClick={handleAnalyze}
            disabled={isAnalyzing || !content.trim()}
            className="w-full"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Shield className="w-4 h-4 mr-2" />
                Analyze Threat
              </>
            )}
          </Button>
        </div>
      </Card>

      {/* Results Section */}
      <Card className="glass-effect p-6">
        <h3 className="text-lg font-semibold mb-4">Analysis Results</h3>

        {!analysis ? (
          <div className="flex items-center justify-center h-[400px] text-center text-muted-foreground">
            <div>
              <Shield className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p className="text-sm">No analysis yet</p>
              <p className="text-xs mt-1">Enter content and click Analyze</p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Risk Score */}
            <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Risk Level</p>
                <Badge className={`${RISK_LEVEL_BG[analysis.riskLevel]} ${RISK_LEVEL_COLORS[analysis.riskLevel]}`}>
                  {analysis.riskLevel.toUpperCase()}
                </Badge>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground mb-1">Confidence Score</p>
                <p className="text-2xl font-bold">{analysis.score}%</p>
              </div>
            </div>

            {/* Explanation */}
            <div>
              <h4 className="font-medium mb-2 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-primary" />
                Analysis
              </h4>
              <p className="text-sm text-muted-foreground">{analysis.explanation}</p>
            </div>

            {/* Indicators */}
            {analysis.indicators && analysis.indicators.length > 0 && (
              <div>
                <h4 className="font-medium mb-2">Detected Indicators</h4>
                <div className="space-y-2">
                  {analysis.indicators.map((indicator, index) => (
                    <div key={index} className="flex items-start gap-2 text-sm">
                      <AlertTriangle className="w-4 h-4 text-destructive flex-shrink-0 mt-0.5" />
                      <span>{indicator}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Recommendations */}
            {analysis.recommendations && analysis.recommendations.length > 0 && (
              <div className="bg-primary/5 rounded-lg p-4">
                <h4 className="font-medium mb-2 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  Recommendations
                </h4>
                <ol className="space-y-2">
                  {analysis.recommendations.map((rec, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <span className="font-semibold text-primary">{index + 1}.</span>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        )}
      </Card>
    </div>
  );
};
