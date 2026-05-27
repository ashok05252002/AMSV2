import React from 'react';
import { Location } from '../../types';
import { MoreHorizontal, MapPin, Building2 } from 'lucide-react';

interface LocationTableProps {
  locations: Location[];
}

const LocationTable: React.FC<LocationTableProps> = ({ locations }) => {
  return (
    <div className="bg-white dark:bg-enterprise-dark border border-[#E5E7EB] dark:border-enterprise-border overflow-hidden flex-1 flex flex-col transition-colors">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 dark:bg-enterprise-darker border-b border-[#E5E7EB] dark:border-enterprise-border">
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Location ID</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Location Name</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Branch</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB] dark:divide-enterprise-border">
            {locations.map((loc) => (
              <tr key={loc.id} className="hover:bg-gray-50 dark:hover:bg-enterprise-darker transition-colors group">
                <td className="px-4 py-2 text-[11px] font-mono font-bold text-blue-800 dark:text-blue-400">{loc.code}</td>
                <td className="px-4 py-2">
                  <div className="flex items-center gap-2">
                    <MapPin size={12} className="text-gray-400" />
                    <span className="text-[11px] font-semibold text-gray-900 dark:text-gray-200">{loc.name}</span>
                  </div>
                </td>
                <td className="px-4 py-2 text-[11px] text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-1.5">
                    <Building2 size={12} className="text-gray-400" />
                    {loc.branchName}
                  </div>
                </td>
                <td className="px-4 py-2">
                  <span className="px-2 py-0.5 text-[9px] font-bold uppercase border bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800">
                    {loc.status}
                  </span>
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
    </div>
  );
};

export default LocationTable;
