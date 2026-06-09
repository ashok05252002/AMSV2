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
    <div className="bg-white rounded-[24px] border border-gray-50 p-6 flex flex-col justify-between h-32 transition-all duration-300 hover:shadow-lg hover:shadow-gray-100/50 group">
      <div className="flex justify-between items-start">
        <div className={`p-2.5 rounded-xl bg-gray-50 ${accent} group-hover:scale-110 transition-transform`}>
          <Icon size={20} />
        </div>
        <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold ${
          trend >= 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
        }`}>
          {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
        </div>
      </div>
      <div className="flex flex-col">
        <span className="text-2xl font-black text-gray-800 tracking-tight">{value}</span>
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{label}</span>
      </div>
    </div>
  );
};

export default KPICard;
