import React, { useState, useEffect } from 'react';
import Header from './components/Layout/Header';
import Sidebar from './components/Layout/Sidebar';
import KPICard from './components/Dashboard/KPICard';
import DomainTable from './components/OrgMaster/DomainTable';
import CategoryTable from './components/OrgMaster/CategoryTable';
import TypeTable from './components/OrgMaster/TypeTable';
import AssetMasterTable from './components/AssetMaster/AssetMasterTable';
import OrganisationMaster from './components/Organisation/OrganisationMaster';
import SAMDashboard from './components/SAM/SAMDashboard';
import ProcurementDashboard from './components/Procurement/ProcurementDashboard';
import InventoryDashboard from './components/Inventory/InventoryDashboard';
import FinanceDashboard from './components/Finance/FinanceDashboard';
import AllocationDashboard from './components/Allocation/AllocationDashboard';
import AuditDashboard from './components/Audit/AuditDashboard';
import MaintenanceDashboard from './components/Maintenance/MaintenanceDashboard';
import ComplianceDashboard from './components/Compliance/ComplianceDashboard';
import SettingsPane from './components/Settings/SettingsPane';
import MasterDataModal from './components/Common/MasterDataModal';
import FormDispatcher from './components/Forms/FormDispatcher';
import { ThemeProvider } from './context/ThemeContext';
import { 
  generateDomains, generateCategories, generateAssetTypes, generateAssets, 
  generateCompanies, generateBranches, generateDepartments, generateLocations,
  generateCostCenters, generateBusinessUnits, generateEmployees, generateSoftwareLicenses,
  generatePRs, generateWarehouses, generateConsumables, generateDepreciation,
  generateMaintenance, generateAllocations, generateAuditSessions, generateCompliance
} from './utils/mockData';
import { 
  NavigationModule, OrgSubTab, AssetDomain, AssetCategory, AssetType, Asset,
  Company, Branch, Department, Location, CostCenter, BusinessUnit, Employee,
  SoftwareLicense, OrganisationSubTab, SAMSubTab, ProcurementSubTab, InventorySubTab,
  FinanceSubTab, AllocationSubTab, AuditSubTab, MaintenanceSubTab, ComplianceSubTab,
  PurchaseRequisition, Warehouse, Consumable, DepreciationSchedule, MaintenanceTicket,
  AllocationRecord, AuditSession, ComplianceRecord
} from './types';
import { Plus, ShieldCheck, Layers, Tag, Database, Upload, Cpu } from 'lucide-react';

function AppContent() {
  const [activeModule, setActiveModule] = useState<NavigationModule>('Dashboard');
  const [orgSubTab, setOrgSubTab] = useState<OrgSubTab>('Asset Domain');
  const [orgMasterTab, setOrgMasterTab] = useState<OrganisationSubTab>('Company');
  const [samSubTab, setSamSubTab] = useState<SAMSubTab>('License Management');
  const [procurementSubTab, setProcurementSubTab] = useState<ProcurementSubTab>('Purchase Requisition');
  const [inventorySubTab, setInventorySubTab] = useState<InventorySubTab>('Warehouse Management');
  const [financeSubTab, setFinanceSubTab] = useState<FinanceSubTab>('Depreciation Engine');
  const [allocationSubTab, setAllocationSubTab] = useState<AllocationSubTab>('Employee Allocation');
  const [auditSubTab, setAuditSubTab] = useState<AuditSubTab>('Physical Audit');
  const [maintenanceSubTab, setMaintenanceSubTab] = useState<MaintenanceSubTab>('Preventive Maintenance');
  const [complianceSubTab, setComplianceSubTab] = useState<ComplianceSubTab>('Regulatory Compliance');
  
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  
  // State Management for all entities
  const [companies, setCompanies] = useState<Company[]>(() => generateCompanies(3));
  const [branches, setBranches] = useState<Branch[]>(() => generateBranches(companies));
  const [departments, setDepartments] = useState<Department[]>(() => generateDepartments(branches));
  const [locations, setLocations] = useState<Location[]>(() => generateLocations(branches));
  const [costCenters, setCostCenters] = useState<CostCenter[]>(() => generateCostCenters(companies));
  const [businessUnits, setBusinessUnits] = useState<BusinessUnit[]>(() => generateBusinessUnits(companies));
  const [employees, setEmployees] = useState<Employee[]>(() => generateEmployees(departments));
  const [domains, setDomains] = useState<AssetDomain[]>(() => generateDomains(8));
  const [categories, setCategories] = useState<AssetCategory[]>(() => generateCategories(12));
  const [assetTypes, setAssetTypes] = useState<AssetType[]>(() => generateAssetTypes(categories));
  const [assets, setAssets] = useState<Asset[]>(() => generateAssets(40));
  const [licenses, setLicenses] = useState<SoftwareLicense[]>(() => generateSoftwareLicenses(15));
  const [prs, setPrs] = useState<PurchaseRequisition[]>(() => generatePRs(20));
  const [warehouses, setWarehouses] = useState<Warehouse[]>(() => generateWarehouses(5));
  const [consumables, setConsumables] = useState<Consumable[]>(() => generateConsumables(15));
  const [depreciation, setDepreciation] = useState<DepreciationSchedule[]>(() => generateDepreciation(20));
  const [maintenance, setMaintenance] = useState<MaintenanceTicket[]>(() => generateMaintenance(15));
  const [allocations, setAllocations] = useState<AllocationRecord[]>(() => generateAllocations(15));
  const [audits, setAudits] = useState<AuditSession[]>(() => generateAuditSessions(10));
  const [compliance, setCompliance] = useState<ComplianceRecord[]>(() => generateCompliance(12));

  const handleFormSubmit = (formData: any) => {
    const newId = Math.random().toString(36).substr(2, 9);
    const newItem = { id: newId, ...formData };

    switch (activeModule) {
      case 'Procurement': setPrs([newItem, ...prs]); break;
      case 'Inventory': 
        if (inventorySubTab === 'Warehouse Management') setWarehouses([newItem, ...warehouses]);
        else setConsumables([newItem, ...consumables]);
        break;
      case 'Allocation': setAllocations([newItem, ...allocations]); break;
      case 'Maintenance': setMaintenance([newItem, ...maintenance]); break;
      case 'Finance': setDepreciation([newItem, ...depreciation]); break;
      case 'Audit': setAudits([newItem, ...audits]); break;
      case 'Compliance': setCompliance([newItem, ...compliance]); break;
      case 'Asset Master': setAssets([newItem, ...assets]); break;
      case 'Organisation':
        if (orgMasterTab === 'Company') setCompanies([newItem, ...companies]);
        if (orgMasterTab === 'Branch') setBranches([newItem, ...branches]);
        if (orgMasterTab === 'Employee') setEmployees([newItem, ...employees]);
        break;
      case 'SAM': setLicenses([newItem, ...licenses]); break;
      case 'Org Master':
        if (orgSubTab === 'Asset Domain') setDomains([newItem, ...domains]);
        if (orgSubTab === 'Asset Category') setCategories([newItem, ...categories]);
        if (orgSubTab === 'Asset Type') setAssetTypes([newItem, ...assetTypes]);
        break;
    }
    setIsAddModalOpen(false);
  };

  const getCurrentSubTab = () => {
    switch (activeModule) {
      case 'Organisation': return orgMasterTab;
      case 'SAM': return samSubTab;
      case 'Procurement': return procurementSubTab;
      case 'Inventory': return inventorySubTab;
      case 'Finance': return financeSubTab;
      case 'Allocation': return allocationSubTab;
      case 'Audit': return auditSubTab;
      case 'Maintenance': return maintenanceSubTab;
      case 'Compliance': return complianceSubTab;
      case 'Org Master': return orgSubTab;
      default: return 'Default';
    }
  };

  const renderModuleContent = () => {
    switch (activeModule) {
      case 'Dashboard':
        return (
          <div className="flex-1 p-6 overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <KPICard label="Total Asset Value" value="12.4M" trend={2.4} icon={Database} accent="text-blue-500" />
              <KPICard label="Active Allocations" value={allocations.length} trend={5.1} icon={ShieldCheck} accent="text-green-500" />
              <KPICard label="Pending PRs" value={prs.filter(p => p.status === 'Pending Approval').length} trend={-1.2} icon={Tag} accent="text-amber-500" />
              <KPICard label="Compliance Rate" value="94%" trend={0.5} icon={ShieldCheck} accent="text-purple-500" />
            </div>
            <div className="bg-white dark:bg-enterprise-dark border border-[#E5E7EB] dark:border-enterprise-border p-4">
              <h2 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-4">Recent Global Activity</h2>
              <AssetMasterTable assets={assets.slice(0, 10)} onManageLifecycle={() => {}} />
            </div>
          </div>
        );
      case 'Organisation':
        return <OrganisationMaster companies={companies} branches={branches} departments={departments} locations={locations} costCenters={costCenters} businessUnits={businessUnits} employees={employees} activeTab={orgMasterTab} onTabChange={setOrgMasterTab} onAdd={() => setIsAddModalOpen(true)} />;
      case 'SAM':
        return <SAMDashboard licenses={licenses} activeTab={samSubTab} onTabChange={setSamSubTab} onAdd={() => setIsAddModalOpen(true)} />;
      case 'Procurement':
        return <ProcurementDashboard prs={prs} activeTab={procurementSubTab} onTabChange={setProcurementSubTab} onAdd={() => setIsAddModalOpen(true)} />;
      case 'Inventory':
        return <InventoryDashboard warehouses={warehouses} consumables={consumables} activeTab={inventorySubTab} onTabChange={setInventorySubTab} onAdd={() => setIsAddModalOpen(true)} />;
      case 'Allocation':
        return <AllocationDashboard allocations={allocations} activeTab={allocationSubTab} onTabChange={setAllocationSubTab} onAdd={() => setIsAddModalOpen(true)} />;
      case 'Audit':
        return <AuditDashboard sessions={audits} activeTab={auditSubTab} onTabChange={setAuditSubTab} onAdd={() => setIsAddModalOpen(true)} />;
      case 'Maintenance':
        return <MaintenanceDashboard tickets={maintenance} activeTab={maintenanceSubTab} onTabChange={setMaintenanceSubTab} onAdd={() => setIsAddModalOpen(true)} />;
      case 'Compliance':
        return <ComplianceDashboard records={compliance} activeTab={complianceSubTab} onTabChange={setComplianceSubTab} onAdd={() => setIsAddModalOpen(true)} />;
      case 'Finance':
        return <FinanceDashboard schedules={depreciation} activeTab={financeSubTab} onTabChange={setFinanceSubTab} onAdd={() => setIsAddModalOpen(true)} />;
      case 'Org Master':
        return (
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="h-12 bg-white dark:bg-enterprise-dark border-b border-[#E5E7EB] dark:border-enterprise-border flex items-center justify-between px-6 shrink-0">
              <div className="flex items-center gap-4">
                <h1 className="text-sm font-bold uppercase tracking-widest text-[#111827] dark:text-white">Org Master</h1>
                <div className="h-4 w-px bg-gray-300 dark:bg-enterprise-border"></div>
                <div className="flex gap-1">
                  {(['Asset Domain', 'Asset Category', 'Asset Type'] as OrgSubTab[]).map((tab) => (
                    <button key={tab} onClick={() => setOrgSubTab(tab)} className={`px-3 py-1 text-[10px] font-bold uppercase tracking-tighter transition-colors ${orgSubTab === tab ? 'bg-[#1E3A8A] text-white' : 'text-gray-400 hover:text-gray-600'}`}>{tab}</button>
                  ))}
                </div>
              </div>
              <button onClick={() => setIsAddModalOpen(true)} className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1E3A8A] text-white text-[10px] font-bold uppercase tracking-wider hover:bg-blue-900"><Plus size={14} /> Add {orgSubTab}</button>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 shrink-0">
              <KPICard label="Active Domains" value={domains.length} trend={0.0} icon={Layers} accent="text-blue-500" />
              <KPICard label="Categories" value={categories.length} trend={0.0} icon={Tag} accent="text-teal-500" />
              <KPICard label="Asset Types" value={assetTypes.length} trend={0.0} icon={Cpu} accent="text-purple-500" />
              <KPICard label="Master Compliance" value="100%" trend={0.0} icon={ShieldCheck} accent="text-green-500" />
            </div>
            <div className="px-6 pb-6 flex-1 flex flex-col min-h-0">
              {orgSubTab === 'Asset Domain' ? <DomainTable domains={domains} /> : orgSubTab === 'Asset Category' ? <CategoryTable categories={categories} /> : <TypeTable types={assetTypes} />}
            </div>
          </div>
        );
      case 'Asset Master':
        return (
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="h-12 bg-white dark:bg-enterprise-dark border-b border-[#E5E7EB] dark:border-enterprise-border flex items-center justify-between px-6 shrink-0">
              <div className="flex items-center gap-4">
                <h1 className="text-sm font-bold uppercase tracking-widest text-[#111827] dark:text-white">Asset Master</h1>
                <div className="h-4 w-px bg-gray-300 dark:bg-enterprise-border"></div>
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter">Global Inventory</span>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1.5 px-3 py-1.5 border border-[#E5E7EB] dark:border-enterprise-border text-[10px] font-bold uppercase tracking-wider hover:bg-gray-50 dark:text-gray-300"><Upload size={14} /> Bulk Upload</button>
                <button onClick={() => setIsAddModalOpen(true)} className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1E3A8A] text-white text-[10px] font-bold uppercase tracking-wider hover:bg-blue-900"><Plus size={14} /> Asset Registration</button>
              </div>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 shrink-0">
              <KPICard label="Total Assets" value={assets.length} trend={0.0} icon={Database} accent="text-blue-500" />
              <KPICard label="Active Inventory" value={assets.length - 5} trend={0.0} icon={ShieldCheck} accent="text-green-500" />
              <KPICard label="Software/Cloud" value={12} trend={0.0} icon={Cpu} accent="text-purple-500" />
              <KPICard label="Total Value" value="4.2M" trend={0.0} icon={Tag} accent="text-teal-500" />
            </div>
            <div className="px-6 pb-6 flex-1 flex flex-col min-h-0">
              <AssetMasterTable assets={assets} onManageLifecycle={() => {}} />
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#F9FAFB] dark:bg-enterprise-darker text-[#111827] dark:text-slate-100 font-sans overflow-hidden">
      <Header onOpenSettings={() => setIsSettingsOpen(true)} activeModule={activeModule} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar activeModule={activeModule} onNavigate={setActiveModule} onOpenSettings={() => setIsSettingsOpen(true)} />
        <main className="flex-1 flex flex-col overflow-hidden">{renderModuleContent()}</main>
      </div>
      <SettingsPane isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
      <MasterDataModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title={`New ${activeModule} Entry`}>
        <FormDispatcher 
          module={activeModule} 
          subTab={getCurrentSubTab()} 
          data={{ domains, categories, assetTypes, assets, companies, branches, departments, employees, licenses }}
          onSubmit={handleFormSubmit}
          onCancel={() => setIsAddModalOpen(false)}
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
