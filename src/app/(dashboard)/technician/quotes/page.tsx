"use client";

import { useEffect, useState, useMemo, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Plus, Search, FileText, Clock, CheckCircle, XCircle, Settings, Filter, Eye } from 'lucide-react';
import { getQuotesByTechnician, getTechnicians, getBusinessProfile } from '@/lib/api';
import type { Quote, Technician, QuoteStatus, BusinessProfile } from '@/types';
import { QUOTE_STATUS_COLORS } from '@/types';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/providers/ToastProvider';
import { format } from 'date-fns';
import { BusinessSettingsModal } from '@/components/BusinessSettingsModal';
import { QuotePreviewModal } from '@/components/QuotePreviewModal';

function QuoteStatusBadge({ status }: { status: QuoteStatus }) {
  const colorClass = QUOTE_STATUS_COLORS[status] || 'bg-gray-100 text-gray-700';
  const label = status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClass}`}>
      {label}
    </span>
  );
}

function TechnicianQuotesContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const techId = searchParams?.get('tech');
  const { showToast } = useToast();

  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const [selectedTechnicianId, setSelectedTechnicianId] = useState<string>(techId || '');
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingQuotes, setLoadingQuotes] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<QuoteStatus | 'all'>('all');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [previewQuote, setPreviewQuote] = useState<Quote | null>(null);
  const [businessProfile, setBusinessProfile] = useState<BusinessProfile | null>(null);

  useEffect(() => {
    loadTechnicians();
    loadBusinessProfile();
  }, []);

  useEffect(() => {
    if (selectedTechnicianId) {
      loadQuotes();
    } else {
      setQuotes([]);
    }
  }, [selectedTechnicianId]);

  async function loadTechnicians() {
    try {
      const data = await getTechnicians();
      setTechnicians(data);
      if (techId && data.some(t => t.id === techId)) {
        setSelectedTechnicianId(techId);
      }
    } catch (err) {
      console.error('Failed to load technicians:', err);
      showToast('Failed to load technicians', 'error');
    } finally {
      setLoading(false);
    }
  }

  async function loadQuotes() {
    setLoadingQuotes(true);
    try {
      const data = await getQuotesByTechnician(selectedTechnicianId);
      setQuotes(data);
    } catch (err) {
      console.error('Failed to load quotes:', err);
      showToast('Failed to load quotes', 'error');
    } finally {
      setLoadingQuotes(false);
    }
  }

  async function loadBusinessProfile() {
    try {
      const profile = await getBusinessProfile();
      setBusinessProfile(profile);
    } catch (err) {
      console.error('Failed to load business profile:', err);
    }
  }

  function handlePreview(quote: Quote, e: React.MouseEvent) {
    e.stopPropagation();
    setPreviewQuote(quote);
    setIsPreviewOpen(true);
  }

  const filteredQuotes = useMemo(() => {
    return quotes.filter(quote => {
      const matchesSearch = searchTerm === '' ||
        quote.quote_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (quote.lead && `${quote.lead.first_name} ${quote.lead.last_name}`.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesStatus = statusFilter === 'all' || quote.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [quotes, searchTerm, statusFilter]);

  const stats = useMemo(() => {
    const total = quotes.length;
    const accepted = quotes.filter(q => q.status === 'accepted').reduce((sum, q) => sum + Number(q.total), 0);
    const pending = quotes.filter(q => q.status === 'sent' || q.status === 'draft').reduce((sum, q) => sum + Number(q.total), 0);
    const declined = quotes.filter(q => q.status === 'declined').reduce((sum, q) => sum + Number(q.total), 0);

    return { total, accepted, pending, declined };
  }, [quotes]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Quotes</h1>
          <p className="text-gray-500 mt-1">Create and manage quotes for your customers</p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            onClick={() => setIsSettingsOpen(true)}
            variant="outline"
            className="flex items-center gap-2"
          >
            <Settings className="w-4 h-4" />
            <span className="hidden sm:inline">Settings</span>
          </Button>
          {selectedTechnicianId && (
            <Button
              onClick={() => router.push(`/technician/quotes/new?tech=${selectedTechnicianId}`)}
              className="flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>New Quote</span>
            </Button>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select Technician
        </label>
        <select
          value={selectedTechnicianId}
          onChange={(e) => setSelectedTechnicianId(e.target.value)}
          className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-lg text-sm bg-white
            focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Choose a technician...</option>
          {technicians.map((tech) => (
            <option key={tech.id} value={tech.id}>
              {tech.name}
            </option>
          ))}
        </select>
      </div>

      {selectedTechnicianId && (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Total Quotes</p>
                  <p className="text-xl font-bold text-gray-900">{stats.total}</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Accepted</p>
                  <p className="text-xl font-bold text-emerald-600">${stats.accepted.toFixed(2)}</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Pending</p>
                  <p className="text-xl font-bold text-amber-600">${stats.pending.toFixed(2)}</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <XCircle className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Declined</p>
                  <p className="text-xl font-bold text-red-600">${stats.declined.toFixed(2)}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
            <div className="p-4 border-b border-gray-100">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search quotes..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm
                      focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-gray-400" />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as QuoteStatus | 'all')}
                    className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white
                      focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Statuses</option>
                    <option value="draft">Draft</option>
                    <option value="sent">Sent</option>
                    <option value="accepted">Accepted</option>
                    <option value="declined">Declined</option>
                    <option value="expired">Expired</option>
                  </select>
                </div>
              </div>
            </div>

            {loadingQuotes ? (
              <div className="flex items-center justify-center h-64">
                <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
              </div>
            ) : filteredQuotes.length === 0 ? (
              <div className="p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No Quotes Found</h3>
                <p className="text-gray-500 mb-4">
                  {quotes.length === 0
                    ? 'Create your first quote to get started'
                    : 'No quotes match your search criteria'}
                </p>
                {quotes.length === 0 && (
                  <Button
                    onClick={() => router.push(`/technician/quotes/new?tech=${selectedTechnicianId}`)}
                    className="inline-flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Create Quote
                  </Button>
                )}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Quote
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Customer
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Valid Until
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Amount
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredQuotes.map((quote) => (
                      <tr
                        key={quote.id}
                        onClick={() => router.push(`/technician/quotes/${quote.id}?tech=${selectedTechnicianId}`)}
                        className="hover:bg-gray-50 cursor-pointer transition-colors"
                      >
                        <td className="px-4 py-4">
                          <span className="font-medium text-gray-900">{quote.quote_number}</span>
                        </td>
                        <td className="px-4 py-4">
                          {quote.lead ? (
                            <div>
                              <p className="font-medium text-gray-900">
                                {quote.lead.first_name} {quote.lead.last_name}
                              </p>
                              {quote.lead.company && (
                                <p className="text-sm text-gray-500">{quote.lead.company}</p>
                              )}
                            </div>
                          ) : (
                            <span className="text-gray-400">-</span>
                          )}
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-600">
                          {format(new Date(quote.issue_date), 'MMM d, yyyy')}
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-600">
                          {format(new Date(quote.valid_until), 'MMM d, yyyy')}
                        </td>
                        <td className="px-4 py-4">
                          <span className="font-semibold text-gray-900">
                            ${Number(quote.total).toFixed(2)}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <QuoteStatusBadge status={quote.status} />
                        </td>
                        <td className="px-4 py-4 text-right">
                          <button
                            onClick={(e) => handlePreview(quote, e)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 text-sm text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                            title="Preview Quote"
                          >
                            <Eye className="w-4 h-4" />
                            Preview
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}

      {!selectedTechnicianId && (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Technician Selected</h3>
          <p className="text-gray-500">Please select a technician to view their quotes</p>
        </div>
      )}

      <BusinessSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />

      {previewQuote && (
        <QuotePreviewModal
          isOpen={isPreviewOpen}
          onClose={() => {
            setIsPreviewOpen(false);
            setPreviewQuote(null);
          }}
          quoteNumber={previewQuote.quote_number}
          lead={previewQuote.lead || null}
          issueDate={previewQuote.issue_date}
          validUntil={previewQuote.valid_until}
          lineItems={(previewQuote.line_items || []).map(item => ({
            description: item.description,
            quantity: Number(item.quantity),
            unit_price: Number(item.unit_price)
          }))}
          subtotal={Number(previewQuote.subtotal)}
          taxRate={Number(previewQuote.tax_rate)}
          taxAmount={Number(previewQuote.tax_amount)}
          discount={Number(previewQuote.discount)}
          total={Number(previewQuote.total)}
          notes={previewQuote.notes || ''}
          terms={previewQuote.terms || ''}
          businessProfile={businessProfile}
          status={previewQuote.status}
        />
      )}
    </div>
  );
}

export default function TechnicianQuotesPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" /></div>}>
      <TechnicianQuotesContent />
    </Suspense>
  );
}
