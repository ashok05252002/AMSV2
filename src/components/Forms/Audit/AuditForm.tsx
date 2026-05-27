import React, { useState } from 'react';
import { AuditSession } from '../../../types';
import { ShieldCheck, ClipboardCheck, Scan, Calendar } from 'lucide-react';

interface AuditFormProps {
  onSubmit: (s: Omit<AuditSession, 'id'>) => void;
  onCancel: () => void;
}

const AuditForm: React.FC<AuditFormProps> = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<Omit<AuditSession, 'id'>>({
    auditNumber: `AUD-${Math.floor(Math.random() * 10000)}`,
    type: 'Physical',
    scheduledDate: new Date().toISOString().split('T')[0],
    auditor: '',
    status: 'Scheduled',
    varianceFound: 0
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="p-3 bg-gray-50 dark:bg-enterprise-darker border border-[#E5E7EB] dark:border-enterprise-border flex items-center justify-between">
        <div className="space-y-1">
          <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Audit ID (Auto)</label>
          <div className="text-sm font-mono font-bold text-blue-800 dark:text-blue-400">{formData.auditNumber}</div>
        </div>
        <ClipboardCheck size={20} className="text-gray-300" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
            <Scan size={10} /> Audit Type
          </label>
          <select 
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
          >
            <option value="Physical">Physical Audit</option>
            <option value="RFID">RFID Scan</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
            <Calendar size={10} /> Schedule Date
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
        <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Assigned Auditor</label>
        <input 
          required
          type="text"
          placeholder="Search auditor name..."
          className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
          value={formData.auditor}
          onChange={(e) => setFormData({ ...formData, auditor: e.target.value })}
        />
      </div>

      <div className="pt-6 flex gap-3 border-t border-gray-100 dark:border-enterprise-border">
        <button type="button" onClick={onCancel} className="flex-1 px-4 py-2 border border-[#E5E7EB] text-[11px] font-bold uppercase tracking-widest">Cancel</button>
        <button type="submit" className="flex-1 px-4 py-2 bg-[#1E3A8A] text-white text-[11px] font-bold uppercase tracking-widest hover:bg-blue-900 flex items-center justify-center gap-2">
          <ShieldCheck size={14} /> Schedule Audit Session
        </button>
      </div>
    </form>
  );
};

export default AuditForm;
