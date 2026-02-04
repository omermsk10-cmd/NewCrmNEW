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
  XCircle,
  FileText,
  Loader2,
} from 'lucide-react';
import {
  getQuote,
  deleteQuote,
  updateQuote,
  convertQuoteToInvoice,
  getBusinessProfile,
} from '@/lib/api';
import type { Quote, BusinessProfile, QuoteStatus } from '@/types';
import { QUOTE_STATUS_COLORS } from '@/types';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/Modal';
import { useToast } from '@/components/providers/ToastProvider';
import { format } from 'date-fns';
import { generateInvoicePDF } from '@/lib/pdfGenerator';

function QuoteStatusBadge({ status }: { status: QuoteStatus }) {
  const colorClass = QUOTE_STATUS_COLORS[status] || 'bg-gray-100 text-gray-700';
  const label = status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${colorClass}`}>
      {label}
    </span>
  );
}

function QuoteDetailContent() {
  const router = useRouter();
  const { id } = useParams();
  const searchParams = useSearchParams();
  const technicianId = searchParams?.get('tech') || '';
  const { showToast } = useToast();
  const printRef = useRef<HTMLDivElement>(null);

  const [quote, setQuote] = useState<Quote | null>(null);
  const [businessProfile, setBusinessProfile] = useState<BusinessProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isConvertModalOpen, setIsConvertModalOpen] = useState(false);
  const [isDeclineModalOpen, setIsDeclineModalOpen] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, [id]);

  async function loadData() {
    if (!id) return;

    try {
      const [quoteData, profile] = await Promise.all([
        getQuote(id as string),
        getBusinessProfile(),
      ]);

      setQuote(quoteData);
      setBusinessProfile(profile);
    } catch (err) {
      console.error('Failed to load quote:', err);
      showToast('Failed to load quote', 'error');
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete() {
    if (!id) return;

    setActionLoading(true);
    try {
      await deleteQuote(id as string);
      showToast('Quote deleted');
      router.push(`/technician/quotes?tech=${technicianId}`);
    } catch (err) {
      console.error('Failed to delete quote:', err);
      showToast('Failed to delete quote', 'error');
    } finally {
      setActionLoading(false);
      setIsDeleteModalOpen(false);
    }
  }

  async function handleMarkAsSent() {
    if (!id) return;

    setActionLoading(true);
    try {
      const updated = await updateQuote(id as string, { status: 'sent' });
      setQuote(updated);
      showToast('Quote marked as sent');
    } catch (err) {
      console.error('Failed to update quote:', err);
      showToast('Failed to update quote', 'error');
    } finally {
      setActionLoading(false);
    }
  }

  async function handleAccept() {
    if (!id) return;

    setActionLoading(true);
    try {
      const updated = await updateQuote(id as string, { status: 'accepted' });
      setQuote(updated);
      showToast('Quote marked as accepted');
    } catch (err) {
      console.error('Failed to accept quote:', err);
      showToast('Failed to accept quote', 'error');
    } finally {
      setActionLoading(false);
    }
  }

  async function handleDecline() {
    if (!id) return;

    setActionLoading(true);
    try {
      const updated = await updateQuote(id as string, { status: 'declined' });
      setQuote(updated);
      showToast('Quote marked as declined');
      setIsDeclineModalOpen(false);
    } catch (err) {
      console.error('Failed to decline quote:', err);
      showToast('Failed to decline quote', 'error');
    } finally {
      setActionLoading(false);
    }
  }

  async function handleConvertToInvoice() {
    if (!id) return;

    setActionLoading(true);
    try {
      const invoice = await convertQuoteToInvoice(id as string);
      showToast('Quote converted to invoice');
      setIsConvertModalOpen(false);
      router.push(`/technician/invoices/${invoice.id}?tech=${technicianId}`);
    } catch (err) {
      console.error('Failed to convert quote:', err);
      showToast('Failed to convert quote to invoice', 'error');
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
          <title>Quote ${quote?.quote_number}</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { font-family: system-ui, -apple-system, sans-serif; padding: 40px; color: #1f2937; }
            img { max-height: 64px; width: auto; object-fit: contain; margin-bottom: 16px; }
            .invoice-header { display: flex; justify-content: space-between; margin-bottom: 40px; }
            .business-info h1 { font-size: 24px; color: #1f2937; margin-bottom: 8px; }
            .business-info p { font-size: 14px; color: #6b7280; line-height: 1.5; }
            .invoice-meta { text-align: right; }
            .invoice-meta h2 { font-size: 32px; color: #059669; margin-bottom: 8px; }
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
            .status-accepted { background: #d1fae5; color: #047857; }
            .status-sent { background: #dbeafe; color: #1d4ed8; }
            .status-draft { background: #f3f4f6; color: #4b5563; }
            .status-declined { background: #fee2e2; color: #dc2626; }
            .status-expired { background: #fef3c7; color: #d97706; }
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
    if (!quote || !printRef.current) return;

    setPdfLoading(true);
    try {
      await generateInvoicePDF(
        quote as any,
        businessProfile,
        `${quote.quote_number}.pdf`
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

  if (!quote) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Quote not found</p>
        <Button
          onClick={() => router.push(`/technician/quotes?tech=${technicianId}`)}
          className="mt-4"
        >
          Back to Quotes
        </Button>
      </div>
    );
  }

  const canEdit = quote.status === 'draft' || quote.status === 'sent';
  const canAccept = quote.status === 'sent';
  const canConvert = quote.status === 'accepted';

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push(`/technician/quotes?tech=${technicianId}`)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-gray-900">{quote.quote_number}</h1>
              <QuoteStatusBadge status={quote.status} />
            </div>
            <p className="text-gray-500 mt-1">
              Created {format(new Date(quote.created_at), 'MMM d, yyyy')}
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

          {quote.status === 'draft' && (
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

          {canAccept && (
            <>
              <Button
                onClick={handleAccept}
                disabled={actionLoading}
                size="sm"
                className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700"
              >
                <CheckCircle className="w-4 h-4" />
                <span className="hidden sm:inline">Accept</span>
              </Button>
              <Button
                onClick={() => setIsDeclineModalOpen(true)}
                disabled={actionLoading}
                variant="outline"
                size="sm"
                className="flex items-center gap-2 text-red-600 hover:bg-red-50"
              >
                <XCircle className="w-4 h-4" />
                <span className="hidden sm:inline">Decline</span>
              </Button>
            </>
          )}

          {canConvert && (
            <Button
              onClick={() => setIsConvertModalOpen(true)}
              disabled={actionLoading}
              size="sm"
              className="flex items-center gap-2"
            >
              <FileText className="w-4 h-4" />
              <span className="hidden sm:inline">Convert to Invoice</span>
            </Button>
          )}

          {canEdit && (
            <Button
              onClick={() => router.push(`/technician/quotes/${id}/edit?tech=${technicianId}`)}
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
              {businessProfile?.logo_url && (
                <img
                  src={businessProfile.logo_url}
                  alt="Logo"
                  className="h-16 w-auto mb-4 object-contain"
                />
              )}
              <h1 className="text-xl font-bold text-gray-900 mb-2">
                {businessProfile?.business_name || 'Your Business'}
              </h1>
              <div className="text-sm text-gray-600 space-y-0.5">
                {businessProfile?.address && <p>{businessProfile.address}</p>}
                {businessProfile?.phone && <p>{businessProfile.phone}</p>}
                {businessProfile?.email && <p>{businessProfile.email}</p>}
                {businessProfile?.website && <p>{businessProfile.website}</p>}
              </div>
            </div>

            <div className="sm:text-right">
              <h2 className="text-3xl font-bold text-emerald-600 mb-2">QUOTE</h2>
              <p className="text-gray-600">{quote.quote_number}</p>
              <div className="mt-4 space-y-1 text-sm">
                <p className="text-gray-500">
                  Issue Date:{' '}
                  <span className="text-gray-900">
                    {format(new Date(quote.issue_date), 'MMM d, yyyy')}
                  </span>
                </p>
                <p className="text-gray-500">
                  Valid Until:{' '}
                  <span className="text-gray-900">
                    {format(new Date(quote.valid_until), 'MMM d, yyyy')}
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
                    ...(quote.status === 'accepted' && { background: '#d1fae5', color: '#047857' }),
                    ...(quote.status === 'sent' && { background: '#dbeafe', color: '#1d4ed8' }),
                    ...(quote.status === 'draft' && { background: '#f3f4f6', color: '#4b5563' }),
                    ...(quote.status === 'declined' && { background: '#fee2e2', color: '#dc2626' }),
                    ...(quote.status === 'expired' && { background: '#fef3c7', color: '#d97706' }),
                  }}
                >
                  {quote.status.charAt(0).toUpperCase() + quote.status.slice(1)}
                </span>
              </div>
            </div>
          </div>

          <div className="mb-10">
            <h3 className="text-xs uppercase text-gray-500 font-medium mb-2">Quote For</h3>
            {quote.lead ? (
              <div className="text-gray-900">
                <p className="font-semibold">
                  {quote.lead.first_name} {quote.lead.last_name}
                </p>
                {quote.lead.company && <p>{quote.lead.company}</p>}
                {quote.lead.address && <p className="text-gray-600">{quote.lead.address}</p>}
                {quote.lead.email && <p className="text-gray-600">{quote.lead.email}</p>}
                {quote.lead.phone && <p className="text-gray-600">{quote.lead.phone}</p>}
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
              {quote.line_items?.map((item) => (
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
                <span className="font-medium text-gray-900">${Number(quote.subtotal).toFixed(2)}</span>
              </div>
              {Number(quote.tax_rate) > 0 && (
                <div className="flex justify-between py-2 text-sm">
                  <span className="text-gray-600">Tax ({Number(quote.tax_rate)}%)</span>
                  <span className="font-medium text-gray-900">
                    ${Number(quote.tax_amount).toFixed(2)}
                  </span>
                </div>
              )}
              {Number(quote.discount) > 0 && (
                <div className="flex justify-between py-2 text-sm">
                  <span className="text-gray-600">Discount</span>
                  <span className="font-medium text-red-600">-${Number(quote.discount).toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between py-3 border-t-2 border-gray-900">
                <span className="text-lg font-bold text-gray-900">Total</span>
                <span className="text-xl font-bold text-gray-900">${Number(quote.total).toFixed(2)}</span>
              </div>
            </div>
          </div>

          {(quote.notes || quote.terms) && (
            <div className="mt-10 pt-6 border-t border-gray-200">
              {quote.terms && (
                <div className="mb-4">
                  <h3 className="text-sm font-semibold text-gray-900 mb-1">Terms & Conditions</h3>
                  <p className="text-sm text-gray-600">{quote.terms}</p>
                </div>
              )}
              {quote.notes && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-1">Notes</h3>
                  <p className="text-sm text-gray-600 whitespace-pre-wrap">{quote.notes}</p>
                </div>
              )}
            </div>
          )}

          {quote.status === 'accepted' && (
            <div className="mt-6 p-4 bg-emerald-50 rounded-lg">
              <div className="flex items-center gap-2 text-emerald-700">
                <CheckCircle className="w-5 h-5" />
                <span className="font-medium">
                  Quote accepted
                </span>
              </div>
            </div>
          )}

          {quote.status === 'declined' && (
            <div className="mt-6 p-4 bg-red-50 rounded-lg">
              <div className="flex items-center gap-2 text-red-700">
                <XCircle className="w-5 h-5" />
                <span className="font-medium">
                  Quote declined
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Delete Quote"
      >
        <div className="p-6">
          <p className="text-gray-600 mb-6">
            Are you sure you want to delete quote{' '}
            <span className="font-semibold">{quote.quote_number}</span>? This action cannot be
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
              {actionLoading ? 'Deleting...' : 'Delete Quote'}
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={isDeclineModalOpen}
        onClose={() => setIsDeclineModalOpen(false)}
        title="Decline Quote"
      >
        <div className="p-6">
          <p className="text-gray-600 mb-6">
            Are you sure you want to mark quote{' '}
            <span className="font-semibold">{quote.quote_number}</span> as declined?
          </p>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsDeclineModalOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleDecline}
              disabled={actionLoading}
              variant="destructive"
            >
              {actionLoading ? 'Processing...' : 'Decline Quote'}
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={isConvertModalOpen}
        onClose={() => setIsConvertModalOpen(false)}
        title="Convert to Invoice"
      >
        <div className="p-6">
          <p className="text-gray-600 mb-6">
            Convert quote{' '}
            <span className="font-semibold">{quote.quote_number}</span> to an invoice?
            This will create a new draft invoice with the same line items.
          </p>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsConvertModalOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleConvertToInvoice}
              disabled={actionLoading}
              className="flex items-center gap-2"
            >
              <FileText className="w-4 h-4" />
              {actionLoading ? 'Converting...' : 'Convert to Invoice'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default function QuoteDetailPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" /></div>}>
      <QuoteDetailContent />
    </Suspense>
  );
}
