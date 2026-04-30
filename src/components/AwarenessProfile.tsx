import { useState } from 'react';
import { X, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { trpc } from '@/lib/trpc';

interface AwarenessProfileProps {
  onClose: () => void;
  onComplete?: () => void;
}

export default function AwarenessProfile({ onClose, onComplete }: AwarenessProfileProps) {
  const [step, setStep] = useState<'intro' | 'mind' | 'body' | 'heart' | 'review'>('intro');
  const [profile, setProfile] = useState({
    mindSign: '',
    bodySign: '',
    heartSign: '',
  });

  const updateMutation = trpc.awareness.updateProfile.useMutation();

  const zodiacSigns = [
    'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
    'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
  ];

  const handleNext = () => {
    if (step === 'intro') setStep('mind');
    else if (step === 'mind') setStep('body');
    else if (step === 'body') setStep('heart');
    else if (step === 'heart') setStep('review');
  };

  const handleBack = () => {
    if (step === 'mind') setStep('intro');
    else if (step === 'body') setStep('mind');
    else if (step === 'heart') setStep('body');
    else if (step === 'review') setStep('heart');
  };

  const handleComplete = async () => {
    try {
      await updateMutation.mutateAsync(profile);
      onComplete?.();
      onClose();
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  return (
    <div className="phone-container bg-gradient-cosmic">
      {/* Header */}
      <div className="safe-area-top px-4 py-4 flex justify-between items-center border-b border-border/30">
        <h2 className="text-xl font-bold glow-text">Awareness Profile</h2>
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
      <div className="flex-1 overflow-y-auto px-4 py-6">
        {/* Intro step */}
        {step === 'intro' && (
          <div className="space-y-6">
            <div className="text-center space-y-4">
              <h3 className="text-2xl font-bold glow-text">Three-Form Awareness</h3>
              <p className="text-muted-foreground">
                Discover your consciousness signature through three astrological perspectives
              </p>
            </div>

            <div className="space-y-3">
              <div className="nebula-card p-4 space-y-2">
                <h4 className="font-semibold text-primary">Mind (Sidereal)</h4>
                <p className="text-sm text-muted-foreground">
                  Your cognitive nature and how you process information. Based on sidereal zodiac (actual star positions).
                </p>
              </div>

              <div className="nebula-card p-4 space-y-2">
                <h4 className="font-semibold text-primary">Body (Tropical)</h4>
                <p className="text-sm text-muted-foreground">
                  Your physical nature and embodied experience. Based on tropical zodiac (seasonal positions).
                </p>
              </div>

              <div className="nebula-card p-4 space-y-2">
                <h4 className="font-semibold text-primary">Heart (Draconic)</h4>
                <p className="text-sm text-muted-foreground">
                  Your emotional nature and soul's desire. Based on draconic zodiac (lunar nodes).
                </p>
              </div>
            </div>

            <div className="nebula-card border-primary/30 bg-gradient-to-r from-primary/5 to-secondary/5 space-y-2">
              <p className="text-xs text-muted-foreground">
                <span className="font-semibold text-primary">Why this matters:</span> Your three-form awareness signature determines which apps and widgets are generated for you, how the system resonates with other users, and your P2P tier assignment.
              </p>
            </div>
          </div>
        )}

        {/* Mind step */}
        {step === 'mind' && (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h3 className="text-xl font-bold glow-text">Mind (Sidereal)</h3>
              <p className="text-sm text-muted-foreground">How you think and process information</p>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {zodiacSigns.map((sign) => (
                <button
                  key={sign}
                  onClick={() => setProfile({ ...profile, mindSign: sign })}
                  className={`nebula-card py-3 text-sm font-semibold transition-all ${
                    profile.mindSign === sign
                      ? 'border-primary/50 bg-primary/10 text-primary'
                      : 'hover:border-primary/30'
                  }`}
                >
                  {sign}
                </button>
              ))}
            </div>

            {profile.mindSign && (
              <div className="nebula-card border-primary/30 bg-gradient-to-r from-primary/5 to-secondary/5 p-4">
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-primary">{profile.mindSign}</span> minds are known for their analytical approach and pattern recognition abilities.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Body step */}
        {step === 'body' && (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h3 className="text-xl font-bold glow-text">Body (Tropical)</h3>
              <p className="text-sm text-muted-foreground">Your physical nature and embodied presence</p>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {zodiacSigns.map((sign) => (
                <button
                  key={sign}
                  onClick={() => setProfile({ ...profile, bodySign: sign })}
                  className={`nebula-card py-3 text-sm font-semibold transition-all ${
                    profile.bodySign === sign
                      ? 'border-primary/50 bg-primary/10 text-primary'
                      : 'hover:border-primary/30'
                  }`}
                >
                  {sign}
                </button>
              ))}
            </div>

            {profile.bodySign && (
              <div className="nebula-card border-primary/30 bg-gradient-to-r from-primary/5 to-secondary/5 p-4">
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-primary">{profile.bodySign}</span> bodies express themselves through movement and sensory experience.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Heart step */}
        {step === 'heart' && (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h3 className="text-xl font-bold glow-text">Heart (Draconic)</h3>
              <p className="text-sm text-muted-foreground">Your emotional nature and soul's desire</p>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {zodiacSigns.map((sign) => (
                <button
                  key={sign}
                  onClick={() => setProfile({ ...profile, heartSign: sign })}
                  className={`nebula-card py-3 text-sm font-semibold transition-all ${
                    profile.heartSign === sign
                      ? 'border-primary/50 bg-primary/10 text-primary'
                      : 'hover:border-primary/30'
                  }`}
                >
                  {sign}
                </button>
              ))}
            </div>

            {profile.heartSign && (
              <div className="nebula-card border-primary/30 bg-gradient-to-r from-primary/5 to-secondary/5 p-4">
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-primary">{profile.heartSign}</span> hearts seek connection and meaning in their emotional journey.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Review step */}
        {step === 'review' && (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h3 className="text-xl font-bold glow-text">Your Awareness Signature</h3>
              <p className="text-sm text-muted-foreground">Review your three-form profile</p>
            </div>

            <div className="space-y-3">
              <div className="nebula-card p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-muted-foreground">Mind (Sidereal)</span>
                  <span className="text-lg font-bold text-primary">{profile.mindSign}</span>
                </div>
              </div>

              <div className="nebula-card p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-muted-foreground">Body (Tropical)</span>
                  <span className="text-lg font-bold text-primary">{profile.bodySign}</span>
                </div>
              </div>

              <div className="nebula-card p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-muted-foreground">Heart (Draconic)</span>
                  <span className="text-lg font-bold text-primary">{profile.heartSign}</span>
                </div>
              </div>
            </div>

            <div className="nebula-card border-primary/30 bg-gradient-to-r from-primary/5 to-secondary/5 space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-foreground">Profile Complete</p>
                  <p className="text-xs text-muted-foreground">
                    Your awareness signature is now active. The system will generate personalized apps and widgets, and match you with resonant users.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom navigation */}
      <div className="safe-area-bottom px-4 py-4 border-t border-border/30 flex gap-3">
        {step !== 'intro' && (
          <Button
            onClick={handleBack}
            variant="outline"
            className="flex-1 nebula-card"
          >
            Back
          </Button>
        )}
        {step !== 'review' && (
          <Button
            onClick={handleNext}
            disabled={
              (step === 'mind' && !profile.mindSign) ||
              (step === 'body' && !profile.bodySign) ||
              (step === 'heart' && !profile.heartSign)
            }
            className="flex-1 btn-luminous disabled:opacity-50"
          >
            Next
          </Button>
        )}
        {step === 'review' && (
          <Button
            onClick={handleComplete}
            disabled={updateMutation.isPending}
            className="flex-1 btn-luminous disabled:opacity-50"
          >
            {updateMutation.isPending ? 'Saving...' : 'Complete'}
          </Button>
        )}
      </div>
    </div>
  );
}
