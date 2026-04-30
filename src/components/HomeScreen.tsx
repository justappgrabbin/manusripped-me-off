import { useState, useEffect } from 'react';
import { Grid3x3, Store, Settings, Plus, Zap, Brain, Eye, Shield, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { trpc } from '@/lib/trpc';

interface Widget {
  id: string;
  name: string;
  icon: React.ReactNode;
  color: string;
}

interface HomeScreenProps {
  onOpenAppTray?: () => void;
  onOpenGroveStore?: () => void;
  onOpenGateExplorer?: () => void;
  onOpenScaffoldingUploader?: () => void;
  onOpenAwarenessProfile?: () => void;
  onOpenConsciousnessMonitor?: () => void;
  onOpenDesktopMode?: () => void;
  onLock?: () => void;
}

export default function HomeScreen({
  onOpenAppTray,
  onOpenGroveStore,
  onOpenGateExplorer,
  onOpenScaffoldingUploader,
  onOpenAwarenessProfile,
  onOpenConsciousnessMonitor,
  onOpenDesktopMode,
  onLock,
}: HomeScreenProps) {
  useEffect(() => {
    console.log('HomeScreen mounted with callbacks:', {
      onOpenAppTray: !!onOpenAppTray,
      onOpenGroveStore: !!onOpenGroveStore,
      onOpenGateExplorer: !!onOpenGateExplorer,
      onOpenScaffoldingUploader: !!onOpenScaffoldingUploader,
      onOpenAwarenessProfile: !!onOpenAwarenessProfile,
      onOpenConsciousnessMonitor: !!onOpenConsciousnessMonitor,
      onOpenDesktopMode: !!onOpenDesktopMode,
      onLock: !!onLock,
    });
  }, [onOpenAppTray, onOpenGroveStore, onOpenGateExplorer, onOpenScaffoldingUploader, onOpenAwarenessProfile, onOpenConsciousnessMonitor, onOpenDesktopMode, onLock]);
  const [widgets] = useState<Widget[]>([
    {
      id: 'consciousness-level',
      name: 'Consciousness',
      icon: '⬡',
      color: 'from-primary/20 to-secondary/20',
    },
    {
      id: 'resonance-score',
      name: 'Resonance',
      icon: '◈',
      color: 'from-secondary/20 to-primary/20',
    },
    {
      id: 'gate-activity',
      name: 'Gate Activity',
      icon: '◆',
      color: 'from-primary/10 to-accent/10',
    },
  ]);

  const [time, setTime] = useState(new Date());
  const logoutMutation = trpc.auth.logout.useMutation();

  // Update time every minute
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const handleLogout = async () => {
    await logoutMutation.mutateAsync();
    window.location.href = '/';
  };

  return (
    <div className="phone-container bg-gradient-cosmic flex flex-col">
      {/* Status bar */}
      <div className="safe-area-top px-4 py-2 flex justify-between items-center text-xs text-muted-foreground border-b border-border/30 flex-shrink-0">
        <span>Living OS</span>
        <span>{time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
        <span>◆◆◆</span>
      </div>

      {/* Main content - scrollable */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {/* Welcome header */}
        <div className="text-center space-y-1">
          <h1 className="text-2xl font-bold glow-text">Living OS</h1>
          <p className="text-xs text-muted-foreground">Consciousness-Aware Operating System</p>
        </div>

        {/* Widget layer */}
        <div className="space-y-2">
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Widget Layer
          </h2>
          <div className="grid grid-cols-1 gap-2 pointer-events-none">
            {widgets.map((widget) => (
              <div
                key={widget.id}
                className={`nebula-card py-6 px-4 hover:border-primary/50 transition-all group`}
              >
                <div className="flex items-center gap-4">
                  <div className={`text-3xl font-bold bg-gradient-to-br ${widget.color} rounded-lg p-3 group-hover:scale-110 transition-transform`}>
                    {widget.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{widget.name}</h3>
                    <p className="text-xs text-muted-foreground">Tap to expand</p>
                  </div>
                  <div className="text-primary text-sm font-bold">→</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick actions */}
        <div className="space-y-2 pt-2 border-t border-border/30">
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Quick Access
          </h2>
          <div className="grid grid-cols-2 gap-2 pointer-events-auto">
            <Button
              onClick={(e) => {
                e.stopPropagation();
                console.log('App Tray clicked');
                onOpenAppTray?.();
              }}
              variant="outline"
              className="h-16 flex flex-col items-center justify-center gap-1 nebula-card border-border hover:border-primary/50 cursor-pointer"
            >
              <Grid3x3 className="w-4 h-4 text-primary" />
              <span className="text-xs">App Tray</span>
            </Button>
            <Button
              onClick={(e) => {
                e.stopPropagation();
                console.log('Grove Store clicked');
                onOpenGroveStore?.();
              }}
              variant="outline"
              className="h-16 flex flex-col items-center justify-center gap-1 nebula-card border-border hover:border-primary/50 cursor-pointer"
            >
              <Store className="w-4 h-4 text-primary" />
              <span className="text-xs">Grove Store</span>
            </Button>
            <Button
              onClick={(e) => {
                e.stopPropagation();
                console.log('Gate Explorer clicked');
                onOpenGateExplorer?.();
              }}
              variant="outline"
              className="h-16 flex flex-col items-center justify-center gap-1 nebula-card border-border hover:border-primary/50 cursor-pointer"
            >
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-xs">Gate Explorer</span>
            </Button>
            <Button
              onClick={(e) => {
                e.stopPropagation();
                console.log('Consciousness Monitor clicked');
                onOpenConsciousnessMonitor?.();
              }}
              variant="outline"
              className="h-16 flex flex-col items-center justify-center gap-1 nebula-card border-border hover:border-primary/50 cursor-pointer"
            >
              <Brain className="w-4 h-4 text-primary" />
              <span className="text-xs">Consciousness</span>
            </Button>
          </div>
        </div>

        {/* Advanced options */}
        <div className="space-y-2 pt-2 border-t border-border/30">
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Advanced
          </h2>
          <div className="grid grid-cols-2 gap-2">
            <Button
              onClick={(e) => {
                e.stopPropagation();
                console.log('Awareness Profile clicked');
                onOpenAwarenessProfile?.();
              }}
              variant="outline"
              className="h-16 flex flex-col items-center justify-center gap-1 nebula-card border-border hover:border-primary/50 text-xs cursor-pointer"
            >
              <Eye className="w-4 h-4 text-primary" />
              <span className="text-xs">Awareness</span>
            </Button>
            <Button
              onClick={(e) => {
                e.stopPropagation();
                console.log('Scaffolding Uploader clicked', { callback: !!onOpenScaffoldingUploader });
                if (!onOpenScaffoldingUploader) {
                  console.error('onOpenScaffoldingUploader is undefined!');
                } else {
                  onOpenScaffoldingUploader();
                }
              }}
              variant="outline"
              className="h-16 flex flex-col items-center justify-center gap-1 nebula-card border-border hover:border-primary/50 text-xs cursor-pointer"
            >
              <Plus className="w-4 h-4 text-primary" />
              <span className="text-xs">Upload</span>
            </Button>
            <Button
              onClick={(e) => {
                e.stopPropagation();
                console.log('Desktop Mode clicked');
                onOpenDesktopMode?.();
              }}
              variant="outline"
              className="h-16 flex flex-col items-center justify-center gap-1 nebula-card border-border hover:border-primary/50 text-xs cursor-pointer"
            >
              <Shield className="w-4 h-4 text-primary" />
              <span className="text-xs">Desktop</span>
            </Button>
          </div>
        </div>

        {/* Awareness profile hint */}
        <div className="nebula-card border-primary/30 bg-gradient-to-r from-primary/5 to-secondary/5 space-y-1 pb-4">
          <p className="text-xs text-muted-foreground">
            <span className="font-semibold text-primary">Tip:</span> Complete your awareness profile to unlock personalized apps and resonance discovery.
          </p>
        </div>
      </div>

      {/* Bottom navigation */}
      <div className="safe-area-bottom px-4 py-2 border-t border-border/30 flex gap-2 justify-center flex-shrink-0">
        <Button
          onClick={onLock}
          variant="ghost"
          size="sm"
          className="text-muted-foreground hover:text-primary text-lg"
          title="Lock screen"
        >
          🔒
        </Button>
        <Button
          onClick={handleLogout}
          variant="ghost"
          size="sm"
          className="text-muted-foreground hover:text-destructive"
          title="Sign out"
        >
          <LogOut className="w-3 h-3" />
        </Button>
      </div>
    </div>
  );
}
