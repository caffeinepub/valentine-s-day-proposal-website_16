import { useEffect, useState } from 'react';

interface Heart {
  id: number;
  left: number;
  animationDuration: number;
  animationDelay: number;
  size: number;
}

export default function FloatingHearts() {
  const [hearts, setHearts] = useState<Heart[]>([]);

  useEffect(() => {
    // Generate more hearts with faster spawn rates for denser effect
    const generatedHearts: Heart[] = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      animationDuration: 6 + Math.random() * 6, // Reduced from 8-16s to 6-12s
      animationDelay: Math.random() * 3, // Reduced from 0-5s to 0-3s
      size: 20 + Math.random() * 30
    }));
    setHearts(generatedHearts);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute animate-float-up opacity-30"
          style={{
            left: `${heart.left}%`,
            bottom: '-50px',
            animationDuration: `${heart.animationDuration}s`,
            animationDelay: `${heart.animationDelay}s`,
            width: `${heart.size}px`,
            height: `${heart.size}px`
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
  );
}
