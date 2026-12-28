import React from 'react';

interface ReliabilityIndicatorProps {
  score: number; // 0 to 100
}

export const ReliabilityIndicator: React.FC<ReliabilityIndicatorProps> = ({ score }) => {
  const getColor = () => {
    if (score >= 85) return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
    if (score >= 60) return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
    return 'text-red-400 bg-red-500/10 border-red-500/20';
  };

  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold ${getColor()}`}>
      <span>Ishonch Reytingi:</span>
      <span className="text-sm font-extrabold">{score}%</span>
    </div>
  );
};
