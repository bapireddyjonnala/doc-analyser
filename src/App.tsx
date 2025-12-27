import { Header } from '@/components/layout/Header';
import { ModuleSelector } from '@/components/layout/ModuleSelector';
import { LegalModule } from '@/pages/LegalModule';
import { SecurityModule } from '@/pages/SecurityModule';
import { useAppStore } from '@/stores/appStore';
import { Toaster } from '@/components/ui/toaster';

function App() {
  const { activeModule } = useAppStore();

  return (
    <div className="min-h-screen bg-background">
      {/* Background effects */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      </div>

      <Header />

      <main className="container mx-auto px-6 py-8">
        <ModuleSelector />
        
        <div className="animate-slide-up">
          {activeModule === 'legal' ? <LegalModule /> : <SecurityModule />}
        </div>
      </main>

      <Toaster />
    </div>
  );
}

export default App;
