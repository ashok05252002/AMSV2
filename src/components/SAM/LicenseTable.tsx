import React from 'react';
import { SoftwareLicense } from '../../types';
import { MoreHorizontal, ShieldCheck, ShieldAlert, Clock, Key } from 'lucide-react';

interface LicenseTableProps {
  licenses: SoftwareLicense[];
}

const LicenseTable: React.FC<LicenseTableProps> = ({ licenses }) => {
  const maskKey = (key: string) => {
    const parts = key.split('-');
    if (parts.length < 2) return '••••-••••-••••';
    return `••••-••••-${parts[parts.length - 1]}`;
  };

  return (
    <div className="bg-white dark:bg-enterprise-dark border border-[#E5E7EB] dark:border-enterprise-border overflow-hidden flex-1 flex flex-col transition-colors">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 dark:bg-enterprise-darker border-b border-[#E5E7EB] dark:border-enterprise-border">
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">SW ID</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Software Name / Vendor</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">License Key</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Compliance</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Expiry</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB] dark:divide-enterprise-border">
            {licenses.map((license) => {
              const complianceRate = (license.assignedLicenses / license.totalLicenses) * 100;
              const isOverLimit = license.assignedLicenses > license.totalLicenses;

              return (
                <tr key={license.id} className="hover:bg-gray-50 dark:hover:bg-enterprise-darker transition-colors group">
                  <td className="px-4 py-2 text-[11px] font-mono font-bold text-blue-800 dark:text-blue-400">{license.code}</td>
                  <td className="px-4 py-2">
                    <div className="flex flex-col">
                      <span className="text-[11px] font-semibold text-gray-900 dark:text-gray-200">{license.name}</span>
                      <span className="text-[9px] text-gray-500 uppercase font-bold tracking-tighter">{license.vendor} • {license.type}</span>
                    </div>
                  </td>
                  <td className="px-4 py-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono text-gray-500">
                      <Key size={10} />
                      {maskKey(license.licenseKey)}
                    </div>
                  </td>
                  <td className="px-4 py-2">
                    <div className="flex flex-col gap-1 w-32">
                      <div className="flex justify-between text-[9px] font-bold uppercase">
                        <span className={isOverLimit ? 'text-red-600' : 'text-gray-500'}>{license.assignedLicenses} / {license.totalLicenses}</span>
                        <span className={isOverLimit ? 'text-red-600' : 'text-green-600'}>{Math.round(complianceRate)}%</span>
                      </div>
                      <div className="h-1 w-full bg-gray-100 dark:bg-enterprise-darker overflow-hidden">
                        <div 
                          className={`h-full transition-all ${isOverLimit ? 'bg-red-600' : 'bg-blue-600'}`} 
                          style={{ width: `${Math.min(complianceRate, 100)}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-2">
                    <div className="flex items-center gap-1.5 text-[11px] text-gray-600 dark:text-gray-400">
                      <Clock size={12} />
                      {license.expiryDate}
                    </div>
                  </td>
                  <td className="px-4 py-2 text-center">
                    <div className="flex items-center justify-center gap-1">
                      {isOverLimit ? (
                        <ShieldAlert size={14} className="text-red-500" />
                      ) : (
                        <ShieldCheck size={14} className="text-green-500" />
                      )}
                      <button className="p-1 hover:bg-gray-100 dark:hover:bg-enterprise-darker text-gray-500">
                        <MoreHorizontal size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LicenseTable;
