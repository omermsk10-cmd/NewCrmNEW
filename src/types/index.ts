export interface Note {
  text: string;
  timestamp: string;
}

export interface Technician {
  id: string;
  name: string;
  created_at: string;
}

export interface PartMaterial {
  name: string;
  cost: number;
}

export interface Lead {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  company: string;
  job_title: string;
  zip_code: string;
  service_type: string;
  address: string;
  booking_date: string;
  booking_time: string;
  lead_source: string;
  notes: Note[];
  source: string;
  status: 'New' | 'Scheduled' | 'Qualified' | 'Proposal' | 'Won' | 'Lost';
  tags: string[];
  assigned_technician_id?: string;
  assigned_technician_name?: string;
  deal_amount: number;
  quoted_price: number;
  follow_up_required: boolean;
  parts_materials: PartMaterial[];
  deal_loss_amount?: number;
  created_at: string;
  updated_at: string;
}

export interface FormField {
  id: string;
  type: 'text' | 'email' | 'phone' | 'textarea' | 'select';
  label: string;
  placeholder: string;
  required: boolean;
  options?: string[];
}

export interface FormTemplate {
  id: string;
  name: string;
  fields: FormField[];
  is_active: boolean;
  embed_code: string;
  submission_count: number;
  created_at: string;
  updated_at: string;
}

export type LeadStatus = Lead['status'];

export const LEAD_STATUSES: LeadStatus[] = ['New', 'Scheduled', 'Qualified', 'Proposal', 'Won', 'Lost'];

export const SERVICE_TYPES = [
  { value: 'dryer_vent', label: '1. Dryer Vent' },
  { value: 'air_duct', label: '2. Air Duct' },
];

export const LEAD_SOURCES = [
  { value: 'google', label: 'Google' },
  { value: 'facebook', label: 'Facebook' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'referral', label: 'Referral' },
  { value: 'website', label: 'Website' },
];

export const STATUS_COLORS: Record<LeadStatus, string> = {
  New: 'bg-blue-100 text-blue-700',
  Scheduled: 'bg-amber-100 text-amber-700',
  Qualified: 'bg-orange-100 text-orange-700',
  Proposal: 'bg-purple-100 text-purple-700',
  Won: 'bg-emerald-100 text-emerald-700',
  Lost: 'bg-red-100 text-red-700',
};

export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue';

export interface InvoiceLineItem {
  id: string;
  invoice_id: string;
  description: string;
  quantity: number;
  unit_price: number;
  total: number;
  created_at: string;
}

export interface Invoice {
  id: string;
  invoice_number: string;
  lead_id: string | null;
  technician_id: string | null;
  status: InvoiceStatus;
  issue_date: string;
  due_date: string;
  subtotal: number;
  tax_rate: number;
  tax_amount: number;
  discount: number;
  total: number;
  notes: string | null;
  payment_terms: string | null;
  paid_date: string | null;
  payment_method: string | null;
  created_at: string;
  updated_at: string;
  line_items?: InvoiceLineItem[];
  lead?: Lead;
}

export interface FieldVisibility {
  logo: boolean;
  business_name: boolean;
  address: boolean;
  phone: boolean;
  email: boolean;
  website: boolean;
  tax_id: boolean;
}

export interface BusinessProfile {
  id: string;
  business_name: string;
  email: string;
  phone: string;
  address: string;
  logo_url: string | null;
  website: string | null;
  tax_id: string | null;
  default_tax_rate: number;
  invoice_prefix: string;
  next_invoice_number: number;
  quote_prefix: string;
  next_quote_number: number;
  invoice_field_visibility: FieldVisibility;
  quote_field_visibility: FieldVisibility;
  created_at: string;
  updated_at: string;
}

export const INVOICE_STATUSES: InvoiceStatus[] = ['draft', 'sent', 'paid', 'overdue'];

export const INVOICE_STATUS_COLORS: Record<InvoiceStatus, string> = {
  draft: 'bg-gray-100 text-gray-700',
  sent: 'bg-blue-100 text-blue-700',
  paid: 'bg-emerald-100 text-emerald-700',
  overdue: 'bg-red-100 text-red-700',
};

export const PAYMENT_METHODS = [
  { value: 'cash', label: 'Cash' },
  { value: 'check', label: 'Check' },
  { value: 'credit_card', label: 'Credit Card' },
  { value: 'bank_transfer', label: 'Bank Transfer' },
  { value: 'other', label: 'Other' },
];

export type QuoteStatus = 'draft' | 'sent' | 'accepted' | 'declined' | 'expired';

export interface QuoteLineItem {
  id: string;
  quote_id: string;
  description: string;
  quantity: number;
  unit_price: number;
  total: number;
  created_at: string;
}

export interface Quote {
  id: string;
  quote_number: string;
  lead_id: string | null;
  technician_id: string | null;
  status: QuoteStatus;
  issue_date: string;
  valid_until: string;
  subtotal: number;
  tax_rate: number;
  tax_amount: number;
  discount: number;
  total: number;
  notes: string | null;
  terms: string | null;
  created_at: string;
  updated_at: string;
  line_items?: QuoteLineItem[];
  lead?: Lead;
}

export const QUOTE_STATUSES: QuoteStatus[] = ['draft', 'sent', 'accepted', 'declined', 'expired'];

export const QUOTE_STATUS_COLORS: Record<QuoteStatus, string> = {
  draft: 'bg-gray-100 text-gray-700',
  sent: 'bg-blue-100 text-blue-700',
  accepted: 'bg-emerald-100 text-emerald-700',
  declined: 'bg-red-100 text-red-700',
  expired: 'bg-amber-100 text-amber-700',
};
