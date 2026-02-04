"use client";

import { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, MapPin, Wrench, Users, Package, Phone, Mail, Edit, DollarSign, CheckCircle, XCircle, FileText, Receipt } from 'lucide-react';
import { getTechnicians, getLeadsByTechnician, updateLead } from '@/lib/api';
import type { Technician, Lead, LeadStatus } from '@/types';
import { SERVICE_TYPES } from '@/types';
import { StatusBadge } from '@/components/ui/badge';
import { LeadClosingModal } from '@/components/LeadClosingModal';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/providers/ToastProvider';

interface JobCardProps {
  job: Lead;
  technicianId: string;
  onEdit: (lead: Lead) => void;
  onStatusChange: (leadId: string, status: LeadStatus) => void;
  updatingStatus: string | null;
}

function JobCard({ job, technicianId, onEdit, onStatusChange, updatingStatus }: JobCardProps) {
  const router = useRouter();

  function getServiceTypeLabel(value: string): string {
    const service = SERVICE_TYPES.find((s) => s.value === value);
    return service?.label || value || '-';
  }

  return (
    <div className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow bg-white">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200
            rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-base font-semibold text-blue-600">
              {job.first_name[0]}{job.last_name[0]}
            </span>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 text-lg">
              {job.first_name} {job.last_name}
            </h3>
            <StatusBadge status={job.status} size="sm" />
          </div>
        </div>
        <div className="flex items-center gap-2">
          {job.status === 'Won' && (
            <Button
              onClick={() => router.push(`/technician/invoices/new?tech=${technicianId}&lead=${job.id}`)}
              variant="outline"
              size="sm"
              className="px-3 py-1.5 text-emerald-600 hover:bg-emerald-50"
            >
              <Receipt className="w-4 h-4" />
            </Button>
          )}
          <Button
            onClick={() => onEdit(job)}
            variant="outline"
            size="sm"
            className="px-3 py-1.5"
          >
            <Edit className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="space-y-2.5">
        {job.phone && (
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Phone className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <a href={`tel:${job.phone}`} className="hover:text-blue-600 transition-colors">
              {job.phone}
            </a>
          </div>
        )}

        {job.email && (
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Mail className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <a href={`mailto:${job.email}`} className="hover:text-blue-600 transition-colors break-all">
              {job.email}
            </a>
          </div>
        )}

        {job.service_type && (
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Wrench className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <span className="font-medium">{getServiceTypeLabel(job.service_type)}</span>
          </div>
        )}

        {job.address && (
          <div className="flex items-start gap-2 text-sm text-gray-600">
            <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
            <span className="break-words">{job.address}</span>
          </div>
        )}

        {job.booking_date && job.booking_time && (
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Calendar className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <span>{job.booking_date} at {job.booking_time}</span>
          </div>
        )}

        {job.deal_amount > 0 && (
          <div className="flex items-center gap-2 text-sm font-semibold text-green-600 pt-2 border-t border-gray-100">
            <DollarSign className="w-4 h-4" />
            <span>Deal: ${Number(job.deal_amount).toFixed(2)}</span>
          </div>
        )}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-xs font-medium text-gray-700 mb-2">Update Status:</p>
        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={() => onStatusChange(job.id, 'Won')}
            disabled={updatingStatus === job.id || job.status === 'Won'}
            className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
              job.status === 'Won'
                ? 'bg-green-100 text-green-700 border-2 border-green-500'
                : 'bg-white border border-gray-300 text-gray-700 hover:bg-green-50 hover:border-green-500 hover:text-green-700'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            <CheckCircle className="w-4 h-4" />
            <span>Won</span>
          </button>
          <button
            onClick={() => onStatusChange(job.id, 'Proposal')}
            disabled={updatingStatus === job.id || job.status === 'Proposal'}
            className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
              job.status === 'Proposal'
                ? 'bg-purple-100 text-purple-700 border-2 border-purple-500'
                : 'bg-white border border-gray-300 text-gray-700 hover:bg-purple-50 hover:border-purple-500 hover:text-purple-700'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            <FileText className="w-4 h-4" />
            <span>Quote</span>
          </button>
          <button
            onClick={() => onStatusChange(job.id, 'Lost')}
            disabled={updatingStatus === job.id || job.status === 'Lost'}
            className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
              job.status === 'Lost'
                ? 'bg-red-100 text-red-700 border-2 border-red-500'
                : 'bg-white border border-gray-300 text-gray-700 hover:bg-red-50 hover:border-red-500 hover:text-red-700'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            <XCircle className="w-4 h-4" />
            <span>Lost</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function TechnicianJobsPage() {
  const { showToast } = useToast();
  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const [selectedTechnicianId, setSelectedTechnicianId] = useState<string>('');
  const [jobs, setJobs] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingJobs, setLoadingJobs] = useState(false);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState<string | null>(null);

  useEffect(() => {
    loadTechnicians();
  }, []);

  useEffect(() => {
    if (selectedTechnicianId) {
      loadJobs();
    } else {
      setJobs([]);
    }
  }, [selectedTechnicianId]);

  async function loadTechnicians() {
    try {
      const data = await getTechnicians();
      setTechnicians(data);
    } catch (err) {
      console.error('Failed to load technicians:', err);
    } finally {
      setLoading(false);
    }
  }

  async function loadJobs() {
    setLoadingJobs(true);
    try {
      const data = await getLeadsByTechnician(selectedTechnicianId);
      setJobs(data);
    } catch (err) {
      console.error('Failed to load jobs:', err);
    } finally {
      setLoadingJobs(false);
    }
  }

  const handleEditLead = (lead: Lead) => {
    setSelectedLead(lead);
    setIsModalOpen(true);
  };

  const handleSaveLead = async (updates: Partial<Lead>) => {
    if (!selectedLead) return;

    await updateLead(selectedLead.id, updates);
    await loadJobs();
  };

  const handleStatusChange = async (leadId: string, newStatus: LeadStatus) => {
    setUpdatingStatus(leadId);
    try {
      await updateLead(leadId, { status: newStatus });
      await loadJobs();
      showToast(`Job moved to ${newStatus}`);
    } catch (error) {
      console.error('Failed to update status:', error);
      showToast('Failed to update status', 'error');
    } finally {
      setUpdatingStatus(null);
    }
  };

  const groupedJobs = useMemo(() => {
    const active = jobs.filter(j => ['New', 'Scheduled', 'Qualified'].includes(j.status));
    const proposals = jobs.filter(j => j.status === 'Proposal');
    const won = jobs.filter(j => j.status === 'Won');
    const lost = jobs.filter(j => j.status === 'Lost');

    return { active, proposals, won, lost };
  }, [jobs]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const selectedTechnician = technicians.find((t) => t.id === selectedTechnicianId);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Technician Jobs</h1>
        <p className="text-gray-500 mt-1">View jobs assigned to technicians</p>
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

      {loadingJobs ? (
        <div className="flex items-center justify-center h-64">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : !selectedTechnicianId ? (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Technician Selected</h3>
          <p className="text-gray-500">Please select a technician to view their assigned jobs</p>
        </div>
      ) : jobs.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Package className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Jobs Assigned</h3>
          <p className="text-gray-500">
            {selectedTechnician?.name} has no jobs assigned yet
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {groupedJobs.active.length > 0 && (
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
              <div className="p-4 border-b border-gray-100 bg-blue-50">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">
                      Active Jobs
                    </h2>
                    <p className="text-sm text-gray-600 mt-1">
                      {groupedJobs.active.length} {groupedJobs.active.length === 1 ? 'job' : 'jobs'} to complete
                    </p>
                  </div>
                  <div className="px-3 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                    {groupedJobs.active.length}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 p-4">
                {groupedJobs.active.map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    technicianId={selectedTechnicianId}
                    onEdit={handleEditLead}
                    onStatusChange={handleStatusChange}
                    updatingStatus={updatingStatus}
                  />
                ))}
              </div>
            </div>
          )}

          {groupedJobs.proposals.length > 0 && (
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
              <div className="p-4 border-b border-gray-100 bg-amber-50">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">
                      Quotes / Proposals
                    </h2>
                    <p className="text-sm text-gray-600 mt-1">
                      {groupedJobs.proposals.length} {groupedJobs.proposals.length === 1 ? 'quote' : 'quotes'} sent
                    </p>
                  </div>
                  <div className="px-3 py-1.5 bg-amber-100 text-amber-700 rounded-full text-sm font-semibold">
                    {groupedJobs.proposals.length}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 p-4">
                {groupedJobs.proposals.map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    technicianId={selectedTechnicianId}
                    onEdit={handleEditLead}
                    onStatusChange={handleStatusChange}
                    updatingStatus={updatingStatus}
                  />
                ))}
              </div>
            </div>
          )}

          {groupedJobs.won.length > 0 && (
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
              <div className="p-4 border-b border-gray-100 bg-green-50">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">
                      Won Jobs
                    </h2>
                    <p className="text-sm text-gray-600 mt-1">
                      {groupedJobs.won.length} {groupedJobs.won.length === 1 ? 'job' : 'jobs'} completed successfully
                    </p>
                  </div>
                  <div className="px-3 py-1.5 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                    {groupedJobs.won.length}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 p-4">
                {groupedJobs.won.map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    technicianId={selectedTechnicianId}
                    onEdit={handleEditLead}
                    onStatusChange={handleStatusChange}
                    updatingStatus={updatingStatus}
                  />
                ))}
              </div>
            </div>
          )}

          {groupedJobs.lost.length > 0 && (
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
              <div className="p-4 border-b border-gray-100 bg-red-50">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">
                      Lost Jobs
                    </h2>
                    <p className="text-sm text-gray-600 mt-1">
                      {groupedJobs.lost.length} {groupedJobs.lost.length === 1 ? 'job' : 'jobs'} not completed
                    </p>
                  </div>
                  <div className="px-3 py-1.5 bg-red-100 text-red-700 rounded-full text-sm font-semibold">
                    {groupedJobs.lost.length}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 p-4">
                {groupedJobs.lost.map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    technicianId={selectedTechnicianId}
                    onEdit={handleEditLead}
                    onStatusChange={handleStatusChange}
                    updatingStatus={updatingStatus}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {selectedLead && (
        <LeadClosingModal
          lead={selectedLead}
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedLead(null);
          }}
          onSave={handleSaveLead}
        />
      )}
    </div>
  );
}
