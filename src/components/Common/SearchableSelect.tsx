import React, { useState, useRef, useEffect } from 'react';
import { Search, ChevronDown, X } from 'lucide-react';

interface Option {
  id: string;
  label: string;
  subLabel?: string;
}

interface SearchableSelectProps {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label: string;
  required?: boolean;
}

const SearchableSelect: React.FC<SearchableSelectProps> = ({ 
  options, 
  value, 
  onChange, 
  placeholder, 
  label,
  required 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find(opt => opt.label === value);

  const filteredOptions = options.filter(opt => 
    opt.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
    opt.subLabel?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="space-y-1.5 relative" ref={containerRef}>
      <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 flex items-center justify-between cursor-pointer hover:border-blue-800 transition-colors"
      >
        <span className={value ? 'text-gray-900 dark:text-gray-200' : 'text-gray-400'}>
          {value || placeholder}
        </span>
        <ChevronDown size={14} className={`text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </div>

      {isOpen && (
        <div className="absolute z-50 w-full mt-0 bg-white dark:bg-enterprise-dark border border-blue-800 shadow-xl flex flex-col max-h-60">
          <div className="p-2 border-b border-[#E5E7EB] dark:border-enterprise-border bg-gray-50 dark:bg-enterprise-darker flex items-center gap-2">
            <Search size={12} className="text-gray-400" />
            <input 
              autoFocus
              type="text"
              placeholder="Search..."
              className="bg-transparent border-none outline-none text-[11px] w-full dark:text-gray-200"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onClick={(e) => e.stopPropagation()}
            />
            {searchTerm && (
              <button onClick={() => setSearchTerm('')} className="text-gray-400 hover:text-gray-600">
                <X size={12} />
              </button>
            )}
          </div>
          
          <div className="overflow-y-auto flex-1 custom-scrollbar">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((opt) => (
                <div 
                  key={opt.id}
                  onClick={() => {
                    onChange(opt.label);
                    setIsOpen(false);
                    setSearchTerm('');
                  }}
                  className={`px-3 py-2 cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-900/20 flex flex-col gap-0.5 border-b border-gray-50 dark:border-enterprise-border last:border-0 ${
                    value === opt.label ? 'bg-blue-50 dark:bg-blue-900/30' : ''
                  }`}
                >
                  <span className="text-[11px] font-bold text-gray-900 dark:text-gray-100">{opt.label}</span>
                  {opt.subLabel && <span className="text-[9px] text-gray-500 dark:text-gray-400 uppercase tracking-tighter">{opt.subLabel}</span>}
                </div>
              ))
            ) : (
              <div className="px-3 py-4 text-center text-[10px] text-gray-400 uppercase tracking-widest">
                No results found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchableSelect;
