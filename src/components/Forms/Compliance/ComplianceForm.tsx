import React, { useState } from 'react';
import { ComplianceRecord } from '../../../types';
import { ShieldCheck, AlertTriangle, Globe } from 'lucide-react';

interface ComplianceFormProps {
  onSubmit: (r: Omit<ComplianceRecord, 'id'>) => void;
  onCancel: () => void;
}

const ComplianceForm: React.FC<ComplianceFormProps> = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<Omit<ComplianceRecord, 'id'>>({
    entityName: '',
    type: 'Regulatory',
    expiryDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0],
    status: 'Compliant',
    riskScore: 'Low'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-1.5">
        <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Compliance Entity Name</label>
        <input 
          required
          type="text"
          placeholder="e.g., ISO 27001 Certification"
          className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
          value={formData.entityName}
          onChange={(e) => setFormData({ ...formData, entityName: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
            <Globe size={10} /> Compliance Type
          </label>
          <select 
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
          >
            <option value="Regulatory">Regulatory</option>
            <option value="License">License</option>
            <option value="Insurance">Insurance</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
            <AlertTriangle size={10} /> Risk Assessment
          </label>
          <select 
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.riskScore}
            onChange={(e) => setFormData({ ...formData, riskScore: e.target.value as any })}
          >
            <option value="Low">Low Risk</option>
            <option value="Medium">Medium Risk</option>
            <option value="High">High Risk</option>
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Review/Expiry Date</label>
        <input 
          type="date"
          className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
          value={formData.expiryDate}
          onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
        />
      </div>

      <div className="pt-6 flex gap-3 border-t border-gray-100 dark:border-enterprise-border">
        <button type="button" onClick={onCancel} className="flex-1 px-4 py-2 border border-[#E5E7EB] text-[11px] font-bold uppercase tracking-widest">Cancel</button>
        <button type="submit" className="flex-1 px-4 py-2 bg-[#1E3A8A] text-white text-[11px] font-bold uppercase tracking-widest hover:bg-blue-900 flex items-center justify-center gap-2">
          <ShieldCheck size={14} /> Add Compliance Record
        </button>
      </div>
    </form>
  );
};

export default ComplianceForm;
