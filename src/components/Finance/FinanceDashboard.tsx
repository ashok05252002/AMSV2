import React from 'react';
import { FinanceSubTab, DepreciationSchedule } from '../../types';
import KPICard from '../Dashboard/KPICard';
import { BarChart3, Plus, TrendingDown, DollarSign, PieChart, ShieldCheck } from 'lucide-react';

interface FinanceDashboardProps {
  schedules: DepreciationSchedule[];
  activeTab: FinanceSubTab;
  onTabChange: (tab: FinanceSubTab) => void;
  onAdd: () => void;
}

const FinanceDashboard: React.FC<FinanceDashboardProps> = ({ 
  schedules, 
  activeTab, 
  onTabChange, 
  onAdd 
}) => {
  const tabs: FinanceSubTab[] = [
    'Asset Capitalization', 'Depreciation Engine', 'Asset Revaluation', 'Asset Write-Off'
  ];

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="h-12 bg-white dark:bg-enterprise-dark border-b border-[#E5E7EB] dark:border-enterprise-border flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-4">
          <h1 className="text-sm font-bold uppercase tracking-widest text-[#111827] dark:text-white">Finance</h1>
          <div className="h-4 w-px bg-gray-300 dark:bg-enterprise-border"></div>
          <div className="flex gap-1 overflow-x-auto no-scrollbar max-w-2xl">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => onTabChange(tab)}
                className={`px-3 py-1 text-[10px] font-bold uppercase tracking-tighter transition-colors whitespace-nowrap ${
                  activeTab === tab ? 'bg-[#1E3A8A] text-white' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={onAdd} className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1E3A8A] text-white text-[10px] font-bold uppercase tracking-wider hover:bg-blue-900">
            <Plus size={14} /> Process Batch
          </button>
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 shrink-0">
        <KPICard label="Total Book Value" value="4.8M" trend={2.1} icon={DollarSign} accent="text-blue-500" />
        <KPICard label="Monthly Depr." value="124K" trend={0.5} icon={TrendingDown} accent="text-red-500" />
        <KPICard label="Capitalized" value="18" trend={10.0} icon={ShieldCheck} accent="text-green-500" />
        <KPICard label="Forecasting" value="+4.2%" trend={0.0} icon={PieChart} accent="text-purple-500" />
      </div>

      <div className="px-6 pb-6 flex-1 flex flex-col min-h-0">
        <div className="bg-white dark:bg-enterprise-dark border border-[#E5E7EB] dark:border-enterprise-border overflow-hidden flex-1 flex flex-col">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 dark:bg-enterprise-darker border-b border-[#E5E7EB] dark:border-enterprise-border">
                  <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Asset Code</th>
                  <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Asset Name</th>
                  <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">Book Value</th>
                  <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">Accum. Depr.</th>
                  <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">Monthly</th>
                  <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Method</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] dark:divide-enterprise-border">
                {schedules.map((s) => (
                  <tr key={s.id} className="hover:bg-gray-50 dark:hover:bg-enterprise-darker transition-colors">
                    <td className="px-4 py-2 text-[11px] font-mono font-bold text-blue-800 dark:text-blue-400">{s.assetCode}</td>
                    <td className="px-4 py-2 text-[11px] font-semibold text-gray-900 dark:text-gray-200">{s.assetName}</td>
                    <td className="px-4 py-2 text-[11px] font-bold text-gray-900 dark:text-gray-200 text-right">{s.bookValue.toLocaleString()}</td>
                    <td className="px-4 py-2 text-[11px] text-red-600 font-bold text-right">{s.accumulatedDepreciation.toLocaleString()}</td>
                    <td className="px-4 py-2 text-[11px] text-gray-600 dark:text-gray-400 text-right">{s.monthlyDepreciation.toLocaleString()}</td>
                    <td className="px-4 py-2 text-[10px] font-bold uppercase text-gray-500">{s.method}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinanceDashboard;
