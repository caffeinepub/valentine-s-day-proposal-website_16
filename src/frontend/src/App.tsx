import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import FloatingHearts from '@/components/FloatingHearts';
import SuccessMessage from '@/components/SuccessMessage';
import Fireworks from '@/components/Fireworks';

function App() {
  const [showSuccess, setShowSuccess] = useState(false);
  const [showFireworks, setShowFireworks] = useState(false);
  const [noButtonText, setNoButtonText] = useState('No');
  const [noClickCount, setNoClickCount] = useState(0);
  const fireworksTimeoutRef = useRef<number | null>(null);

  const funnyRejectionTexts = [
    'Are you sure?',
    'Really?',
    'Think again!',
    'Last chance!',
    'You might regret this...',
    'Pretty please?',
    'With a cherry on top?',
    'Come on...',
    'Just say yes!',
    'You know you want to...'
  ];

  const handleYesClick = () => {
    setShowSuccess(true);
    setShowFireworks(true);
    
    // Play cute bubbly success sound
    const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-bubbly-achievement-alert-2776.mp3');
    audio.play().catch(() => {
      // Silently fail if audio doesn't play
    });

    // Clear any existing timeout
    if (fireworksTimeoutRef.current !== null) {
      clearTimeout(fireworksTimeoutRef.current);
    }

    // Stop fireworks after 5 seconds
    fireworksTimeoutRef.current = window.setTimeout(() => {
      setShowFireworks(false);
      fireworksTimeoutRef.current = null;
    }, 5000);
  };

  const handleNoClick = () => {
    const nextIndex = noClickCount % funnyRejectionTexts.length;
    setNoButtonText(funnyRejectionTexts[nextIndex]);
    setNoClickCount(noClickCount + 1);
  };

  useEffect(() => {
    // Reset no button text after cycling through all texts
    if (noClickCount > 0 && noClickCount % funnyRejectionTexts.length === 0) {
      setNoButtonText('No');
    }
  }, [noClickCount, funnyRejectionTexts.length]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (fireworksTimeoutRef.current !== null) {
        clearTimeout(fireworksTimeoutRef.current);
      }
    };
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center">
      {/* Fireworks background layer - behind everything */}
      {showFireworks && <Fireworks />}

      {/* Floating hearts background */}
      <FloatingHearts />

      {/* Main content */}
      <main className="relative z-10 w-full max-w-2xl px-4">
        {!showSuccess ? (
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 text-center transform hover:scale-105 transition-transform duration-300">
            <h1 className="text-4xl md:text-6xl font-bold text-valentine-red mb-8 animate-fade-in">
              Maham, will you be my Valentine? 💜
            </h1>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
              <Button
                onClick={handleYesClick}
                size="lg"
                className="bg-valentine-purple hover:bg-valentine-deep text-valentine-red hover:text-valentine-red focus:text-valentine-red font-bold text-xl px-12 py-6 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-200"
              >
                Yes! 💕
              </Button>
              
              <Button
                onClick={handleNoClick}
                variant="outline"
                size="lg"
                className="border-2 border-valentine-purple text-valentine-red hover:text-valentine-red focus:text-valentine-red hover:bg-valentine-pink/20 font-bold text-xl px-12 py-6 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-200"
              >
                {noButtonText}
              </Button>
            </div>
          </div>
        ) : (
          <SuccessMessage />
        )}
      </main>

      {/* Footer */}
      <footer className="absolute bottom-4 left-0 right-0 text-center z-10">
        <p className="text-white/80 text-sm">
          © 2026. Built with 💜 using{' '}
          <a
            href="https://caffeine.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
