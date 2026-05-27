import React from 'react';
import { NavigationModule } from '../../types';
import PRForm from './Procurement/PRForm';
import AssetRegistrationForm from '../AssetMaster/AssetRegistrationForm';
import CompanyForm from '../Organisation/CompanyForm';
import BranchForm from '../Organisation/BranchForm';
import EmployeeForm from '../Organisation/EmployeeForm';
import LicenseForm from '../SAM/LicenseForm';
import WarehouseForm from './Inventory/WarehouseForm';
import ConsumableForm from './Inventory/ConsumableForm';
import AllocationForm from './Allocation/AllocationForm';
import MaintenanceForm from './Maintenance/MaintenanceForm';
import AuditForm from './Audit/AuditForm';
import ComplianceForm from './Compliance/ComplianceForm';
import FinanceForm from './Finance/FinanceForm';

interface FormDispatcherProps {
  module: NavigationModule;
  subTab: string;
  data: any;
  onSubmit: (formData: any) => void;
  onCancel: () => void;
}

const FormDispatcher: React.FC<FormDispatcherProps> = ({ module, subTab, data, onSubmit, onCancel }) => {
  switch (module) {
    case 'Procurement':
      return <PRForm onSubmit={onSubmit} onCancel={onCancel} />;
    case 'Inventory':
      if (subTab === 'Warehouse Management') return <WarehouseForm onSubmit={onSubmit} onCancel={onCancel} />;
      return <ConsumableForm onSubmit={onSubmit} onCancel={onCancel} />;
    case 'Allocation':
      return <AllocationForm onSubmit={onSubmit} onCancel={onCancel} />;
    case 'Maintenance':
      return <MaintenanceForm onSubmit={onSubmit} onCancel={onCancel} />;
    case 'Finance':
      return <FinanceForm onSubmit={onSubmit} onCancel={onCancel} />;
    case 'Audit':
      return <AuditForm onSubmit={onSubmit} onCancel={onCancel} />;
    case 'Compliance':
      return <ComplianceForm onSubmit={onSubmit} onCancel={onCancel} />;
    case 'Asset Master':
      return (
        <AssetRegistrationForm 
          domains={data.domains} 
          categories={data.categories} 
          assetTypes={data.assetTypes} 
          existingAssets={data.assets} 
          onSubmit={onSubmit} 
          onCancel={onCancel} 
        />
      );
    case 'Organisation':
      if (subTab === 'Company') return <CompanyForm existingCompanies={data.companies} onSubmit={onSubmit} onCancel={onCancel} />;
      if (subTab === 'Branch') return <BranchForm companies={data.companies} employees={data.employees} existingBranches={data.branches} onSubmit={onSubmit} onCancel={onCancel} />;
      if (subTab === 'Employee') return <EmployeeForm departments={data.departments} existingEmployees={data.employees} onSubmit={onSubmit} onCancel={onCancel} />;
      break;
    case 'SAM':
      return <LicenseForm existingLicenses={data.licenses} onSubmit={onSubmit} onCancel={onCancel} />;
  }

  return (
    <div className="p-8 text-center text-gray-500 italic text-[11px] uppercase tracking-widest border border-dashed border-gray-300">
      Form initialization for {module} - {subTab}
    </div>
  );
};

export default FormDispatcher;
