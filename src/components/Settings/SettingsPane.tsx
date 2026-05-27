import React from 'react';
import { X, Settings, Moon, Sun, Monitor, Shield, Bell, Database } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

interface SettingsPaneProps {
  isOpen: boolean;
  onClose: () => void;
}

const SettingsPane: React.FC<SettingsPaneProps> = ({ isOpen, onClose }) => {
  const { theme, setTheme } = useTheme();

  const sections = [
    { id: 'appearance', label: 'Appearance', icon: Sun },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'data', label: 'Data Management', icon: Database },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 z-[80] backdrop-blur-sm"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.2 }}
            className="fixed right-0 top-0 bottom-0 w-96 bg-white dark:bg-enterprise-dark border-l border-[#E5E7EB] dark:border-enterprise-border shadow-2xl z-[90] flex flex-col"
          >
            <div className="h-12 bg-[#111827] text-white flex items-center justify-between px-4 shrink-0">
              <div className="flex items-center gap-2">
                <Settings size={14} />
                <span className="text-[11px] font-bold uppercase tracking-widest">System Settings</span>
              </div>
              <button onClick={onClose} className="hover:bg-gray-800 p-1 transition-colors">
                <X size={18} />
              </button>
            </div>

            <div className="flex flex-1 overflow-hidden">
              {/* Mini Sidebar for Settings */}
              <div className="w-16 border-r border-[#E5E7EB] dark:border-enterprise-border bg-gray-50 dark:bg-enterprise-darker flex flex-col items-center py-4 gap-4">
                {sections.map((s) => (
                  <button key={s.id} className="p-2 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    <s.icon size={18} />
                  </button>
                ))}
              </div>

              {/* Settings Content */}
              <div className="flex-1 p-6 space-y-8 overflow-y-auto">
                <section className="space-y-4">
                  <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 dark:border-enterprise-border pb-2">Appearance & Theme</h3>
                  
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'light', label: 'Light', icon: Sun },
                      { id: 'dark', label: 'Dark', icon: Moon },
                      { id: 'system', label: 'System', icon: Monitor },
                    ].map((mode) => (
                      <button
                        key={mode.id}
                        onClick={() => setTheme(mode.id as any)}
                        className={`flex flex-col items-center gap-2 p-3 border transition-all ${
                          theme === mode.id 
                            ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' 
                            : 'border-[#E5E7EB] dark:border-enterprise-border text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-enterprise-darker'
                        }`}
                      >
                        <mode.icon size={16} />
                        <span className="text-[10px] font-bold uppercase">{mode.label}</span>
                      </button>
                    ))}
                  </div>
                </section>

                <section className="space-y-4">
                  <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 dark:border-enterprise-border pb-2">Interface Density</h3>
                  <div className="space-y-2">
                    <label className="flex items-center justify-between p-3 border border-[#E5E7EB] dark:border-enterprise-border">
                      <span className="text-[11px] font-medium dark:text-gray-300">Compact Mode (High Density)</span>
                      <input type="checkbox" checked readOnly className="w-3 h-3 text-blue-600 focus:ring-0" />
                    </label>
                    <p className="text-[9px] text-gray-400 leading-relaxed italic">
                      *Note: Enterprise standard requires high-density layouts for data-rich workflows.
                    </p>
                  </div>
                </section>

                <section className="space-y-4">
                  <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 dark:border-enterprise-border pb-2">Regional Settings</h3>
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-gray-500 dark:text-gray-400 uppercase">Default Currency</label>
                      <select className="w-full px-2 py-1.5 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-300 focus:outline-none focus:border-blue-600">
                        <option>USD ($) - United States Dollar</option>
                        <option>EUR (€) - Euro</option>
                        <option>GBP (£) - British Pound</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-gray-500 dark:text-gray-400 uppercase">Timezone</label>
                      <select className="w-full px-2 py-1.5 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-300 focus:outline-none focus:border-blue-600">
                        <option>GMT+0 (UTC) - London</option>
                        <option>GMT-5 (EST) - New York</option>
                        <option>GMT+8 (SGT) - Singapore</option>
                      </select>
                    </div>
                  </div>
                </section>
              </div>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-enterprise-darker border-t border-[#E5E7EB] dark:border-enterprise-border flex gap-2">
              <button 
                onClick={onClose}
                className="flex-1 bg-[#1E3A8A] text-white py-2 text-[11px] font-bold uppercase tracking-wider hover:bg-blue-900 transition-colors"
              >
                Save Changes
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default SettingsPane;
