import { X, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface App {
  id: string;
  name: string;
  icon: string;
  description: string;
  color: string;
}

interface AppTrayProps {
  onClose: () => void;
  onLaunchApp: (appId: string) => void;
}

export default function AppTray({ onClose, onLaunchApp }: AppTrayProps) {
  const apps: App[] = [
    {
      id: 'consciousness-meter',
      name: 'Consciousness Meter',
      icon: '⬡',
      description: 'Real-time consciousness level',
      color: 'from-primary/20 to-secondary/20',
    },
    {
      id: 'resonance-finder',
      name: 'Resonance Finder',
      icon: '◈',
      description: 'Discover compatible users',
      color: 'from-secondary/20 to-primary/20',
    },
    {
      id: 'gate-explorer',
      name: 'Gate Explorer',
      icon: '◆',
      description: 'Explore I Ching gates',
      color: 'from-primary/10 to-accent/10',
    },
    {
      id: 'scaffolding-viewer',
      name: 'Scaffolding Viewer',
      icon: '◇',
      description: 'View uploaded documents',
      color: 'from-accent/20 to-secondary/10',
    },
  ];

  return (
    <div className="phone-container bg-gradient-cosmic">
      {/* Header */}
      <div className="safe-area-top px-4 py-4 flex justify-between items-center border-b border-border/30">
        <h2 className="text-xl font-bold glow-text">App Tray</h2>
        <Button
          onClick={onClose}
          variant="ghost"
          size="sm"
          className="text-muted-foreground hover:text-primary"
        >
          <X className="w-5 h-5" />
        </Button>
      </div>

      {/* App grid */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="grid grid-cols-2 gap-4">
          {apps.map((app) => (
            <div
              key={app.id}
              className="nebula-card p-4 cursor-pointer hover:border-primary/50 transition-all group"
              onClick={() => onLaunchApp(app.id)}
            >
              <div className="space-y-3">
                {/* App icon */}
                <div className={`text-4xl font-bold bg-gradient-to-br ${app.color} rounded-lg p-4 text-center group-hover:scale-110 transition-transform`}>
                  {app.icon}
                </div>

                {/* App info */}
                <div className="space-y-1">
                  <h3 className="font-semibold text-sm text-foreground line-clamp-2">
                    {app.name}
                  </h3>
                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {app.description}
                  </p>
                </div>

                {/* Launch button */}
                <Button
                  size="sm"
                  className="w-full btn-luminous text-xs py-1"
                  onClick={(e) => {
                    e.stopPropagation();
                    onLaunchApp(app.id);
                  }}
                >
                  <Play className="w-3 h-3 mr-1" />
                  Launch
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state hint */}
        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>More apps coming soon...</p>
          <p className="text-xs mt-2">Upload scaffolding to generate new apps</p>
        </div>
      </div>

      {/* Bottom info */}
      <div className="safe-area-bottom px-4 py-4 border-t border-border/30 text-center text-xs text-muted-foreground">
        <p>Tap an app to launch • Swipe down to close</p>
      </div>
    </div>
  );
}
