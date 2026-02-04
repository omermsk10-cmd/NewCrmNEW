"use client";

import { useEffect, useState, useMemo, Suspense } from 'react';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import { ArrowLeft, Plus, Trash2, Save, Send } from 'lucide-react';
import {
  getInvoice,
  createInvoice,
  updateInvoice,
  getLeadsByTechnician,
  getBusinessProfile,
  getTechnicians,
} from '@/lib/api';
import type { Lead, InvoiceLineItem, BusinessProfile, Technician } from '@/types';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/providers/ToastProvider';
import { format, addDays } from 'date-fns';

interface LineItemForm {
  id: string;
  description: string;
  quantity: number;
  unit_price: number;
}

function InvoiceFormContent() {
  const router = useRouter();
  const { id } = useParams();
  const searchParams = useSearchParams();
  const technicianId = searchParams?.get('tech') || '';
  const preselectedLeadId = searchParams?.get('lead') || '';
  const { showToast } = useToast();

  const isEditing = Boolean(id);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const [businessProfile, setBusinessProfile] = useState<BusinessProfile | null>(null);

  const [formData, setFormData] = useState({
    lead_id: preselectedLeadId,
    issue_date: format(new Date(), 'yyyy-MM-dd'),
    due_date: format(addDays(new Date(), 30), 'yyyy-MM-dd'),
    tax_rate: 0,
    discount: 0,
    notes: '',
    payment_terms: 'Net 30',
    status: 'draft' as const,
  });

  const [lineItems, setLineItems] = useState<LineItemForm[]>([
    { id: crypto.randomUUID(), description: '', quantity: 1, unit_price: 0 },
  ]);

  useEffect(() => {
    loadInitialData();
  }, []);

  async function loadInitialData() {
    try {
      const [leadsData, techniciansData, profile] = await Promise.all([
        technicianId ? getLeadsByTechnician(technicianId) : Promise.resolve([]),
        getTechnicians(),
        getBusinessProfile(),
      ]);

      setLeads(leadsData);
      setTechnicians(techniciansData);
      setBusinessProfile(profile);

      if (profile) {
        setFormData((prev) => ({
          ...prev,
          tax_rate: Number(profile.default_tax_rate),
        }));
      }

      if (isEditing && id) {
        const invoice = await getInvoice(id as string);
        if (invoice) {
          setFormData({
            lead_id: invoice.lead_id || '',
            issue_date: invoice.issue_date,
            due_date: invoice.due_date,
            tax_rate: Number(invoice.tax_rate),
            discount: Number(invoice.discount),
            notes: invoice.notes || '',
            payment_terms: invoice.payment_terms || '',
            status: invoice.status,
          });

          if (invoice.line_items && invoice.line_items.length > 0) {
            setLineItems(
              invoice.line_items.map((item) => ({
                id: item.id,
                description: item.description,
                quantity: Number(item.quantity),
                unit_price: Number(item.unit_price),
              }))
            );
          }
        }
      }
    } catch (err) {
      console.error('Failed to load data:', err);
      showToast('Failed to load data', 'error');
    } finally {
      setLoading(false);
    }
  }

  const selectedLead = useMemo(() => {
    return leads.find((l) => l.id === formData.lead_id);
  }, [leads, formData.lead_id]);

  const calculations = useMemo(() => {
    const subtotal = lineItems.reduce((sum, item) => {
      return sum + item.quantity * item.unit_price;
    }, 0);

    const taxAmount = subtotal * (formData.tax_rate / 100);
    const total = subtotal + taxAmount - formData.discount;

    return { subtotal, taxAmount, total: Math.max(0, total) };
  }, [lineItems, formData.tax_rate, formData.discount]);

  function addLineItem() {
    setLineItems([
      ...lineItems,
      { id: crypto.randomUUID(), description: '', quantity: 1, unit_price: 0 },
    ]);
  }

  function removeLineItem(id: string) {
    if (lineItems.length > 1) {
      setLineItems(lineItems.filter((item) => item.id !== id));
    }
  }

  function updateLineItem(id: string, field: keyof LineItemForm, value: string | number) {
    setLineItems(
      lineItems.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  }

  async function handleLeadChange(leadId: string) {
    setFormData({ ...formData, lead_id: leadId });

    if (!leadId || isEditing) return;

    const selectedLead = leads.find((l) => l.id === leadId);
    if (!selectedLead) return;

    if (selectedLead.status === 'Won' && selectedLead.deal_amount && Number(selectedLead.deal_amount) > 0) {
      const newLineItem = {
        id: crypto.randomUUID(),
        description: 'Service completed',
        quantity: 1,
        unit_price: Number(selectedLead.deal_amount),
      };
      setLineItems([newLineItem]);
      showToast(`Invoice amount auto-populated: $${Number(selectedLead.deal_amount).toFixed(2)}`, 'success');
    }
  }

  async function handleSubmit(sendInvoice: boolean = false) {
    if (!formData.lead_id) {
      showToast('Please select a customer', 'error');
      return;
    }

    if (lineItems.every((item) => !item.description)) {
      showToast('Please add at least one line item with a description', 'error');
      return;
    }

    setSaving(true);

    try {
      const invoiceData = {
        lead_id: formData.lead_id,
        technician_id: technicianId,
        status: sendInvoice ? 'sent' : formData.status,
        issue_date: formData.issue_date,
        due_date: formData.due_date,
        subtotal: calculations.subtotal,
        tax_rate: formData.tax_rate,
        tax_amount: calculations.taxAmount,
        discount: formData.discount,
        total: calculations.total,
        notes: formData.notes || undefined,
        payment_terms: formData.payment_terms || undefined,
        line_items: lineItems
          .filter((item) => item.description)
          .map((item) => ({
            description: item.description,
            quantity: item.quantity,
            unit_price: item.unit_price,
            total: item.quantity * item.unit_price,
          })),
      };

      if (isEditing && id) {
        await updateInvoice(id as string, invoiceData);
        showToast(sendInvoice ? 'Invoice sent' : 'Invoice updated');
      } else {
        await createInvoice(invoiceData);
        showToast(sendInvoice ? 'Invoice created and sent' : 'Invoice created');
      }

      router.push(`/technician/invoices?tech=${technicianId}`);
    } catch (err) {
      console.error('Failed to save invoice:', err);
      showToast('Failed to save invoice', 'error');
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-4">
        <button
          onClick={() => router.push(`/technician/invoices?tech=${technicianId}`)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {isEditing ? 'Edit Invoice' : 'Create Invoice'}
          </h1>
          <p className="text-gray-500 mt-1">
            {isEditing ? 'Update invoice details' : 'Create a new invoice for a customer'}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Customer Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Select Customer *
              </label>
              <select
                value={formData.lead_id}
                onChange={(e) => handleLeadChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Choose a customer...</option>
                {leads.map((lead) => (
                  <option key={lead.id} value={lead.id}>
                    {lead.first_name} {lead.last_name}
                    {lead.company ? ` - ${lead.company}` : ''}
                    {lead.status === 'Won' && Number(lead.deal_amount) > 0
                      ? ` (Closed - $${Number(lead.deal_amount).toFixed(2)})`
                      : ''}
                  </option>
                ))}
              </select>
            </div>

            {selectedLead && (
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <p className="font-medium text-gray-900">
                    {selectedLead.first_name} {selectedLead.last_name}
                  </p>
                  {selectedLead.status === 'Won' && (
                    <span className="px-2 py-0.5 text-xs font-medium bg-green-100 text-green-700 rounded">
                      Closed Job
                    </span>
                  )}
                </div>
                {selectedLead.company && (
                  <p className="text-sm text-gray-600">{selectedLead.company}</p>
                )}
                {selectedLead.email && (
                  <p className="text-sm text-gray-600">{selectedLead.email}</p>
                )}
                {selectedLead.phone && (
                  <p className="text-sm text-gray-600">{selectedLead.phone}</p>
                )}
                {selectedLead.address && (
                  <p className="text-sm text-gray-600 mt-1">{selectedLead.address}</p>
                )}
                {selectedLead.status === 'Won' && Number(selectedLead.deal_amount) > 0 && (
                  <p className="text-sm font-medium text-green-700 mt-2">
                    Deal Amount: ${Number(selectedLead.deal_amount).toFixed(2)}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Invoice Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Issue Date
              </label>
              <input
                type="date"
                value={formData.issue_date}
                onChange={(e) => setFormData({ ...formData, issue_date: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Due Date
              </label>
              <input
                type="date"
                value={formData.due_date}
                onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Payment Terms
              </label>
              <input
                type="text"
                value={formData.payment_terms}
                onChange={(e) => setFormData({ ...formData, payment_terms: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Net 30"
              />
            </div>
          </div>
        </div>

        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Line Items</h2>
            <Button
              onClick={addLineItem}
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Item
            </Button>
          </div>

          <div className="space-y-3">
            <div className="hidden sm:grid sm:grid-cols-12 gap-3 px-2 text-xs font-medium text-gray-500 uppercase">
              <div className="col-span-5">Description</div>
              <div className="col-span-2 text-center">Qty</div>
              <div className="col-span-2 text-center">Unit Price</div>
              <div className="col-span-2 text-right">Total</div>
              <div className="col-span-1"></div>
            </div>

            {lineItems.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 sm:grid-cols-12 gap-3 p-3 bg-gray-50 rounded-lg items-center"
              >
                <div className="sm:col-span-5">
                  <label className="sm:hidden text-xs font-medium text-gray-500 mb-1 block">
                    Description
                  </label>
                  <input
                    type="text"
                    value={item.description}
                    onChange={(e) => updateLineItem(item.id, 'description', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                      focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Service or product description"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="sm:hidden text-xs font-medium text-gray-500 mb-1 block">
                    Quantity
                  </label>
                  <input
                    type="number"
                    min="1"
                    step="1"
                    value={item.quantity}
                    onChange={(e) =>
                      updateLineItem(item.id, 'quantity', parseFloat(e.target.value) || 1)
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-center
                      focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="sm:hidden text-xs font-medium text-gray-500 mb-1 block">
                    Unit Price
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={item.unit_price}
                      onChange={(e) =>
                        updateLineItem(item.id, 'unit_price', parseFloat(e.target.value) || 0)
                      }
                      className="w-full pl-7 pr-3 py-2 border border-gray-300 rounded-lg text-sm text-center
                        focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div className="sm:col-span-2 text-right">
                  <label className="sm:hidden text-xs font-medium text-gray-500 mb-1 block">
                    Total
                  </label>
                  <span className="font-semibold text-gray-900">
                    ${(item.quantity * item.unit_price).toFixed(2)}
                  </span>
                </div>
                <div className="sm:col-span-1 flex justify-end">
                  <button
                    onClick={() => removeLineItem(item.id)}
                    disabled={lineItems.length === 1}
                    className="p-2 text-gray-400 hover:text-red-500 disabled:opacity-30
                      disabled:cursor-not-allowed transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 border-b border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Notes
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                  focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                placeholder="Additional notes or instructions..."
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between py-2">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium text-gray-900">
                  ${calculations.subtotal.toFixed(2)}
                </span>
              </div>

              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-2">
                  <span className="text-gray-600">Tax Rate</span>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    step="0.1"
                    value={formData.tax_rate}
                    onChange={(e) =>
                      setFormData({ ...formData, tax_rate: parseFloat(e.target.value) || 0 })
                    }
                    className="w-16 px-2 py-1 border border-gray-300 rounded text-sm text-center
                      focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <span className="text-gray-500">%</span>
                </div>
                <span className="font-medium text-gray-900">
                  ${calculations.taxAmount.toFixed(2)}
                </span>
              </div>

              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-2">
                  <span className="text-gray-600">Discount</span>
                  <div className="relative">
                    <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
                      $
                    </span>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={formData.discount}
                      onChange={(e) =>
                        setFormData({ ...formData, discount: parseFloat(e.target.value) || 0 })
                      }
                      className="w-20 pl-5 pr-2 py-1 border border-gray-300 rounded text-sm text-center
                        focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <span className="font-medium text-red-600">
                  -${formData.discount.toFixed(2)}
                </span>
              </div>

              <div className="flex items-center justify-between py-3 border-t border-gray-200">
                <span className="text-lg font-semibold text-gray-900">Total</span>
                <span className="text-2xl font-bold text-gray-900">
                  ${calculations.total.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 flex flex-col sm:flex-row items-center justify-end gap-3">
          <Button
            variant="outline"
            onClick={() => router.push(`/technician/invoices?tech=${technicianId}`)}
          >
            Cancel
          </Button>
          <Button
            onClick={() => handleSubmit(false)}
            disabled={saving}
            variant="outline"
            className="flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saving...' : 'Save as Draft'}
          </Button>
          <Button
            onClick={() => handleSubmit(true)}
            disabled={saving}
            className="flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            {saving ? 'Saving...' : isEditing ? 'Update & Send' : 'Create & Send'}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function NewInvoicePage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" /></div>}>
      <InvoiceFormContent />
    </Suspense>
  );
}
