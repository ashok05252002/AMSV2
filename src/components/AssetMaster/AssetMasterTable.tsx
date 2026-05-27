import React from 'react';
import { Asset, AssetStatus } from '../../types';
import { MoreHorizontal, UserCheck, RefreshCw } from 'lucide-react';

interface AssetMasterTableProps {
  assets: Asset[];
  onManageLifecycle: (asset: Asset) => void;
}

const statusStyles: Record<AssetStatus, string> = {
  'Requested': 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-900/20 dark:text-orange-400 dark:border-orange-800',
  'Approved': 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-900/20 dark:text-indigo-400 dark:border-indigo-800',
  'Purchased': 'bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-900/20 dark:text-cyan-400 dark:border-cyan-800',
  'Registered': 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-800',
  'Allocated': 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800',
  'Maintained': 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800',
  'Transferred': 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-900/20 dark:text-purple-400 dark:border-purple-800',
  'Disposed': 'bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-900/20 dark:text-gray-400 dark:border-gray-800',
  'Expired': 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-900/20 dark:text-rose-400 dark:border-rose-800',
  'Depleted': 'bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-900/20 dark:text-slate-400 dark:border-slate-800',
};

const AssetMasterTable: React.FC<AssetMasterTableProps> = ({ assets, onManageLifecycle }) => {
  return (
    <div className="bg-white dark:bg-enterprise-dark border border-[#E5E7EB] dark:border-enterprise-border overflow-hidden flex-1 flex flex-col transition-colors">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 dark:bg-enterprise-darker border-b border-[#E5E7EB] dark:border-enterprise-border">
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider w-[15%]">Asset Code</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider w-[35%]">Name / Domain</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider w-[15%]">Location</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider w-[15%]">Status</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right w-[10%]">Value (AED)</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-center w-[10%]">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB] dark:divide-enterprise-border">
            {assets.map((asset) => (
              <tr key={asset.id} className="hover:bg-gray-50 dark:hover:bg-enterprise-darker transition-colors group">
                <td className="px-4 py-2">
                  <div className="flex flex-col">
                    <span className="text-[11px] font-mono font-bold text-blue-800 dark:text-blue-400">{asset.code}</span>
                    <span className="text-[9px] text-gray-400 font-mono">{asset.qrCode}</span>
                  </div>
                </td>
                <td className="px-4 py-2">
                  <div className="flex flex-col">
                    <span className="text-[11px] font-semibold text-gray-900 dark:text-gray-200 truncate max-w-[250px]">{asset.name}</span>
                    <span className="text-[9px] text-gray-500 uppercase font-bold tracking-tighter">{asset.domain}</span>
                  </div>
                </td>
                <td className="px-4 py-2">
                  <span className="text-[11px] text-gray-600 dark:text-gray-400">{asset.location}</span>
                </td>
                <td className="px-4 py-2">
                  <span className={`px-2 py-0.5 text-[9px] font-bold uppercase border ${statusStyles[asset.status]}`}>
                    {asset.status}
                  </span>
                </td>
                <td className="px-4 py-2 text-[11px] font-bold text-gray-900 dark:text-gray-200 text-right">
                  {asset.value.toLocaleString()}
                </td>
                <td className="px-4 py-2 text-center">
                  <div className="flex items-center justify-center gap-1">
                    <button 
                      onClick={() => onManageLifecycle(asset)}
                      className="p-1 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 text-indigo-600" 
                      title="Manage Lifecycle"
                    >
                      <RefreshCw size={14} />
                    </button>
                    <button className="p-1 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-blue-600" title="Allocate">
                      <UserCheck size={14} />
                    </button>
                    <button className="p-1 hover:bg-gray-100 dark:hover:bg-enterprise-darker text-gray-500">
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
        <span className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Total Inventory: {assets.length} Units</span>
        <div className="flex gap-1">
          <button className="px-3 py-1 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-dark text-[10px] font-bold dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-enterprise-darker">PREV</button>
          <button className="px-3 py-1 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-dark text-[10px] font-bold dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-enterprise-darker">NEXT</button>
        </div>
      </div>
    </div>
  );
};

export default AssetMasterTable;
