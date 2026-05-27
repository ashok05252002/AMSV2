import React from 'react';
import { LucideIcon } from 'lucide-react';

interface KPICardProps {
  label: string;
  value: string | number;
  trend: number;
  icon: LucideIcon;
  accent?: string;
}

const KPICard: React.FC<KPICardProps> = ({ label, value, trend, icon: Icon, accent = "text-blue-500" }) => {
  return (
    <div className="bg-white dark:bg-enterprise-dark border border-[#E5E7EB] dark:border-enterprise-border p-3 flex flex-col justify-between h-24 transition-colors">
      <div className="flex justify-between items-start">
        <span className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">{label}</span>
        <Icon size={16} className={accent} />
      </div>
      <div className="flex items-baseline justify-between mt-auto">
        <span className="text-xl font-bold text-[#111827] dark:text-white tracking-tight">{value}</span>
        <span className={`text-[10px] font-bold ${trend >= 0 ? 'text-green-600' : 'text-red-600'}`}>
          {trend >= 0 ? '+' : ''}{trend}%
        </span>
      </div>
    </div>
  );
};

export default KPICard;
