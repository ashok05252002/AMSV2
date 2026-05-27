import { faker } from '@faker-js/faker';
import { 
  Asset, PurchaseRequisition, Warehouse, Consumable, 
  AllocationRecord, AuditSession, MaintenanceTicket, 
  ComplianceRecord, DepreciationSchedule, SoftwareLicense,
  Company, Branch, Department, Employee, AssetDomain, AssetCategory, AssetType
} from '../types';

export const generatePRs = (count: number): PurchaseRequisition[] => 
  Array.from({ length: count }, (_, i) => ({
    id: faker.string.uuid(),
    prNumber: `PR-${(i + 100).toString()}`,
    requestDate: faker.date.recent().toISOString().split('T')[0],
    requestedBy: faker.person.fullName(),
    department: faker.helpers.arrayElement(['IT', 'Finance', 'HR', 'Operations']),
    assetType: faker.helpers.arrayElement(['Laptop', 'Server', 'License', 'Monitor']),
    quantity: faker.number.int({ min: 1, max: 20 }),
    estimatedCost: faker.number.int({ min: 1000, max: 50000 }),
    status: faker.helpers.arrayElement(['Draft', 'Pending Approval', 'Approved', 'Rejected']),
    priority: faker.helpers.arrayElement(['Low', 'Medium', 'High', 'Urgent']),
  }));

export const generateWarehouses = (count: number): Warehouse[] => 
  Array.from({ length: count }, (_, i) => ({
    id: faker.string.uuid(),
    code: `WH-00${i + 1}`,
    name: `${faker.location.city()} Hub`,
    branch: `${faker.location.city()} Branch`,
    manager: faker.person.fullName(),
    capacity: 5000,
    utilization: faker.number.int({ min: 10, max: 95 }),
    status: 'Active',
  }));

export const generateConsumables = (count: number): Consumable[] => 
  Array.from({ length: count }, () => ({
    id: faker.string.uuid(),
    name: faker.helpers.arrayElement(['AA Batteries', 'Toner 85A', 'Cat6 Cable', 'A4 Paper']),
    category: faker.helpers.arrayElement(['Batteries', 'Toners', 'Cables', 'Office']),
    stockLevel: faker.number.int({ min: 5, max: 500 }),
    threshold: 50,
    unit: 'Units',
    lastRestocked: faker.date.recent().toISOString().split('T')[0],
  }));

export const generateAllocations = (count: number): AllocationRecord[] => 
  Array.from({ length: count }, () => ({
    id: faker.string.uuid(),
    assetCode: `AST-${faker.string.alphanumeric(6).toUpperCase()}`,
    assetName: faker.commerce.productName(),
    employee: faker.person.fullName(),
    department: faker.helpers.arrayElement(['IT', 'Sales', 'Finance']),
    allocationDate: faker.date.past().toISOString().split('T')[0],
    status: 'Allocated',
    acknowledgment: faker.helpers.arrayElement(['Pending', 'Acknowledged', 'Disputed']),
  }));

export const generateAuditSessions = (count: number): AuditSession[] => 
  Array.from({ length: count }, (_, i) => ({
    id: faker.string.uuid(),
    auditNumber: `AUD-${1000 + i}`,
    type: faker.helpers.arrayElement(['Physical', 'RFID']),
    scheduledDate: faker.date.soon().toISOString().split('T')[0],
    auditor: faker.person.fullName(),
    status: faker.helpers.arrayElement(['Scheduled', 'In Progress', 'Completed']),
    varianceFound: faker.number.int({ min: 0, max: 5 }),
  }));

export const generateMaintenance = (count: number): MaintenanceTicket[] => 
  Array.from({ length: count }, (_, i) => ({
    id: faker.string.uuid(),
    ticketNumber: `TKT-${2000 + i}`,
    assetCode: `AST-${faker.string.alphanumeric(6).toUpperCase()}`,
    type: faker.helpers.arrayElement(['Preventive', 'Breakdown']),
    priority: faker.helpers.arrayElement(['Critical', 'High', 'Medium', 'Low']),
    status: faker.helpers.arrayElement(['Open', 'In Progress', 'Completed']),
    assignedTo: faker.person.fullName(),
    scheduledDate: faker.date.recent().toISOString().split('T')[0],
    cost: faker.number.int({ min: 100, max: 5000 }),
  }));

export const generateCompliance = (count: number): ComplianceRecord[] => 
  Array.from({ length: count }, () => ({
    id: faker.string.uuid(),
    entityName: faker.company.name(),
    type: faker.helpers.arrayElement(['Regulatory', 'License', 'Insurance']),
    expiryDate: faker.date.future().toISOString().split('T')[0],
    status: faker.helpers.arrayElement(['Compliant', 'Non-Compliant', 'Expiring Soon']),
    riskScore: faker.helpers.arrayElement(['Low', 'Medium', 'High']),
  }));

export const generateDepreciation = (count: number): DepreciationSchedule[] => 
  Array.from({ length: count }, () => ({
    id: faker.string.uuid(),
    assetCode: `AST-${faker.string.alphanumeric(6).toUpperCase()}`,
    assetName: faker.commerce.productName(),
    bookValue: faker.number.int({ min: 5000, max: 50000 }),
    accumulatedDepreciation: faker.number.int({ min: 1000, max: 10000 }),
    monthlyDepreciation: faker.number.int({ min: 100, max: 500 }),
    method: 'Straight Line',
  }));

export const generateSoftwareLicenses = (count: number): SoftwareLicense[] => 
  Array.from({ length: count }, (_, i) => ({
    id: faker.string.uuid(),
    code: `SW-${100 + i}`,
    name: faker.helpers.arrayElement(['Office 365', 'Adobe CC', 'Jira', 'SAP Hana']),
    vendor: faker.helpers.arrayElement(['Microsoft', 'Adobe', 'Atlassian', 'SAP']),
    type: 'Subscription',
    licenseKey: faker.string.alphanumeric(16).toUpperCase(),
    totalLicenses: 100,
    assignedLicenses: faker.number.int({ min: 50, max: 110 }),
    expiryDate: faker.date.future().toISOString().split('T')[0],
    status: 'Compliant',
  }));

export const generateAssets = (count: number): Asset[] => 
  Array.from({ length: count }, () => ({
    id: faker.string.uuid(),
    code: `AST-${faker.string.alphanumeric(6).toUpperCase()}`,
    name: faker.commerce.productName(),
    domain: 'IT Infrastructure',
    category: 'Hardware',
    type: 'Laptop',
    purchaseDate: faker.date.past().toISOString().split('T')[0],
    value: faker.number.int({ min: 500, max: 10000 }),
    currency: 'AED',
    status: 'Registered',
    location: faker.location.city(),
    lastAudit: faker.date.recent().toISOString().split('T')[0],
    qrCode: `QR-${faker.string.alphanumeric(4).toUpperCase()}`,
    auditLogs: [],
  }));

// Basic generators for Org/Master
export const generateCompanies = (count: number): Company[] => Array.from({ length: count }, (_, i) => ({ id: faker.string.uuid(), code: `CMP00${i+1}`, name: faker.company.name(), country: 'UAE', currency: 'AED', timezone: 'GST', status: 'Active' }));
export const generateBranches = (companies: Company[]): Branch[] => Array.from({ length: companies.length * 2 }, (_, i) => ({ id: faker.string.uuid(), code: `BR00${i+1}`, name: `${faker.location.city()} Branch`, companyName: companies[0].name, address: faker.location.streetAddress(), manager: faker.person.fullName() }));
export const generateDepartments = (branches: Branch[]): Department[] => Array.from({ length: branches.length * 2 }, (_, i) => ({ id: faker.string.uuid(), code: `DEP00${i+1}`, name: faker.helpers.arrayElement(['IT', 'Finance', 'HR']), branchName: branches[0].name, head: faker.person.fullName(), status: 'Active' }));
export const generateLocations = (branches: Branch[]): Location[] => Array.from({ length: branches.length * 3 }, (_, i) => ({ id: faker.string.uuid(), code: `LOC00${i+1}`, name: 'Server Room', branchName: branches[0].name, status: 'Active' }));
export const generateCostCenters = (companies: Company[]): CostCenter[] => Array.from({ length: 5 }, (_, i) => ({ id: faker.string.uuid(), code: `CC00${i+1}`, name: 'IT-OPS', companyName: companies[0].name, status: 'Active' }));
export const generateBusinessUnits = (companies: Company[]): BusinessUnit[] => Array.from({ length: 3 }, (_, i) => ({ id: faker.string.uuid(), code: `BU00${i+1}`, name: 'Enterprise', companyName: companies[0].name, status: 'Active' }));
export const generateEmployees = (departments: Department[]): Employee[] => Array.from({ length: 20 }, (_, i) => ({ id: faker.string.uuid(), code: `EMP00${i+1}`, name: faker.person.fullName(), email: faker.internet.email(), designation: 'Manager', departmentName: departments[0].name, branchName: 'Main', status: 'Active' }));
export const generateDomains = (count: number): AssetDomain[] => Array.from({ length: count }, (_, i) => ({ id: faker.string.uuid(), code: `DOM00${i+1}`, name: 'IT Infrastructure', description: 'IT Assets', status: 'Active', assetCount: 150 }));
export const generateCategories = (count: number): AssetCategory[] => Array.from({ length: count }, (_, i) => ({ id: faker.string.uuid(), code: `CAT00${i+1}`, name: 'Laptops', domainName: 'IT Infrastructure', depreciationRate: 15, usefulLife: 5, status: 'Active' }));
export const generateAssetTypes = (categories: AssetCategory[]): AssetType[] => Array.from({ length: categories.length * 2 }, (_, i) => ({ id: faker.string.uuid(), code: `TYP00${i+1}`, name: 'MacBook Pro', categoryName: categories[0].name, status: 'Active' }));

export const formatCurrency = (val: number) => new Intl.NumberFormat('en-AE', { style: 'currency', currency: 'AED', maximumFractionDigits: 0 }).format(val);
