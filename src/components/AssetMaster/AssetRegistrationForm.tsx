import React, { useState, useEffect } from 'react';
import { Asset, AssetDomain, AssetCategory, AssetType } from '../../types';
import { generateNextAssetCode, generateNextQRCode } from '../../utils/helpers';
import { ShieldCheck, DollarSign, Cpu, Globe, Key, Package, Clock } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

interface AssetRegistrationFormProps {
  domains: AssetDomain[];
  categories: AssetCategory[];
  assetTypes: AssetType[];
  existingAssets: Asset[];
  onSubmit: (asset: Omit<Asset, 'id' | 'lastAudit'>) => void;
  onCancel: () => void;
}

const AssetRegistrationForm: React.FC<AssetRegistrationFormProps> = ({ 
  domains, 
  categories, 
  assetTypes,
  existingAssets,
  onSubmit, 
  onCancel 
}) => {
  const [formData, setFormData] = useState<Omit<Asset, 'id' | 'lastAudit'>>({
    code: '',
    name: '',
    domain: domains[0]?.name || '',
    category: '',
    type: '',
    serialNumber: '',
    manufacturer: '',
    purchaseDate: new Date().toISOString().split('T')[0],
    value: 0,
    currency: 'AED',
    expiryDate: '',
    qrCode: '',
    rfidTag: '',
    status: 'Active',
    location: 'Main Warehouse',
    licenseKey: '',
    version: '',
    cloudRegion: '',
    provider: '',
    quantity: 1,
    unit: 'Units',
    lessor: '',
    leaseExpiry: ''
  });

  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      code: generateNextAssetCode(existingAssets),
      qrCode: generateNextQRCode(existingAssets)
    }));
  }, [existingAssets]);

  const filteredCategories = categories.filter(c => c.domainName === formData.domain);
  const filteredTypes = assetTypes.filter(t => t.categoryName === formData.category);

  const isSoftware = formData.domain === 'Software Assets';
  const isCloud = formData.domain === 'Cloud Assets';
  const isConsumable = formData.domain === 'Consumables' || formData.domain === 'Inventory Assets';
  const isLeased = formData.domain === 'Leased Assets';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-2 gap-x-6 gap-y-4">
        {/* Primary Identifiers */}
        <div className="col-span-2 flex items-center gap-4 p-3 bg-gray-50 dark:bg-enterprise-darker border border-[#E5E7EB] dark:border-enterprise-border">
          <div className="flex-1 space-y-1">
            <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Asset Code (Auto)</label>
            <div className="text-sm font-mono font-bold text-blue-800 dark:text-blue-400">{formData.code}</div>
          </div>
          <div className="h-8 w-px bg-gray-200 dark:bg-enterprise-border"></div>
          <div className="flex-1 space-y-1">
            <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">QR Reference</label>
            <div className="text-sm font-mono font-bold text-gray-700 dark:text-gray-300">{formData.qrCode}</div>
          </div>
          <div className="bg-white p-1 border border-gray-200">
            <QRCodeSVG value={formData.code} size={32} />
          </div>
        </div>

        {/* Basic Info */}
        <div className="col-span-2 space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Asset Name</label>
          <input 
            required
            type="text"
            placeholder="e.g., Microsoft 365 E5, AWS Instance, Dell Latitude"
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Asset Domain</label>
          <select 
            required
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.domain}
            onChange={(e) => setFormData({ ...formData, domain: e.target.value, category: '', type: '' })}
          >
            {domains.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Category</label>
          <select 
            required
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value, type: '' })}
          >
            <option value="">Select Category</option>
            {filteredCategories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
          </select>
        </div>

        <div className="col-span-2 space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Asset Type</label>
          <select 
            required
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
          >
            <option value="">Select Type</option>
            {filteredTypes.map(t => <option key={t.id} value={t.name}>{t.name}</option>)}
          </select>
        </div>

        {/* Conditional Fields based on Domain */}
        {isSoftware && (
          <>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
                <Key size={10} /> License Key
              </label>
              <input 
                type="text"
                className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] font-mono dark:text-gray-200 focus:outline-none focus:border-blue-800"
                value={formData.licenseKey}
                onChange={(e) => setFormData({ ...formData, licenseKey: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Version</label>
              <input 
                type="text"
                placeholder="e.g., 2024.1.0"
                className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
                value={formData.version}
                onChange={(e) => setFormData({ ...formData, version: e.target.value })}
              />
            </div>
          </>
        )}

        {isCloud && (
          <>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
                <Globe size={10} /> Cloud Region
              </label>
              <select 
                className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
                value={formData.cloudRegion}
                onChange={(e) => setFormData({ ...formData, cloudRegion: e.target.value })}
              >
                <option value="">Select Region</option>
                <option value="us-east-1">US East (N. Virginia)</option>
                <option value="eu-west-1">Europe (Ireland)</option>
                <option value="me-south-1">Middle East (Bahrain)</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Provider</label>
              <select 
                className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
                value={formData.provider}
                onChange={(e) => setFormData({ ...formData, provider: e.target.value })}
              >
                <option value="">Select Provider</option>
                <option value="AWS">Amazon Web Services</option>
                <option value="Azure">Microsoft Azure</option>
                <option value="GCP">Google Cloud Platform</option>
              </select>
            </div>
          </>
        )}

        {isConsumable && (
          <div className="col-span-2 grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
                <Package size={10} /> Quantity
              </label>
              <input 
                type="number"
                className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value === '' ? 0 : parseInt(e.target.value) })}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Unit</label>
              <select 
                className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
                value={formData.unit}
                onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
              >
                <option value="Units">Units</option>
                <option value="Boxes">Boxes</option>
                <option value="Liters">Liters</option>
              </select>
            </div>
          </div>
        )}

        {isLeased && (
          <>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
                <ShieldCheck size={10} /> Lessor
              </label>
              <input 
                type="text"
                placeholder="e.g., Hertz Global"
                className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
                value={formData.lessor}
                onChange={(e) => setFormData({ ...formData, lessor: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
                <Clock size={10} /> Lease Expiry
              </label>
              <input 
                type="date"
                className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
                value={formData.leaseExpiry}
                onChange={(e) => setFormData({ ...formData, leaseExpiry: e.target.value })}
              />
            </div>
          </>
        )}

        {!isSoftware && !isCloud && !isConsumable && !isLeased && (
          <>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
                <Cpu size={10} /> Serial Number
              </label>
              <input 
                type="text"
                className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] font-mono dark:text-gray-200 focus:outline-none focus:border-blue-800"
                value={formData.serialNumber}
                onChange={(e) => setFormData({ ...formData, serialNumber: e.target.value.toUpperCase() })}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Manufacturer</label>
              <input 
                type="text"
                className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
                value={formData.manufacturer}
                onChange={(e) => setFormData({ ...formData, manufacturer: e.target.value })}
              />
            </div>
          </>
        )}

        {/* Common Financials */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Purchase Date</label>
          <input 
            required
            type="date"
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.purchaseDate}
            onChange={(e) => setFormData({ ...formData, purchaseDate: e.target.value })}
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Asset Value (AED)</label>
          <div className="relative">
            <DollarSign className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400" size={12} />
            <input 
              required
              type="number"
              className="w-full pl-7 pr-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
              value={formData.value}
              onChange={(e) => setFormData({ ...formData, value: e.target.value === '' ? 0 : parseFloat(e.target.value) })}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            {isSoftware ? 'License Expiry' : 'Warranty Expiry'}
          </label>
          <input 
            type="date"
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.expiryDate}
            onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</label>
          <select 
            className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-enterprise-border bg-white dark:bg-enterprise-darker text-[11px] dark:text-gray-200 focus:outline-none focus:border-blue-800"
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
          >
            <option value="Active">Active</option>
            <option value="Pending Validation">Pending Validation</option>
            {isSoftware && <option value="Expired">Expired</option>}
            {isConsumable && <option value="Depleted">Depleted</option>}
          </select>
        </div>
      </div>

      <div className="pt-6 flex gap-3 border-t border-gray-100 dark:border-enterprise-border">
        <button 
          type="button"
          onClick={onCancel}
          className="flex-1 px-4 py-2 border border-[#E5E7EB] dark:border-enterprise-border text-[11px] font-bold uppercase tracking-widest hover:bg-gray-50 dark:hover:bg-enterprise-darker dark:text-gray-300"
        >
          Cancel
        </button>
        <button 
          type="submit"
          className="flex-1 px-4 py-2 bg-[#1E3A8A] text-white text-[11px] font-bold uppercase tracking-widest hover:bg-blue-900 flex items-center justify-center gap-2"
        >
          <ShieldCheck size={14} />
          Register {formData.domain.split(' ')[0]} Asset
        </button>
      </div>
    </form>
  );
};

export default AssetRegistrationForm;
