import React from 'react';
import { soundEngine } from '../../services/soundEngine';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'bordered' | 'elevated';
  hoverEffect?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  hoverEffect = false,
  className = '',
  onMouseEnter,
  ...props
}) => {
  const baseStyles = 'rounded-3xl transition-all duration-300 relative';
  
  const variants = {
    default: 'glass-futuristic',
    glass: 'glass-futuristic border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.6)]',
    bordered: 'bg-black/50 border border-cyan-500/25 shadow-lg',
    elevated: 'glass-futuristic border border-cyan-500/30 shadow-[0_25px_60px_rgba(0,0,0,0.8),0_0_25px_rgba(34,211,238,0.1)]'
  };

  const hover = hoverEffect 
    ? 'hover:border-cyan-400/50 hover:shadow-[0_25px_50px_rgba(34,211,238,0.15)] hover:-translate-y-1' 
    : '';

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    if (hoverEffect) {
      soundEngine.playHoverTick();
    }
    onMouseEnter?.(e);
  };

  return (
    <div 
      className={`${baseStyles} ${variants[variant]} ${hover} ${className}`} 
      onMouseEnter={handleMouseEnter}
      {...props}
    >
      {children}
    </div>
  );
};
