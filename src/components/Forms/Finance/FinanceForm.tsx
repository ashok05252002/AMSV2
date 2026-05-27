import React, { useState } from 'react';
import { DepreciationSchedule } from '../../../types';
import { ShieldCheck, DollarSign, TrendingDown, Database } from 'lucide-react';

interface FinanceFormProps {
  onSubmit: (s: Omit<DepreciationSchedule, 'id'>) => void;
  onCancel: () => void;
}

const FinanceForm: React.FC<FinanceFormProps> = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<Omit<DepreciationSchedule, 'id'>>({
    assetCode: '',
    assetName: '',
    bookValue: 0,
    accumulatedDepreciation: 0,
    monthlyDepreciation: 0,
    method: 'Straight Line'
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

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
            <DollarSign size={10} /> Book Value
          </label>
          <input 
            required
            type="number"
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.bookValue}
            onChange={(e) => setFormData({ ...formData, bookValue: parseFloat(e.target.value) || 0 })}
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
            <TrendingDown size={10} /> Monthly Depr.
          </label>
          <input 
            required
            type="number"
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.monthlyDepreciation}
            onChange={(e) => setFormData({ ...formData, monthlyDepreciation: parseFloat(e.target.value) || 0 })}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Depreciation Method</label>
        <select 
          className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
          value={formData.method}
          onChange={(e) => setFormData({ ...formData, method: e.target.value as any })}
        >
          <option value="Straight Line">Straight Line</option>
          <option value="Declining Balance">Declining Balance</option>
        </select>
      </div>

      <div className="pt-6 flex gap-3 border-t border-gray-100 dark:border-enterprise-border">
        <button type="button" onClick={onCancel} className="flex-1 px-4 py-2 border border-[#E5E7EB] text-[11px] font-bold uppercase tracking-widest">Cancel</button>
        <button type="submit" className="flex-1 px-4 py-2 bg-[#1E3A8A] text-white text-[11px] font-bold uppercase tracking-widest hover:bg-blue-900 flex items-center justify-center gap-2">
          <ShieldCheck size={14} /> Capitalize Asset
        </button>
      </div>
    </form>
  );
};

export default FinanceForm;
