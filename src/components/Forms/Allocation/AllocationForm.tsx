import React, { useState } from 'react';
import { AllocationRecord } from '../../../types';
import { ShieldCheck, UserPlus, Database, User } from 'lucide-react';

interface AllocationFormProps {
  onSubmit: (a: Omit<AllocationRecord, 'id'>) => void;
  onCancel: () => void;
}

const AllocationForm: React.FC<AllocationFormProps> = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<Omit<AllocationRecord, 'id'>>({
    assetCode: '',
    assetName: '',
    employee: '',
    department: 'IT',
    allocationDate: new Date().toISOString().split('T')[0],
    status: 'Allocated',
    acknowledgment: 'Pending'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
            <Database size={10} /> Asset Code
          </label>
          <input 
            required
            type="text"
            placeholder="AST-XXXX"
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] font-mono dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.assetCode}
            onChange={(e) => setFormData({ ...formData, assetCode: e.target.value.toUpperCase() })}
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Asset Name</label>
          <input 
            required
            type="text"
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.assetName}
            onChange={(e) => setFormData({ ...formData, assetName: e.target.value })}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
          <User size={10} /> Assign To Employee
        </label>
        <input 
          required
          type="text"
          placeholder="Search employee name..."
          className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
          value={formData.employee}
          onChange={(e) => setFormData({ ...formData, employee: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Department</label>
          <select 
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.department}
            onChange={(e) => setFormData({ ...formData, department: e.target.value })}
          >
            <option>IT</option>
            <option>Finance</option>
            <option>HR</option>
            <option>Operations</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Allocation Date</label>
          <input 
            type="date"
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.allocationDate}
            onChange={(e) => setFormData({ ...formData, allocationDate: e.target.value })}
          />
        </div>
      </div>

      <div className="pt-6 flex gap-3 border-t border-gray-100 dark:border-enterprise-border">
        <button type="button" onClick={onCancel} className="flex-1 px-4 py-2 border border-[#E5E7EB] text-[11px] font-bold uppercase tracking-widest">Cancel</button>
        <button type="submit" className="flex-1 px-4 py-2 bg-[#1E3A8A] text-white text-[11px] font-bold uppercase tracking-widest hover:bg-blue-900 flex items-center justify-center gap-2">
          <UserPlus size={14} /> Confirm Allocation
        </button>
      </div>
    </form>
  );
};

export default AllocationForm;
