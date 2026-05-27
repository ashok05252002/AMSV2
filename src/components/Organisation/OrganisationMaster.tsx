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
import { Building2, Plus, Users, MapPin, Briefcase, ShieldCheck } from 'lucide-react';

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

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="h-12 bg-white dark:bg-enterprise-dark border-b border-[#E5E7EB] dark:border-enterprise-border flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-4">
          <h1 className="text-sm font-bold uppercase tracking-widest text-[#111827] dark:text-white">Organisation</h1>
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
            <Plus size={14} /> Add {activeTab}
          </button>
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 shrink-0">
        <KPICard label="Legal Entities" value={companies.length} trend={0.0} icon={Building2} accent="text-blue-500" />
        <KPICard label="Global Branches" value={branches.length} trend={0.0} icon={MapPin} accent="text-teal-500" />
        <KPICard label="Total Employees" value={employees.length} trend={0.0} icon={Users} accent="text-purple-500" />
        <KPICard label="Hierarchy Health" value="100%" trend={0.0} icon={ShieldCheck} accent="text-green-500" />
      </div>

      <div className="px-6 pb-6 flex-1 flex flex-col min-h-0">
        {renderContent()}
      </div>
    </div>
  );
};

export default OrganisationMaster;
