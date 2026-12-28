import React from 'react';
import { Card } from './Card';

interface StatisticCardProps {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  trend?: string;
  description?: string;
}

export const StatisticCard: React.FC<StatisticCardProps> = ({
  title,
  value,
  icon,
  trend,
  description
}) => {
  return (
    <Card variant="glass" className="p-6 space-y-3">
      <div className="flex items-center justify-between text-gray-400">
        <span className="text-xs font-semibold uppercase tracking-wider">{title}</span>
        {icon && <div className="p-2 rounded-xl bg-[#1a1f2c] text-blue-400">{icon}</div>}
      </div>
      <div className="flex items-baseline gap-2">
        <h3 className="text-3xl font-extrabold text-white">{value}</h3>
        {trend && <span className="text-xs font-medium text-emerald-400">{trend}</span>}
      </div>
      {description && <p className="text-xs text-gray-400">{description}</p>}
    </Card>
  );
};
