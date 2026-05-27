import React from 'react';
import { Department } from '../../types';
import { MoreHorizontal, Briefcase, MapPin, UserCheck } from 'lucide-react';

interface DepartmentTableProps {
  departments: Department[];
}

const DepartmentTable: React.FC<DepartmentTableProps> = ({ departments }) => {
  return (
    <div className="bg-white dark:bg-enterprise-dark border border-[#E5E7EB] dark:border-enterprise-border overflow-hidden flex-1 flex flex-col transition-colors">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 dark:bg-enterprise-darker border-b border-[#E5E7EB] dark:border-enterprise-border">
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider w-[15%]">Dept ID</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider w-[25%]">Department Name</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider w-[25%]">Branch</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider w-[20%]">Dept. Head</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider w-[15%]">Status</th>
              <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB] dark:divide-enterprise-border">
            {departments.map((dept) => (
              <tr key={dept.id} className="hover:bg-gray-50 dark:hover:bg-enterprise-darker transition-colors group">
                <td className="px-4 py-2 text-[11px] font-mono font-bold text-blue-800 dark:text-blue-400">{dept.code}</td>
                <td className="px-4 py-2">
                  <div className="flex items-center gap-2">
                    <Briefcase size={12} className="text-gray-400" />
                    <span className="text-[11px] font-semibold text-gray-900 dark:text-gray-200">{dept.name}</span>
                  </div>
                </td>
                <td className="px-4 py-2">
                  <div className="flex items-center gap-1.5 text-[11px] text-gray-600 dark:text-gray-400">
                    <MapPin size={12} className="text-gray-400" />
                    {dept.branchName}
                  </div>
                </td>
                <td className="px-4 py-2">
                  <div className="flex items-center gap-1.5 text-[11px] text-gray-600 dark:text-gray-400">
                    <UserCheck size={12} className="text-gray-400" />
                    {dept.head}
                  </div>
                </td>
                <td className="px-4 py-2">
                  <span className={`px-2 py-0.5 text-[9px] font-bold uppercase border ${
                    dept.status === 'Active' 
                      ? 'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800'
                      : 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800'
                  }`}>
                    {dept.status}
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
      <div className="mt-auto border-t border-[#E5E7EB] dark:border-enterprise-border px-4 py-2 bg-gray-50 dark:bg-enterprise-darker flex justify-between items-center">
        <span className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Total Departments: {departments.length}</span>
        <div className="flex gap-1">
          <button className="px-3 py-1 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-dark text-[10px] font-bold dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-enterprise-darker">PREV</button>
          <button className="px-3 py-1 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-dark text-[10px] font-bold dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-enterprise-darker">NEXT</button>
        </div>
      </div>
    </div>
  );
};

export default DepartmentTable;
