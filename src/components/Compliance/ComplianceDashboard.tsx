import React from 'react';
import { ComplianceSubTab, ComplianceRecord } from '../../types';
import KPICard from '../Dashboard/KPICard';
import { ShieldCheck, Plus, AlertTriangle, FileText, CheckCircle, ShieldAlert } from 'lucide-react';

interface ComplianceDashboardProps {
  records: ComplianceRecord[];
  activeTab: ComplianceSubTab;
  onTabChange: (tab: ComplianceSubTab) => void;
  onAdd: () => void;
}

const ComplianceDashboard: React.FC<ComplianceDashboardProps> = ({ records, activeTab, onTabChange, onAdd }) => {
  const tabs: ComplianceSubTab[] = ['Regulatory Compliance', 'License Compliance', 'Insurance Compliance', 'SLA Monitoring'];
  const nonCompliant = records.filter(r => r.status === 'Non-Compliant').length;
  const expiring = records.filter(r => r.status === 'Expiring Soon').length;

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="h-12 bg-white dark:bg-enterprise-dark border-b border-[#E5E7EB] dark:border-enterprise-border flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-4">
          <h1 className="text-sm font-bold uppercase tracking-widest text-[#111827] dark:text-white">Compliance</h1>
          <div className="h-4 w-px bg-gray-300 dark:bg-enterprise-border"></div>
          <div className="flex gap-1 overflow-x-auto no-scrollbar max-w-2xl">
            {tabs.map((tab) => (
              <button key={tab} onClick={() => onTabChange(tab)} className={`px-3 py-1 text-[10px] font-bold uppercase tracking-tighter transition-colors whitespace-nowrap ${activeTab === tab ? 'bg-[#1E3A8A] text-white' : 'text-gray-400 hover:text-gray-600'}`}>{tab}</button>
            ))}
          </div>
        </div>
        <button onClick={onAdd} className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1E3A8A] text-white text-[10px] font-bold uppercase tracking-wider hover:bg-blue-900">
          <Plus size={14} /> New Audit Log
        </button>
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 shrink-0">
        <KPICard label="Compliance Score" value="88%" trend={-2.4} icon={ShieldCheck} accent="text-blue-500" />
        <KPICard label="Non-Compliant" value={nonCompliant} trend={5.0} icon={ShieldAlert} accent="text-red-500" />
        <KPICard label="Expiring Soon" value={expiring} trend={1.2} icon={AlertTriangle} accent="text-amber-500" />
        <KPICard label="SLA Health" value="99.4%" trend={0.0} icon={CheckCircle} accent="text-green-500" />
      </div>

      <div className="px-6 pb-6 flex-1 flex flex-col min-h-0">
        <div className="bg-white dark:bg-enterprise-dark border border-[#E5E7EB] dark:border-enterprise-border overflow-hidden flex-1 flex flex-col">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 dark:bg-enterprise-darker border-b border-[#E5E7EB] dark:border-enterprise-border">
                  <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Entity Name</th>
                  <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Type</th>
                  <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Expiry Date</th>
                  <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Risk Score</th>
                  <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] dark:divide-enterprise-border">
                {records.map((r) => (
                  <tr key={r.id} className="hover:bg-gray-50 dark:hover:bg-enterprise-darker transition-colors">
                    <td className="px-4 py-2 text-[11px] font-semibold text-gray-900 dark:text-gray-200">{r.entityName}</td>
                    <td className="px-4 py-2 text-[11px] text-gray-600 dark:text-gray-400">{r.type}</td>
                    <td className="px-4 py-2 text-[11px] text-gray-600 dark:text-gray-400">{r.expiryDate}</td>
                    <td className="px-4 py-2">
                      <span className={`px-2 py-0.5 text-[9px] font-bold uppercase border ${r.riskScore === 'High' ? 'bg-red-50 text-red-700 border-red-200' : 'bg-gray-50 text-gray-700 border-gray-200'}`}>
                        {r.riskScore} Risk
                      </span>
                    </td>
                    <td className="px-4 py-2">
                      <span className={`px-2 py-0.5 text-[9px] font-bold uppercase border ${r.status === 'Compliant' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'}`}>
                        {r.status}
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

export default ComplianceDashboard;
