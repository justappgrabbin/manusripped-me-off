import { X, Download, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

interface StoreApp {
  id: string;
  name: string;
  icon: string;
  description: string;
  creator: string;
  rating: number;
  downloads: number;
  color: string;
  resonanceMatch: number;
}

interface GroveStoreProps {
  onClose: () => void;
  onInstallApp: (appId: string) => void;
}

export default function GroveStore({ onClose, onInstallApp }: GroveStoreProps) {
  const [sortBy, setSortBy] = useState<'popular' | 'resonance' | 'new'>('resonance');

  const storeApps: StoreApp[] = [
    {
      id: 'consciousness-meter',
      name: 'Consciousness Meter',
      icon: '⬡',
      description: 'Monitor your consciousness level in real-time',
      creator: 'Living OS',
      rating: 4.8,
      downloads: 1200,
      color: 'from-primary/20 to-secondary/20',
      resonanceMatch: 92,
    },
    {
      id: 'resonance-finder',
      name: 'Resonance Finder',
      icon: '◈',
      description: 'Discover users with compatible awareness profiles',
      creator: 'Living OS',
      rating: 4.6,
      downloads: 890,
      color: 'from-secondary/20 to-primary/20',
      resonanceMatch: 87,
    },
    {
      id: 'gate-explorer',
      name: 'Gate Explorer',
      icon: '◆',
      description: 'Interactive 9-dimensional I Ching gate visualization',
      creator: 'Living OS',
      rating: 4.9,
      downloads: 2100,
      color: 'from-primary/10 to-accent/10',
      resonanceMatch: 78,
    },
    {
      id: 'meditation-guide',
      name: 'Meditation Guide',
      icon: '◇',
      description: 'Guided meditations based on your awareness profile',
      creator: 'Community',
      rating: 4.7,
      downloads: 1540,
      color: 'from-accent/20 to-secondary/10',
      resonanceMatch: 85,
    },
  ];

  const sortedApps = [...storeApps].sort((a, b) => {
    if (sortBy === 'resonance') return b.resonanceMatch - a.resonanceMatch;
    if (sortBy === 'popular') return b.downloads - a.downloads;
    return b.rating - a.rating;
  });

  return (
    <div className="phone-container bg-gradient-cosmic">
      {/* Header */}
      <div className="safe-area-top px-4 py-4 flex justify-between items-center border-b border-border/30">
        <h2 className="text-xl font-bold glow-text">Grove Store</h2>
        <Button
          onClick={onClose}
          variant="ghost"
          size="sm"
          className="text-muted-foreground hover:text-primary"
        >
          <X className="w-5 h-5" />
        </Button>
      </div>

      {/* Sort buttons */}
      <div className="px-4 py-4 flex gap-2 border-b border-border/30">
        {(['resonance', 'popular', 'new'] as const).map((sort) => (
          <Button
            key={sort}
            variant={sortBy === sort ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSortBy(sort)}
            className={sortBy === sort ? 'btn-luminous text-xs' : 'nebula-card text-xs'}
          >
            {sort === 'resonance' ? 'Resonance' : sort === 'popular' ? 'Popular' : 'New'}
          </Button>
        ))}
      </div>

      {/* App list */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {sortedApps.map((app) => (
          <div key={app.id} className="nebula-card p-4 space-y-3">
            <div className="flex gap-4">
              {/* Icon */}
              <div className={`text-3xl font-bold bg-gradient-to-br ${app.color} rounded-lg p-3 flex-shrink-0`}>
                {app.icon}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground line-clamp-1">{app.name}</h3>
                <p className="text-xs text-muted-foreground line-clamp-2">{app.description}</p>
                <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                  <span>{app.creator}</span>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-primary text-primary" />
                    <span>{app.rating}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Resonance match and download button */}
            <div className="flex items-center justify-between pt-2 border-t border-border/30">
              <div className="text-xs">
                <span className="text-primary font-semibold">{app.resonanceMatch}%</span>
                <span className="text-muted-foreground"> resonance match</span>
              </div>
              <Button
                size="sm"
                className="btn-luminous text-xs py-1"
                onClick={() => onInstallApp(app.id)}
              >
                <Download className="w-3 h-3 mr-1" />
                Install
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom info */}
      <div className="safe-area-bottom px-4 py-4 border-t border-border/30 text-center text-xs text-muted-foreground">
        <p>Discover apps tailored to your awareness profile</p>
      </div>
    </div>
  );
}
