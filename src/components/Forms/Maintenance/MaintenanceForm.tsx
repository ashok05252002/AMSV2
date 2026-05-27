import React, { useState } from 'react';
import { MaintenanceTicket } from '../../../types';
import { ShieldCheck, Wrench, AlertCircle, Clock } from 'lucide-react';

interface MaintenanceFormProps {
  onSubmit: (t: Omit<MaintenanceTicket, 'id'>) => void;
  onCancel: () => void;
}

const MaintenanceForm: React.FC<MaintenanceFormProps> = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<Omit<MaintenanceTicket, 'id'>>({
    ticketNumber: `TKT-${Math.floor(Math.random() * 10000)}`,
    assetCode: '',
    type: 'Preventive',
    priority: 'Medium',
    status: 'Open',
    assignedTo: '',
    scheduledDate: new Date().toISOString().split('T')[0],
    cost: 0
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="p-3 bg-gray-50 dark:bg-enterprise-darker border border-[#E5E7EB] dark:border-enterprise-border flex items-center justify-between">
        <div className="space-y-1">
          <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Ticket ID (Auto)</label>
          <div className="text-sm font-mono font-bold text-blue-800 dark:text-blue-400">{formData.ticketNumber}</div>
        </div>
        <Wrench size={20} className="text-gray-300" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Asset Code</label>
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
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Maintenance Type</label>
          <select 
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
          >
            <option value="Preventive">Preventive</option>
            <option value="Breakdown">Breakdown</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
            <AlertCircle size={10} /> Priority
          </label>
          <select 
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.priority}
            onChange={(e) => setFormData({ ...formData, priority: e.target.value as any })}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
            <option>Critical</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
            <Clock size={10} /> Schedule Date
          </label>
          <input 
            type="date"
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.scheduledDate}
            onChange={(e) => setFormData({ ...formData, scheduledDate: e.target.value })}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Assign to Technician</label>
        <input 
          required
          type="text"
          placeholder="Search technician name..."
          className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
          value={formData.assignedTo}
          onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}
        />
      </div>

      <div className="pt-6 flex gap-3 border-t border-gray-100 dark:border-enterprise-border">
        <button type="button" onClick={onCancel} className="flex-1 px-4 py-2 border border-[#E5E7EB] text-[11px] font-bold uppercase tracking-widest">Cancel</button>
        <button type="submit" className="flex-1 px-4 py-2 bg-[#1E3A8A] text-white text-[11px] font-bold uppercase tracking-widest hover:bg-blue-900 flex items-center justify-center gap-2">
          <ShieldCheck size={14} /> Log Maintenance Ticket
        </button>
      </div>
    </form>
  );
};

export default MaintenanceForm;
