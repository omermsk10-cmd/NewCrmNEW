import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import type { Lead } from '@/types';

export type ExportFormat = 'csv' | 'excel' | 'pdf' | 'json';

export interface ExportOptions {
  format: ExportFormat;
  leads: Lead[];
  filters?: {
    searchTerm?: string;
    statusFilter?: string;
    sourceFilter?: string;
  };
  includeFields?: string[];
  filename?: string;
}

const FIELD_MAPPING: Record<string, { label: string; getValue: (lead: Lead) => any }> = {
  first_name: { label: 'First Name', getValue: (lead) => lead.first_name },
  last_name: { label: 'Last Name', getValue: (lead) => lead.last_name },
  email: { label: 'Email', getValue: (lead) => lead.email },
  phone: { label: 'Phone', getValue: (lead) => lead.phone || '' },
  address: { label: 'Address', getValue: (lead) => lead.address || '' },
  zip_code: { label: 'Zip Code', getValue: (lead) => lead.zip_code || '' },
  service_type: { label: 'Service Type', getValue: (lead) => lead.service_type || '' },
  status: { label: 'Status', getValue: (lead) => lead.status },
  source: { label: 'Source', getValue: (lead) => lead.lead_source || lead.source || '' },
  booking_date: { label: 'Booking Date', getValue: (lead) => lead.booking_date || '' },
  booking_time: { label: 'Booking Time', getValue: (lead) => lead.booking_time || '' },
  assigned_technician_name: { label: 'Technician', getValue: (lead) => lead.assigned_technician_name || '' },
  deal_amount: { label: 'Deal Amount', getValue: (lead) => lead.deal_amount || 0 },
  quoted_price: { label: 'Quoted Price', getValue: (lead) => lead.quoted_price || 0 },
  created_at: { label: 'Created At', getValue: (lead) => new Date(lead.created_at).toLocaleString() },
  updated_at: { label: 'Updated At', getValue: (lead) => lead.updated_at ? new Date(lead.updated_at).toLocaleString() : '' },
  notes: { label: 'Notes', getValue: (lead) => lead.notes?.map(n => n.text).join(' | ') || '' },
};

function formatLeadForExport(lead: Lead, selectedFields?: string[]) {
  const allData: Record<string, any> = {};

  const fieldsToInclude = selectedFields && selectedFields.length > 0
    ? selectedFields
    : Object.keys(FIELD_MAPPING);

  fieldsToInclude.forEach(fieldId => {
    const mapping = FIELD_MAPPING[fieldId];
    if (mapping) {
      allData[mapping.label] = mapping.getValue(lead);
    }
  });

  return allData;
}

export function exportToCSV(leads: Lead[], filename: string = 'leads', selectedFields?: string[]): void {
  const data = leads.map(lead => formatLeadForExport(lead, selectedFields));

  if (data.length === 0) {
    throw new Error('No leads to export');
  }

  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(','),
    ...data.map(row =>
      headers.map(header => {
        const value = row[header as keyof typeof row];
        const stringValue = String(value || '');
        return stringValue.includes(',') || stringValue.includes('"') || stringValue.includes('\n')
          ? `"${stringValue.replace(/"/g, '""')}"`
          : stringValue;
      }).join(',')
    )
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function exportToExcel(leads: Lead[], filename: string = 'leads', selectedFields?: string[]): void {
  const data = leads.map(lead => formatLeadForExport(lead, selectedFields));

  if (data.length === 0) {
    throw new Error('No leads to export');
  }

  const worksheet = XLSX.utils.json_to_sheet(data);

  const columnWidths = Object.keys(data[0]).map(key => ({
    wch: Math.max(
      key.length,
      ...data.map(row => String(row[key as keyof typeof row] || '').length)
    ) + 2
  }));
  worksheet['!cols'] = columnWidths;

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Leads');

  XLSX.writeFile(workbook, `${filename}_${new Date().toISOString().split('T')[0]}.xlsx`);
}

export function exportToPDF(leads: Lead[], filename: string = 'leads', selectedFields?: string[]): void {
  const data = leads.map(lead => formatLeadForExport(lead, selectedFields));

  if (data.length === 0) {
    throw new Error('No leads to export');
  }

  const doc = new jsPDF('l', 'mm', 'a4');
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 10;
  let yPosition = margin + 10;

  doc.setFontSize(18);
  doc.text('Lead Export Report', margin, yPosition);
  yPosition += 8;

  doc.setFontSize(10);
  doc.text(`Generated: ${new Date().toLocaleString()}`, margin, yPosition);
  doc.text(`Total Leads: ${leads.length}`, pageWidth - margin - 50, yPosition);
  yPosition += 10;

  doc.setFontSize(8);
  const headers = data.length > 0 ? Object.keys(data[0]) : [];
  const colWidth = headers.length > 0 ? (pageWidth - 2 * margin) / headers.length : 50;

  doc.setFillColor(230, 230, 230);
  doc.rect(margin, yPosition - 5, pageWidth - 2 * margin, 7, 'F');
  doc.setFont(undefined, 'bold');

  headers.forEach((header, i) => {
    doc.text(header, margin + i * colWidth + 2, yPosition);
  });

  yPosition += 8;
  doc.setFont(undefined, 'normal');

  data.forEach((lead, index) => {
    if (yPosition > pageHeight - margin - 10) {
      doc.addPage();
      yPosition = margin + 10;

      doc.setFont(undefined, 'bold');
      doc.setFillColor(230, 230, 230);
      doc.rect(margin, yPosition - 5, pageWidth - 2 * margin, 7, 'F');
      headers.forEach((header, i) => {
        doc.text(header, margin + i * colWidth + 2, yPosition);
      });
      yPosition += 8;
      doc.setFont(undefined, 'normal');
    }

    headers.forEach((header, i) => {
      const text = String(lead[header] || '');
      const maxWidth = colWidth - 4;
      const truncated = doc.getTextWidth(text) > maxWidth
        ? text.substring(0, Math.floor(text.length * maxWidth / doc.getTextWidth(text))) + '...'
        : text;
      doc.text(truncated, margin + i * colWidth + 2, yPosition);
    });

    yPosition += 6;
  });

  doc.save(`${filename}_${new Date().toISOString().split('T')[0]}.pdf`);
}

export function exportToJSON(leads: Lead[], filename: string = 'leads', selectedFields?: string[]): void {
  if (leads.length === 0) {
    throw new Error('No leads to export');
  }

  const formattedLeads = leads.map(lead => {
    const formatted: Record<string, any> = {};
    const fieldsToInclude = selectedFields && selectedFields.length > 0
      ? selectedFields
      : Object.keys(FIELD_MAPPING);

    fieldsToInclude.forEach(fieldId => {
      const mapping = FIELD_MAPPING[fieldId];
      if (mapping) {
        formatted[fieldId] = mapping.getValue(lead);
      }
    });

    return formatted;
  });

  const exportData = {
    exportDate: new Date().toISOString(),
    totalLeads: leads.length,
    leads: formattedLeads,
  };

  const jsonString = JSON.stringify(exportData, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.json`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function exportLeads(options: ExportOptions): void {
  const { format, leads, filename = 'leads', includeFields } = options;

  if (!leads || leads.length === 0) {
    throw new Error('No leads available to export');
  }

  switch (format) {
    case 'csv':
      exportToCSV(leads, filename, includeFields);
      break;
    case 'excel':
      exportToExcel(leads, filename, includeFields);
      break;
    case 'pdf':
      exportToPDF(leads, filename, includeFields);
      break;
    case 'json':
      exportToJSON(leads, filename, includeFields);
      break;
    default:
      throw new Error(`Unsupported export format: ${format}`);
  }
}
