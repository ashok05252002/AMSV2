import React, { useState } from 'react';
import { Asset, AssetStatus, AuditLog } from '../../types';
import { getValidStatusTransitions } from '../../utils/helpers';
import { Clock, User, MessageSquare, ArrowRight, ShieldAlert } from 'lucide-react';

interface AssetLifecycleModalProps {
  asset: Asset;
  onUpdateStatus: (assetId: string, newStatus: AssetStatus, comments: string) => void;
  onCancel: () => void;
}

const AssetLifecycleModal: React.FC<AssetLifecycleModalProps> = ({ asset, onUpdateStatus, onCancel }) => {
  const [newStatus, setNewStatus] = useState<AssetStatus>(asset.status);
  const [comments, setComments] = useState('');
  const validTransitions = getValidStatusTransitions(asset.status);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newStatus === asset.status) return;
    onUpdateStatus(asset.id, newStatus, comments);
  };

  return (
    <div className="space-y-8">
      {/* Current Status Header */}
      <div className="p-4 bg-gray-50 dark:bg-enterprise-darker border border-[#E5E7EB] dark:border-enterprise-border">
        <div className="flex items-center justify-between mb-4">
          <div className="space-y-1">
            <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Current Asset Status</span>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-[#111827] dark:text-white uppercase">{asset.status}</span>
              <div className="h-3 w-px bg-gray-300 dark:bg-enterprise-border"></div>
              <span className="text-[11px] font-mono text-blue-800 dark:text-blue-400">{asset.code}</span>
            </div>
          </div>
          <div className="w-10 h-10 bg-white dark:bg-enterprise-dark border border-gray-200 dark:border-enterprise-border flex items-center justify-center">
            <Clock size={18} className="text-gray-400" />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Transition To</label>
            <div className="grid grid-cols-2 gap-2">
              {validTransitions.length > 0 ? (
                validTransitions.map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setNewStatus(status)}
                    className={`px-3 py-2 text-[10px] font-bold uppercase tracking-wider border transition-all text-left flex items-center justify-between ${
                      newStatus === status 
                        ? 'border-blue-800 bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400' 
                        : 'border-[#E5E7EB] dark:border-enterprise-border text-gray-500 hover:bg-gray-100 dark:hover:bg-enterprise-dark'
                    }`}
                  >
                    {status}
                    {newStatus === status && <ArrowRight size={12} />}
                  </button>
                ))
              ) : (
                <div className="col-span-2 p-3 border border-amber-200 bg-amber-50 text-amber-700 text-[10px] font-bold uppercase flex items-center gap-2">
                  <ShieldAlert size={14} />
                  No further transitions allowed for this status.
                </div>
              )}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Change Comments (Mandatory)</label>
            <textarea
              required
              rows={3}
              placeholder="Explain the reason for this status transition..."
              className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800 resize-none"
              value={comments}
              onChange={(e) => setComments(e.target.value)}
            />
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 px-4 py-2 border border-[#E5E7EB] dark:border-enterprise-border text-[11px] font-bold uppercase tracking-widest hover:bg-gray-50 dark:hover:bg-enterprise-darker dark:text-gray-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={newStatus === asset.status || !comments.trim()}
              className="flex-1 px-4 py-2 bg-[#1E3A8A] text-white text-[11px] font-bold uppercase tracking-widest hover:bg-blue-900 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Execute Transition
            </button>
          </div>
        </form>
      </div>

      {/* Audit Logs Section */}
      <div className="space-y-4">
        <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 dark:border-enterprise-border pb-2">Audit History</h3>
        <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
          {asset.auditLogs && asset.auditLogs.length > 0 ? (
            asset.auditLogs.map((log) => (
              <div key={log.id} className="relative pl-4 border-l border-gray-200 dark:border-enterprise-border py-1">
                <div className="absolute -left-[5px] top-2 w-2 h-2 rounded-full bg-blue-600"></div>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-[#111827] dark:text-white uppercase">{log.newStatus}</span>
                    <span className="text-[9px] text-gray-400 font-mono">from {log.previousStatus}</span>
                  </div>
                  <span className="text-[9px] text-gray-400">{new Date(log.timestamp).toLocaleString()}</span>
                </div>
                <p className="text-[10px] text-gray-600 dark:text-gray-400 leading-relaxed italic mb-1">"{log.comments}"</p>
                <div className="flex items-center gap-1.5 text-[9px] font-bold text-gray-500 uppercase">
                  <User size={10} />
                  {log.changedBy}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-[10px] text-gray-400 uppercase tracking-widest">
              No audit logs recorded for this asset.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AssetLifecycleModal;
