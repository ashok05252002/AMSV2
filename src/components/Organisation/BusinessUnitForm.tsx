import React, { useState, useEffect } from 'react';
import { Company, BusinessUnit } from '../../types';
import { generateNextBusinessUnitCode } from '../../utils/helpers';
import { Briefcase, Building2, ShieldCheck } from 'lucide-react';

interface BusinessUnitFormProps {
  companies: Company[];
  existingUnits: BusinessUnit[];
  onSubmit: (bu: Omit<BusinessUnit, 'id'>) => void;
  onCancel: () => void;
}

const BusinessUnitForm: React.FC<BusinessUnitFormProps> = ({ companies, existingUnits, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<Omit<BusinessUnit, 'id'>>({
    code: '',
    name: '',
    companyName: companies[0]?.name || '',
    status: 'Active',
  });

  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      code: generateNextBusinessUnitCode(existingUnits)
    }));
  }, [existingUnits]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div className="p-3 bg-gray-50 dark:bg-enterprise-darker border border-[#E5E7EB] dark:border-enterprise-border flex items-center justify-between">
          <div className="space-y-1">
            <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">BU ID (Auto)</label>
            <div className="text-sm font-mono font-bold text-blue-800 dark:text-blue-400">{formData.code}</div>
          </div>
          <Briefcase size={20} className="text-gray-300" />
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Select Company</label>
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
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Business Unit Name</label>
          <input 
            required
            type="text"
            placeholder="e.g., Enterprise Solutions"
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>
      </div>

      <div className="pt-6 flex gap-3 border-t border-gray-100 dark:border-enterprise-border">
        <button type="button" onClick={onCancel} className="flex-1 px-4 py-2 border border-[#E5E7EB] text-[11px] font-bold uppercase tracking-widest">Cancel</button>
        <button type="submit" className="flex-1 px-4 py-2 bg-[#1E3A8A] text-white text-[11px] font-bold uppercase tracking-widest hover:bg-blue-900 flex items-center justify-center gap-2">
          <ShieldCheck size={14} /> Create Business Unit
        </button>
      </div>
    </form>
  );
};

export default BusinessUnitForm;
