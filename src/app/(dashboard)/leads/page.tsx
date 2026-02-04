"use client";

import { useEffect, useState, useMemo, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import {
  Search,
  Plus,
  Download,
  MoreVertical,
  Mail,
  Phone,
  Building2,
  Calendar,
  StickyNote,
  ChevronLeft,
  ChevronRight,
  Users,
  Trash2,
  Eye,
  Pencil,
  MapPin,
  Clock,
  Wrench,
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select } from '@/components/ui/select';
import { DatePicker } from '@/components/ui/DatePicker';
import { TimePicker } from '@/components/ui/TimePicker';
import { StatusBadge } from '@/components/ui/badge';
import { Modal, ConfirmDialog } from '@/components/ui/Modal';
import { useToast } from '@/components/providers/ToastProvider';
import { getLeadsWithTechnicians, createLead, updateLead, deleteLead, addNoteToLead, getTechnicians } from '@/lib/api';
import { formatRelativeTime, formatDateTime } from '@/lib/utils';
import type { Lead, LeadStatus, Technician } from '@/types';
import { LEAD_STATUSES, SERVICE_TYPES, LEAD_SOURCES } from '@/types';
import { exportLeads, type ExportFormat } from '@/lib/leadExport';
import { ExportOptionsModal } from '@/components/ExportOptionsModal';

const ITEMS_PER_PAGE = 25;

interface LeadFormData {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  zip_code: string;
  service_type: string;
  address: string;
  booking_date: string;
  booking_time: string;
  lead_source: string;
  status: LeadStatus;
  assigned_technician_id: string;
  notes: string;
}

function formatPhoneNumber(value: string): string {
  const numbers = value.replace(/\D/g, '');
  if (numbers.length <= 3) return numbers;
  if (numbers.length <= 6) return `(${numbers.slice(0, 3)}) ${numbers.slice(3)}`;
  return `(${numbers.slice(0, 3)}) ${numbers.slice(3, 6)}-${numbers.slice(6, 10)}`;
}

function LeadsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { showToast } = useToast();

  const [leads, setLeads] = useState<Lead[]>([]);
  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sourceFilter, setSourceFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [newNote, setNewNote] = useState('');
  const [savingNote, setSavingNote] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [showExportDropdown, setShowExportDropdown] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportFormat, setExportFormat] = useState<ExportFormat>('csv');

  const { register, handleSubmit, reset, setValue, watch, formState: { errors, isSubmitting } } = useForm<LeadFormData>();

  const phoneValue = watch('phone');
  const bookingDate = watch('booking_date');
  const bookingTime = watch('booking_time');

  useEffect(() => {
    if (phoneValue) {
      const formatted = formatPhoneNumber(phoneValue);
      if (formatted !== phoneValue) {
        setValue('phone', formatted);
      }
    }
  }, [phoneValue, setValue]);

  useEffect(() => {
    loadLeads();
    loadTechnicians();
  }, []);

  useEffect(() => {
    const openAdd = searchParams?.get('openAdd');
    const viewLeadId = searchParams?.get('viewLead');

    if (openAdd === 'true') {
      setShowAddModal(true);
    }
    if (viewLeadId && leads.length > 0) {
      const lead = leads.find((l) => l.id === viewLeadId);
      if (lead) {
        setSelectedLead(lead);
        setShowDetailModal(true);
      }
    }
  }, [searchParams, leads]);

  async function loadLeads() {
    try {
      const data = await getLeadsWithTechnicians();
      setLeads(data);
    } catch (err) {
      showToast('Failed to load leads', 'error');
    } finally {
      setLoading(false);
    }
  }

  async function loadTechnicians() {
    try {
      const data = await getTechnicians();
      setTechnicians(data);
    } catch (err) {
      showToast('Failed to load technicians', 'error');
    }
  }

  const sources = useMemo(() => {
    const uniqueSources = Array.from(new Set(leads.map((l) => l.lead_source || l.source).filter(Boolean)));
    return uniqueSources.sort();
  }, [leads]);

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const searchMatch = searchTerm === '' ||
        `${lead.first_name} ${lead.last_name}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (lead.address || '').toLowerCase().includes(searchTerm.toLowerCase());

      const statusMatch = statusFilter === 'all' || lead.status === statusFilter;
      const leadSource = lead.lead_source || lead.source;
      const sourceMatch = sourceFilter === 'all' || leadSource === sourceFilter;

      return searchMatch && statusMatch && sourceMatch;
    });
  }, [leads, searchTerm, statusFilter, sourceFilter]);

  const totalPages = Math.ceil(filteredLeads.length / ITEMS_PER_PAGE);
  const paginatedLeads = filteredLeads.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  async function onSubmit(data: LeadFormData) {
    try {
      const leadData = {
        first_name: data.first_name,
        last_name: data.last_name,
        email: data.email,
        phone: data.phone,
        company: '',
        job_title: '',
        zip_code: data.zip_code,
        service_type: data.service_type,
        address: data.address,
        booking_date: data.booking_date,
        booking_time: data.booking_time,
        lead_source: data.lead_source,
        source: data.lead_source,
        status: data.status,
        assigned_technician_id: data.assigned_technician_id || undefined,
        tags: [] as string[],
        deal_amount: selectedLead?.deal_amount || 0,
        quoted_price: selectedLead?.quoted_price || 0,
        follow_up_required: selectedLead?.follow_up_required || false,
        parts_materials: selectedLead?.parts_materials || [],
      };

      if (showEditModal && selectedLead) {
        await updateLead(selectedLead.id, {
          ...leadData,
          notes: selectedLead.notes,
        });
        showToast('Lead updated successfully');
      } else {
        await createLead({
          ...leadData,
          notes: data.notes ? [{ text: data.notes, timestamp: new Date().toISOString() }] : [],
        });
        showToast('Lead created successfully');
      }
      await loadLeads();
      setShowAddModal(false);
      setShowEditModal(false);
      reset();
    } catch (err) {
      showToast('Failed to save lead', 'error');
    }
  }

  async function handleDelete() {
    if (!selectedLead) return;
    try {
      await deleteLead(selectedLead.id);
      showToast('Lead deleted successfully');
      await loadLeads();
      setShowDetailModal(false);
      setSelectedLead(null);
    } catch (err) {
      showToast('Failed to delete lead', 'error');
    }
  }

  async function handleAddNote() {
    if (!selectedLead || !newNote.trim()) return;
    setSavingNote(true);
    try {
      const updated = await addNoteToLead(selectedLead.id, newNote.trim());
      setSelectedLead(updated);
      setLeads((prev) => prev.map((l) => (l.id === updated.id ? updated : l)));
      setNewNote('');
      showToast('Note added');
    } catch (err) {
      showToast('Failed to add note', 'error');
    } finally {
      setSavingNote(false);
    }
  }

  function openEditModal(lead: Lead) {
    setSelectedLead(lead);
    reset({
      first_name: lead.first_name,
      last_name: lead.last_name,
      email: lead.email,
      phone: lead.phone,
      zip_code: lead.zip_code || '',
      service_type: lead.service_type || '',
      address: lead.address || '',
      booking_date: lead.booking_date || '',
      booking_time: lead.booking_time || '',
      lead_source: lead.lead_source || lead.source || '',
      status: lead.status,
      assigned_technician_id: lead.assigned_technician_id || '',
      notes: '',
    });
    setShowDetailModal(false);
    setShowEditModal(true);
  }

  function openAddModal() {
    reset({
      first_name: '',
      last_name: '',
      email: '',
      phone: '',
      zip_code: '',
      service_type: '',
      address: '',
      booking_date: '',
      booking_time: '',
      lead_source: '',
      status: 'New',
      assigned_technician_id: '',
      notes: '',
    });
    setShowAddModal(true);
  }

  function getServiceTypeLabel(value: string): string {
    const service = SERVICE_TYPES.find((s) => s.value === value);
    return service?.label || value || '-';
  }

  function getLeadSourceLabel(value: string): string {
    const source = LEAD_SOURCES.find((s) => s.value === value);
    return source?.label || value || '-';
  }

  function handleExport(format: ExportFormat) {
    setExportFormat(format);
    setShowExportDropdown(false);
    setShowExportModal(true);
  }

  function handleExportWithOptions(leads: Lead[], selectedFields: string[]) {
    try {
      exportLeads({
        format: exportFormat,
        leads,
        filename: 'leads',
        includeFields: selectedFields,
      });
      showToast(`Exported ${leads.length} leads as ${exportFormat.toUpperCase()}`, 'success');
    } catch (error) {
      showToast('Export failed', 'error');
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full
          animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Leads</h1>
          <p className="text-gray-500 mt-1">Manage your contact database</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Button
              variant="outline"
              onClick={() => setShowExportDropdown(!showExportDropdown)}
            >
              <Download className="w-4 h-4" />
              Export
            </Button>
            {showExportDropdown && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setShowExportDropdown(false)}
                />
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-1 z-20">
                  <button
                    onClick={() => handleExport('csv')}
                    className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3"
                  >
                    <Download className="w-4 h-4" />
                    <div>
                      <div className="font-medium">Export as CSV</div>
                      <div className="text-xs text-gray-500">Comma-separated values</div>
                    </div>
                  </button>
                  <button
                    onClick={() => handleExport('excel')}
                    className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3"
                  >
                    <Download className="w-4 h-4" />
                    <div>
                      <div className="font-medium">Export as Excel</div>
                      <div className="text-xs text-gray-500">Microsoft Excel format</div>
                    </div>
                  </button>
                  <button
                    onClick={() => handleExport('pdf')}
                    className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3"
                  >
                    <Download className="w-4 h-4" />
                    <div>
                      <div className="font-medium">Export as PDF</div>
                      <div className="text-xs text-gray-500">Printable document</div>
                    </div>
                  </button>
                  <button
                    onClick={() => handleExport('json')}
                    className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3"
                  >
                    <Download className="w-4 h-4" />
                    <div>
                      <div className="font-medium">Export as JSON</div>
                      <div className="text-xs text-gray-500">Complete data export</div>
                    </div>
                  </button>
                  <div className="border-t border-gray-100 mt-1 pt-1 px-4 py-2">
                    <div className="text-xs text-gray-500">
                      {filteredLeads.length} lead{filteredLeads.length !== 1 ? 's' : ''} will be exported
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
          <Button onClick={openAddModal}>
            <Plus className="w-4 h-4" />
            Add Lead
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
        <div className="p-4 border-b border-gray-100">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, email, or address..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm
                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-3">
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Status</option>
                {LEAD_STATUSES.map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
              <select
                value={sourceFilter}
                onChange={(e) => {
                  setSourceFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Sources</option>
                {sources.map((source) => (
                  <option key={source} value={source}>{getLeadSourceLabel(source)}</option>
                ))}
              </select>
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-3">
            Showing {paginatedLeads.length} of {filteredLeads.length} leads
          </p>
        </div>

        {paginatedLeads.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center
              justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No leads found</h3>
            <p className="text-gray-500 mb-4">
              {searchTerm || statusFilter !== 'all' || sourceFilter !== 'all'
                ? 'Try adjusting your filters'
                : 'Create a form to start capturing leads!'}
            </p>
            {!searchTerm && statusFilter === 'all' && sourceFilter === 'all' && (
              <Button onClick={openAddModal}>
                <Plus className="w-4 h-4" />
                Add Lead
              </Button>
            )}
          </div>
        ) : (
          <>
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase">
                      Name
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase">
                      Contact
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase">
                      Service
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase">
                      Status
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase">
                      Source
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase">
                      Booking
                    </th>
                    <th className="w-12"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {paginatedLeads.map((lead) => (
                    <tr
                      key={lead.id}
                      className="hover:bg-gray-50 cursor-pointer transition-colors"
                      onClick={() => {
                        setSelectedLead(lead);
                        setShowDetailModal(true);
                      }}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-blue-200
                            rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-xs font-semibold text-blue-600">
                              {lead.first_name[0]}{lead.last_name[0]}
                            </span>
                          </div>
                          <span className="font-medium text-gray-900">
                            {lead.first_name} {lead.last_name}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm">
                          <p className="text-gray-600">{lead.email}</p>
                          <p className="text-gray-400">{lead.phone || '-'}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-600 text-sm">
                        {getServiceTypeLabel(lead.service_type)}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={lead.status} size="sm" />
                      </td>
                      <td className="px-4 py-3 text-gray-600 text-sm">
                        {getLeadSourceLabel(lead.lead_source || lead.source)}
                      </td>
                      <td className="px-4 py-3 text-gray-500 text-sm">
                        {lead.booking_date || '-'}
                      </td>
                      <td className="px-4 py-3">
                        <div className="relative">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveDropdown(activeDropdown === lead.id ? null : lead.id);
                            }}
                            className="p-1 text-gray-400 hover:text-gray-600 rounded"
                          >
                            <MoreVertical className="w-4 h-4" />
                          </button>
                          {activeDropdown === lead.id && (
                            <>
                              <div
                                className="fixed inset-0 z-10"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setActiveDropdown(null);
                                }}
                              />
                              <div className="absolute right-0 mt-1 w-36 bg-white rounded-lg
                                shadow-lg border border-gray-100 py-1 z-20">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedLead(lead);
                                    setShowDetailModal(true);
                                    setActiveDropdown(null);
                                  }}
                                  className="w-full px-3 py-2 text-left text-sm text-gray-700
                                    hover:bg-gray-50 flex items-center gap-2"
                                >
                                  <Eye className="w-4 h-4" /> View
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    openEditModal(lead);
                                    setActiveDropdown(null);
                                  }}
                                  className="w-full px-3 py-2 text-left text-sm text-gray-700
                                    hover:bg-gray-50 flex items-center gap-2"
                                >
                                  <Pencil className="w-4 h-4" /> Edit
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedLead(lead);
                                    setShowDeleteConfirm(true);
                                    setActiveDropdown(null);
                                  }}
                                  className="w-full px-3 py-2 text-left text-sm text-red-600
                                    hover:bg-red-50 flex items-center gap-2"
                                >
                                  <Trash2 className="w-4 h-4" /> Delete
                                </button>
                              </div>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="md:hidden divide-y divide-gray-100">
              {paginatedLeads.map((lead) => (
                <div
                  key={lead.id}
                  className="p-4 hover:bg-gray-50 cursor-pointer"
                  onClick={() => {
                    setSelectedLead(lead);
                    setShowDetailModal(true);
                  }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-200
                        rounded-full flex items-center justify-center">
                        <span className="text-sm font-semibold text-blue-600">
                          {lead.first_name[0]}{lead.last_name[0]}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">
                          {lead.first_name} {lead.last_name}
                        </p>
                        <p className="text-sm text-gray-500">{lead.email}</p>
                      </div>
                    </div>
                    <StatusBadge status={lead.status} size="sm" />
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>{getServiceTypeLabel(lead.service_type)}</span>
                    <span>{lead.booking_date || formatRelativeTime(lead.created_at)}</span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {totalPages > 1 && (
          <div className="flex items-center justify-between p-4 border-t border-gray-100">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </Button>
            <span className="text-sm text-gray-500">
              Page {currentPage} of {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>

      <Modal
        isOpen={showAddModal || showEditModal}
        onClose={() => {
          setShowAddModal(false);
          setShowEditModal(false);
          reset();
        }}
        title={showEditModal ? 'Edit Lead' : 'Add New Lead'}
        size="lg"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="First Name"
              placeholder="John"
              {...register('first_name', { required: 'First name is required' })}
              required
            />
            <Input
              label="Last Name"
              placeholder="Doe"
              {...register('last_name', { required: 'Last name is required' })}
              required
            />
          </div>

          <Input
            label="Email"
            type="email"
            placeholder="john@example.com"
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Invalid email address',
              },
            })}
            required
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Phone Number"
              type="tel"
              placeholder="(XXX) XXX-XXXX"
              {...register('phone', {
                required: 'Phone number is required',
                pattern: {
                  value: /^\(\d{3}\) \d{3}-\d{4}$/,
                  message: 'Format: (XXX) XXX-XXXX',
                },
              })}
              required
            />
            <Input
              label="Zip Code"
              placeholder="90001"
              {...register('zip_code', {
                required: 'Zip code is required',
                pattern: {
                  value: /^\d{5}$/,
                  message: 'Must be 5 digits',
                },
              })}
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-gray-700">
              Service Type <span className="text-red-500">*</span>
            </label>
            <select
              {...register('service_type', { required: 'Service type is required' })}
              className="w-full px-3 py-2 border rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select service type...</option>
              {SERVICE_TYPES.map((s) => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </div>

          <Input
            label="Address"
            placeholder="123 Main St, Los Angeles, CA"
            {...register('address', { required: 'Address is required' })}
            required
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <DatePicker
              label="Booking Date"
              value={bookingDate || ''}
              onChange={(val) => setValue('booking_date', val, { shouldValidate: true })}
              required
            />
            <TimePicker
              label="Booking Time (PST)"
              value={bookingTime || ''}
              onChange={(val) => setValue('booking_time', val, { shouldValidate: true })}
              required
            />
          </div>
          <input type="hidden" {...register('booking_date', { required: 'Booking date is required' })} />
          <input type="hidden" {...register('booking_time', { required: 'Booking time is required' })} />

          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-gray-700">
              Lead Source <span className="text-red-500">*</span>
            </label>
            <select
              {...register('lead_source', { required: 'Lead source is required' })}
              className="w-full px-3 py-2 border rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select lead source...</option>
              {LEAD_SOURCES.map((s) => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-gray-700">
              Status
            </label>
            <select
              {...register('status')}
              className="w-full px-3 py-2 border rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {LEAD_STATUSES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-gray-700">
              Assign Technician
            </label>
            <select
              {...register('assigned_technician_id')}
              className="w-full px-3 py-2 border rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">No technician assigned</option>
              {technicians.map((t) => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
          </div>

          {!showEditModal && (
            <Textarea
              label="Notes"
              {...register('notes')}
              placeholder="Add any initial notes..."
            />
          )}

          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setShowAddModal(false);
                setShowEditModal(false);
                reset();
              }}
            >
              Cancel
            </Button>
            <Button type="submit" isLoading={isSubmitting}>
              {showEditModal ? 'Save Changes' : 'Add Lead'}
            </Button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={showDetailModal}
        onClose={() => {
          setShowDetailModal(false);
          setSelectedLead(null);
        }}
        title="Lead Details"
        size="lg"
      >
        {selectedLead && (
          <div className="p-6">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-blue-200
                  rounded-full flex items-center justify-center">
                  <span className="text-xl font-bold text-blue-600">
                    {selectedLead.first_name[0]}{selectedLead.last_name[0]}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {selectedLead.first_name} {selectedLead.last_name}
                  </h3>
                  <p className="text-gray-500">
                    {getServiceTypeLabel(selectedLead.service_type)}
                  </p>
                </div>
              </div>
              <StatusBadge status={selectedLead.status} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-gray-600">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <a href={`mailto:${selectedLead.email}`} className="hover:text-blue-600">
                    {selectedLead.email}
                  </a>
                </div>
                {selectedLead.phone && (
                  <div className="flex items-center gap-3 text-gray-600">
                    <Phone className="w-5 h-5 text-gray-400" />
                    <a href={`tel:${selectedLead.phone}`} className="hover:text-blue-600">
                      {selectedLead.phone}
                    </a>
                  </div>
                )}
                {selectedLead.address && (
                  <div className="flex items-start gap-3 text-gray-600">
                    <MapPin className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                    <span>{selectedLead.address}</span>
                  </div>
                )}
                {selectedLead.zip_code && (
                  <div className="flex items-center gap-3 text-gray-600">
                    <Building2 className="w-5 h-5 text-gray-400" />
                    <span>Zip: {selectedLead.zip_code}</span>
                  </div>
                )}
              </div>
              <div className="space-y-4">
                {selectedLead.service_type && (
                  <div className="flex items-center gap-3 text-gray-600">
                    <Wrench className="w-5 h-5 text-gray-400" />
                    <span>{getServiceTypeLabel(selectedLead.service_type)}</span>
                  </div>
                )}
                {selectedLead.booking_date && (
                  <div className="flex items-center gap-3 text-gray-600">
                    <Calendar className="w-5 h-5 text-gray-400" />
                    <span>{selectedLead.booking_date}</span>
                  </div>
                )}
                {selectedLead.booking_time && (
                  <div className="flex items-center gap-3 text-gray-600">
                    <Clock className="w-5 h-5 text-gray-400" />
                    <span>{selectedLead.booking_time}</span>
                  </div>
                )}
                <div className="flex items-center gap-3 text-gray-600">
                  <span className="text-sm text-gray-500">
                    Source: {getLeadSourceLabel(selectedLead.lead_source || selectedLead.source)}
                  </span>
                </div>
                {selectedLead.assigned_technician_name && (
                  <div className="flex items-center gap-3 text-gray-600">
                    <Users className="w-5 h-5 text-gray-400" />
                    <span>Technician: {selectedLead.assigned_technician_name}</span>
                  </div>
                )}
                <div className="flex items-center gap-3 text-gray-500 text-sm">
                  <span>Created {formatDateTime(selectedLead.created_at)}</span>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-6">
              <div className="flex items-center gap-2 mb-4">
                <StickyNote className="w-5 h-5 text-gray-400" />
                <h4 className="font-medium text-gray-900">Notes</h4>
              </div>

              {selectedLead.notes && selectedLead.notes.length > 0 ? (
                <div className="space-y-3 mb-4 max-h-48 overflow-y-auto">
                  {selectedLead.notes.map((note, idx) => (
                    <div key={idx} className="bg-gray-50 rounded-lg p-3">
                      <p className="text-gray-700 text-sm">{note.text}</p>
                      <p className="text-xs text-gray-400 mt-1">
                        {formatDateTime(note.timestamp)}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-sm mb-4">No notes yet.</p>
              )}

              <div className="flex gap-2">
                <textarea
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="Add a note..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm
                    resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={2}
                />
                <Button
                  onClick={handleAddNote}
                  disabled={!newNote.trim()}
                  isLoading={savingNote}
                >
                  Add
                </Button>
              </div>
            </div>

            <div className="flex justify-between pt-6 border-t border-gray-100 mt-6">
              <Button
                variant="destructive"
                onClick={() => setShowDeleteConfirm(true)}
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </Button>
              <Button onClick={() => openEditModal(selectedLead)}>
                <Pencil className="w-4 h-4" />
                Edit Lead
              </Button>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={handleDelete}
        title="Delete Lead"
        message={`Are you sure you want to delete ${selectedLead?.first_name} ${selectedLead?.last_name}? This action cannot be undone.`}
        confirmText="Delete"
      />

      <ExportOptionsModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        onExport={handleExportWithOptions}
        leads={filteredLeads}
        format={exportFormat}
      />
    </div>
  );
}

export default function LeadsPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" /></div>}>
      <LeadsContent />
    </Suspense>
  );
}
