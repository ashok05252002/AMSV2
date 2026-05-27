import React from 'react';
import { InventorySubTab, Warehouse, Consumable } from '../../types';
import KPICard from '../Dashboard/KPICard';
import { Package, Plus, Warehouse as WarehouseIcon, AlertTriangle, BarChart, MapPin } from 'lucide-react';

interface InventoryDashboardProps {
  warehouses: Warehouse[];
  consumables: Consumable[];
  activeTab: InventorySubTab;
  onTabChange: (tab: InventorySubTab) => void;
  onAdd: () => void;
}

const InventoryDashboard: React.FC<InventoryDashboardProps> = ({ 
  warehouses, 
  consumables,
  activeTab, 
  onTabChange, 
  onAdd 
}) => {
  const tabs: InventorySubTab[] = [
    'Warehouse Management', 'Consumables', 'Stock Transfer', 'Reorder Management'
  ];

  const lowStock = consumables.filter(c => c.stockLevel <= c.threshold).length;

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="h-12 bg-white dark:bg-enterprise-dark border-b border-[#E5E7EB] dark:border-enterprise-border flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-4">
          <h1 className="text-sm font-bold uppercase tracking-widest text-[#111827] dark:text-white">Inventory</h1>
          <div className="h-4 w-px bg-gray-300 dark:bg-enterprise-border"></div>
          <div className="flex gap-1 overflow-x-auto no-scrollbar max-w-2xl">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => onTabChange(tab)}
                className={`px-3 py-1 text-[10px] font-bold uppercase tracking-tighter transition-colors whitespace-nowrap ${
                  activeTab === tab ? 'bg-[#1E3A8A] text-white' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={onAdd} className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1E3A8A] text-white text-[10px] font-bold uppercase tracking-wider hover:bg-blue-900">
            <Plus size={14} /> Add {activeTab === 'Consumables' ? 'Stock' : 'Warehouse'}
          </button>
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 shrink-0">
        <KPICard label="Total Hubs" value={warehouses.length} trend={0.0} icon={WarehouseIcon} accent="text-blue-500" />
        <KPICard label="Low Stock" value={lowStock} trend={12.5} icon={AlertTriangle} accent="text-red-500" />
        <KPICard label="Valuation" value="1.2M" trend={4.2} icon={BarChart} accent="text-teal-500" />
        <KPICard label="Utilization" value="74%" trend={-2.1} icon={MapPin} accent="text-purple-500" />
      </div>

      <div className="px-6 pb-6 flex-1 flex flex-col min-h-0">
        <div className="bg-white dark:bg-enterprise-dark border border-[#E5E7EB] dark:border-enterprise-border overflow-hidden flex-1 flex flex-col">
          <div className="overflow-x-auto">
            {activeTab === 'Warehouse Management' ? (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 dark:bg-enterprise-darker border-b border-[#E5E7EB] dark:border-enterprise-border">
                    <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">WH Code</th>
                    <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Warehouse Name</th>
                    <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Branch</th>
                    <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Manager</th>
                    <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Utilization</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB] dark:divide-enterprise-border">
                  {warehouses.map((wh) => (
                    <tr key={wh.id} className="hover:bg-gray-50 dark:hover:bg-enterprise-darker transition-colors">
                      <td className="px-4 py-2 text-[11px] font-mono font-bold text-blue-800 dark:text-blue-400">{wh.code}</td>
                      <td className="px-4 py-2 text-[11px] font-semibold text-gray-900 dark:text-gray-200">{wh.name}</td>
                      <td className="px-4 py-2 text-[11px] text-gray-600 dark:text-gray-400">{wh.branch}</td>
                      <td className="px-4 py-2 text-[11px] text-gray-600 dark:text-gray-400">{wh.manager}</td>
                      <td className="px-4 py-2">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1.5 bg-gray-100 dark:bg-enterprise-darker rounded-full overflow-hidden">
                            <div 
                              className={`h-full ${wh.utilization > 90 ? 'bg-red-500' : 'bg-blue-600'}`} 
                              style={{ width: `${wh.utilization}%` }}
                            />
                          </div>
                          <span className="text-[10px] font-bold text-gray-500">{wh.utilization}%</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 dark:bg-enterprise-darker border-b border-[#E5E7EB] dark:border-enterprise-border">
                    <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Item Name</th>
                    <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Category</th>
                    <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Stock Level</th>
                    <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Threshold</th>
                    <th className="px-4 py-2 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Last Restocked</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB] dark:divide-enterprise-border">
                  {consumables.map((c) => (
                    <tr key={c.id} className="hover:bg-gray-50 dark:hover:bg-enterprise-darker transition-colors">
                      <td className="px-4 py-2 text-[11px] font-semibold text-gray-900 dark:text-gray-200">{c.name}</td>
                      <td className="px-4 py-2 text-[11px] text-gray-600 dark:text-gray-400">{c.category}</td>
                      <td className="px-4 py-2">
                        <span className={`text-[11px] font-bold ${c.stockLevel <= c.threshold ? 'text-red-600' : 'text-green-600'}`}>
                          {c.stockLevel} {c.unit}
                        </span>
                      </td>
                      <td className="px-4 py-2 text-[11px] text-gray-500">{c.threshold}</td>
                      <td className="px-4 py-2 text-[11px] text-gray-500">{c.lastRestocked}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InventoryDashboard;
