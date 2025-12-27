import { Shield, FileText } from 'lucide-react';

export const Header = () => {
  return (
    <header className="glass-effect border-b sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-aurora rounded-full blur-lg opacity-50 animate-pulse-glow" />
              <div className="relative bg-primary rounded-full p-2">
                <Shield className="w-6 h-6 text-primary-foreground" />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold gradient-text">Aurora.ai</h1>
              <p className="text-xs text-muted-foreground">
                Legal Intelligence & Cybersecurity Platform
              </p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground">
            <FileText className="w-4 h-4" />
            <span>AI-Powered Analysis</span>
          </div>
        </div>
      </div>
    </header>
  );
};
