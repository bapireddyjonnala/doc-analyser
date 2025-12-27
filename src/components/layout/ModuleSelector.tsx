import { useAppStore } from '@/stores/appStore';
import { Button } from '@/components/ui/button';
import { FileText, Shield } from 'lucide-react';
import { cn } from '@/lib/utils';

export const ModuleSelector = () => {
  const { activeModule, setActiveModule } = useAppStore();

  return (
    <div className="flex gap-3 mb-6">
      <Button
        onClick={() => setActiveModule('legal')}
        variant={activeModule === 'legal' ? 'default' : 'outline'}
        className={cn(
          'flex-1 h-auto py-4 flex flex-col items-center gap-2',
          activeModule === 'legal' && 'glow-effect'
        )}
      >
        <FileText className="w-6 h-6" />
        <div>
          <div className="font-semibold">Legal Intelligence</div>
          <div className="text-xs opacity-80">Document Analysis & Voice AI</div>
        </div>
      </Button>
      
      <Button
        onClick={() => setActiveModule('security')}
        variant={activeModule === 'security' ? 'default' : 'outline'}
        className={cn(
          'flex-1 h-auto py-4 flex flex-col items-center gap-2',
          activeModule === 'security' && 'glow-effect'
        )}
      >
        <Shield className="w-6 h-6" />
        <div>
          <div className="font-semibold">Cybersecurity</div>
          <div className="text-xs opacity-80">Threat Detection System</div>
        </div>
      </Button>
    </div>
  );
};
