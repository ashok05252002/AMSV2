import React from 'react';
import { AssetDomain } from '../../types';
import { MoreHorizontal, ExternalLink, Layers } from 'lucide-react';

interface DomainTableProps {
  domains: AssetDomain[];
}

const DomainTable: React.FC<DomainTableProps> = ({ domains }) => {
  return (
    <div className="bg-white dark:bg-enterprise-dark border border-[#E5E7EB] dark:border-enterprise-border overflow-hidden flex-1 flex flex-col transition-colors">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 dark:bg-enterprise-darker border-b border-[#E5E7EB] dark:border-enterprise-border">
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Domain Code</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Domain Name</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Description</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">Linked Assets</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB] dark:divide-enterprise-border">
            {domains.map((domain) => (
              <tr key={domain.id} className="hover:bg-gray-50 dark:hover:bg-enterprise-darker transition-colors group">
                <td className="px-4 py-2 text-[11px] font-mono font-bold text-blue-800 dark:text-blue-400">{domain.code}</td>
                <td className="px-4 py-2">
                  <div className="flex items-center gap-2">
                    <Layers size={12} className="text-gray-400" />
                    <span className="text-[11px] font-semibold text-gray-900 dark:text-gray-200">{domain.name}</span>
                  </div>
                </td>
                <td className="px-4 py-2 text-[11px] text-gray-600 dark:text-gray-400 truncate max-w-xs">{domain.description}</td>
                <td className="px-4 py-2 text-[11px] font-bold text-gray-900 dark:text-gray-200 text-right">{domain.assetCount.toLocaleString()}</td>
                <td className="px-4 py-2">
                  <span className="px-2 py-0.5 text-[9px] font-bold uppercase border bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800">
                    {domain.status}
                  </span>
                </td>
                <td className="px-4 py-2 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <button className="p-1 hover:bg-gray-200 dark:hover:bg-enterprise-dark text-gray-500 dark:text-gray-400">
                      <ExternalLink size={14} />
                    </button>
                    <button className="p-1 hover:bg-gray-200 dark:hover:bg-enterprise-dark text-gray-500 dark:text-gray-400">
                      <MoreHorizontal size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DomainTable;
