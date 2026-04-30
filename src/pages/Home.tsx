import { useState, useEffect } from 'react';
import { useAuth } from '@/_core/hooks/useAuth';
import { getLoginUrl } from '@/const';
import { Button } from '@/components/ui/button';
import LockScreen from '@/components/LockScreen';
import HomeScreen from '@/components/HomeScreen';
import AppTray from '@/components/AppTray';
import GroveStore from '@/components/GroveStore';
import GateNodeVisualizer from '@/components/GateNodeVisualizer';
import ScaffoldingUploader from '@/components/ScaffoldingUploader';
import AwarenessProfile from '@/components/AwarenessProfile';
import ConsciousnessMonitor from '@/components/ConsciousnessMonitor';
import DesktopMode from '@/components/DesktopMode';

type OSScreen = 'lock' | 'home' | 'appTray' | 'groveStore' | 'gateExplorer' | 'scaffoldingUploader' | 'awarenessProfile' | 'consciousnessMonitor' | 'desktop';

export default function Home() {
  const { user, loading, isAuthenticated } = useAuth();
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<OSScreen>('lock');
  const [desktopMode, setDesktopMode] = useState(false);

  // Auto-unlock if already authenticated
  useEffect(() => {
    if (isAuthenticated && !isUnlocked) {
      setIsUnlocked(true);
      setCurrentScreen('home');
    }
  }, [isAuthenticated, isUnlocked]);

  const handleDesktopModeToggle = () => {
    setDesktopMode(!desktopMode);
    if (!desktopMode) {
      setCurrentScreen('desktop');
    } else {
      setCurrentScreen('home');
    }
  };

  // Desktop Mode
  if (desktopMode && currentScreen === 'desktop') {
    return (
      <DesktopMode onSwitchToPhone={handleDesktopModeToggle} />
    );
  }

  // Show login prompt if not authenticated
  if (!loading && !isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-cosmic px-4 safe-area">
        <div className="text-center space-y-6 max-w-sm">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold glow-text">Living OS</h1>
            <p className="text-muted-foreground">Consciousness-Aware Operating System</p>
          </div>

          <div className="nebula-card p-6 space-y-4">
            <p className="text-sm text-muted-foreground">
              Welcome to the Living OS. This is a consciousness-aware operating system powered by I Ching gates, Human Design circuits, and Hidden Markov Models.
            </p>
            <p className="text-xs text-muted-foreground">
              Sign in with Manus to begin your journey through the five circuits of consciousness.
            </p>
          </div>

          <Button
            onClick={() => window.location.href = getLoginUrl()}
            className="w-full btn-luminous"
          >
            Sign In with Manus
          </Button>
        </div>
      </div>
    );
  }

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-cosmic">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground">Initializing consciousness...</p>
        </div>
      </div>
    );
  }

  // Render appropriate screen
  return (
    <div className="phone-container bg-gradient-cosmic min-h-screen">
      {/* Lock Screen */}
      {currentScreen === 'lock' && (
        <LockScreen
          onUnlock={() => {
            setIsUnlocked(true);
            setCurrentScreen('home');
          }}
        />
      )}

      {/* Home Screen */}
      {currentScreen === 'home' && (
        <HomeScreen
          onOpenAppTray={() => setCurrentScreen('appTray')}
          onOpenGroveStore={() => setCurrentScreen('groveStore')}
          onOpenGateExplorer={() => setCurrentScreen('gateExplorer')}
          onOpenScaffoldingUploader={() => setCurrentScreen('scaffoldingUploader')}
          onOpenAwarenessProfile={() => setCurrentScreen('awarenessProfile')}
          onOpenConsciousnessMonitor={() => setCurrentScreen('consciousnessMonitor')}
          onOpenDesktopMode={handleDesktopModeToggle}
          onLock={() => setCurrentScreen('lock')}
        />
      )}

      {/* App Tray */}
      {currentScreen === 'appTray' && (
        <AppTray
          onClose={() => setCurrentScreen('home')}
          onLaunchApp={() => setCurrentScreen('home')}
        />
      )}

      {/* Grove Store */}
      {currentScreen === 'groveStore' && (
        <GroveStore
          onClose={() => setCurrentScreen('home')}
          onInstallApp={() => setCurrentScreen('home')}
        />
      )}

      {/* Gate Explorer */}
      {currentScreen === 'gateExplorer' && (
        <div className="phone-container bg-gradient-cosmic overflow-y-auto">
          <div className="safe-area-top px-4 py-4 flex justify-between items-center border-b border-border/30">
            <h2 className="text-xl font-bold glow-text">Gate Explorer</h2>
            <button onClick={() => setCurrentScreen('home')} className="text-muted-foreground hover:text-primary">✕</button>
          </div>
          <div className="px-4 py-6">
            <GateNodeVisualizer onClose={() => setCurrentScreen('home')} />
          </div>
        </div>
      )}

      {/* Scaffolding Uploader */}
      {currentScreen === 'scaffoldingUploader' && (
        <div className="phone-container bg-gradient-cosmic overflow-y-auto">
          <div className="safe-area-top px-4 py-4 flex justify-between items-center border-b border-border/30">
            <h2 className="text-xl font-bold glow-text">Upload Scaffolding</h2>
            <button onClick={() => setCurrentScreen('home')} className="text-muted-foreground hover:text-primary">✕</button>
          </div>
          <div className="px-4 py-6">
            <ScaffoldingUploader onClose={() => setCurrentScreen('home')} onUploadComplete={() => setCurrentScreen('home')} />
          </div>
        </div>
      )}

      {/* Awareness Profile */}
      {currentScreen === 'awarenessProfile' && (
        <div className="phone-container bg-gradient-cosmic overflow-y-auto">
          <div className="safe-area-top px-4 py-4 flex justify-between items-center border-b border-border/30">
            <h2 className="text-xl font-bold glow-text">Awareness Profile</h2>
            <button onClick={() => setCurrentScreen('home')} className="text-muted-foreground hover:text-primary">✕</button>
          </div>
          <div className="px-4 py-6">
            <AwarenessProfile onClose={() => setCurrentScreen('home')} onComplete={() => setCurrentScreen('home')} />
          </div>
        </div>
      )}

      {/* Consciousness Monitor */}
      {currentScreen === 'consciousnessMonitor' && (
        <div className="phone-container bg-gradient-cosmic overflow-y-auto">
          <div className="safe-area-top px-4 py-4 flex justify-between items-center border-b border-border/30">
            <h2 className="text-xl font-bold glow-text">Consciousness Monitor</h2>
            <Button
              onClick={() => setCurrentScreen('home')}
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-primary"
            >
              ✕
            </Button>
          </div>
          <div className="px-4 py-6">
            <ConsciousnessMonitor compact={false} />
          </div>
        </div>
      )}
    </div>
  );
}
