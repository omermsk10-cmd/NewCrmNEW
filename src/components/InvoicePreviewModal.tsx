"use client";

import { X } from 'lucide-react';
import { format } from 'date-fns';
import type { BusinessProfile, Lead } from '../types';

interface LineItem {
  description: string;
  quantity: number;
  unit_price: number;
}

interface InvoicePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  invoiceNumber: string;
  lead: Lead | null;
  issueDate: string;
  dueDate: string;
  lineItems: LineItem[];
  subtotal: number;
  taxRate: number;
  taxAmount: number;
  discount: number;
  total: number;
  notes: string;
  payment_terms: string;
  businessProfile: BusinessProfile | null;
  status: string;
}

export function InvoicePreviewModal({
  isOpen,
  onClose,
  invoiceNumber,
  lead,
  issueDate,
  dueDate,
  lineItems,
  subtotal,
  taxRate,
  taxAmount,
  discount,
  total,
  notes,
  payment_terms,
  businessProfile,
  status,
}: InvoicePreviewModalProps) {
  if (!isOpen) return null;

  const statusColors = {
    draft: { background: '#f3f4f6', color: '#4b5563' },
    sent: { background: '#dbeafe', color: '#1d4ed8' },
    paid: { background: '#d1fae5', color: '#047857' },
    overdue: { background: '#fee2e2', color: '#dc2626' },
  };

  const statusColor = statusColors[status as keyof typeof statusColors] || statusColors.draft;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Invoice Preview</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 bg-gray-50">
          <div className="bg-white rounded-lg shadow-sm p-8 mx-auto" style={{ maxWidth: '800px' }}>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-6 mb-10">
              <div>
                {businessProfile?.invoice_field_visibility?.logo !== false && businessProfile?.logo_url && (
                  <img
                    src={businessProfile.logo_url}
                    alt="Logo"
                    className="h-16 w-auto mb-4 object-contain"
                  />
                )}
                {businessProfile?.invoice_field_visibility?.business_name !== false && (
                  <h1 className="text-xl font-bold text-gray-900 mb-2">
                    {businessProfile?.business_name || 'Your Business'}
                  </h1>
                )}
                <div className="text-sm text-gray-600 space-y-0.5">
                  {businessProfile?.invoice_field_visibility?.address !== false && businessProfile?.address && (
                    <p>{businessProfile.address}</p>
                  )}
                  {businessProfile?.invoice_field_visibility?.phone !== false && businessProfile?.phone && (
                    <p>{businessProfile.phone}</p>
                  )}
                  {businessProfile?.invoice_field_visibility?.email !== false && businessProfile?.email && (
                    <p>{businessProfile.email}</p>
                  )}
                  {businessProfile?.invoice_field_visibility?.website !== false && businessProfile?.website && (
                    <p>{businessProfile.website}</p>
                  )}
                  {businessProfile?.invoice_field_visibility?.tax_id !== false && businessProfile?.tax_id && (
                    <p>Tax ID: {businessProfile.tax_id}</p>
                  )}
                </div>
              </div>

              <div className="sm:text-right">
                <h2 className="text-3xl font-bold text-blue-600 mb-2">INVOICE</h2>
                <p className="text-gray-600">{invoiceNumber}</p>
                <div className="mt-4 space-y-1 text-sm">
                  <p className="text-gray-500">
                    Issue Date:{' '}
                    <span className="text-gray-900">
                      {format(new Date(issueDate), 'MMM d, yyyy')}
                    </span>
                  </p>
                  <p className="text-gray-500">
                    Due Date:{' '}
                    <span className="text-gray-900">
                      {format(new Date(dueDate), 'MMM d, yyyy')}
                    </span>
                  </p>
                </div>
                <div className="mt-4">
                  <span
                    style={{
                      display: 'inline-block',
                      padding: '4px 12px',
                      borderRadius: '9999px',
                      fontSize: '12px',
                      fontWeight: 500,
                      background: statusColor.background,
                      color: statusColor.color,
                    }}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </span>
                </div>
              </div>
            </div>

            <div className="mb-10">
              <h3 className="text-xs uppercase text-gray-500 font-medium mb-2">Bill To</h3>
              {lead ? (
                <div className="text-gray-900">
                  <p className="font-semibold">
                    {lead.first_name} {lead.last_name}
                  </p>
                  {lead.company && <p>{lead.company}</p>}
                  {lead.address && <p className="text-gray-600">{lead.address}</p>}
                  {lead.email && <p className="text-gray-600">{lead.email}</p>}
                  {lead.phone && <p className="text-gray-600">{lead.phone}</p>}
                </div>
              ) : (
                <p className="text-gray-400">No customer selected</p>
              )}
            </div>

            <table className="w-full mb-8">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 text-xs uppercase text-gray-500 font-medium">
                    Description
                  </th>
                  <th className="text-center py-3 text-xs uppercase text-gray-500 font-medium w-24">
                    Qty
                  </th>
                  <th className="text-right py-3 text-xs uppercase text-gray-500 font-medium w-32">
                    Unit Price
                  </th>
                  <th className="text-right py-3 text-xs uppercase text-gray-500 font-medium w-32">
                    Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {lineItems.filter(item => item.description).map((item, index) => (
                  <tr key={index} className="border-b border-gray-100">
                    <td className="py-4 text-gray-900">{item.description}</td>
                    <td className="py-4 text-center text-gray-600">{item.quantity}</td>
                    <td className="py-4 text-right text-gray-600">${item.unit_price.toFixed(2)}</td>
                    <td className="py-4 text-right font-medium text-gray-900">
                      ${(item.quantity * item.unit_price).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="flex justify-end">
              <div className="w-full max-w-xs space-y-2">
                <div className="flex justify-between py-2 text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium text-gray-900">${subtotal.toFixed(2)}</span>
                </div>
                {taxRate > 0 && (
                  <div className="flex justify-between py-2 text-sm">
                    <span className="text-gray-600">Tax ({taxRate}%)</span>
                    <span className="font-medium text-gray-900">${taxAmount.toFixed(2)}</span>
                  </div>
                )}
                {discount > 0 && (
                  <div className="flex justify-between py-2 text-sm">
                    <span className="text-gray-600">Discount</span>
                    <span className="font-medium text-red-600">-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between py-3 border-t-2 border-gray-900">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <span className="text-xl font-bold text-gray-900">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {(notes || payment_terms) && (
              <div className="mt-10 pt-6 border-t border-gray-200">
                {payment_terms && (
                  <div className="mb-4">
                    <h3 className="text-sm font-semibold text-gray-900 mb-1">Payment Terms</h3>
                    <p className="text-sm text-gray-600">{payment_terms}</p>
                  </div>
                )}
                {notes && (
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-1">Notes</h3>
                    <p className="text-sm text-gray-600 whitespace-pre-wrap">{notes}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="p-4 border-t border-gray-200 bg-white">
          <div className="flex justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors"
            >
              Close Preview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
