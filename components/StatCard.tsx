import React from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  color: 'purple' | 'pink' | 'blue';
  fullWidth?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, subtitle, color, fullWidth }) => {
  const colorStyles = {
    purple: 'bg-[#9c27b0]',
    pink: 'bg-[#e91e63]',
    blue: 'bg-[#0055ff]',
  };

  return (
    <div className={`${colorStyles[color]} rounded-xl p-6 shadow-lg text-white flex flex-col items-center justify-center text-center h-full min-h-[160px] ${fullWidth ? 'col-span-2' : ''}`}>
      <h3 className="text-xl font-bold uppercase mb-2">{title}</h3>
      {subtitle && <p className="text-sm opacity-90 mb-1">{subtitle}</p>}
      <div className="text-5xl font-black tracking-tight">{value}</div>
    </div>
  );
};

export default StatCard;
