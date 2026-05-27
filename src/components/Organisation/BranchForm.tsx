import React, { useState, useEffect } from 'react';
import { Company, Branch, Employee } from '../../types';
import { generateNextBranchCode } from '../../utils/helpers';
import { Building2, MapPin, ShieldCheck } from 'lucide-react';
import SearchableSelect from '../Common/SearchableSelect';

interface BranchFormProps {
  companies: Company[];
  employees: Employee[];
  existingBranches: Branch[];
  onSubmit: (branch: Omit<Branch, 'id'>) => void;
  onCancel: () => void;
}

const BranchForm: React.FC<BranchFormProps> = ({ companies, employees, existingBranches, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<Omit<Branch, 'id'>>({
    code: '',
    name: '',
    companyName: companies[0]?.name || '',
    address: '',
    manager: '',
  });

  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      code: generateNextBranchCode(existingBranches)
    }));
  }, [existingBranches]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const employeeOptions = employees.map(emp => ({
    id: emp.id,
    label: emp.name,
    subLabel: `${emp.designation} | ${emp.departmentName}`
  }));

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        {/* Branch ID Display */}
        <div className="p-3 bg-gray-50 dark:bg-enterprise-darker border border-[#E5E7EB] dark:border-enterprise-border flex items-center justify-between">
          <div className="space-y-1">
            <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Branch ID (Auto)</label>
            <div className="text-sm font-mono font-bold text-blue-800 dark:text-blue-400">{formData.code}</div>
          </div>
          <MapPin size={20} className="text-gray-300" />
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
            <Building2 size={10} /> Select Company
          </label>
          <select 
            required
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.companyName}
            onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
          >
            {companies.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Branch Name</label>
          <input 
            required
            type="text"
            placeholder="e.g., Dubai Silicon Oasis Branch"
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>

        <SearchableSelect 
          label="Branch Manager"
          placeholder="Select Manager from Employees"
          options={employeeOptions}
          value={formData.manager}
          onChange={(val) => setFormData({ ...formData, manager: val })}
          required
        />

        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Address</label>
          <textarea 
            required
            rows={3}
            placeholder="Enter full operational address..."
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800 resize-none"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          />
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
          Create Branch
        </button>
      </div>
    </form>
  );
};

export default BranchForm;
