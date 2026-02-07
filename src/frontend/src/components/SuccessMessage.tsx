import { useEffect, useState } from 'react';

interface CelebrationHeart {
  id: number;
  left: number;
  top: number;
  animationDuration: number;
  animationDelay: number;
  size: number;
  rotation: number;
}

export default function SuccessMessage() {
  const [celebrationHearts, setCelebrationHearts] = useState<CelebrationHeart[]>([]);

  useEffect(() => {
    // Generate celebration hearts
    const hearts: CelebrationHeart[] = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      animationDuration: 2 + Math.random() * 3,
      animationDelay: Math.random() * 0.5,
      size: 30 + Math.random() * 40,
      rotation: Math.random() * 360
    }));
    setCelebrationHearts(hearts);
  }, []);

  return (
    <div className="relative">
      {/* Celebration hearts */}
      <div className="absolute inset-0 pointer-events-none">
        {celebrationHearts.map((heart) => (
          <div
            key={heart.id}
            className="absolute animate-celebration-heart"
            style={{
              left: `${heart.left}%`,
              top: `${heart.top}%`,
              animationDuration: `${heart.animationDuration}s`,
              animationDelay: `${heart.animationDelay}s`,
              width: `${heart.size}px`,
              height: `${heart.size}px`,
              transform: `rotate(${heart.rotation}deg)`
            }}
          >
            <img
              src="/assets/generated/heart-purple-transparent.dim_64x64.png"
              alt=""
              className="w-full h-full object-contain"
            />
          </div>
        ))}
      </div>

      {/* Success message */}
      <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 text-center relative z-10 animate-scale-in">
        <div className="text-8xl mb-6 animate-bounce-slow">💜</div>
        <h2 className="text-4xl md:text-6xl font-bold text-valentine-deep mb-4">
          Yay! 🎉
        </h2>
        <p className="text-2xl md:text-3xl text-valentine-purple font-semibold">
          I knew you'd say yes!
        </p>
        <p className="text-xl md:text-2xl text-valentine-purple/80 mt-4">
          Happy Valentine's Day! 💕
        </p>
        
        {/* Cute cat image */}
        <div className="mt-8 flex justify-center">
          <img
            src="/assets/generated/cute-cat.dim_768x768.png"
            alt="Cute cat"
            className="w-64 h-64 object-contain rounded-2xl animate-scale-in"
          />
        </div>
      </div>
    </div>
  );
}
