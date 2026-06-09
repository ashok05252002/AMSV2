import React, { useState } from 'react';
import Header from './components/Layout/Header';
import Sidebar from './components/Layout/Sidebar';
import GreetingCard from './components/Dashboard/GreetingCard';
import CalendarCard from './components/Dashboard/CalendarCard';
import NotificationCard from './components/Dashboard/NotificationCard';
import MasterDataModal from './components/Common/MasterDataModal';
import FormDispatcher from './components/Forms/FormDispatcher';
import { ThemeProvider } from './context/ThemeContext';
import { NavigationModule, OrganisationSubTab } from './types';
import { Cake, Sparkles, FileText } from 'lucide-react';

// Import all module dashboards
import AssetMasterTable from './components/AssetMaster/AssetMasterTable';
import OrganisationMaster from './components/Organisation/OrganisationMaster';
import ProcurementDashboard from './components/Procurement/ProcurementDashboard';
import InventoryDashboard from './components/Inventory/InventoryDashboard';
import AllocationDashboard from './components/Allocation/AllocationDashboard';
import SAMDashboard from './components/SAM/SAMDashboard';
import MaintenanceDashboard from './components/Maintenance/MaintenanceDashboard';
import FinanceDashboard from './components/Finance/FinanceDashboard';
import AuditDashboard from './components/Audit/AuditDashboard';
import ComplianceDashboard from './components/Compliance/ComplianceDashboard';

import { 
  generateAssets, generateCompanies, generateBranches, generateDepartments, 
  generateLocations, generateCostCenters, generateBusinessUnits, generateEmployees,
  generatePRs, generateWarehouses, generateConsumables, generateAllocations,
  generateSoftwareLicenses, generateMaintenance, generateDepreciation, generateAuditSessions,
  generateCompliance, generateDomains, generateCategories, generateAssetTypes
} from './utils/mockData';

function AppContent() {
  const [activeModule, setActiveModule] = useState<NavigationModule>('Dashboard');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeOrgTab, setActiveOrgTab] = useState<OrganisationSubTab>('Company');
  const [activeSubTab, setActiveSubTab] = useState<string>('');

  // Mock data states
  const [assets] = useState(() => generateAssets(20));
  const [companies] = useState(() => generateCompanies(3));
  const [branches] = useState(() => generateBranches(companies));
  const [departments] = useState(() => generateDepartments(branches));
  const [locations] = useState(() => generateLocations(branches));
  const [costCenters] = useState(() => generateCostCenters(companies));
  const [businessUnits] = useState(() => generateBusinessUnits(companies));
  const [employees] = useState(() => generateEmployees(departments));
  const [prs] = useState(() => generatePRs(10));
  const [warehouses] = useState(() => generateWarehouses(5));
  const [consumables] = useState(() => generateConsumables(15));
  const [allocations] = useState(() => generateAllocations(12));
  const [licenses] = useState(() => generateSoftwareLicenses(8));
  const [tickets] = useState(() => generateMaintenance(10));
  const [schedules] = useState(() => generateDepreciation(15));
  const [auditSessions] = useState(() => generateAuditSessions(6));
  const [complianceRecords] = useState(() => generateCompliance(10));
  const [domains] = useState(() => generateDomains(4));
  const [categories] = useState(() => generateCategories(8));
  const [assetTypes] = useState(() => generateAssetTypes(categories));

  const handleAddAction = (subTab: string) => {
    setActiveSubTab(subTab);
    setIsModalOpen(true);
  };

  const renderDashboard = () => (
    <div className="flex-1 p-8 overflow-y-auto bg-[#F9FAFB] no-scrollbar">
      <div className="max-w-[1600px] mx-auto space-y-8">
        {/* Top Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[400px]">
          <div className="lg:col-span-4">
            <GreetingCard />
          </div>
          <div className="lg:col-span-4">
            <CalendarCard />
          </div>
          <div className="lg:col-span-4">
            <div className="dashboard-card h-full p-6">
              <div className="flex items-center gap-2 mb-6">
                <FileText size={18} className="text-gray-400" />
                <h3 className="font-bold text-gray-800">Document</h3>
              </div>
              <div className="h-full flex flex-col items-center justify-center text-gray-300 gap-4">
                <div className="w-20 h-20 rounded-full bg-gray-50 flex items-center justify-center">
                  <FileText size={32} />
                </div>
                <span className="italic text-sm">No documents available</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[400px]">
          <div className="lg:col-span-4">
            <NotificationCard />
          </div>
          <div className="lg:col-span-4">
            <div className="dashboard-card h-full p-6">
              <div className="flex items-center gap-2 mb-8">
                <Cake size={18} className="text-gray-400" />
                <h3 className="font-bold text-gray-800">Upcoming Birthday</h3>
              </div>
              
              <div className="space-y-4">
                {[
                  { name: 'Murali SI', date: '15th June', days: 'In 7 days', initial: 'M' },
                  { name: 'Sarah Connor', date: '18th June', days: 'In 10 days', initial: 'S' }
                ].map((bday, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-indigo-50 transition-colors cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-[#3A7BD5] flex items-center justify-center text-white font-bold">
                        {bday.initial}
                      </div>
                      <div>
                        <div className="font-bold text-gray-800">{bday.name}</div>
                        <div className="text-xs text-gray-400 font-medium">{bday.date}</div>
                      </div>
                    </div>
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-tighter">{bday.days}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="lg:col-span-4">
            <div className="dashboard-card h-full p-6">
              <div className="flex items-center gap-2 mb-6">
                <Sparkles size={18} className="text-gray-400" />
                <h3 className="font-bold text-gray-800">Work Anniversary</h3>
              </div>
              <div className="h-full flex flex-col items-center justify-center text-gray-300 gap-4">
                 <div className="w-20 h-20 rounded-full bg-gray-50 flex items-center justify-center">
                  <Sparkles size={32} />
                </div>
                <span className="italic text-sm">No anniversaries this week</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderModuleContent = () => {
    switch (activeModule) {
      case 'Dashboard':
        return renderDashboard();
      case 'Organisation':
        return (
          <OrganisationMaster 
            companies={companies} 
            branches={branches} 
            departments={departments} 
            locations={locations} 
            costCenters={costCenters} 
            businessUnits={businessUnits} 
            employees={employees} 
            activeTab={activeOrgTab} 
            onTabChange={setActiveOrgTab} 
            onAdd={() => handleAddAction(activeOrgTab)} 
          />
        );
      case 'Asset Master':
        return (
          <div className="flex-1 p-8 bg-[#F9FAFB] overflow-hidden flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Asset Management</h2>
              <button onClick={() => handleAddAction('Asset Master')} className="px-4 py-2 bg-[#4F46E5] text-white rounded-xl font-bold text-sm shadow-lg shadow-indigo-200">
                Register New Asset
              </button>
            </div>
            <AssetMasterTable assets={assets} onManageLifecycle={() => {}} />
          </div>
        );
      case 'Procurement':
        return <ProcurementDashboard prs={prs} activeTab="Purchase Requisition" onTabChange={() => {}} onAdd={() => handleAddAction('Purchase Requisition')} />;
      case 'Inventory':
        return <InventoryDashboard warehouses={warehouses} consumables={consumables} activeTab="Warehouse Management" onTabChange={() => {}} onAdd={() => handleAddAction('Warehouse Management')} />;
      case 'Allocation':
        return <AllocationDashboard allocations={allocations} activeTab="Employee Allocation" onTabChange={() => {}} onAdd={() => handleAddAction('Employee Allocation')} />;
      case 'SAM':
        return <SAMDashboard licenses={licenses} activeTab="License Management" onTabChange={() => {}} onAdd={() => handleAddAction('License Management')} />;
      case 'Maintenance':
        return <MaintenanceDashboard tickets={tickets} activeTab="Preventive Maintenance" onTabChange={() => {}} onAdd={() => handleAddAction('Preventive Maintenance')} />;
      case 'Finance':
        return <FinanceDashboard schedules={schedules} activeTab="Asset Capitalization" onTabChange={() => {}} onAdd={() => handleAddAction('Asset Capitalization')} />;
      case 'Audit':
        return <AuditDashboard sessions={auditSessions} activeTab="Physical Audit" onTabChange={() => {}} onAdd={() => handleAddAction('Physical Audit')} />;
      case 'Compliance':
        return <ComplianceDashboard records={complianceRecords} activeTab="Regulatory Compliance" onTabChange={() => {}} onAdd={() => handleAddAction('Regulatory Compliance')} />;
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white text-[#111827] font-sans overflow-hidden">
      <Header onOpenSettings={() => {}} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar activeModule={activeModule} onNavigate={setActiveModule} />
        <main className="flex-1 flex flex-col overflow-hidden bg-[#F9FAFB]">
          {renderModuleContent()}
        </main>
      </div>

      <MasterDataModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={`New ${activeSubTab || activeModule}`}
      >
        <FormDispatcher 
          module={activeModule} 
          subTab={activeSubTab} 
          data={{ domains, categories, assetTypes, assets, companies, branches, departments, employees, licenses }} 
          onSubmit={(data) => {
            console.log('Form Submitted:', data);
            setIsModalOpen(false);
          }} 
          onCancel={() => setIsModalOpen(false)} 
        />
      </MasterDataModal>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
