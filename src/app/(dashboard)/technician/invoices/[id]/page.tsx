"use client";

import { useEffect, useState, useRef, Suspense } from 'react';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import {
  ArrowLeft,
  Edit,
  Trash2,
  Download,
  CheckCircle,
  Send,
  Printer,
  CreditCard,
  Loader2,
} from 'lucide-react';
import {
  getInvoice,
  deleteInvoice,
  updateInvoice,
  markInvoiceAsPaid,
  getBusinessProfile,
} from '@/lib/api';
import type { Invoice, BusinessProfile, InvoiceStatus } from '@/types';
import { INVOICE_STATUS_COLORS, PAYMENT_METHODS } from '@/types';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/Modal';
import { useToast } from '@/components/providers/ToastProvider';
import { format } from 'date-fns';
import { generateInvoicePDF } from '@/lib/pdfGenerator';

function InvoiceStatusBadge({ status }: { status: InvoiceStatus }) {
  const colorClass = INVOICE_STATUS_COLORS[status] || 'bg-gray-100 text-gray-700';
  const label = status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${colorClass}`}>
      {label}
    </span>
  );
}

function InvoiceDetailContent() {
  const router = useRouter();
  const { id } = useParams();
  const searchParams = useSearchParams();
  const technicianId = searchParams?.get('tech') || '';
  const { showToast } = useToast();
  const printRef = useRef<HTMLDivElement>(null);

  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [businessProfile, setBusinessProfile] = useState<BusinessProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('cash');
  const [actionLoading, setActionLoading] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, [id]);

  async function loadData() {
    if (!id) return;

    try {
      const [invoiceData, profile] = await Promise.all([
        getInvoice(id as string),
        getBusinessProfile(),
      ]);

      setInvoice(invoiceData);
      setBusinessProfile(profile);
    } catch (err) {
      console.error('Failed to load invoice:', err);
      showToast('Failed to load invoice', 'error');
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete() {
    if (!id) return;

    setActionLoading(true);
    try {
      await deleteInvoice(id as string);
      showToast('Invoice deleted');
      router.push(`/technician/invoices?tech=${technicianId}`);
    } catch (err) {
      console.error('Failed to delete invoice:', err);
      showToast('Failed to delete invoice', 'error');
    } finally {
      setActionLoading(false);
      setIsDeleteModalOpen(false);
    }
  }

  async function handleMarkAsSent() {
    if (!id) return;

    setActionLoading(true);
    try {
      const updated = await updateInvoice(id as string, { status: 'sent' });
      setInvoice(updated);
      showToast('Invoice marked as sent');
    } catch (err) {
      console.error('Failed to update invoice:', err);
      showToast('Failed to update invoice', 'error');
    } finally {
      setActionLoading(false);
    }
  }

  async function handleMarkAsPaid() {
    if (!id) return;

    setActionLoading(true);
    try {
      const updated = await markInvoiceAsPaid(id as string, selectedPaymentMethod);
      setInvoice(updated);
      showToast('Invoice marked as paid');
      setIsPaymentModalOpen(false);
    } catch (err) {
      console.error('Failed to mark as paid:', err);
      showToast('Failed to mark as paid', 'error');
    } finally {
      setActionLoading(false);
    }
  }

  function handlePrint() {
    const printContent = printRef.current;
    if (!printContent) return;

    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      showToast('Please allow popups to print', 'error');
      return;
    }

    const logoUrl = businessProfile?.logo_url
      ? businessProfile.logo_url.startsWith('/')
        ? window.location.origin + businessProfile.logo_url
        : businessProfile.logo_url
      : '';

    let htmlContent = printContent.innerHTML;
    if (logoUrl && businessProfile?.logo_url) {
      htmlContent = htmlContent.replace(
        new RegExp(`src="${businessProfile.logo_url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`, 'g'),
        `src="${logoUrl}"`
      );
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Invoice ${invoice?.invoice_number}</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { font-family: system-ui, -apple-system, sans-serif; padding: 40px; color: #1f2937; }
            img { max-height: 64px; width: auto; object-fit: contain; margin-bottom: 16px; }
            .invoice-header { display: flex; justify-content: space-between; margin-bottom: 40px; }
            .business-info h1 { font-size: 24px; color: #1f2937; margin-bottom: 8px; }
            .business-info p { font-size: 14px; color: #6b7280; line-height: 1.5; }
            .invoice-meta { text-align: right; }
            .invoice-meta h2 { font-size: 32px; color: #3b82f6; margin-bottom: 8px; }
            .invoice-meta p { font-size: 14px; color: #6b7280; }
            .addresses { display: flex; gap: 60px; margin-bottom: 40px; }
            .address-block h3 { font-size: 12px; text-transform: uppercase; color: #9ca3af; margin-bottom: 8px; }
            .address-block p { font-size: 14px; color: #1f2937; line-height: 1.6; }
            table { width: 100%; border-collapse: collapse; margin-bottom: 30px; }
            th { text-align: left; padding: 12px; background: #f3f4f6; font-size: 12px; text-transform: uppercase; color: #6b7280; }
            td { padding: 12px; border-bottom: 1px solid #e5e7eb; font-size: 14px; }
            .text-right { text-align: right; }
            .totals { max-width: 300px; margin-left: auto; }
            .totals-row { display: flex; justify-content: space-between; padding: 8px 0; font-size: 14px; }
            .totals-row.total { border-top: 2px solid #1f2937; font-size: 18px; font-weight: bold; padding-top: 12px; margin-top: 8px; }
            .notes { margin-top: 40px; padding-top: 20px; border-top: 1px solid #e5e7eb; }
            .notes h3 { font-size: 14px; font-weight: 600; margin-bottom: 8px; }
            .notes p { font-size: 14px; color: #6b7280; }
            .status-badge { display: inline-block; padding: 4px 12px; border-radius: 9999px; font-size: 12px; font-weight: 500; }
            .status-paid { background: #d1fae5; color: #047857; }
            .status-sent { background: #dbeafe; color: #1d4ed8; }
            .status-draft { background: #f3f4f6; color: #4b5563; }
            .status-overdue { background: #fee2e2; color: #dc2626; }
            @media print {
              body { padding: 20px; }
              @page { margin: 0.5in; }
            }
          </style>
        </head>
        <body>
          ${htmlContent}
        </body>
      </html>
    `);

    printWindow.document.close();
    printWindow.focus();

    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 250);
  }

  async function handleDownloadPDF() {
    if (!invoice) return;

    setPdfLoading(true);
    try {
      await generateInvoicePDF(
        invoice,
        businessProfile,
        `${invoice.invoice_number}.pdf`
      );
      showToast('PDF downloaded successfully');
    } catch (err) {
      console.error('Failed to generate PDF:', err);
      showToast('Failed to generate PDF', 'error');
    } finally {
      setPdfLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!invoice) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Invoice not found</p>
        <Button
          onClick={() => router.push(`/technician/invoices?tech=${technicianId}`)}
          className="mt-4"
        >
          Back to Invoices
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push(`/technician/invoices?tech=${technicianId}`)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-gray-900">{invoice.invoice_number}</h1>
              <InvoiceStatusBadge status={invoice.status} />
            </div>
            <p className="text-gray-500 mt-1">
              Created {format(new Date(invoice.created_at), 'MMM d, yyyy')}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            onClick={handlePrint}
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
          >
            <Printer className="w-4 h-4" />
            <span className="hidden sm:inline">Print</span>
          </Button>
          <Button
            onClick={handleDownloadPDF}
            disabled={pdfLoading}
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
          >
            {pdfLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="hidden sm:inline">Generating...</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">PDF</span>
              </>
            )}
          </Button>

          {invoice.status === 'draft' && (
            <Button
              onClick={handleMarkAsSent}
              disabled={actionLoading}
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Mark Sent</span>
            </Button>
          )}

          {(invoice.status === 'sent' || invoice.status === 'overdue') && (
            <Button
              onClick={() => setIsPaymentModalOpen(true)}
              size="sm"
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700"
            >
              <CheckCircle className="w-4 h-4" />
              <span className="hidden sm:inline">Mark Paid</span>
            </Button>
          )}

          {invoice.status !== 'paid' && (
            <Button
              onClick={() => router.push(`/technician/invoices/${id}/edit?tech=${technicianId}`)}
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <Edit className="w-4 h-4" />
              <span className="hidden sm:inline">Edit</span>
            </Button>
          )}

          <Button
            onClick={() => setIsDeleteModalOpen(true)}
            variant="outline"
            size="sm"
            className="flex items-center gap-2 text-red-600 hover:bg-red-50"
          >
            <Trash2 className="w-4 h-4" />
            <span className="hidden sm:inline">Delete</span>
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div ref={printRef} className="p-8">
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
              <p className="text-gray-600">{invoice.invoice_number}</p>
              <div className="mt-4 space-y-1 text-sm">
                <p className="text-gray-500">
                  Issue Date:{' '}
                  <span className="text-gray-900">
                    {format(new Date(invoice.issue_date), 'MMM d, yyyy')}
                  </span>
                </p>
                <p className="text-gray-500">
                  Due Date:{' '}
                  <span className="text-gray-900">
                    {format(new Date(invoice.due_date), 'MMM d, yyyy')}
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
                    ...(invoice.status === 'paid' && { background: '#d1fae5', color: '#047857' }),
                    ...(invoice.status === 'sent' && { background: '#dbeafe', color: '#1d4ed8' }),
                    ...(invoice.status === 'draft' && { background: '#f3f4f6', color: '#4b5563' }),
                    ...(invoice.status === 'overdue' && { background: '#fee2e2', color: '#dc2626' }),
                  }}
                >
                  {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                </span>
              </div>
            </div>
          </div>

          <div className="mb-10">
            <h3 className="text-xs uppercase text-gray-500 font-medium mb-2">Bill To</h3>
            {invoice.lead ? (
              <div className="text-gray-900">
                <p className="font-semibold">
                  {invoice.lead.first_name} {invoice.lead.last_name}
                </p>
                {invoice.lead.company && <p>{invoice.lead.company}</p>}
                {invoice.lead.address && <p className="text-gray-600">{invoice.lead.address}</p>}
                {invoice.lead.email && <p className="text-gray-600">{invoice.lead.email}</p>}
                {invoice.lead.phone && <p className="text-gray-600">{invoice.lead.phone}</p>}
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
              {invoice.line_items?.map((item) => (
                <tr key={item.id} className="border-b border-gray-100">
                  <td className="py-4 text-gray-900">{item.description}</td>
                  <td className="py-4 text-center text-gray-600">{Number(item.quantity)}</td>
                  <td className="py-4 text-right text-gray-600">${Number(item.unit_price).toFixed(2)}</td>
                  <td className="py-4 text-right font-medium text-gray-900">
                    ${Number(item.total).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex justify-end">
            <div className="w-full max-w-xs space-y-2">
              <div className="flex justify-between py-2 text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium text-gray-900">${Number(invoice.subtotal).toFixed(2)}</span>
              </div>
              {Number(invoice.tax_rate) > 0 && (
                <div className="flex justify-between py-2 text-sm">
                  <span className="text-gray-600">Tax ({Number(invoice.tax_rate)}%)</span>
                  <span className="font-medium text-gray-900">
                    ${Number(invoice.tax_amount).toFixed(2)}
                  </span>
                </div>
              )}
              {Number(invoice.discount) > 0 && (
                <div className="flex justify-between py-2 text-sm">
                  <span className="text-gray-600">Discount</span>
                  <span className="font-medium text-red-600">-${Number(invoice.discount).toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between py-3 border-t-2 border-gray-900">
                <span className="text-lg font-bold text-gray-900">Total</span>
                <span className="text-xl font-bold text-gray-900">${Number(invoice.total).toFixed(2)}</span>
              </div>
            </div>
          </div>

          {(invoice.notes || invoice.payment_terms) && (
            <div className="mt-10 pt-6 border-t border-gray-200">
              {invoice.payment_terms && (
                <div className="mb-4">
                  <h3 className="text-sm font-semibold text-gray-900 mb-1">Payment Terms</h3>
                  <p className="text-sm text-gray-600">{invoice.payment_terms}</p>
                </div>
              )}
              {invoice.notes && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-1">Notes</h3>
                  <p className="text-sm text-gray-600 whitespace-pre-wrap">{invoice.notes}</p>
                </div>
              )}
            </div>
          )}

          {invoice.status === 'paid' && invoice.paid_date && (
            <div className="mt-6 p-4 bg-emerald-50 rounded-lg">
              <div className="flex items-center gap-2 text-emerald-700">
                <CheckCircle className="w-5 h-5" />
                <span className="font-medium">
                  Paid on {format(new Date(invoice.paid_date), 'MMM d, yyyy')}
                  {invoice.payment_method && (
                    <span className="text-emerald-600 font-normal">
                      {' '}
                      via{' '}
                      {PAYMENT_METHODS.find((m) => m.value === invoice.payment_method)?.label ||
                        invoice.payment_method}
                    </span>
                  )}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Delete Invoice"
      >
        <div className="p-6">
          <p className="text-gray-600 mb-6">
            Are you sure you want to delete invoice{' '}
            <span className="font-semibold">{invoice.invoice_number}</span>? This action cannot be
            undone.
          </p>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsDeleteModalOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleDelete}
              disabled={actionLoading}
              variant="destructive"
            >
              {actionLoading ? 'Deleting...' : 'Delete Invoice'}
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        title="Mark as Paid"
      >
        <div className="space-y-4 p-6">
          <p className="text-gray-600">
            Record payment for invoice{' '}
            <span className="font-semibold">{invoice.invoice_number}</span>
          </p>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Payment Method
            </label>
            <div className="grid grid-cols-2 gap-2">
              {PAYMENT_METHODS.map((method) => (
                <button
                  key={method.value}
                  onClick={() => setSelectedPaymentMethod(method.value)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-lg border text-sm font-medium transition-colors ${
                    selectedPaymentMethod === method.value
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-300 hover:bg-gray-50 text-gray-700'
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  {method.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" onClick={() => setIsPaymentModalOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleMarkAsPaid}
              disabled={actionLoading}
              className="bg-emerald-600 hover:bg-emerald-700 flex items-center gap-2"
            >
              <CheckCircle className="w-4 h-4" />
              {actionLoading ? 'Processing...' : 'Confirm Payment'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default function InvoiceDetailPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" /></div>}>
      <InvoiceDetailContent />
    </Suspense>
  );
}
