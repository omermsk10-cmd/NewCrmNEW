"use client";

import { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Phone, Calendar, Clock, Wrench, GripVertical, Users, DollarSign } from 'lucide-react';
import { useToast } from '@/components/providers/ToastProvider';
import { getLeads, updateLead } from '@/lib/api';
import type { Lead, LeadStatus } from '@/types';
import { LEAD_STATUSES, STATUS_COLORS, SERVICE_TYPES } from '@/types';

const COLUMN_BG_COLORS: Record<LeadStatus, string> = {
  New: 'bg-blue-50 border-blue-200',
  Scheduled: 'bg-amber-50 border-amber-200',
  Qualified: 'bg-orange-50 border-orange-200',
  Proposal: 'bg-purple-50 border-purple-200',
  Won: 'bg-emerald-50 border-emerald-200',
  Lost: 'bg-red-50 border-red-200',
};

function getServiceTypeLabel(value: string): string {
  const service = SERVICE_TYPES.find((s) => s.value === value);
  return service?.label || value || '-';
}

interface LeadCardProps {
  lead: Lead;
  onDragStart: (e: React.DragEvent, lead: Lead) => void;
  onClick: () => void;
}

function LeadCard({ lead, onDragStart, onClick }: LeadCardProps) {
  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, lead)}
      onClick={onClick}
      className="bg-white rounded-lg border border-gray-200 p-3 cursor-grab active:cursor-grabbing
        hover:shadow-md hover:border-gray-300 transition-all group"
    >
      <div className="flex items-start gap-2">
        <div className="opacity-0 group-hover:opacity-100 transition-opacity mt-1">
          <GripVertical className="w-4 h-4 text-gray-400" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full
              flex items-center justify-center flex-shrink-0">
              <span className="text-xs font-semibold text-blue-600">
                {lead.first_name[0]}{lead.last_name[0]}
              </span>
            </div>
            <div className="min-w-0">
              <p className="font-medium text-gray-900 truncate text-sm">
                {lead.first_name} {lead.last_name}
              </p>
            </div>
          </div>

          <div className="space-y-1.5 text-xs text-gray-500">
            {lead.service_type && (
              <div className="flex items-center gap-1.5">
                <Wrench className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                <span className="truncate">{getServiceTypeLabel(lead.service_type)}</span>
              </div>
            )}
            {lead.phone && (
              <div className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                <span className="truncate">{lead.phone}</span>
              </div>
            )}
            {lead.booking_date && (
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                <span>{lead.booking_date}</span>
                {lead.booking_time && (
                  <>
                    <Clock className="w-3.5 h-3.5 text-gray-400 flex-shrink-0 ml-1" />
                    <span>{lead.booking_time}</span>
                  </>
                )}
              </div>
            )}
            {lead.deal_amount > 0 && (
              <div className="flex items-center gap-1.5 text-green-600 font-semibold">
                <DollarSign className="w-3.5 h-3.5 flex-shrink-0" />
                <span>${lead.deal_amount.toFixed(2)}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

interface PipelineRowProps {
  status: LeadStatus;
  leads: Lead[];
  onDragStart: (e: React.DragEvent, lead: Lead) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, status: LeadStatus) => void;
  onLeadClick: (lead: Lead) => void;
  isDragOver: boolean;
}

function PipelineRow({
  status,
  leads,
  onDragStart,
  onDragOver,
  onDrop,
  onLeadClick,
  isDragOver,
}: PipelineRowProps) {
  return (
    <div className="mb-4">
      <div
        className={`rounded-xl border-2 transition-colors ${COLUMN_BG_COLORS[status]}
          ${isDragOver ? 'border-dashed border-blue-400 bg-blue-50' : ''}`}
        onDragOver={onDragOver}
        onDrop={(e) => onDrop(e, status)}
      >
        <div className="p-4 border-b border-gray-200/50">
          <div className="flex items-center gap-3">
            <span className={`px-3 py-1.5 text-sm font-semibold rounded-full ${STATUS_COLORS[status]}`}>
              {status}
            </span>
            <span className="text-sm font-medium text-gray-500">
              {leads.length} {leads.length === 1 ? 'lead' : 'leads'}
            </span>
          </div>
        </div>

        <div className="p-3">
          {leads.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-gray-400">
              <Users className="w-10 h-10 mb-3 opacity-50" />
              <p className="text-sm">No leads in this stage</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
              {leads.map((lead) => (
                <LeadCard
                  key={lead.id}
                  lead={lead}
                  onDragStart={onDragStart}
                  onClick={() => onLeadClick(lead)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function PipelinePage() {
  const router = useRouter();
  const { showToast } = useToast();

  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [draggedLead, setDraggedLead] = useState<Lead | null>(null);
  const [dragOverStatus, setDragOverStatus] = useState<LeadStatus | null>(null);

  useEffect(() => {
    loadLeads();
  }, []);

  async function loadLeads() {
    try {
      const data = await getLeads();
      setLeads(data);
    } catch {
      showToast('Failed to load leads', 'error');
    } finally {
      setLoading(false);
    }
  }

  const leadsByStatus = useMemo(() => {
    const grouped: Record<LeadStatus, Lead[]> = {
      New: [],
      Scheduled: [],
      Qualified: [],
      Proposal: [],
      Won: [],
      Lost: [],
    };

    leads.forEach((lead) => {
      if (grouped[lead.status]) {
        grouped[lead.status].push(lead);
      } else {
        grouped['New'].push(lead);
      }
    });

    return grouped;
  }, [leads]);

  function handleDragStart(e: React.DragEvent, lead: Lead) {
    setDraggedLead(lead);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', lead.id);
  }

  function handleDragOver(e: React.DragEvent) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  }

  function handleDragEnter(status: LeadStatus) {
    setDragOverStatus(status);
  }

  function handleDragLeave() {
    setDragOverStatus(null);
  }

  async function handleDrop(e: React.DragEvent, newStatus: LeadStatus) {
    e.preventDefault();
    setDragOverStatus(null);

    if (!draggedLead || draggedLead.status === newStatus) {
      setDraggedLead(null);
      return;
    }

    const previousStatus = draggedLead.status;

    setLeads((prev) =>
      prev.map((l) =>
        l.id === draggedLead.id ? { ...l, status: newStatus } : l
      )
    );

    try {
      await updateLead(draggedLead.id, { status: newStatus });
      showToast(`Moved to ${newStatus}`);
    } catch {
      setLeads((prev) =>
        prev.map((l) =>
          l.id === draggedLead.id ? { ...l, status: previousStatus } : l
        )
      );
      showToast('Failed to update status', 'error');
    }

    setDraggedLead(null);
  }

  function handleLeadClick(lead: Lead) {
    router.push(`/leads?viewLead=${lead.id}`);
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const totalLeads = leads.length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Pipeline</h1>
          <p className="text-gray-500 mt-1">
            {totalLeads} {totalLeads === 1 ? 'lead' : 'leads'} in pipeline
          </p>
        </div>
      </div>

      <div onDragLeave={handleDragLeave}>
        {LEAD_STATUSES.map((status) => (
          <div
            key={status}
            onDragEnter={() => handleDragEnter(status)}
          >
            <PipelineRow
              status={status}
              leads={leadsByStatus[status]}
              onDragStart={handleDragStart}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onLeadClick={handleLeadClick}
              isDragOver={dragOverStatus === status}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
