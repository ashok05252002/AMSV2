import React, { useState, useEffect } from 'react';
import { Branch, Department, Employee } from '../../types';
import { generateNextDepartmentCode } from '../../utils/helpers';
import { Briefcase, MapPin, ShieldCheck } from 'lucide-react';
import SearchableSelect from '../Common/SearchableSelect';

interface DepartmentFormProps {
  branches: Branch[];
  employees: Employee[];
  existingDepts: Department[];
  onSubmit: (dept: Omit<Department, 'id'>) => void;
  onCancel: () => void;
}

const DepartmentForm: React.FC<DepartmentFormProps> = ({ branches, employees, existingDepts, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<Omit<Department, 'id'>>({
    code: '',
    name: '',
    branchName: branches[0]?.name || '',
    head: '',
    status: 'Active',
  });

  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      code: generateNextDepartmentCode(existingDepts)
    }));
  }, [existingDepts]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const employeeOptions = employees.map(emp => ({
    id: emp.id,
    label: emp.name,
    subLabel: `${emp.designation} | ${emp.branchName}`
  }));

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        {/* Dept ID Display */}
        <div className="p-3 bg-gray-50 dark:bg-enterprise-darker border border-[#E5E7EB] dark:border-enterprise-border flex items-center justify-between">
          <div className="space-y-1">
            <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Department ID (Auto)</label>
            <div className="text-sm font-mono font-bold text-blue-800 dark:text-blue-400">{formData.code}</div>
          </div>
          <Briefcase size={20} className="text-gray-300" />
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
            <MapPin size={10} /> Select Branch
          </label>
          <select 
            required
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.branchName}
            onChange={(e) => setFormData({ ...formData, branchName: e.target.value })}
          >
            {branches.map(b => <option key={b.id} value={b.name}>{b.name}</option>)}
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Department Name</label>
          <input 
            required
            type="text"
            placeholder="e.g., IT Infrastructure & Security"
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>

        <SearchableSelect 
          label="Department Head"
          placeholder="Select Head from Employees"
          options={employeeOptions}
          value={formData.head}
          onChange={(val) => setFormData({ ...formData, head: val })}
          required
        />

        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Active Status</label>
          <select 
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      <div className="pt-6 flex gap-3 border-t border-gray-100 dark:border-enterprise-border">
        <button 
          type="button"
          onClick={onCancel}
          className="flex-1 px-4 py-2 border border-[#E5E7EB] dark:border-enterprise-border text-[11px] font-bold uppercase tracking-widest hover:bg-gray-50 dark:hover:bg-enterprise-darker dark:text-gray-300"
        >
          Cancel
        </button>
        <button 
          type="submit"
          className="flex-1 px-4 py-2 bg-[#1E3A8A] text-white text-[11px] font-bold uppercase tracking-widest hover:bg-blue-900 flex items-center justify-center gap-2"
        >
          <ShieldCheck size={14} />
          Create Department
        </button>
      </div>
    </form>
  );
};

export default DepartmentForm;
