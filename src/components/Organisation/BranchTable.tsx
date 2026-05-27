import React from 'react';
import { Branch } from '../../types';
import { MoreHorizontal, MapPin, Building2, User } from 'lucide-react';

interface BranchTableProps {
  branches: Branch[];
}

const BranchTable: React.FC<BranchTableProps> = ({ branches }) => {
  return (
    <div className="bg-white dark:bg-enterprise-dark border border-[#E5E7EB] dark:border-enterprise-border overflow-hidden flex-1 flex flex-col transition-colors">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 dark:bg-enterprise-darker border-b border-[#E5E7EB] dark:border-enterprise-border">
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider w-[10%]">Branch ID</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider w-[20%]">Company</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider w-[20%]">Branch Name</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider w-[20%]">Manager</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider w-[20%]">Address</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-center w-[10%]">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB] dark:divide-enterprise-border">
            {branches.map((branch) => (
              <tr key={branch.id} className="hover:bg-gray-50 dark:hover:bg-enterprise-darker transition-colors group">
                <td className="px-4 py-2 text-[11px] font-mono font-bold text-blue-800 dark:text-blue-400">{branch.code}</td>
                <td className="px-4 py-2">
                  <div className="flex items-center gap-2">
                    <Building2 size={12} className="text-gray-400" />
                    <span className="text-[11px] font-semibold text-gray-900 dark:text-gray-200">{branch.companyName}</span>
                  </div>
                </td>
                <td className="px-4 py-2 text-[11px] text-gray-900 dark:text-gray-200 font-medium">{branch.name}</td>
                <td className="px-4 py-2">
                  <div className="flex items-center gap-1.5 text-[11px] text-gray-600 dark:text-gray-400">
                    <User size={12} className="text-gray-400" />
                    {branch.manager}
                  </div>
                </td>
                <td className="px-4 py-2">
                  <div className="flex items-center gap-1.5 text-[11px] text-gray-600 dark:text-gray-400 truncate max-w-[200px]">
                    <MapPin size={12} />
                    {branch.address}
                  </div>
                </td>
                <td className="px-4 py-2 text-center">
                  <button className="p-1 hover:bg-gray-200 dark:hover:bg-enterprise-dark text-gray-500 dark:text-gray-400">
                    <MoreHorizontal size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-auto border-t border-[#E5E7EB] dark:border-enterprise-border px-4 py-2 bg-gray-50 dark:bg-enterprise-darker flex justify-between items-center">
        <span className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Total Branches: {branches.length}</span>
        <div className="flex gap-1">
          <button className="px-3 py-1 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-dark text-[10px] font-bold dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-enterprise-darker">PREV</button>
          <button className="px-3 py-1 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-dark text-[10px] font-bold dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-enterprise-darker">NEXT</button>
        </div>
      </div>
    </div>
  );
};

export default BranchTable;
