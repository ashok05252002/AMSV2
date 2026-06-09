import React from 'react';
import { 
  Rocket, Building2, Database, ShoppingCart, 
  Package, UserPlus, ShieldCheck, Wrench, 
  DollarSign, ClipboardCheck, ShieldAlert, LogOut 
} from 'lucide-react';
import { NavigationModule } from '../../types';

interface SidebarProps {
  activeModule: NavigationModule;
  onNavigate: (module: NavigationModule) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeModule, onNavigate }) => {
  const menuItems: { icon: any; label: string; id: NavigationModule }[] = [
    { icon: Rocket, label: 'Dash', id: 'Dashboard' },
    { icon: Building2, label: 'Org', id: 'Organisation' },
    { icon: Database, label: 'Assets', id: 'Asset Master' },
    { icon: ShoppingCart, label: 'Procure', id: 'Procurement' },
    { icon: Package, label: 'Inv', id: 'Inventory' },
    { icon: UserPlus, label: 'Alloc', id: 'Allocation' },
    { icon: ShieldCheck, label: 'SAM', id: 'SAM' },
    { icon: Wrench, label: 'Maint', id: 'Maintenance' },
    { icon: DollarSign, label: 'Finance', id: 'Finance' },
    { icon: ClipboardCheck, label: 'Audit', id: 'Audit' },
    { icon: ShieldAlert, label: 'Compl', id: 'Compliance' },
  ];

  return (
    <aside className="w-24 bg-white border-r border-gray-100 flex flex-col z-40 shrink-0">
      <div className="flex-1 py-6 flex flex-col items-center gap-3 overflow-y-auto no-scrollbar">
        {menuItems.map((item) => (
          <button 
            key={item.id}
            onClick={() => onNavigate(item.id)}
            title={item.id}
            className={`flex flex-col items-center justify-center w-16 h-16 rounded-2xl transition-all duration-300 gap-1 shrink-0 ${
              activeModule === item.id 
                ? 'text-[#4F46E5] bg-indigo-50 shadow-sm' 
                : 'text-gray-300 hover:text-gray-500 hover:bg-gray-50'
            }`}
          >
            <item.icon size={24} strokeWidth={activeModule === item.id ? 2.5 : 1.5} />
            <span className="text-[9px] font-black uppercase tracking-tighter truncate w-full text-center px-1">
              {item.label}
            </span>
          </button>
        ))}
      </div>

      <div className="py-6 border-t border-gray-50 flex flex-col items-center">
        <button className="flex flex-col items-center justify-center w-16 h-16 rounded-2xl text-gray-300 hover:text-rose-500 hover:bg-rose-50 transition-all gap-1">
          <LogOut size={24} />
          <span className="text-[9px] font-black uppercase tracking-tight">Exit</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
