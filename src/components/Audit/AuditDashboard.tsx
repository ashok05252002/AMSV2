import React from 'react';
import { AuditSubTab, AuditSession } from '../../types';
import KPICard from '../Dashboard/KPICard';
import { ClipboardCheck, Plus, Scan, AlertTriangle, CheckCircle, Calendar } from 'lucide-react';

interface AuditDashboardProps {
  sessions: AuditSession[];
  activeTab: AuditSubTab;
  onTabChange: (tab: AuditSubTab) => void;
  onAdd: () => void;
}

const AuditDashboard: React.FC<AuditDashboardProps> = ({ sessions, activeTab, onTabChange, onAdd }) => {
  const tabs: AuditSubTab[] = ['Physical Audit', 'RFID Audit', 'Compliance Tracking', 'Variance Reports'];
  const completed = sessions.filter(s => s.status === 'Completed').length;
  const variance = sessions.reduce((acc, s) => acc + s.varianceFound, 0);

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="h-12 bg-white dark:bg-enterprise-dark border-b border-[#E5E7EB] dark:border-enterprise-border flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-4">
          <h1 className="text-sm font-bold uppercase tracking-widest text-[#111827] dark:text-white">Audit</h1>
          <div className="h-4 w-px bg-gray-300 dark:bg-enterprise-border"></div>
          <div className="flex gap-1 overflow-x-auto no-scrollbar max-w-2xl">
            {tabs.map((tab) => (
              <button key={tab} onClick={() => onTabChange(tab)} className={`px-3 py-1 text-[10px] font-bold uppercase tracking-tighter transition-colors whitespace-nowrap ${activeTab === tab ? 'bg-[#1E3A8A] text-white' : 'text-gray-400 hover:text-gray-600'}`}>{tab}</button>
            ))}
          </div>
        </div>
        <button onClick={onAdd} className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1E3A8A] text-white text-[10px] font-bold uppercase tracking-wider hover:bg-blue-900">
          <Plus size={14} /> Schedule Audit
        </button>
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 shrink-0">
        <KPICard label="Total Audits" value={sessions.length} trend={0.0} icon={ClipboardCheck} accent="text-blue-500" />
        <KPICard label="Completed" value={completed} trend={12.4} icon={CheckCircle} accent="text-green-500" />
        <KPICard label="Variance Found" value={variance} trend={2.1} icon={AlertTriangle} accent="text-red-500" />
        <KPICard label="Compliance Score" value="98.2%" trend={0.5} icon={Scan} accent="text-purple-500" />
      </div>

      <div className="px-6 pb-6 flex-1 flex flex-col min-h-0">
        <div className="bg-white dark:bg-enterprise-dark border border-[#E5E7EB] dark:border-enterprise-border overflow-hidden flex-1 flex flex-col">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 dark:bg-enterprise-darker border-b border-[#E5E7EB] dark:border-enterprise-border">
                  <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Audit #</th>
                  <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Type</th>
                  <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Scheduled Date</th>
                  <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Auditor</th>
                  <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                  <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">Variance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] dark:divide-enterprise-border">
                {sessions.map((s) => (
                  <tr key={s.id} className="hover:bg-gray-50 dark:hover:bg-enterprise-darker transition-colors">
                    <td className="px-4 py-2 text-[11px] font-mono font-bold text-blue-800 dark:text-blue-400">{s.auditNumber}</td>
                    <td className="px-4 py-2 text-[11px] text-gray-600 dark:text-gray-400">{s.type}</td>
                    <td className="px-4 py-2 text-[11px] text-gray-600 dark:text-gray-400">{s.scheduledDate}</td>
                    <td className="px-4 py-2 text-[11px] font-semibold text-gray-900 dark:text-gray-200">{s.auditor}</td>
                    <td className="px-4 py-2">
                      <span className={`px-2 py-0.5 text-[9px] font-bold uppercase border ${s.status === 'Completed' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-blue-50 text-blue-700 border-blue-200'}`}>
                        {s.status}
                      </span>
                    </td>
                    <td className="px-4 py-2 text-[11px] font-bold text-red-600 text-right">{s.varianceFound}</td>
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

export default AuditDashboard;
