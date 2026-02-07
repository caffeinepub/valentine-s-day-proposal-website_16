import { useEffect, useRef, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  life: number;
  maxLife: number;
  trailX: number;
  trailY: number;
}

interface Firework {
  id: number;
  x: number;
  y: number;
  targetY: number;
  vy: number;
  color: string;
  exploded: boolean;
}

const colors = [
  '#ff0066', // Pink-red
  '#ff66cc', // Light pink
  '#9933ff', // Purple
  '#ff3399', // Hot pink
  '#cc00ff', // Violet
  '#ff0099', // Magenta
];

export default function Fireworks() {
  const [fireworks, setFireworks] = useState<Firework[]>([]);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [dimensions, setDimensions] = useState({ width: window.innerWidth, height: window.innerHeight });
  
  const nextIdRef = useRef(0);
  const lastLaunchRef = useRef(0);
  const startTimeRef = useRef(Date.now());
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const handleResize = () => {
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const launchInterval = 400; // ms between launches
    let lastFrameTime = Date.now();
    let currentFireworks: Firework[] = [];
    let currentParticles: Particle[] = [];

    const animate = () => {
      const now = Date.now();
      const elapsed = now - startTimeRef.current;
      const deltaTime = now - lastFrameTime;
      lastFrameTime = now;

      // Stop after 5 seconds
      if (elapsed > 5000) {
        setFireworks([]);
        setParticles([]);
        return;
      }

      // Launch new fireworks
      if (now - lastLaunchRef.current > launchInterval) {
        const newFirework: Firework = {
          id: nextIdRef.current++,
          x: Math.random() * dimensions.width,
          y: dimensions.height,
          targetY: 100 + Math.random() * 200,
          vy: -8 - Math.random() * 4,
          color: colors[Math.floor(Math.random() * colors.length)],
          exploded: false,
        };
        currentFireworks.push(newFirework);
        lastLaunchRef.current = now;
      }

      // Update fireworks
      const updatedFireworks: Firework[] = [];
      for (const fw of currentFireworks) {
        if (fw.exploded) continue;

        const newY = fw.y + fw.vy;
        const newVy = fw.vy + 0.3; // Gravity

        // Check if reached target height
        if (newY <= fw.targetY) {
          // Create explosion particles
          const particleCount = 50 + Math.floor(Math.random() * 30);
          
          for (let i = 0; i < particleCount; i++) {
            const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.3;
            const speed = 3 + Math.random() * 5;
            const particle: Particle = {
              id: nextIdRef.current++,
              x: fw.x,
              y: newY,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed,
              color: fw.color,
              size: 3 + Math.random() * 4,
              life: 0,
              maxLife: 80 + Math.random() * 40,
              trailX: fw.x,
              trailY: newY,
            };
            currentParticles.push(particle);
          }
        } else {
          updatedFireworks.push({ ...fw, y: newY, vy: newVy });
        }
      }
      currentFireworks = updatedFireworks;

      // Update particles
      const updatedParticles: Particle[] = [];
      for (const p of currentParticles) {
        const newLife = p.life + 1;
        if (newLife > p.maxLife) continue;

        const trailX = p.x;
        const trailY = p.y;

        updatedParticles.push({
          ...p,
          trailX,
          trailY,
          x: p.x + p.vx,
          y: p.y + p.vy,
          vy: p.vy + 0.15, // Gravity
          life: newLife,
        });
      }
      currentParticles = updatedParticles;

      // Trigger React re-render with updated state
      setFireworks([...currentFireworks]);
      setParticles([...currentParticles]);

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [dimensions.width, dimensions.height]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <svg 
        className="w-full h-full" 
        viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Glow filter for particles */}
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          
          {/* Strong glow filter for core */}
          <filter id="strongGlow">
            <feGaussianBlur stdDeviation="5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Render firework rockets */}
        {fireworks.map((fw) => (
          <g key={fw.id}>
            <circle
              cx={fw.x}
              cy={fw.y}
              r="4"
              fill={fw.color}
              opacity="0.9"
              filter="url(#glow)"
            />
          </g>
        ))}
        
        {/* Render explosion particles with trails */}
        {particles.map((p) => {
          const opacity = Math.max(0, 1 - p.life / p.maxLife);
          const trailOpacity = opacity * 0.4;
          
          return (
            <g key={p.id}>
              {/* Trail line */}
              <line
                x1={p.trailX}
                y1={p.trailY}
                x2={p.x}
                y2={p.y}
                stroke={p.color}
                strokeWidth={p.size * 0.8}
                strokeLinecap="round"
                opacity={trailOpacity}
                filter="url(#glow)"
              />
              
              {/* Main particle with strong glow */}
              <circle
                cx={p.x}
                cy={p.y}
                r={p.size}
                fill={p.color}
                opacity={opacity}
                filter="url(#strongGlow)"
              />
              
              {/* Bright core */}
              <circle
                cx={p.x}
                cy={p.y}
                r={p.size * 0.5}
                fill="white"
                opacity={opacity * 0.8}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
