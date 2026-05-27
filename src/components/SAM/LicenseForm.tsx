import React, { useState, useEffect } from 'react';
import { SoftwareLicense, LicenseType } from '../../types';
import { generateNextSoftwareCode } from '../../utils/helpers';
import { ShieldCheck, Key, Hash, Calendar, Briefcase } from 'lucide-react';

interface LicenseFormProps {
  existingLicenses: SoftwareLicense[];
  onSubmit: (license: Omit<SoftwareLicense, 'id' | 'status'>) => void;
  onCancel: () => void;
}

const LicenseForm: React.FC<LicenseFormProps> = ({ existingLicenses, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<Omit<SoftwareLicense, 'id' | 'status'>>({
    code: '',
    name: '',
    vendor: 'Microsoft',
    type: 'Subscription',
    licenseKey: '',
    totalLicenses: 100,
    assignedLicenses: 0,
    expiryDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0],
  });

  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      code: generateNextSoftwareCode(existingLicenses)
    }));
  }, [existingLicenses]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        {/* Software ID Display */}
        <div className="p-3 bg-gray-50 dark:bg-enterprise-darker border border-[#E5E7EB] dark:border-enterprise-border flex items-center justify-between">
          <div className="space-y-1">
            <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Software ID (Auto)</label>
            <div className="text-sm font-mono font-bold text-blue-800 dark:text-blue-400">{formData.code}</div>
          </div>
          <Briefcase size={20} className="text-gray-300" />
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Software Name</label>
          <input 
            required
            type="text"
            placeholder="e.g., Microsoft 365 Enterprise"
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Vendor</label>
            <select 
              className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
              value={formData.vendor}
              onChange={(e) => setFormData({ ...formData, vendor: e.target.value })}
            >
              <option value="Microsoft">Microsoft</option>
              <option value="Adobe">Adobe</option>
              <option value="SAP">SAP</option>
              <option value="Oracle">Oracle</option>
              <option value="Atlassian">Atlassian</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">License Type</label>
            <select 
              className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value as LicenseType })}
            >
              <option value="Subscription">Subscription</option>
              <option value="Perpetual">Perpetual</option>
              <option value="SaaS">SaaS</option>
              <option value="Open Source">Open Source</option>
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
            <Key size={10} /> License Key (Encrypted Storage)
          </label>
          <input 
            required
            type="text"
            placeholder="XXXXX-XXXXX-XXXXX-XXXXX"
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] font-mono dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.licenseKey}
            onChange={(e) => setFormData({ ...formData, licenseKey: e.target.value.toUpperCase() })}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
              <Hash size={10} /> Total Licenses
            </label>
            <input 
              required
              type="number"
              min="1"
              className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
              value={formData.totalLicenses}
              onChange={(e) => setFormData({ ...formData, totalLicenses: parseInt(e.target.value) || 0 })}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
              <Calendar size={10} /> Expiry Date
            </label>
            <input 
              required
              type="date"
              className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
              value={formData.expiryDate}
              onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
            />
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
          Register License
        </button>
      </div>
    </form>
  );
};

export default LicenseForm;
