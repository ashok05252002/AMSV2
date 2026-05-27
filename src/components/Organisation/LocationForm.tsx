import React, { useState, useEffect } from 'react';
import { Branch, Location } from '../../types';
import { generateNextLocationCode } from '../../utils/helpers';
import { MapPin, Building2, ShieldCheck } from 'lucide-react';

interface LocationFormProps {
  branches: Branch[];
  existingLocations: Location[];
  onSubmit: (loc: Omit<Location, 'id'>) => void;
  onCancel: () => void;
}

const LocationForm: React.FC<LocationFormProps> = ({ branches, existingLocations, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<Omit<Location, 'id'>>({
    code: '',
    name: '',
    branchName: branches[0]?.name || '',
    status: 'Active',
  });

  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      code: generateNextLocationCode(existingLocations)
    }));
  }, [existingLocations]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div className="p-3 bg-gray-50 dark:bg-enterprise-darker border border-[#E5E7EB] dark:border-enterprise-border flex items-center justify-between">
          <div className="space-y-1">
            <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Location ID (Auto)</label>
            <div className="text-sm font-mono font-bold text-blue-800 dark:text-blue-400">{formData.code}</div>
          </div>
          <MapPin size={20} className="text-gray-300" />
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Select Branch</label>
          <select 
            required
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.branchName}
            onChange={(e) => setFormData({ ...formData, branchName: e.target.value })}
          >
            {branches.map(b => <option key={b.id} value={b.name}>{b.name}</option>)}
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Location Name</label>
          <input 
            required
            type="text"
            placeholder="e.g., Server Room 4B"
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</label>
          <select 
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      <div className="pt-6 flex gap-3 border-t border-gray-100 dark:border-enterprise-border">
        <button type="button" onClick={onCancel} className="flex-1 px-4 py-2 border border-[#E5E7EB] text-[11px] font-bold uppercase tracking-widest">Cancel</button>
        <button type="submit" className="flex-1 px-4 py-2 bg-[#1E3A8A] text-white text-[11px] font-bold uppercase tracking-widest hover:bg-blue-900 flex items-center justify-center gap-2">
          <ShieldCheck size={14} /> Create Location
        </button>
      </div>
    </form>
  );
};

export default LocationForm;
