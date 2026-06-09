import React from 'react';
import { OrganisationSubTab, Company, Branch, Department, Location, CostCenter, BusinessUnit, Employee } from '../../types';
import CompanyTable from './CompanyTable';
import BranchTable from './BranchTable';
import DepartmentTable from './DepartmentTable';
import LocationTable from './LocationTable';
import CostCenterTable from './CostCenterTable';
import BusinessUnitTable from './BusinessUnitTable';
import EmployeeTable from './EmployeeTable';
import KPICard from '../Dashboard/KPICard';
import { Building2, Plus, Users, MapPin, Briefcase, ShieldCheck, Search } from 'lucide-react';

interface OrganisationMasterProps {
  companies: Company[];
  branches: Branch[];
  departments: Department[];
  locations: Location[];
  costCenters: CostCenter[];
  businessUnits: BusinessUnit[];
  employees: Employee[];
  activeTab: OrganisationSubTab;
  onTabChange: (tab: OrganisationSubTab) => void;
  onAdd: () => void;
}

const OrganisationMaster: React.FC<OrganisationMasterProps> = ({ 
  companies, 
  branches, 
  departments,
  locations,
  costCenters,
  businessUnits,
  employees,
  activeTab, 
  onTabChange, 
  onAdd 
}) => {
  const tabs: OrganisationSubTab[] = [
    'Company', 'Branch', 'Department', 'Location', 'Cost Center', 'Business Unit', 'Employee'
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'Company':
        return <CompanyTable companies={companies} />;
      case 'Branch':
        return <BranchTable branches={branches} />;
      case 'Department':
        return <DepartmentTable departments={departments} />;
      case 'Location':
        return <LocationTable locations={locations} />;
      case 'Cost Center':
        return <CostCenterTable costCenters={costCenters} />;
      case 'Business Unit':
        return <BusinessUnitTable businessUnits={businessUnits} />;
      case 'Employee':
        return <EmployeeTable employees={employees} />;
      default:
        return null;
    }
  };

  const getKPIData = () => {
    switch (activeTab) {
      case 'Branch': return { label: 'Active Branches', value: branches.length, icon: MapPin };
      case 'Department': return { label: 'Total Depts', value: departments.length, icon: Briefcase };
      case 'Employee': return { label: 'Total Staff', value: employees.length, icon: Users };
      default: return { label: 'Legal Entities', value: companies.length, icon: Building2 };
    }
  };

  const kpi = getKPIData();

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F9FAFB] p-8">
      <div className="max-w-[1600px] mx-auto w-full flex flex-col h-full space-y-6">
        {/* Header Section */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-black text-gray-800 tracking-tight">Organisation Master</h1>
            <p className="text-gray-400 font-medium text-sm">Manage your corporate structure and workforce</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder={`Search ${activeTab}...`} 
                className="pl-10 pr-4 py-2 bg-white border border-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 w-64 shadow-sm"
              />
            </div>
            <button 
              onClick={onAdd}
              className="px-6 py-2.5 bg-[#4F46E5] text-white rounded-xl font-bold text-sm shadow-lg shadow-indigo-100 flex items-center gap-2 hover:bg-indigo-600 transition-colors"
            >
              <Plus size={18} /> Add {activeTab}
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 bg-white p-1.5 rounded-2xl shadow-sm border border-gray-50 overflow-x-auto no-scrollbar shrink-0">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => onTabChange(tab)}
              className={`px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                activeTab === tab 
                  ? 'bg-[#4F46E5] text-white shadow-md shadow-indigo-100' 
                  : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0">
          <KPICard label={kpi.label} value={kpi.value} trend={0.0} icon={kpi.icon} accent="text-blue-500" />
          <KPICard label="Operational Status" value="Healthy" trend={0.0} icon={ShieldCheck} accent="text-green-500" />
          <KPICard label="Data Integrity" value="99.8%" trend={0.2} icon={ShieldCheck} accent="text-indigo-500" />
          <KPICard label="Last Updated" value="Today" trend={0.0} icon={Briefcase} accent="text-purple-500" />
        </div>

        {/* Table Container */}
        <div className="flex-1 bg-white rounded-[32px] shadow-sm border border-gray-50 overflow-hidden flex flex-col">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default OrganisationMaster;
