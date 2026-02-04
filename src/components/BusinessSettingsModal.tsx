"use client";

import { useEffect, useState } from 'react';
import { X, Building2, Save, FileText, Receipt, Eye, EyeOff } from 'lucide-react';
import { getBusinessProfile, updateBusinessProfile } from '../lib/api';
import type { BusinessProfile, FieldVisibility } from '../types';
import { Button } from './ui/button';
import { useToast } from './providers/ToastProvider';

interface BusinessSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type TabType = 'general' | 'invoice' | 'quote';

const defaultFieldVisibility: FieldVisibility = {
  logo: true,
  business_name: true,
  address: true,
  phone: true,
  email: true,
  website: true,
  tax_id: true,
};

export function BusinessSettingsModal({ isOpen, onClose }: BusinessSettingsModalProps) {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('general');
  const [profile, setProfile] = useState<Partial<BusinessProfile>>({
    business_name: '',
    email: '',
    phone: '',
    address: '',
    website: '',
    logo_url: '',
    tax_id: '',
    default_tax_rate: 0,
    invoice_prefix: 'INV-',
    next_invoice_number: 1001,
    quote_prefix: 'QT-',
    next_quote_number: 1001,
    invoice_field_visibility: defaultFieldVisibility,
    quote_field_visibility: defaultFieldVisibility,
  });

  useEffect(() => {
    if (isOpen) {
      loadProfile();
    }
  }, [isOpen]);

  async function loadProfile() {
    setLoading(true);
    try {
      const data = await getBusinessProfile();
      if (data) {
        setProfile({
          ...data,
          invoice_field_visibility: data.invoice_field_visibility || defaultFieldVisibility,
          quote_field_visibility: data.quote_field_visibility || defaultFieldVisibility,
        });
      }
    } catch (err) {
      console.error('Failed to load business profile:', err);
    } finally {
      setLoading(false);
    }
  }

  async function handleSave() {
    setSaving(true);
    try {
      await updateBusinessProfile(profile);
      showToast('Business settings saved');
      onClose();
    } catch (err) {
      console.error('Failed to save settings:', err);
      showToast('Failed to save settings', 'error');
    } finally {
      setSaving(false);
    }
  }

  function handleReset(type: 'invoice' | 'quote') {
    if (type === 'invoice') {
      setProfile({
        ...profile,
        invoice_field_visibility: defaultFieldVisibility,
      });
    } else {
      setProfile({
        ...profile,
        quote_field_visibility: defaultFieldVisibility,
      });
    }
    showToast(`${type === 'invoice' ? 'Invoice' : 'Quote'} field visibility reset to defaults`, 'info');
  }

  function toggleFieldVisibility(type: 'invoice' | 'quote', field: keyof FieldVisibility) {
    const visibilityKey = type === 'invoice' ? 'invoice_field_visibility' : 'quote_field_visibility';
    const currentVisibility = (profile[visibilityKey] as FieldVisibility) || defaultFieldVisibility;

    setProfile({
      ...profile,
      [visibilityKey]: {
        ...currentVisibility,
        [field]: !currentVisibility[field],
      },
    });
  }

  if (!isOpen) return null;

  const tabs = [
    { id: 'general', label: 'General', icon: Building2 },
    { id: 'invoice', label: 'Invoice Fields', icon: Receipt },
    { id: 'quote', label: 'Quote Fields', icon: FileText },
  ] as const;

  const fieldLabels: Record<keyof FieldVisibility, string> = {
    logo: 'Company Logo',
    business_name: 'Business Name',
    address: 'Business Address',
    phone: 'Phone Number',
    email: 'Email Address',
    website: 'Website',
    tax_id: 'Tax ID / Registration Number',
  };

  const fieldDescriptions: Record<keyof FieldVisibility, string> = {
    logo: 'Display your company logo on documents',
    business_name: 'Show your business name (required)',
    address: 'Include your business address',
    phone: 'Show contact phone number',
    email: 'Display contact email',
    website: 'Include website URL',
    tax_id: 'Show tax identification or registration number',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white rounded-xl shadow-xl w-full max-w-3xl mx-4 max-h-[90vh] overflow-hidden flex flex-col">
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between rounded-t-xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Building2 className="w-5 h-5 text-blue-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">Business Settings</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="border-b border-gray-200">
          <div className="flex px-6">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {loading ? (
          <div className="p-6 flex items-center justify-center flex-1">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto">
            {activeTab === 'general' && (
              <div className="p-6 space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Business Name *
                  </label>
                  <input
                    type="text"
                    value={profile.business_name || ''}
                    onChange={(e) => setProfile({ ...profile, business_name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                      focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Your Business Name"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      value={profile.email || ''}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                        focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="contact@business.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={profile.phone || ''}
                      onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                        focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="(555) 000-0000"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Address
                  </label>
                  <textarea
                    value={profile.address || ''}
                    onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                      focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    placeholder="123 Business St, City, State 12345"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Website
                    </label>
                    <input
                      type="url"
                      value={profile.website || ''}
                      onChange={(e) => setProfile({ ...profile, website: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                        focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="https://yourbusiness.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Tax ID / Registration Number
                    </label>
                    <input
                      type="text"
                      value={profile.tax_id || ''}
                      onChange={(e) => setProfile({ ...profile, tax_id: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                        focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="12-3456789"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Logo URL
                  </label>
                  <input
                    type="url"
                    value={profile.logo_url || ''}
                    onChange={(e) => setProfile({ ...profile, logo_url: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                      focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="https://example.com/logo.png"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Enter a direct URL to your company logo image
                  </p>
                </div>

                <div className="border-t border-gray-200 pt-5 mt-5">
                  <h3 className="text-sm font-semibold text-gray-900 mb-4">Document Settings</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Default Tax Rate (%)
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        max="100"
                        value={profile.default_tax_rate || 0}
                        onChange={(e) => setProfile({ ...profile, default_tax_rate: parseFloat(e.target.value) || 0 })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                          focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Invoice Prefix
                      </label>
                      <input
                        type="text"
                        value={profile.invoice_prefix || 'INV-'}
                        onChange={(e) => setProfile({ ...profile, invoice_prefix: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                          focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Next Invoice Number
                      </label>
                      <input
                        type="number"
                        min="1"
                        value={profile.next_invoice_number || 1001}
                        onChange={(e) => setProfile({ ...profile, next_invoice_number: parseInt(e.target.value) || 1001 })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                          focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Quote Prefix
                      </label>
                      <input
                        type="text"
                        value={profile.quote_prefix || 'QT-'}
                        onChange={(e) => setProfile({ ...profile, quote_prefix: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                          focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'invoice' && (
              <div className="p-6 space-y-5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-base font-semibold text-gray-900">Invoice Field Visibility</h3>
                    <p className="text-sm text-gray-500 mt-1">
                      Control which business information appears on invoices
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleReset('invoice')}
                    className="text-sm"
                  >
                    Reset to Default
                  </Button>
                </div>

                <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 mb-4">
                  <div className="flex items-start gap-3">
                    <Eye className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-blue-900">Field Visibility Settings</p>
                      <p className="text-sm text-blue-700 mt-1">
                        Toggle fields to control what information appears on generated invoices. Hidden fields won't be shown even if they contain data.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  {(Object.keys(fieldLabels) as Array<keyof FieldVisibility>).map((field) => {
                    const isVisible = profile.invoice_field_visibility?.[field] ?? true;
                    const isRequired = field === 'business_name';

                    return (
                      <div
                        key={field}
                        className={`flex items-start gap-4 p-4 rounded-lg border transition-colors ${
                          isVisible
                            ? 'bg-white border-gray-200'
                            : 'bg-gray-50 border-gray-200'
                        }`}
                      >
                        <button
                          onClick={() => !isRequired && toggleFieldVisibility('invoice', field)}
                          disabled={isRequired}
                          className={`flex-shrink-0 mt-0.5 ${
                            isRequired ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
                          }`}
                        >
                          {isVisible ? (
                            <Eye className="w-5 h-5 text-blue-600" />
                          ) : (
                            <EyeOff className="w-5 h-5 text-gray-400" />
                          )}
                        </button>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-gray-900">
                              {fieldLabels[field]}
                            </span>
                            {isRequired && (
                              <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full">
                                Required
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-500 mt-0.5">
                            {fieldDescriptions[field]}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'quote' && (
              <div className="p-6 space-y-5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-base font-semibold text-gray-900">Quote Field Visibility</h3>
                    <p className="text-sm text-gray-500 mt-1">
                      Control which business information appears on quotes
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleReset('quote')}
                    className="text-sm"
                  >
                    Reset to Default
                  </Button>
                </div>

                <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 mb-4">
                  <div className="flex items-start gap-3">
                    <Eye className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-blue-900">Field Visibility Settings</p>
                      <p className="text-sm text-blue-700 mt-1">
                        Toggle fields to control what information appears on generated quotes. Hidden fields won't be shown even if they contain data.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  {(Object.keys(fieldLabels) as Array<keyof FieldVisibility>).map((field) => {
                    const isVisible = profile.quote_field_visibility?.[field] ?? true;
                    const isRequired = field === 'business_name';

                    return (
                      <div
                        key={field}
                        className={`flex items-start gap-4 p-4 rounded-lg border transition-colors ${
                          isVisible
                            ? 'bg-white border-gray-200'
                            : 'bg-gray-50 border-gray-200'
                        }`}
                      >
                        <button
                          onClick={() => !isRequired && toggleFieldVisibility('quote', field)}
                          disabled={isRequired}
                          className={`flex-shrink-0 mt-0.5 ${
                            isRequired ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
                          }`}
                        >
                          {isVisible ? (
                            <Eye className="w-5 h-5 text-blue-600" />
                          ) : (
                            <EyeOff className="w-5 h-5 text-gray-400" />
                          )}
                        </button>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-gray-900">
                              {fieldLabels[field]}
                            </span>
                            {isRequired && (
                              <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full">
                                Required
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-500 mt-0.5">
                            {fieldDescriptions[field]}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6 flex justify-end gap-3">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={saving} className="flex items-center gap-2">
            <Save className="w-4 h-4" />
            {saving ? 'Saving...' : 'Save Settings'}
          </Button>
        </div>
      </div>
    </div>
  );
}
