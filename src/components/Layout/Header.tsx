import React from 'react';
import { ChevronDown, Bell, Globe, Clock, Building2, Settings, Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { NavigationModule } from '../../types';

interface HeaderProps {
  onOpenSettings: () => void;
  activeModule: NavigationModule;
}

const Header: React.FC<HeaderProps> = ({ onOpenSettings, activeModule }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="h-10 bg-[#111827] text-white flex items-center justify-between px-4 border-b border-gray-800 z-50 shrink-0">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 border-r border-gray-700 pr-6">
          <Building2 size={16} className="text-blue-400" />
          <span className="text-xs font-bold tracking-widest uppercase">EAMS Global</span>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Path:</span>
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-medium text-gray-300 uppercase">Enterprise</span>
            <span className="text-gray-600">/</span>
            <span className="text-[11px] font-bold text-blue-400 uppercase">{activeModule}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4 text-gray-400 border-r border-gray-700 pr-6">
          <div className="flex items-center gap-1.5">
            <Globe size={14} />
            <span className="text-[10px] uppercase font-semibold">AED / GST</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock size={14} />
            <span className="text-[10px] uppercase font-semibold">2025-05-20 14:22</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button onClick={toggleTheme} className="text-gray-400 hover:text-white transition-colors p-1">
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>
          <div className="relative cursor-pointer">
            <Bell size={16} className="text-gray-400 hover:text-white transition-colors" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 border border-[#111827]"></span>
          </div>
          <button onClick={onOpenSettings} className="text-gray-400 hover:text-white transition-colors p-1">
            <Settings size={16} />
          </button>
        </div>
        
        <div className="flex items-center gap-2 pl-2 border-l border-gray-700">
          <div className="w-6 h-6 bg-blue-900 flex items-center justify-center text-[10px] font-bold">JD</div>
          <span className="text-[11px] font-medium hidden md:block">J. Davenport</span>
          <ChevronDown size={12} className="text-gray-500" />
        </div>
      </div>
    </header>
  );
};

export default Header;
