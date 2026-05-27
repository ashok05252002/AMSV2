import React, { useState, useEffect } from 'react';
import { Department, Employee } from '../../types';
import { generateNextEmployeeCode } from '../../utils/helpers';
import { User, Briefcase, ShieldCheck, Mail } from 'lucide-react';

interface EmployeeFormProps {
  departments: Department[];
  existingEmployees: Employee[];
  onSubmit: (emp: Omit<Employee, 'id'>) => void;
  onCancel: () => void;
}

const EmployeeForm: React.FC<EmployeeFormProps> = ({ departments, existingEmployees, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<Omit<Employee, 'id'>>({
    code: '',
    name: '',
    email: '',
    designation: '',
    departmentName: departments[0]?.name || '',
    branchName: departments[0]?.branchName || '',
    status: 'Active',
  });

  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      code: generateNextEmployeeCode(existingEmployees)
    }));
  }, [existingEmployees]);

  const handleDeptChange = (deptName: string) => {
    const dept = departments.find(d => d.name === deptName);
    setFormData({
      ...formData,
      departmentName: deptName,
      branchName: dept?.branchName || ''
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div className="p-3 bg-gray-50 dark:bg-enterprise-darker border border-[#E5E7EB] dark:border-enterprise-border flex items-center justify-between">
          <div className="space-y-1">
            <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Employee ID (Auto)</label>
            <div className="text-sm font-mono font-bold text-blue-800 dark:text-blue-400">{formData.code}</div>
          </div>
          <User size={20} className="text-gray-300" />
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Full Name</label>
          <input 
            required
            type="text"
            placeholder="e.g., Ahmed Ali"
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
            <Mail size={10} /> Corporate Email
          </label>
          <input 
            required
            type="email"
            placeholder="ahmed.ali@company.com"
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Designation</label>
            <input 
              required
              type="text"
              placeholder="e.g., IT Manager"
              className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
              value={formData.designation}
              onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Department</label>
            <select 
              required
              className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
              value={formData.departmentName}
              onChange={(e) => handleDeptChange(e.target.value)}
            >
              {departments.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="pt-6 flex gap-3 border-t border-gray-100 dark:border-enterprise-border">
        <button type="button" onClick={onCancel} className="flex-1 px-4 py-2 border border-[#E5E7EB] text-[11px] font-bold uppercase tracking-widest">Cancel</button>
        <button type="submit" className="flex-1 px-4 py-2 bg-[#1E3A8A] text-white text-[11px] font-bold uppercase tracking-widest hover:bg-blue-900 flex items-center justify-center gap-2">
          <ShieldCheck size={14} /> Create Employee
        </button>
      </div>
    </form>
  );
};

export default EmployeeForm;
