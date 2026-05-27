import React, { useState, useEffect } from 'react';
import { Company } from '../../types';
import { Building2, Globe, Coins, Clock, ShieldCheck } from 'lucide-react';

interface CompanyFormProps {
  existingCompanies: Company[];
  onSubmit: (company: Omit<Company, 'id'>) => void;
  onCancel: () => void;
}

const CompanyForm: React.FC<CompanyFormProps> = ({ existingCompanies, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<Omit<Company, 'id'>>({
    code: '',
    name: '',
    country: 'UAE',
    currency: 'AED',
    timezone: 'GST',
    status: 'Active'
  });

  useEffect(() => {
    const nextId = existingCompanies.length + 1;
    setFormData(prev => ({
      ...prev,
      code: `CMP${nextId.toString().padStart(3, '0')}`
    }));
  }, [existingCompanies]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        {/* Company ID Display */}
        <div className="p-3 bg-gray-50 dark:bg-enterprise-darker border border-[#E5E7EB] dark:border-enterprise-border flex items-center justify-between">
          <div className="space-y-1">
            <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Company ID (Auto)</label>
            <div className="text-sm font-mono font-bold text-blue-800 dark:text-blue-400">{formData.code}</div>
          </div>
          <Building2 size={20} className="text-gray-300" />
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Company Name</label>
          <input 
            required
            type="text"
            placeholder="e.g., ABC Global LLC"
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
              <Globe size={10} /> Country
            </label>
            <select 
              className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
              value={formData.country}
              onChange={(e) => setFormData({ ...formData, country: e.target.value })}
            >
              <option value="UAE">United Arab Emirates</option>
              <option value="USA">United States</option>
              <option value="UK">United Kingdom</option>
              <option value="Singapore">Singapore</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
              <Coins size={10} /> Currency
            </label>
            <select 
              className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
              value={formData.currency}
              onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
            >
              <option value="AED">AED - Dirham</option>
              <option value="USD">USD - Dollar</option>
              <option value="GBP">GBP - Pound</option>
              <option value="EUR">EUR - Euro</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
              <Clock size={10} /> Timezone
            </label>
            <select 
              className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
              value={formData.timezone}
              onChange={(e) => setFormData({ ...formData, timezone: e.target.value })}
            >
              <option value="GST">GST (GMT+4)</option>
              <option value="EST">EST (GMT-5)</option>
              <option value="GMT">GMT (GMT+0)</option>
              <option value="SGT">SGT (GMT+8)</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Active Status</label>
            <select 
              className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
            >
              <option value="Active">Yes (Active)</option>
              <option value="Inactive">No (Inactive)</option>
            </select>
          </div>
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
          Create Company
        </button>
      </div>
    </form>
  );
};

export default CompanyForm;
