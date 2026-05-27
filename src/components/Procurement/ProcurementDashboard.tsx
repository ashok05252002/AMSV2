import React from 'react';
import { ProcurementSubTab, PurchaseRequisition } from '../../types';
import KPICard from '../Dashboard/KPICard';
import { ShoppingCart, Plus, FileText, CheckCircle, XCircle, Clock, Search, Filter } from 'lucide-react';

interface ProcurementDashboardProps {
  prs: PurchaseRequisition[];
  activeTab: ProcurementSubTab;
  onTabChange: (tab: ProcurementSubTab) => void;
  onAdd: () => void;
}

const ProcurementDashboard: React.FC<ProcurementDashboardProps> = ({ 
  prs, 
  activeTab, 
  onTabChange, 
  onAdd 
}) => {
  const tabs: ProcurementSubTab[] = [
    'Purchase Requisition', 'RFQ Management', 'Vendor Comparison', 'Purchase Orders', 'GRN'
  ];

  const renderTable = () => {
    if (activeTab === 'Purchase Requisition') {
      return (
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 dark:bg-enterprise-darker border-b border-[#E5E7EB] dark:border-enterprise-border">
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">PR Number</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Requested By</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Asset Type</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">Est. Cost</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB] dark:divide-enterprise-border">
            {prs.map((pr) => (
              <tr key={pr.id} className="hover:bg-gray-50 dark:hover:bg-enterprise-darker transition-colors">
                <td className="px-4 py-2 text-[11px] font-mono font-bold text-blue-800 dark:text-blue-400">{pr.prNumber}</td>
                <td className="px-4 py-2 text-[11px] font-semibold text-gray-900 dark:text-gray-200">{pr.requestedBy}</td>
                <td className="px-4 py-2 text-[11px] text-gray-600 dark:text-gray-400">{pr.assetType}</td>
                <td className="px-4 py-2">
                  <span className={`px-2 py-0.5 text-[9px] font-bold uppercase border ${
                    pr.status === 'Approved' ? 'bg-green-50 text-green-700 border-green-200' :
                    pr.status === 'Pending Approval' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                    'bg-gray-50 text-gray-700 border-gray-200'
                  }`}>
                    {pr.status}
                  </span>
                </td>
                <td className="px-4 py-2 text-[11px] font-bold text-gray-900 dark:text-gray-200 text-right">
                  {pr.estimatedCost.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      );
    }

    return (
      <div className="flex-1 flex flex-col items-center justify-center p-20 text-gray-400">
        <ShoppingCart size={40} strokeWidth={1} className="mb-4 opacity-20" />
        <span className="text-[10px] font-bold uppercase tracking-widest">No records found for {activeTab}</span>
      </div>
    );
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="h-12 bg-white dark:bg-enterprise-dark border-b border-[#E5E7EB] dark:border-enterprise-border flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-4">
          <h1 className="text-sm font-bold uppercase tracking-widest text-[#111827] dark:text-white">Procurement</h1>
          <div className="h-4 w-px bg-gray-300 dark:bg-enterprise-border"></div>
          <div className="flex gap-1 overflow-x-auto no-scrollbar max-w-2xl">
            {tabs.map((tab) => (
              <button key={tab} onClick={() => onTabChange(tab)} className={`px-3 py-1 text-[10px] font-bold uppercase tracking-tighter transition-colors whitespace-nowrap ${activeTab === tab ? 'bg-[#1E3A8A] text-white' : 'text-gray-400 hover:text-gray-600'}`}>{tab}</button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search size={14} className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search PRs..." className="pl-8 pr-3 py-1.5 border border-[#E5E7EB] dark:border-enterprise-border bg-gray-50 dark:bg-enterprise-darker text-[10px] focus:outline-none w-40" />
          </div>
          <button onClick={onAdd} className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1E3A8A] text-white text-[10px] font-bold uppercase tracking-wider hover:bg-blue-900">
            <Plus size={14} /> New Request
          </button>
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 shrink-0">
        <KPICard label="Pending PRs" value={prs.filter(p => p.status === 'Pending Approval').length} trend={2.4} icon={Clock} accent="text-amber-500" />
        <KPICard label="Approved" value={prs.filter(p => p.status === 'Approved').length} trend={5.1} icon={CheckCircle} accent="text-green-500" />
        <KPICard label="Rejected" value={prs.filter(p => p.status === 'Rejected').length} trend={-1.2} icon={XCircle} accent="text-red-500" />
        <KPICard label="Budget Util." value="68%" trend={0.0} icon={FileText} accent="text-blue-500" />
      </div>

      <div className="px-6 pb-6 flex-1 flex flex-col min-h-0">
        <div className="bg-white dark:bg-enterprise-dark border border-[#E5E7EB] dark:border-enterprise-border overflow-hidden flex-1 flex flex-col">
          <div className="overflow-x-auto h-full">
            {renderTable()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProcurementDashboard;
