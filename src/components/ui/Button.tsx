import React from 'react';
import { soundEngine } from '../../services/soundEngine';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost' | 'accent';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  disableSound?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  className = '',
  disabled,
  disableSound = false,
  onClick,
  onMouseEnter,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-bold tracking-wide transition-all duration-150 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-400/50 disabled:opacity-50 disabled:pointer-events-none cursor-pointer select-none active:translate-y-[2px]';

  const variants = {
    primary: 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-[0_6px_0_#0e7490,0_12px_20px_rgba(6,182,212,0.35)] hover:shadow-[0_7px_0_#0e7490,0_14px_25px_rgba(6,182,212,0.45)] active:shadow-[0_2px_0_#0e7490]',
    secondary: 'bg-slate-800 text-slate-100 hover:bg-slate-700 border border-slate-700 shadow-[0_4px_0_#0f172a] active:shadow-[0_1px_0_#0f172a]',
    outline: 'border border-cyan-500/30 bg-cyan-950/20 text-cyan-300 hover:bg-cyan-500/10 hover:border-cyan-400 shadow-[0_3px_0_rgba(14,116,144,0.3)] active:shadow-none',
    danger: 'bg-red-600 text-white hover:bg-red-500 shadow-[0_5px_0_#991b1b,0_10px_20px_rgba(239,68,68,0.3)] active:shadow-[0_1px_0_#991b1b]',
    ghost: 'bg-transparent text-slate-300 hover:bg-white/5 hover:text-white',
    accent: 'bg-gradient-to-r from-indigo-500 via-sky-500 to-cyan-400 text-slate-950 font-extrabold shadow-[0_6px_0_#3730a3,0_12px_25px_rgba(99,102,241,0.35)] active:shadow-[0_2px_0_#3730a3]'
  };

  const sizes = {
    sm: 'px-3.5 py-1.5 text-xs gap-1.5',
    md: 'px-4.5 py-2.5 text-sm gap-2',
    lg: 'px-6 py-3.5 text-base gap-2.5'
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!disableSound) {
      soundEngine.playButtonClick();
    }
    onClick?.(e);
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!disableSound && !disabled) {
      soundEngine.playHoverTick();
    }
    onMouseEnter?.(e);
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || isLoading}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      {...props}
    >
      {isLoading ? (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      ) : leftIcon ? (
        <span className="shrink-0">{leftIcon}</span>
      ) : null}
      <span>{children}</span>
      {!isLoading && rightIcon && <span className="shrink-0">{rightIcon}</span>}
    </button>
  );
};
