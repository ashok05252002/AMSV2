import React from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface MasterDataModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const MasterDataModal: React.FC<MasterDataModalProps> = ({ isOpen, onClose, title, children }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 z-[100] backdrop-blur-[2px]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.2, ease: "easeOut" }}
            className="fixed right-0 top-0 bottom-0 w-[450px] bg-white dark:bg-enterprise-dark border-l border-[#E5E7EB] dark:border-enterprise-border shadow-2xl z-[110] flex flex-col"
          >
            <div className="h-12 bg-[#111827] text-white flex items-center justify-between px-6 shrink-0">
              <span className="text-[11px] font-bold uppercase tracking-widest">{title}</span>
              <button onClick={onClose} className="hover:bg-gray-800 p-1.5 transition-colors">
                <X size={18} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-8">
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MasterDataModal;
