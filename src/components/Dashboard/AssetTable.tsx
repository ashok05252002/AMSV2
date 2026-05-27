import React from 'react';
import { Asset, AssetStatus } from '../../types';
import { formatCurrency } from '../../utils/mockData';
import { MoreHorizontal, ArrowUpRight } from 'lucide-react';

interface AssetTableProps {
  assets: Asset[];
}

const statusStyles: Record<AssetStatus, string> = {
  'Requested': 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-900/20 dark:text-orange-400 dark:border-orange-800',
  'Pending Validation': 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800',
  'Active': 'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800',
  'Allocated': 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800',
  'Maintenance': 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800',
};

const AssetTable: React.FC<AssetTableProps> = ({ assets }) => {
  return (
    <div className="bg-white dark:bg-enterprise-dark border border-[#E5E7EB] dark:border-enterprise-border overflow-hidden flex-1 flex flex-col transition-colors">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 dark:bg-enterprise-darker border-b border-[#E5E7EB] dark:border-enterprise-border">
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Asset Code</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Asset Name</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Domain</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Location</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">Value (USD)</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB] dark:divide-enterprise-border">
            {assets.map((asset) => (
              <tr key={asset.id} className="hover:bg-gray-50 dark:hover:bg-enterprise-darker transition-colors group">
                <td className="px-4 py-2 text-[11px] font-mono font-bold text-blue-800 dark:text-blue-400">{asset.code}</td>
                <td className="px-4 py-2 text-[11px] font-semibold text-gray-900 dark:text-gray-200">{asset.name}</td>
                <td className="px-4 py-2 text-[11px] text-gray-600 dark:text-gray-400">{asset.domain}</td>
                <td className="px-4 py-2 text-[11px] text-gray-600 dark:text-gray-400">{asset.location}</td>
                <td className="px-4 py-2">
                  <span className={`px-2 py-0.5 text-[9px] font-bold uppercase border ${statusStyles[asset.status]}`}>
                    {asset.status}
                  </span>
                </td>
                <td className="px-4 py-2 text-[11px] font-bold text-gray-900 dark:text-gray-200 text-right">{formatCurrency(asset.value)}</td>
                <td className="px-4 py-2 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <button className="p-1 hover:bg-gray-200 dark:hover:bg-enterprise-dark text-gray-500 dark:text-gray-400">
                      <ArrowUpRight size={14} />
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
      <div className="mt-auto border-t border-[#E5E7EB] dark:border-enterprise-border px-4 py-2 bg-gray-50 dark:bg-enterprise-darker flex justify-between items-center">
        <span className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase">Showing {assets.length} Assets</span>
        <div className="flex gap-1">
          <button className="px-2 py-1 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-dark text-[10px] font-bold dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-enterprise-darker">PREV</button>
          <button className="px-2 py-1 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-dark text-[10px] font-bold dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-enterprise-darker">NEXT</button>
        </div>
      </div>
    </div>
  );
};

export default AssetTable;
