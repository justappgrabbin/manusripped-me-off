import { useState } from 'react';
import { Lock, Unlock } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface LockScreenProps {
  onUnlock: () => void;
}

export default function LockScreen({ onUnlock }: LockScreenProps) {
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [pin, setPin] = useState('');
  const [showPinInput, setShowPinInput] = useState(false);

  const handleUnlock = () => {
    setIsUnlocking(true);
    setTimeout(() => {
      if (showPinInput && pin.length >= 4) {
        onUnlock();
      } else if (!showPinInput) {
        setShowPinInput(true);
        setIsUnlocking(false);
      }
    }, 600);
  };

  const handlePinInput = (digit: string) => {
    if (pin.length < 6) {
      setPin(pin + digit);
    }
  };

  const handleBackspace = () => {
    setPin(pin.slice(0, -1));
  };

  return (
    <div className="phone-container flex flex-col items-center justify-center bg-gradient-cosmic">
      {/* Starfield background is in index.css */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center gap-8 px-4">
        {/* Cosmic lock icon with glow */}
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/20 to-secondary/20 blur-3xl animate-pulse-glow" />
          <div className="relative bg-gradient-to-br from-secondary/30 to-primary/20 rounded-full p-8 border border-primary/30">
            {isUnlocking ? (
              <Unlock className="w-16 h-16 text-primary animate-spin" />
            ) : (
              <Lock className="w-16 h-16 text-primary" />
            )}
          </div>
        </div>

        {/* Time display */}
        <div className="text-center">
          <div className="text-5xl font-bold glow-text">
            {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
          </div>
          <div className="text-sm text-muted-foreground mt-2">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
          </div>
        </div>

        {/* Status text */}
        <div className="text-center text-sm text-muted-foreground">
          <p>Living OS</p>
          <p className="text-xs mt-1">Consciousness Aware Operating System</p>
        </div>

        {/* PIN input or unlock button */}
        {showPinInput ? (
          <div className="w-full max-w-xs space-y-4">
            {/* PIN dots */}
            <div className="flex justify-center gap-3">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className={`w-4 h-4 rounded-full border-2 transition-all ${
                    i < pin.length
                      ? 'bg-primary border-primary'
                      : 'border-muted-foreground/50'
                  }`}
                />
              ))}
            </div>

            {/* PIN keypad */}
            <div className="grid grid-cols-3 gap-3">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((digit) => (
                <button
                  key={digit}
                  onClick={() => handlePinInput(digit.toString())}
                  className="nebula-card py-4 text-lg font-bold hover:bg-primary/20 transition-colors"
                >
                  {digit}
                </button>
              ))}
              <button
                onClick={() => handlePinInput('0')}
                className="col-span-2 nebula-card py-4 text-lg font-bold hover:bg-primary/20 transition-colors"
              >
                0
              </button>
              <button
                onClick={handleBackspace}
                className="nebula-card py-4 text-lg font-bold hover:bg-destructive/20 transition-colors"
              >
                ←
              </button>
            </div>

            {/* Unlock button */}
            <Button
              onClick={handleUnlock}
              disabled={pin.length < 4}
              className="w-full btn-luminous disabled:opacity-50"
            >
              {isUnlocking ? 'Unlocking...' : 'Unlock'}
            </Button>
          </div>
        ) : (
          <Button
            onClick={handleUnlock}
            className="btn-luminous px-8 py-6 text-lg"
          >
            Tap to Unlock
          </Button>
        )}

        {/* Bottom hint */}
        <div className="absolute bottom-8 text-xs text-muted-foreground/50 text-center">
          Swipe up or tap to unlock
        </div>
      </div>
    </div>
  );
}
