import { ThreatDetector } from '@/components/features/ThreatDetector';

export const SecurityModule = () => {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold mb-2">Cybersecurity Threat Detection</h2>
        <p className="text-muted-foreground">
          Analyze messages, profiles, and URLs for potential security threats
        </p>
      </div>

      <ThreatDetector />
    </div>
  );
};
