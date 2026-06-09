import React from 'react';
import { Bell, Moon, Sun, VolumeX, Search } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

interface HeaderProps {
  onOpenSettings: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenSettings }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="h-16 bg-white flex items-center justify-between px-6 z-50 shrink-0">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white flex items-center justify-center">
            <img src="https://i.ibb.co/HLfD5wgf/dualite-favicon.png" alt="Logo" className="w-8 h-8" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-black tracking-tighter text-[#1e293b] leading-none">iProAT Solutions</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4 text-gray-500">
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <VolumeX size={20} />
          </button>
          <button onClick={toggleTheme} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <div className="relative">
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Bell size={20} />
            </button>
            <span className="absolute top-1 right-1 w-5 h-5 bg-[#4F46E5] text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white">
              4
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-3 pl-4 border-l border-gray-100">
          <div className="w-10 h-10 rounded-full bg-[#4F46E5] flex items-center justify-center text-white font-bold text-sm">
            JD
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
