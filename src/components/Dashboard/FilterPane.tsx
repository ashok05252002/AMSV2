import React from 'react';
import { X, Filter, RefreshCw, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FilterPaneProps {
  isOpen: boolean;
  onClose: () => void;
}

const FilterPane: React.FC<FilterPaneProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/20 dark:bg-black/40 z-[60]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.2 }}
            className="fixed right-0 top-0 bottom-0 w-80 bg-white dark:bg-enterprise-dark border-l border-[#E5E7EB] dark:border-enterprise-border shadow-2xl z-[70] flex flex-col"
          >
            <div className="h-10 bg-[#111827] text-white flex items-center justify-between px-4">
              <div className="flex items-center gap-2">
                <Filter size={14} />
                <span className="text-[11px] font-bold uppercase tracking-widest">Advanced Filters</span>
              </div>
              <button onClick={onClose} className="hover:bg-gray-800 p-1">
                <X size={16} />
              </button>
            </div>

            <div className="p-4 flex-1 space-y-6 overflow-y-auto">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase">Search Assets</label>
                <div className="relative">
                  <Search className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                  <input 
                    type="text" 
                    placeholder="ID, Name, or Serial..."
                    className="w-full pl-8 pr-2 py-1.5 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-300 focus:outline-none focus:border-blue-800"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase">Asset Domain</label>
                <select className="w-full px-2 py-1.5 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-300 focus:outline-none focus:border-blue-800">
                  <option>All Domains</option>
                  <option>IT Infrastructure</option>
                  <option>Manufacturing</option>
                  <option>Fleet</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase">Lifecycle Status</label>
                <div className="space-y-1.5">
                  {['Requested', 'Pending', 'Active', 'Maintenance'].map((status) => (
                    <label key={status} className="flex items-center gap-2 cursor-pointer group">
                      <input type="checkbox" className="w-3 h-3 border-[#E5E7EB] dark:border-enterprise-border text-blue-800 focus:ring-0" />
                      <span className="text-[11px] text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white">{status}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase">Value Range (USD)</label>
                <div className="flex gap-2">
                  <input type="number" placeholder="Min" className="w-1/2 px-2 py-1.5 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-300" />
                  <input type="number" placeholder="Max" className="w-1/2 px-2 py-1.5 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-300" />
                </div>
              </div>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-enterprise-darker border-t border-[#E5E7EB] dark:border-enterprise-border flex gap-2">
              <button className="flex-1 bg-[#1E3A8A] text-white py-2 text-[11px] font-bold uppercase tracking-wider hover:bg-blue-900 transition-colors">
                Apply Filters
              </button>
              <button className="px-3 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-dark text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-enterprise-darker">
                <RefreshCw size={14} />
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default FilterPane;
