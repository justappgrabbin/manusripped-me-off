import { useState } from 'react';
import { X, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Gate {
  number: number;
  name: string;
  circuit: string;
  line: number;
  color: string;
  tone: number;
  base: string;
  degree: number;
  minute: number;
  second: number;
  axis: string;
  zodiacHouse: string;
}

interface GateNodeVisualizerProps {
  onClose: () => void;
}

export default function GateNodeVisualizer({ onClose }: GateNodeVisualizerProps) {
  const [selectedGate, setSelectedGate] = useState<number | null>(null);
  const [expandedDimension, setExpandedDimension] = useState<string | null>(null);

  // Sample gates data (in production, this would come from the database)
  const gates: Gate[] = [
    {
      number: 10,
      name: 'Treading',
      circuit: 'Integration',
      line: 1,
      color: 'Red',
      tone: 1,
      base: 'Qian',
      degree: 10,
      minute: 1,
      second: 1,
      axis: 'Horizontal',
      zodiacHouse: 'House I',
    },
    {
      number: 20,
      name: 'Contemplation',
      circuit: 'Integration',
      line: 2,
      color: 'Black',
      tone: 2,
      base: 'Kun',
      degree: 20,
      minute: 2,
      second: 2,
      axis: 'Vertical',
      zodiacHouse: 'House II',
    },
    {
      number: 34,
      name: 'Power of the Great',
      circuit: 'Integration',
      line: 3,
      color: 'Red',
      tone: 3,
      base: 'Zhen',
      degree: 34,
      minute: 3,
      second: 3,
      axis: 'Diagonal',
      zodiacHouse: 'House III',
    },
    {
      number: 57,
      name: 'Penetrating',
      circuit: 'Integration',
      line: 4,
      color: 'Black',
      tone: 4,
      base: 'Xun',
      degree: 57,
      minute: 4,
      second: 4,
      axis: 'Spiral',
      zodiacHouse: 'House IV',
    },
  ];

  const circuits = ['Knowing', 'Understanding', 'Sensing', 'Ego', 'Integration'];
  const dimensions = [
    { key: 'line', label: 'Line', description: 'Binary state (Yin/Yang)' },
    { key: 'color', label: 'Color', description: 'Activation function' },
    { key: 'tone', label: 'Tone', description: 'Layer depth (1-6)' },
    { key: 'base', label: 'Base', description: 'Architecture type (Trigram)' },
    { key: 'degree', label: 'Degree', description: 'Coarse precision' },
    { key: 'minute', label: 'Minute', description: 'Fine precision' },
    { key: 'second', label: 'Second', description: 'Ultra-fine precision' },
    { key: 'axis', label: 'Axis', description: 'Spatial positioning' },
    { key: 'zodiacHouse', label: 'Zodiac/House', description: 'Temporal positioning' },
  ];

  const selectedGateData = selectedGate ? gates.find(g => g.number === selectedGate) : null;

  return (
    <div className="phone-container bg-gradient-cosmic">
      {/* Header */}
      <div className="safe-area-top px-4 py-4 flex justify-between items-center border-b border-border/30">
        <h2 className="text-xl font-bold glow-text">Gate/Node Explorer</h2>
        <Button
          onClick={onClose}
          variant="ghost"
          size="sm"
          className="text-muted-foreground hover:text-primary"
        >
          <X className="w-5 h-5" />
        </Button>
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
        {/* Circuit overview */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
            Integration Circuit (Cross-System Edges)
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {gates.map((gate) => (
              <button
                key={gate.number}
                onClick={() => setSelectedGate(gate.number)}
                className={`nebula-card p-3 text-center cursor-pointer transition-all ${
                  selectedGate === gate.number
                    ? 'border-primary/50 bg-primary/10'
                    : 'hover:border-primary/30'
                }`}
              >
                <div className="text-2xl font-bold text-primary mb-1">◆</div>
                <div className="text-xs font-semibold">{gate.name}</div>
                <div className="text-xs text-muted-foreground">Gate {gate.number}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Selected gate details */}
        {selectedGateData && (
          <div className="nebula-card border-primary/30 bg-gradient-to-r from-primary/5 to-secondary/5 space-y-4">
            <div className="space-y-2">
              <h4 className="font-semibold text-lg glow-text">{selectedGateData.name}</h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-muted-foreground">Gate:</span>
                  <span className="text-primary font-semibold ml-2">{selectedGateData.number}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Circuit:</span>
                  <span className="text-primary font-semibold ml-2">{selectedGateData.circuit}</span>
                </div>
              </div>
            </div>

            {/* 9-dimensional attributes */}
            <div className="space-y-2 border-t border-border/30 pt-4">
              <h5 className="text-xs font-semibold text-muted-foreground uppercase">9-Dimensional Signature</h5>
              <div className="space-y-2">
                {dimensions.map((dim) => (
                  <div key={dim.key}>
                    <button
                      onClick={() => setExpandedDimension(expandedDimension === dim.key ? null : dim.key)}
                      className="w-full flex items-center justify-between p-2 rounded hover:bg-primary/10 transition-colors text-left"
                    >
                      <div className="flex-1">
                        <div className="text-xs font-semibold text-foreground">{dim.label}</div>
                        <div className="text-xs text-muted-foreground">{dim.description}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-primary font-bold">
                          {(selectedGateData as any)[dim.key]}
                        </span>
                        {expandedDimension === dim.key ? (
                          <ChevronUp className="w-4 h-4 text-primary" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-muted-foreground" />
                        )}
                      </div>
                    </button>

                    {/* Expanded details */}
                    {expandedDimension === dim.key && (
                      <div className="px-2 py-2 bg-primary/5 rounded text-xs text-muted-foreground space-y-1">
                        <p>
                          <span className="font-semibold">Neural Mapping:</span> {getNeuralMapping(dim.key)}
                        </p>
                        <p>
                          <span className="font-semibold">Computational Role:</span> {getComputationalRole(dim.key)}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Circuit descriptions */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
            Five Circuits
          </h3>
          <div className="space-y-2">
            {circuits.map((circuit) => (
              <div key={circuit} className="nebula-card p-3 text-xs">
                <div className="font-semibold text-foreground">{circuit}</div>
                <div className="text-muted-foreground mt-1">{getCircuitDescription(circuit)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom info */}
      <div className="safe-area-bottom px-4 py-4 border-t border-border/30 text-center text-xs text-muted-foreground">
        <p>Tap a gate to explore its 9-dimensional signature</p>
      </div>
    </div>
  );
}

function getNeuralMapping(dimension: string): string {
  const mappings: Record<string, string> = {
    line: 'Weight initialization & binary gating',
    color: 'Activation function type (ReLU, Sigmoid, Tanh)',
    tone: 'Network depth and layer hierarchy',
    base: 'Architecture family (DFF, LSM, MC, HMM)',
    degree: 'Circuit assignment (coarse positioning)',
    minute: 'Channel assignment (fine positioning)',
    second: 'Attention head precision',
    axis: 'Spatial positional encoding (x, y, z)',
    zodiacHouse: 'Temporal positional encoding & phase',
  };
  return mappings[dimension] || 'Unknown mapping';
}

function getComputationalRole(dimension: string): string {
  const roles: Record<string, string> = {
    line: 'Determines activation threshold and signal propagation',
    color: 'Determines non-linearity and output range',
    tone: 'Determines abstraction level and receptive field',
    base: 'Determines computational paradigm and information flow',
    degree: 'Determines which circuit processes this gate',
    minute: 'Determines which channel within the circuit',
    second: 'Determines attention weights and cross-head communication',
    axis: 'Determines position in latent space and distance metrics',
    zodiacHouse: 'Determines temporal dynamics and cyclical patterns',
  };
  return roles[dimension] || 'Unknown role';
}

function getCircuitDescription(circuit: string): string {
  const descriptions: Record<string, string> = {
    'Knowing': 'Pressure to know (DFF) — Knowledge extraction & pattern recognition',
    'Understanding': 'Understanding pattern (LSM) — Sequential learning & memory',
    'Sensing': 'Awareness of now (MC) — Immediate perception & state awareness',
    'Ego': 'Material resources (HMM) — Hidden state modeling & resource allocation',
    'Integration': 'Cross-system edges (Meta-Controller) — Consciousness integration',
  };
  return descriptions[circuit] || 'Unknown circuit';
}
