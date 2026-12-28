import React, { useRef, useState } from 'react';
import { soundEngine } from '../../services/soundEngine';

interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  glowColor?: 'cyan' | 'blue' | 'violet' | 'emerald';
}

export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  glowColor = 'cyan',
  onMouseEnter,
  onMouseLeave,
  ...props
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transformStyle, setTransformStyle] = useState<string>('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Constrain tilt angle to subtle ±7 degrees
    const rotateX = ((y - centerY) / centerY) * -7;
    const rotateY = ((x - centerX) / centerX) * 7;

    setTransformStyle(`perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`);
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsHovered(true);
    soundEngine.playHoverTick();
    if (onMouseEnter) onMouseEnter(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsHovered(false);
    setTransformStyle('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    if (onMouseLeave) onMouseLeave(e);
  };

  const glowStyles = {
    cyan: 'hover:border-cyan-400/50 hover:shadow-[0_20px_50px_rgba(34,211,238,0.18)]',
    blue: 'hover:border-blue-400/50 hover:shadow-[0_20px_50px_rgba(96,165,250,0.18)]',
    violet: 'hover:border-indigo-400/50 hover:shadow-[0_20px_50px_rgba(129,140,248,0.18)]',
    emerald: 'hover:border-emerald-400/50 hover:shadow-[0_20px_50px_rgba(16,185,129,0.18)]'
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: transformStyle,
        transition: isHovered ? 'transform 0.08s ease-out' : 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        transformStyle: 'preserve-3d',
      }}
      className={`glass-futuristic rounded-2xl relative overflow-hidden transition-all duration-300 border border-white/10 ${glowStyles[glowColor]} ${className}`}
      {...props}
    >
      {/* Subtle top specular sheen reflection */}
      <div 
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: 'radial-gradient(600px circle at 50% 0%, rgba(255,255,255,0.08), transparent 40%)'
        }}
      />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};
