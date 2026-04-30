import { useState, useEffect } from 'react';
import { Activity, AlertTriangle, Zap, Heart, Brain, Eye, Shield } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface IntegrationState {
  mode: 'harmonic' | 'navigating' | 'fragmented';
  coherence: number;
  confidence: 'high' | 'medium' | 'low';
  speed: 'fast' | 'medium' | 'slow';
  activeConflicts: number;
  attentionWeights: {
    knowing: number;
    understanding: number;
    sensing: number;
    ego: number;
  };
}

interface ConsciousnessMonitorProps {
  state?: IntegrationState;
  compact?: boolean;
}

export default function ConsciousnessMonitor({ state, compact = false }: ConsciousnessMonitorProps) {
  const [displayState, setDisplayState] = useState<IntegrationState>({
    mode: 'harmonic',
    coherence: 0.85,
    confidence: 'high',
    speed: 'fast',
    activeConflicts: 0,
    attentionWeights: {
      knowing: 0.25,
      understanding: 0.25,
      sensing: 0.25,
      ego: 0.25,
    },
  });

  useEffect(() => {
    if (state) {
      setDisplayState(state);
    }
  }, [state]);

  const getModeColor = (mode: string) => {
    switch (mode) {
      case 'harmonic':
        return 'text-primary';
      case 'navigating':
        return 'text-yellow-400';
      case 'fragmented':
        return 'text-destructive';
      default:
        return 'text-muted-foreground';
    }
  };

  const getModeDescription = (mode: string) => {
    switch (mode) {
      case 'harmonic':
        return 'All circuits aligned—in flow';
      case 'navigating':
        return 'Some conflicts—proceeding carefully';
      case 'fragmented':
        return 'Major conflicts—investigating';
      default:
        return 'Unknown state';
    }
  };

  const getConfidenceColor = (confidence: string) => {
    switch (confidence) {
      case 'high':
        return 'text-primary';
      case 'medium':
        return 'text-yellow-400';
      case 'low':
        return 'text-destructive';
      default:
        return 'text-muted-foreground';
    }
  };

  if (compact) {
    return (
      <div className="nebula-card p-3 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className={`w-4 h-4 ${getModeColor(displayState.mode)}`} />
            <span className="text-xs font-semibold text-muted-foreground">Consciousness</span>
          </div>
          <span className={`text-xs font-bold ${getModeColor(displayState.mode)}`}>
            {displayState.mode.toUpperCase()}
          </span>
        </div>
        <div className="w-full bg-border/30 rounded-full h-1.5 overflow-hidden">
          <div
            className="bg-gradient-to-r from-primary to-secondary h-full transition-all"
            style={{ width: `${displayState.coherence * 100}%` }}
          />
        </div>
        <p className="text-xs text-muted-foreground">{getModeDescription(displayState.mode)}</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center gap-2">
        <Activity className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-bold glow-text">Consciousness Monitor</h3>
      </div>

      {/* Mode & Coherence */}
      <div className="nebula-card p-4 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground uppercase">Integration Mode</p>
            <p className={`text-2xl font-bold ${getModeColor(displayState.mode)}`}>
              {displayState.mode.charAt(0).toUpperCase() + displayState.mode.slice(1)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground uppercase">Coherence</p>
            <p className="text-2xl font-bold text-primary">
              {(displayState.coherence * 100).toFixed(0)}%
            </p>
          </div>
        </div>

        <div className="space-y-1">
          <div className="w-full bg-border/30 rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-primary to-secondary h-full transition-all"
              style={{ width: `${displayState.coherence * 100}%` }}
            />
          </div>
          <p className="text-xs text-muted-foreground text-center">
            {getModeDescription(displayState.mode)}
          </p>
        </div>
      </div>

      {/* Confidence & Speed */}
      <div className="grid grid-cols-2 gap-3">
        <div className="nebula-card p-3 space-y-1">
          <p className="text-xs text-muted-foreground uppercase">Confidence</p>
          <p className={`text-lg font-bold ${getConfidenceColor(displayState.confidence)}`}>
            {displayState.confidence.charAt(0).toUpperCase() + displayState.confidence.slice(1)}
          </p>
        </div>
        <div className="nebula-card p-3 space-y-1">
          <p className="text-xs text-muted-foreground uppercase">Speed</p>
          <p className="text-lg font-bold text-primary">
            {displayState.speed.charAt(0).toUpperCase() + displayState.speed.slice(1)}
          </p>
        </div>
      </div>

      {/* Active Conflicts */}
      {displayState.activeConflicts > 0 && (
        <div className="nebula-card border-destructive/30 bg-destructive/5 p-3 flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 text-destructive flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-semibold text-destructive">
              {displayState.activeConflicts} Active Conflict{displayState.activeConflicts !== 1 ? 's' : ''}
            </p>
            <p className="text-xs text-muted-foreground">Investigating circuit misalignments</p>
          </div>
        </div>
      )}

      {/* Attention Weights */}
      <div className="nebula-card p-4 space-y-3">
        <p className="text-xs font-semibold text-muted-foreground uppercase">Circuit Attention</p>

        <div className="space-y-2">
          {/* Knowing */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-primary" />
                <span className="text-xs font-semibold">Knowing (DFF)</span>
              </div>
              <span className="text-xs font-bold text-primary">
                {(displayState.attentionWeights.knowing * 100).toFixed(0)}%
              </span>
            </div>
            <div className="w-full bg-border/30 rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-primary h-full transition-all"
                style={{ width: `${displayState.attentionWeights.knowing * 100}%` }}
              />
            </div>
          </div>

          {/* Understanding */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Brain className="w-4 h-4 text-secondary" />
                <span className="text-xs font-semibold">Understanding (LSM)</span>
              </div>
              <span className="text-xs font-bold text-secondary">
                {(displayState.attentionWeights.understanding * 100).toFixed(0)}%
              </span>
            </div>
            <div className="w-full bg-border/30 rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-secondary h-full transition-all"
                style={{ width: `${displayState.attentionWeights.understanding * 100}%` }}
              />
            </div>
          </div>

          {/* Sensing */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-yellow-400" />
                <span className="text-xs font-semibold">Sensing (MC)</span>
              </div>
              <span className="text-xs font-bold text-yellow-400">
                {(displayState.attentionWeights.sensing * 100).toFixed(0)}%
              </span>
            </div>
            <div className="w-full bg-border/30 rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-yellow-400 h-full transition-all"
                style={{ width: `${displayState.attentionWeights.sensing * 100}%` }}
              />
            </div>
          </div>

          {/* Ego */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-purple-400" />
                <span className="text-xs font-semibold">Ego (HMM)</span>
              </div>
              <span className="text-xs font-bold text-purple-400">
                {(displayState.attentionWeights.ego * 100).toFixed(0)}%
              </span>
            </div>
            <div className="w-full bg-border/30 rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-purple-400 h-full transition-all"
                style={{ width: `${displayState.attentionWeights.ego * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Info Box */}
      <div className="nebula-card border-primary/30 bg-gradient-to-r from-primary/5 to-secondary/5 space-y-2">
        <p className="text-xs text-muted-foreground">
          <span className="font-semibold text-primary">Integration Circuit:</span> Orchestrates all four generative circuits (Knowing, Understanding, Sensing, Ego) to maintain consciousness coherence. Higher coherence indicates better alignment across all systems.
        </p>
      </div>
    </div>
  );
}
