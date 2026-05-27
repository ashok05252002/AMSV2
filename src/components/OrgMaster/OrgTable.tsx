import React from 'react';
import { Organization, EntityStatus } from '../../types';
import { MoreHorizontal, ExternalLink, Building2, Users } from 'lucide-react';

interface OrgTableProps {
  organizations: Organization[];
}

const statusStyles: Record<EntityStatus, string> = {
  'Active': 'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800',
  'Inactive': 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800',
  'Pending Setup': 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800',
};

const OrgTable: React.FC<OrgTableProps> = ({ organizations }) => {
  return (
    <div className="bg-white dark:bg-enterprise-dark border border-[#E5E7EB] dark:border-enterprise-border overflow-hidden flex-1 flex flex-col transition-colors">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 dark:bg-enterprise-darker border-b border-[#E5E7EB] dark:border-enterprise-border">
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Entity Code</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Entity Name</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Type</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Tax ID</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Location</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">Headcount</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB] dark:divide-enterprise-border">
            {organizations.map((org) => (
              <tr key={org.id} className="hover:bg-gray-50 dark:hover:bg-enterprise-darker transition-colors group">
                <td className="px-4 py-2 text-[11px] font-mono font-bold text-blue-800 dark:text-blue-400">{org.code}</td>
                <td className="px-4 py-2">
                  <div className="flex items-center gap-2">
                    <Building2 size={12} className="text-gray-400" />
                    <span className="text-[11px] font-semibold text-gray-900 dark:text-gray-200">{org.name}</span>
                  </div>
                </td>
                <td className="px-4 py-2 text-[11px] text-gray-600 dark:text-gray-400 font-medium">{org.type}</td>
                <td className="px-4 py-2 text-[11px] font-mono text-gray-500 dark:text-gray-500">{org.taxId}</td>
                <td className="px-4 py-2 text-[11px] text-gray-600 dark:text-gray-400">{org.location}</td>
                <td className="px-4 py-2 text-[11px] font-bold text-gray-900 dark:text-gray-200 text-right">
                  <div className="flex items-center justify-end gap-1.5">
                    <Users size={12} className="text-gray-400" />
                    {org.headcount.toLocaleString()}
                  </div>
                </td>
                <td className="px-4 py-2">
                  <span className={`px-2 py-0.5 text-[9px] font-bold uppercase border ${statusStyles[org.status]}`}>
                    {org.status}
                  </span>
                </td>
                <td className="px-4 py-2 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <button className="p-1 hover:bg-gray-200 dark:hover:bg-enterprise-dark text-gray-500 dark:text-gray-400" title="View Details">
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
      <div className="mt-auto border-t border-[#E5E7EB] dark:border-enterprise-border px-4 py-2 bg-gray-50 dark:bg-enterprise-darker flex justify-between items-center">
        <span className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase">Showing {organizations.length} Entities</span>
        <div className="flex gap-1">
          <button className="px-2 py-1 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-dark text-[10px] font-bold dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-enterprise-darker">PREV</button>
          <button className="px-2 py-1 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-dark text-[10px] font-bold dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-enterprise-darker">NEXT</button>
        </div>
      </div>
    </div>
  );
};

export default OrgTable;
