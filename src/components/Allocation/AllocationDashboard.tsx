import React from 'react';
import { AllocationSubTab, AllocationRecord } from '../../types';
import KPICard from '../Dashboard/KPICard';
import { UserPlus, Plus, CheckCircle, Clock, ArrowLeftRight, UserCheck } from 'lucide-react';

interface AllocationDashboardProps {
  allocations: AllocationRecord[];
  activeTab: AllocationSubTab;
  onTabChange: (tab: AllocationSubTab) => void;
  onAdd: () => void;
}

const AllocationDashboard: React.FC<AllocationDashboardProps> = ({ allocations, activeTab, onTabChange, onAdd }) => {
  const tabs: AllocationSubTab[] = ['Employee Allocation', 'Department Allocation', 'Transfer Management', 'Return Management'];
  const pendingAck = allocations.filter(a => a.acknowledgment === 'Pending').length;
  const acknowledged = allocations.filter(a => a.acknowledgment === 'Acknowledged').length;

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="h-12 bg-white dark:bg-enterprise-dark border-b border-[#E5E7EB] dark:border-enterprise-border flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-4">
          <h1 className="text-sm font-bold uppercase tracking-widest text-[#111827] dark:text-white">Allocation</h1>
          <div className="h-4 w-px bg-gray-300 dark:bg-enterprise-border"></div>
          <div className="flex gap-1 overflow-x-auto no-scrollbar max-w-2xl">
            {tabs.map((tab) => (
              <button key={tab} onClick={() => onTabChange(tab)} className={`px-3 py-1 text-[10px] font-bold uppercase tracking-tighter transition-colors whitespace-nowrap ${activeTab === tab ? 'bg-[#1E3A8A] text-white' : 'text-gray-400 hover:text-gray-600'}`}>{tab}</button>
            ))}
          </div>
        </div>
        <button onClick={onAdd} className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1E3A8A] text-white text-[10px] font-bold uppercase tracking-wider hover:bg-blue-900">
          <Plus size={14} /> New Allocation
        </button>
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 shrink-0">
        <KPICard label="Total Allocated" value={allocations.length} trend={4.2} icon={UserPlus} accent="text-blue-500" />
        <KPICard label="Pending Ack." value={pendingAck} trend={-1.5} icon={Clock} accent="text-amber-500" />
        <KPICard label="Acknowledged" value={acknowledged} trend={8.0} icon={CheckCircle} accent="text-green-500" />
        <KPICard label="Ack. Rate" value="92%" trend={0.0} icon={UserCheck} accent="text-purple-500" />
      </div>

      <div className="px-6 pb-6 flex-1 flex flex-col min-h-0">
        <div className="bg-white dark:bg-enterprise-dark border border-[#E5E7EB] dark:border-enterprise-border overflow-hidden flex-1 flex flex-col">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 dark:bg-enterprise-darker border-b border-[#E5E7EB] dark:border-enterprise-border">
                  <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Asset Code</th>
                  <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Asset Name</th>
                  <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Employee</th>
                  <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Department</th>
                  <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Ack. Status</th>
                  <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] dark:divide-enterprise-border">
                {allocations.map((a) => (
                  <tr key={a.id} className="hover:bg-gray-50 dark:hover:bg-enterprise-darker transition-colors">
                    <td className="px-4 py-2 text-[11px] font-mono font-bold text-blue-800 dark:text-blue-400">{a.assetCode}</td>
                    <td className="px-4 py-2 text-[11px] font-semibold text-gray-900 dark:text-gray-200">{a.assetName}</td>
                    <td className="px-4 py-2 text-[11px] text-gray-600 dark:text-gray-400">{a.employee}</td>
                    <td className="px-4 py-2 text-[11px] text-gray-600 dark:text-gray-400">{a.department}</td>
                    <td className="px-4 py-2">
                      <span className={`px-2 py-0.5 text-[9px] font-bold uppercase border ${a.acknowledgment === 'Acknowledged' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-amber-50 text-amber-700 border-amber-200'}`}>
                        {a.acknowledgment}
                      </span>
                    </td>
                    <td className="px-4 py-2 text-center">
                      <button className="p-1 hover:bg-blue-50 text-blue-600"><ArrowLeftRight size={14} /></button>
                    </td>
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

export default AllocationDashboard;
