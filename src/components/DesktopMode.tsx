import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';

interface DesktopModeProps {
  onSwitchToPhone: () => void;
}

/**
 * DesktopMode - Responsive desktop environment for phone and desktop screens
 * Provides access to Resonance Body OS with adaptive layout
 */
export default function DesktopMode({ onSwitchToPhone }: DesktopModeProps) {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="w-full h-screen flex flex-col bg-gradient-cosmic overflow-hidden">
      {/* Header */}
      <div className="flex-shrink-0 bg-black/50 backdrop-blur-sm border-b border-primary/20 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="text-sm font-semibold glow-text">🖥️ Desktop Mode</div>
          <div className="text-xs text-muted-foreground">{isMobile ? '(Mobile)' : '(Desktop)'}</div>
        </div>
        <Button
          onClick={onSwitchToPhone}
          size="sm"
          variant="outline"
          className="text-xs"
        >
          📱 Back to Phone
        </Button>
      </div>

      {/* Main Content - Responsive Grid */}
      <div className={`flex-1 overflow-auto p-4 ${isMobile ? 'space-y-4' : 'grid grid-cols-2 gap-4'}`}>
        {/* Desktop Mode Features */}
        <DesktopCard
          icon="🖥️"
          title="Desktop Environment"
          description="Full window manager with draggable windows, dock, and app launcher"
        />
        <DesktopCard
          icon="🤖"
          title="Agent Companion"
          description="AI assistant with confidence-based autonomy and drift detection"
        />
        <DesktopCard
          icon="📁"
          title="File System"
          description="Create, edit, and manage files with persistent storage"
        />
        <DesktopCard
          icon="💻"
          title="Terminal"
          description="Python execution environment with Pyodide"
        />
        <DesktopCard
          icon="🔗"
          title="Workspace"
          description="Visual graph of file relationships and dependencies"
        />
        <DesktopCard
          icon="🏗️"
          title="Builder"
          description="Generate HTML apps via AI and install as new windows"
        />
        <DesktopCard
          icon="🌐"
          title="GitHub Integration"
          description="Pull repositories into local memory and workspace"
        />
        <DesktopCard
          icon="🤝"
          title="Network"
          description="Peer discovery with elemental compatibility scoring"
        />
      </div>

      {/* Footer Info */}
      <div className="flex-shrink-0 bg-black/50 backdrop-blur-sm border-t border-primary/20 px-4 py-2 text-xs text-muted-foreground text-center">
        Desktop Mode is fully responsive. Use on phone or desktop for the complete Resonance Body OS experience.
      </div>
    </div>
  );
}

interface DesktopCardProps {
  icon: string;
  title: string;
  description: string;
}

function DesktopCard({ icon, title, description }: DesktopCardProps) {
  return (
    <div className="nebula-card p-4 space-y-2 hover:border-primary/50 transition cursor-pointer">
      <div className="text-2xl">{icon}</div>
      <h3 className="font-semibold glow-text text-sm">{title}</h3>
      <p className="text-xs text-muted-foreground">{description}</p>
    </div>
  );
}
