import React from 'react';
import { MaintenanceSubTab, MaintenanceTicket } from '../../types';
import KPICard from '../Dashboard/KPICard';
import { Wrench, Plus, AlertCircle, CheckCircle, Clock, Tool } from 'lucide-react';

interface MaintenanceDashboardProps {
  tickets: MaintenanceTicket[];
  activeTab: MaintenanceSubTab;
  onTabChange: (tab: MaintenanceSubTab) => void;
  onAdd: () => void;
}

const MaintenanceDashboard: React.FC<MaintenanceDashboardProps> = ({ tickets, activeTab, onTabChange, onAdd }) => {
  const tabs: MaintenanceSubTab[] = ['Preventive Maintenance', 'Breakdown Maintenance', 'AMC Management', 'Vendor Service'];
  const openTickets = tickets.filter(t => t.status !== 'Completed').length;
  const totalCost = tickets.reduce((acc, t) => acc + t.cost, 0);

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="h-12 bg-white dark:bg-enterprise-dark border-b border-[#E5E7EB] dark:border-enterprise-border flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-4">
          <h1 className="text-sm font-bold uppercase tracking-widest text-[#111827] dark:text-white">Maintenance</h1>
          <div className="h-4 w-px bg-gray-300 dark:bg-enterprise-border"></div>
          <div className="flex gap-1 overflow-x-auto no-scrollbar max-w-2xl">
            {tabs.map((tab) => (
              <button key={tab} onClick={() => onTabChange(tab)} className={`px-3 py-1 text-[10px] font-bold uppercase tracking-tighter transition-colors whitespace-nowrap ${activeTab === tab ? 'bg-[#1E3A8A] text-white' : 'text-gray-400 hover:text-gray-600'}`}>{tab}</button>
            ))}
          </div>
        </div>
        <button onClick={onAdd} className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1E3A8A] text-white text-[10px] font-bold uppercase tracking-wider hover:bg-blue-900">
          <Plus size={14} /> Log Ticket
        </button>
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 shrink-0">
        <KPICard label="Active Tickets" value={openTickets} trend={-5.2} icon={Wrench} accent="text-blue-500" />
        <KPICard label="Breakdowns" value={tickets.filter(t => t.type === 'Breakdown').length} trend={12.0} icon={AlertCircle} accent="text-red-500" />
        <KPICard label="Maint. Cost" value={totalCost.toLocaleString()} trend={2.4} icon={Clock} accent="text-amber-500" />
        <KPICard label="SLA Compliance" value="94%" trend={0.0} icon={CheckCircle} accent="text-green-500" />
      </div>

      <div className="px-6 pb-6 flex-1 flex flex-col min-h-0">
        <div className="bg-white dark:bg-enterprise-dark border border-[#E5E7EB] dark:border-enterprise-border overflow-hidden flex-1 flex flex-col">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 dark:bg-enterprise-darker border-b border-[#E5E7EB] dark:border-enterprise-border">
                  <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Ticket #</th>
                  <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Asset Code</th>
                  <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Type</th>
                  <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Priority</th>
                  <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Assigned To</th>
                  <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] dark:divide-enterprise-border">
                {tickets.map((t) => (
                  <tr key={t.id} className="hover:bg-gray-50 dark:hover:bg-enterprise-darker transition-colors">
                    <td className="px-4 py-2 text-[11px] font-mono font-bold text-blue-800 dark:text-blue-400">{t.ticketNumber}</td>
                    <td className="px-4 py-2 text-[11px] font-mono text-gray-600 dark:text-gray-400">{t.assetCode}</td>
                    <td className="px-4 py-2 text-[11px] text-gray-600 dark:text-gray-400">{t.type}</td>
                    <td className="px-4 py-2">
                      <span className={`px-2 py-0.5 text-[9px] font-bold uppercase border ${t.priority === 'Critical' ? 'bg-red-50 text-red-700 border-red-200' : 'bg-gray-50 text-gray-700 border-gray-200'}`}>
                        {t.priority}
                      </span>
                    </td>
                    <td className="px-4 py-2 text-[11px] text-gray-600 dark:text-gray-400">{t.assignedTo}</td>
                    <td className="px-4 py-2">
                      <span className={`px-2 py-0.5 text-[9px] font-bold uppercase border ${t.status === 'Completed' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-blue-50 text-blue-700 border-blue-200'}`}>
                        {t.status}
                      </span>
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

export default MaintenanceDashboard;
