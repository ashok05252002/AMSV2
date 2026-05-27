import React from 'react';
import { 
  LayoutDashboard, Database, Cpu, Wrench, BarChart3, ShieldCheck, Settings,
  Briefcase, Building, ShoppingCart, Package, UserPlus, ClipboardCheck
} from 'lucide-react';
import { NavigationModule } from '../../types';

interface SidebarProps {
  activeModule: NavigationModule;
  onNavigate: (module: NavigationModule) => void;
  onOpenSettings: () => void;
}

const menuItems: { icon: any; label: NavigationModule }[] = [
  { icon: LayoutDashboard, label: 'Dashboard' },
  { icon: Building, label: 'Organisation' },
  { icon: Briefcase, label: 'Org Master' },
  { icon: Database, label: 'Asset Master' },
  { icon: ShoppingCart, label: 'Procurement' },
  { icon: Package, label: 'Inventory' },
  { icon: UserPlus, label: 'Allocation' },
  { icon: Cpu, label: 'SAM' },
  { icon: Wrench, label: 'Maintenance' },
  { icon: BarChart3, label: 'Finance' },
  { icon: ClipboardCheck, label: 'Audit' },
  { icon: ShieldCheck, label: 'Compliance' },
];

const Sidebar: React.FC<SidebarProps> = ({ activeModule, onNavigate, onOpenSettings }) => {
  return (
    <aside className="w-14 hover:w-52 transition-all duration-300 bg-[#111827] border-r border-gray-800 flex flex-col z-40 group overflow-hidden shrink-0">
      <div className="flex-1 py-4 overflow-y-auto no-scrollbar">
        {menuItems.map((item, idx) => (
          <div 
            key={idx}
            onClick={() => onNavigate(item.label)}
            className={`flex items-center px-4 py-3 cursor-pointer transition-all duration-200 ${
              activeModule === item.label 
                ? 'bg-[#1E3A8A] text-white border-l-4 border-blue-400' 
                : 'text-gray-500 hover:text-white hover:bg-gray-800'
            }`}
          >
            <item.icon size={18} strokeWidth={1.5} className="min-w-[18px]" />
            <span className="ml-4 text-[11px] font-bold uppercase tracking-widest whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {item.label}
            </span>
          </div>
        ))}
      </div>

      <div className="py-4 border-t border-gray-800">
        <div 
          onClick={onOpenSettings}
          className="flex items-center px-4 py-3 cursor-pointer text-gray-500 hover:text-white hover:bg-gray-800 transition-colors"
        >
          <Settings size={18} strokeWidth={1.5} className="min-w-[18px]" />
          <span className="ml-4 text-[11px] font-bold uppercase tracking-widest whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
            Settings
          </span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
