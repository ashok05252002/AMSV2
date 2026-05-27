import React from 'react';
import { SAMSubTab, SoftwareLicense } from '../../types';
import LicenseTable from './LicenseTable';
import KPICard from '../Dashboard/KPICard';
import { ShieldCheck, Plus, Cpu, Clock, AlertTriangle, Search } from 'lucide-react';

interface SAMDashboardProps {
  licenses: SoftwareLicense[];
  activeTab: SAMSubTab;
  onTabChange: (tab: SAMSubTab) => void;
  onAdd: () => void;
}

const SAMDashboard: React.FC<SAMDashboardProps> = ({ 
  licenses, 
  activeTab, 
  onTabChange, 
  onAdd 
}) => {
  const tabs: SAMSubTab[] = [
    'License Management', 'Subscription Management', 'SaaS Management', 'Compliance Tracking', 'Renewal Management'
  ];

  const compliantCount = licenses.filter(l => l.status === 'Compliant').length;
  const expiringSoonCount = licenses.filter(l => l.status === 'Expiring Soon').length;
  const nonCompliantCount = licenses.filter(l => l.status === 'Non-Compliant').length;

  const renderContent = () => {
    switch (activeTab) {
      case 'License Management':
        return <LicenseTable licenses={licenses} />;
      default:
        return (
          <div className="flex-1 flex flex-col items-center justify-center bg-gray-50 dark:bg-enterprise-darker border border-dashed border-gray-300 dark:border-enterprise-border">
            <Cpu size={32} className="text-gray-300 mb-2" />
            <span className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">
              {activeTab} Module Coming Soon
            </span>
          </div>
        );
    }
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="h-12 bg-white dark:bg-enterprise-dark border-b border-[#E5E7EB] dark:border-enterprise-border flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-4">
          <h1 className="text-sm font-bold uppercase tracking-widest text-[#111827] dark:text-white">SAM</h1>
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
          <div className="relative mr-2">
            <Search size={14} className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search Licenses..." 
              className="pl-8 pr-3 py-1.5 border border-[#E5E7EB] dark:border-enterprise-border bg-gray-50 dark:bg-enterprise-darker text-[10px] focus:outline-none focus:border-blue-800 w-48"
            />
          </div>
          <button onClick={onAdd} className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1E3A8A] text-white text-[10px] font-bold uppercase tracking-wider hover:bg-blue-900">
            <Plus size={14} /> Add License
          </button>
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 shrink-0">
        <KPICard label="Total Licenses" value={licenses.length} trend={0.0} icon={ShieldCheck} accent="text-blue-500" />
        <KPICard label="Compliant" value={compliantCount} trend={0.0} icon={ShieldCheck} accent="text-green-500" />
        <KPICard label="Expiring Soon" value={expiringSoonCount} trend={0.0} icon={Clock} accent="text-amber-500" />
        <KPICard label="Non-Compliant" value={nonCompliantCount} trend={0.0} icon={AlertTriangle} accent="text-red-500" />
      </div>

      <div className="px-6 pb-6 flex-1 flex flex-col min-h-0">
        {renderContent()}
      </div>
    </div>
  );
};

export default SAMDashboard;
