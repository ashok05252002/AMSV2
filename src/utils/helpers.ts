import { AssetStatus } from '../types';

export const generateNextAssetCode = (currentAssets: { code: string }[]) => {
  if (currentAssets.length === 0) return 'AST0001';
  const codes = currentAssets.map(a => parseInt(a.code.match(/\d+/)?.[0] || '0'));
  const max = Math.max(0, ...codes);
  return `AST${(max + 1).toString().padStart(4, '0')}`;
};

export const generateNextQRCode = (currentAssets: { qrCode: string }[]) => {
  if (currentAssets.length === 0) return 'QR001';
  const codes = currentAssets.map(a => parseInt(a.qrCode.match(/\d+/)?.[0] || '0'));
  const max = Math.max(0, ...codes);
  return `QR${(max + 1).toString().padStart(3, '0')}`;
};

export const generateNextBranchCode = (currentBranches: { code: string }[]) => {
  if (currentBranches.length === 0) return 'BR001';
  const codes = currentBranches.map(b => parseInt(b.code.match(/\d+/)?.[0] || '0'));
  const max = Math.max(0, ...codes);
  return `BR${(max + 1).toString().padStart(3, '0')}`;
};

export const generateNextDepartmentCode = (currentDepts: { code: string }[]) => {
  if (currentDepts.length === 0) return 'DEP001';
  const codes = currentDepts.map(d => parseInt(d.code.match(/\d+/)?.[0] || '0'));
  const max = Math.max(0, ...codes);
  return `DEP${(max + 1).toString().padStart(3, '0')}`;
};

export const generateNextLocationCode = (current: { code: string }[]) => {
  if (current.length === 0) return 'LOC001';
  const codes = current.map(x => parseInt(x.code.match(/\d+/)?.[0] || '0'));
  const max = Math.max(0, ...codes);
  return `LOC${(max + 1).toString().padStart(3, '0')}`;
};

export const generateNextCostCenterCode = (current: { code: string }[]) => {
  if (current.length === 0) return 'CC001';
  const codes = current.map(x => parseInt(x.code.match(/\d+/)?.[0] || '0'));
  const max = Math.max(0, ...codes);
  return `CC${(max + 1).toString().padStart(3, '0')}`;
};

export const generateNextBusinessUnitCode = (current: { code: string }[]) => {
  if (current.length === 0) return 'BU001';
  const codes = current.map(x => parseInt(x.code.match(/\d+/)?.[0] || '0'));
  const max = Math.max(0, ...codes);
  return `BU${(max + 1).toString().padStart(3, '0')}`;
};

export const generateNextEmployeeCode = (current: { code: string }[]) => {
  if (current.length === 0) return 'EMP001';
  const codes = current.map(x => parseInt(x.code.match(/\d+/)?.[0] || '0'));
  const max = Math.max(0, ...codes);
  return `EMP${(max + 1).toString().padStart(3, '0')}`;
};

export const generateNextSoftwareCode = (current: { code: string }[]) => {
  if (current.length === 0) return 'SW001';
  const codes = current.map(x => parseInt(x.code.match(/\d+/)?.[0] || '0'));
  const max = Math.max(0, ...codes);
  return `SW${(max + 1).toString().padStart(3, '0')}`;
};

export const getValidStatusTransitions = (currentStatus: AssetStatus): AssetStatus[] => {
  const transitions: Record<AssetStatus, AssetStatus[]> = {
    'Requested': ['Approved', 'Disposed'],
    'Approved': ['Purchased', 'Disposed'],
    'Purchased': ['Registered', 'Disposed'],
    'Registered': ['Allocated', 'Maintained', 'Transferred', 'Disposed'],
    'Allocated': ['Registered', 'Maintained', 'Transferred', 'Disposed'],
    'Maintained': ['Registered', 'Allocated', 'Disposed'],
    'Transferred': ['Registered', 'Allocated', 'Disposed'],
    'Disposed': [],
    'Expired': ['Disposed', 'Registered'],
    'Depleted': ['Disposed']
  };
  return transitions[currentStatus] || [];
};
