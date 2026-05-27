import React, { useState } from 'react';
import { PurchaseRequisition } from '../../../types';
import { ShieldCheck, DollarSign, User, Briefcase, FileText } from 'lucide-react';

interface PRFormProps {
  onSubmit: (pr: Omit<PurchaseRequisition, 'id'>) => void;
  onCancel: () => void;
}

const PRForm: React.FC<PRFormProps> = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<Omit<PurchaseRequisition, 'id'>>({
    prNumber: `PR-${Math.floor(Math.random() * 10000)}`,
    requestDate: new Date().toISOString().split('T')[0],
    requestedBy: 'J. Davenport',
    department: 'IT Infrastructure',
    assetType: 'Hardware',
    quantity: 1,
    estimatedCost: 0,
    status: 'Pending Approval',
    priority: 'Medium'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="p-3 bg-gray-50 dark:bg-enterprise-darker border border-[#E5E7EB] dark:border-enterprise-border flex items-center justify-between">
        <div className="space-y-1">
          <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">PR Number (Auto)</label>
          <div className="text-sm font-mono font-bold text-blue-800 dark:text-blue-400">{formData.prNumber}</div>
        </div>
        <FileText size={20} className="text-gray-300" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Asset Type</label>
          <select 
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.assetType}
            onChange={(e) => setFormData({ ...formData, assetType: e.target.value })}
          >
            <option>Hardware</option>
            <option>Software License</option>
            <option>Cloud Service</option>
            <option>Consumables</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Priority</label>
          <select 
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.priority}
            onChange={(e) => setFormData({ ...formData, priority: e.target.value as any })}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
            <option>Urgent</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Quantity</label>
          <input 
            type="number"
            min="1"
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.quantity}
            onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) || 1 })}
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Estimated Cost (AED)</label>
          <div className="relative">
            <DollarSign className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400" size={12} />
            <input 
              type="number"
              className="w-full pl-7 pr-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
              value={formData.estimatedCost}
              onChange={(e) => setFormData({ ...formData, estimatedCost: parseFloat(e.target.value) || 0 })}
            />
          </div>
        </div>
      </div>

      <div className="pt-6 flex gap-3 border-t border-gray-100 dark:border-enterprise-border">
        <button type="button" onClick={onCancel} className="flex-1 px-4 py-2 border border-[#E5E7EB] text-[11px] font-bold uppercase tracking-widest">Cancel</button>
        <button type="submit" className="flex-1 px-4 py-2 bg-[#1E3A8A] text-white text-[11px] font-bold uppercase tracking-widest hover:bg-blue-900 flex items-center justify-center gap-2">
          <ShieldCheck size={14} /> Submit Requisition
        </button>
      </div>
    </form>
  );
};

export default PRForm;
