export type AssetStatus = 
  | 'Requested' | 'Approved' | 'Purchased' | 'Registered' | 'Allocated' 
  | 'Maintained' | 'Transferred' | 'Disposed' | 'Expired' | 'Depleted' | 'Active' | 'Inactive' | 'Pending Validation';

export interface AuditLog {
  id: string;
  previousStatus: AssetStatus | 'Initial';
  newStatus: AssetStatus;
  changedBy: string;
  timestamp: string;
  comments: string;
}

export interface Asset {
  id: string;
  code: string;
  name: string;
  domain: string;
  category: string;
  type: string;
  serialNumber?: string;
  manufacturer?: string;
  purchaseDate: string;
  value: number;
  currency: string;
  status: AssetStatus;
  location: string;
  lastAudit: string;
  qrCode: string;
  auditLogs: AuditLog[];
  licenseKey?: string;
  version?: string;
  cloudRegion?: string;
  provider?: string;
  quantity?: number;
  unit?: string;
  lessor?: string;
  leaseExpiry?: string;
  rfidTag?: string;
}

export interface PurchaseRequisition {
  id: string;
  prNumber: string;
  requestDate: string;
  requestedBy: string;
  department: string;
  assetType: string;
  quantity: number;
  estimatedCost: number;
  status: 'Draft' | 'Pending Approval' | 'Approved' | 'Rejected' | 'Converted to PO';
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
}

export interface Warehouse {
  id: string;
  code: string;
  name: string;
  branch: string;
  manager: string;
  capacity: number;
  utilization: number;
  status: 'Active' | 'Inactive';
}

export interface Consumable {
  id: string;
  name: string;
  category: 'Batteries' | 'Toners' | 'Cables' | 'Office';
  stockLevel: number;
  threshold: number;
  unit: string;
  lastRestocked: string;
}

export interface AllocationRecord {
  id: string;
  assetCode: string;
  assetName: string;
  employee: string;
  department: string;
  allocationDate: string;
  returnDate?: string;
  status: 'Allocated' | 'Returned' | 'Transferred';
  acknowledgment: 'Pending' | 'Acknowledged' | 'Disputed';
}

export interface AuditSession {
  id: string;
  auditNumber: string;
  type: 'Physical' | 'RFID';
  scheduledDate: string;
  auditor: string;
  status: 'Scheduled' | 'In Progress' | 'Completed';
  varianceFound: number;
}

export interface MaintenanceTicket {
  id: string;
  ticketNumber: string;
  assetCode: string;
  type: 'Preventive' | 'Breakdown';
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  status: 'Open' | 'In Progress' | 'Completed';
  assignedTo: string;
  scheduledDate: string;
  cost: number;
}

export interface ComplianceRecord {
  id: string;
  entityName: string;
  type: 'Regulatory' | 'License' | 'Insurance';
  expiryDate: string;
  status: 'Compliant' | 'Non-Compliant' | 'Expiring Soon';
  riskScore: 'Low' | 'Medium' | 'High';
}

export interface DepreciationSchedule {
  id: string;
  assetCode: string;
  assetName: string;
  bookValue: number;
  accumulatedDepreciation: number;
  monthlyDepreciation: number;
  method: 'Straight Line' | 'Declining Balance';
}

export interface SoftwareLicense {
  id: string;
  code: string;
  name: string;
  vendor: string;
  type: string;
  licenseKey: string;
  totalLicenses: number;
  assignedLicenses: number;
  expiryDate: string;
  status: 'Compliant' | 'Non-Compliant' | 'Expiring Soon';
}

export type NavigationModule = 
  | 'Dashboard' | 'Organisation' | 'Org Master' | 'Asset Master' 
  | 'Procurement' | 'Inventory' | 'Allocation' | 'SAM' 
  | 'Maintenance' | 'Finance' | 'Audit' | 'Compliance';

export type ProcurementSubTab = 'Purchase Requisition' | 'RFQ Management' | 'Vendor Comparison' | 'Purchase Orders' | 'GRN';
export type InventorySubTab = 'Warehouse Management' | 'Consumables' | 'Stock Transfer' | 'Reorder Management';
export type AllocationSubTab = 'Employee Allocation' | 'Department Allocation' | 'Transfer Management' | 'Return Management';
export type AuditSubTab = 'Physical Audit' | 'RFID Audit' | 'Compliance Tracking' | 'Variance Reports';
export type FinanceSubTab = 'Asset Capitalization' | 'Depreciation Engine' | 'Asset Revaluation' | 'Asset Write-Off';
export type MaintenanceSubTab = 'Preventive Maintenance' | 'Breakdown Maintenance' | 'AMC Management' | 'Vendor Service';
export type ComplianceSubTab = 'Regulatory Compliance' | 'License Compliance' | 'Insurance Compliance' | 'SLA Monitoring';

export type OrgSubTab = 'Asset Domain' | 'Asset Category' | 'Asset Type';
export type OrganisationSubTab = 'Company' | 'Branch' | 'Department' | 'Location' | 'Cost Center' | 'Business Unit' | 'Employee';
export type SAMSubTab = 'License Management' | 'Subscription Management' | 'SaaS Management' | 'Compliance Tracking' | 'Renewal Management';

export interface Company { id: string; code: string; name: string; country: string; currency: string; timezone: string; status: 'Active' | 'Inactive'; }
export interface Branch { id: string; code: string; name: string; companyName: string; address: string; manager: string; }
export interface Department { id: string; code: string; name: string; branchName: string; head: string; status: 'Active' | 'Inactive'; }
export interface Location { id: string; code: string; name: string; branchName: string; status: 'Active' | 'Inactive'; }
export interface CostCenter { id: string; code: string; name: string; companyName: string; status: 'Active' | 'Inactive'; }
export interface BusinessUnit { id: string; code: string; name: string; companyName: string; status: 'Active' | 'Inactive'; }
export interface Employee { id: string; code: string; name: string; email: string; designation: string; departmentName: string; branchName: string; status: 'Active' | 'Inactive'; }
export interface AssetDomain { id: string; code: string; name: string; description: string; status: 'Active' | 'Inactive'; assetCount: number; }
export interface AssetCategory { id: string; code: string; name: string; domainName: string; depreciationRate: number; usefulLife: number; status: 'Active' | 'Inactive'; }
export interface AssetType { id: string; code: string; name: string; categoryName: string; status: 'Active' | 'Inactive'; }
