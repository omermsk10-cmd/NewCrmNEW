import { supabase } from './supabase';
import type { Lead, FormTemplate, Note, Technician, Invoice, InvoiceLineItem, BusinessProfile, Quote, QuoteLineItem } from '../types';

export async function getLeads(): Promise<Lead[]> {
  const { data, error } = await supabase
    .from('leads')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function getLead(id: string): Promise<Lead | null> {
  const { data, error } = await supabase
    .from('leads')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) throw error;
  return data;
}

export async function createLead(lead: Omit<Lead, 'id' | 'created_at' | 'updated_at'>): Promise<Lead> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  const { data, error } = await supabase
    .from('leads')
    .insert([{ ...lead, user_id: user.id }])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateLead(id: string, updates: Partial<Lead>): Promise<Lead> {
  const { data, error } = await supabase
    .from('leads')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteLead(id: string): Promise<void> {
  const { error } = await supabase
    .from('leads')
    .delete()
    .eq('id', id);

  if (error) throw error;
}

export async function addNoteToLead(id: string, noteText: string): Promise<Lead> {
  const lead = await getLead(id);
  if (!lead) throw new Error('Lead not found');

  const newNote: Note = {
    text: noteText,
    timestamp: new Date().toISOString(),
  };

  const notes = [...(lead.notes || []), newNote];
  return updateLead(id, { notes });
}

export async function getForms(): Promise<FormTemplate[]> {
  const { data, error } = await supabase
    .from('form_templates')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function getForm(id: string): Promise<FormTemplate | null> {
  const { data, error } = await supabase
    .from('form_templates')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) throw error;
  return data;
}

export async function createForm(form: Omit<FormTemplate, 'id' | 'created_at' | 'updated_at' | 'submission_count'>): Promise<FormTemplate> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  const { data, error } = await supabase
    .from('form_templates')
    .insert([{ ...form, submission_count: 0, user_id: user.id }])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateForm(id: string, updates: Partial<FormTemplate>): Promise<FormTemplate> {
  const { data, error } = await supabase
    .from('form_templates')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteForm(id: string): Promise<void> {
  const { error } = await supabase
    .from('form_templates')
    .delete()
    .eq('id', id);

  if (error) throw error;
}

export async function incrementFormSubmissions(id: string): Promise<void> {
  const form = await getForm(id);
  if (!form) throw new Error('Form not found');

  await supabase
    .from('form_templates')
    .update({ submission_count: (form.submission_count || 0) + 1 })
    .eq('id', id);
}

export async function getTechnicians(): Promise<Technician[]> {
  const { data, error } = await supabase
    .from('technicians')
    .select('*')
    .order('name', { ascending: true });

  if (error) throw error;
  return data || [];
}

export async function createTechnician(name: string): Promise<Technician> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  const { data, error } = await supabase
    .from('technicians')
    .insert([{ name, user_id: user.id }])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function getLeadsWithTechnicians(): Promise<Lead[]> {
  const { data, error } = await supabase
    .from('leads')
    .select(`
      *,
      technicians (
        name
      )
    `)
    .order('created_at', { ascending: false });

  if (error) throw error;

  return (data || []).map(lead => ({
    ...lead,
    assigned_technician_name: (lead.technicians as any)?.name || undefined,
    technicians: undefined,
  }));
}

export async function getLeadsByTechnician(technicianId: string): Promise<Lead[]> {
  const { data, error } = await supabase
    .from('leads')
    .select(`
      *,
      technicians (
        name
      )
    `)
    .eq('assigned_technician_id', technicianId)
    .order('created_at', { ascending: false });

  if (error) throw error;

  return (data || []).map(lead => ({
    ...lead,
    assigned_technician_name: (lead.technicians as any)?.name || undefined,
    technicians: undefined,
  }));
}

export async function getBusinessProfile(): Promise<BusinessProfile | null> {
  const { data, error } = await supabase
    .from('business_profile')
    .select('*')
    .limit(1)
    .maybeSingle();

  if (error) throw error;
  return data;
}

export async function updateBusinessProfile(updates: Partial<BusinessProfile>): Promise<BusinessProfile> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  const existing = await getBusinessProfile();

  if (existing) {
    const { data, error } = await supabase
      .from('business_profile')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', existing.id)
      .select()
      .single();

    if (error) throw error;
    return data;
  } else {
    const { data, error } = await supabase
      .from('business_profile')
      .insert([{ ...updates, user_id: user.id }])
      .select()
      .single();

    if (error) throw error;
    return data;
  }
}

export async function getNextInvoiceNumber(): Promise<string> {
  const profile = await getBusinessProfile();
  if (!profile) {
    return 'INV-1001';
  }
  return `${profile.invoice_prefix}${profile.next_invoice_number}`;
}

export async function incrementInvoiceNumber(): Promise<void> {
  const profile = await getBusinessProfile();
  if (profile) {
    await supabase
      .from('business_profile')
      .update({ next_invoice_number: profile.next_invoice_number + 1 })
      .eq('id', profile.id);
  }
}

export async function getInvoices(): Promise<Invoice[]> {
  const { data, error } = await supabase
    .from('invoices')
    .select(`
      *,
      leads (
        first_name,
        last_name,
        email,
        phone,
        address,
        company
      )
    `)
    .order('created_at', { ascending: false });

  if (error) throw error;

  return (data || []).map(invoice => ({
    ...invoice,
    lead: (invoice.leads as any) || undefined,
    leads: undefined,
  }));
}

export async function getInvoicesByTechnician(technicianId: string): Promise<Invoice[]> {
  const { data, error } = await supabase
    .from('invoices')
    .select(`
      *,
      leads (
        first_name,
        last_name,
        email,
        phone,
        address,
        company
      ),
      invoice_line_items (
        id,
        description,
        quantity,
        unit_price,
        total,
        created_at
      )
    `)
    .eq('technician_id', technicianId)
    .order('created_at', { ascending: false });

  if (error) throw error;

  return (data || []).map(invoice => ({
    ...invoice,
    lead: (invoice.leads as any) || undefined,
    leads: undefined,
    line_items: (invoice as any).invoice_line_items || [],
    invoice_line_items: undefined,
  }));
}

export async function getInvoice(id: string): Promise<Invoice | null> {
  const { data, error } = await supabase
    .from('invoices')
    .select(`
      *,
      leads (
        first_name,
        last_name,
        email,
        phone,
        address,
        company
      )
    `)
    .eq('id', id)
    .maybeSingle();

  if (error) throw error;

  if (!data) return null;

  const { data: lineItems, error: lineItemsError } = await supabase
    .from('invoice_line_items')
    .select('*')
    .eq('invoice_id', id)
    .order('created_at', { ascending: true });

  if (lineItemsError) throw lineItemsError;

  return {
    ...data,
    lead: (data.leads as any) || undefined,
    leads: undefined,
    line_items: lineItems || [],
  };
}

interface CreateInvoiceData {
  lead_id: string | null;
  technician_id: string | null;
  status: string;
  issue_date: string;
  due_date: string;
  subtotal: number;
  tax_rate: number;
  tax_amount: number;
  discount: number;
  total: number;
  notes?: string;
  payment_terms?: string;
  line_items: Omit<InvoiceLineItem, 'id' | 'invoice_id' | 'created_at'>[];
}

export async function createInvoice(invoiceData: CreateInvoiceData): Promise<Invoice> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  const invoiceNumber = await getNextInvoiceNumber();

  const { line_items, ...invoice } = invoiceData;

  const { data, error } = await supabase
    .from('invoices')
    .insert([{ ...invoice, invoice_number: invoiceNumber, user_id: user.id }])
    .select()
    .single();

  if (error) throw error;

  if (line_items && line_items.length > 0) {
    const lineItemsWithInvoiceId = line_items.map(item => ({
      ...item,
      invoice_id: data.id,
    }));

    const { error: lineItemsError } = await supabase
      .from('invoice_line_items')
      .insert(lineItemsWithInvoiceId);

    if (lineItemsError) throw lineItemsError;
  }

  await incrementInvoiceNumber();

  return getInvoice(data.id) as Promise<Invoice>;
}

interface UpdateInvoiceData {
  lead_id?: string | null;
  status?: string;
  issue_date?: string;
  due_date?: string;
  subtotal?: number;
  tax_rate?: number;
  tax_amount?: number;
  discount?: number;
  total?: number;
  notes?: string | null;
  payment_terms?: string | null;
  paid_date?: string | null;
  payment_method?: string | null;
  line_items?: Omit<InvoiceLineItem, 'id' | 'invoice_id' | 'created_at'>[];
}

export async function updateInvoice(id: string, updates: UpdateInvoiceData): Promise<Invoice> {
  const { line_items, ...invoiceUpdates } = updates;

  const { error } = await supabase
    .from('invoices')
    .update({ ...invoiceUpdates, updated_at: new Date().toISOString() })
    .eq('id', id);

  if (error) throw error;

  if (line_items !== undefined) {
    await supabase
      .from('invoice_line_items')
      .delete()
      .eq('invoice_id', id);

    if (line_items.length > 0) {
      const lineItemsWithInvoiceId = line_items.map(item => ({
        ...item,
        invoice_id: id,
      }));

      const { error: lineItemsError } = await supabase
        .from('invoice_line_items')
        .insert(lineItemsWithInvoiceId);

      if (lineItemsError) throw lineItemsError;
    }
  }

  return getInvoice(id) as Promise<Invoice>;
}

export async function deleteInvoice(id: string): Promise<void> {
  const { error } = await supabase
    .from('invoices')
    .delete()
    .eq('id', id);

  if (error) throw error;
}

export async function markInvoiceAsPaid(id: string, paymentMethod: string): Promise<Invoice> {
  return updateInvoice(id, {
    status: 'paid',
    paid_date: new Date().toISOString().split('T')[0],
    payment_method: paymentMethod,
  });
}

export async function getNextQuoteNumber(): Promise<string> {
  const profile = await getBusinessProfile();
  if (!profile) {
    return 'QT-1001';
  }
  return `${profile.quote_prefix}${profile.next_quote_number}`;
}

export async function incrementQuoteNumber(): Promise<void> {
  const profile = await getBusinessProfile();
  if (profile) {
    await supabase
      .from('business_profile')
      .update({ next_quote_number: profile.next_quote_number + 1 })
      .eq('id', profile.id);
  }
}

export async function getQuotes(): Promise<Quote[]> {
  const { data, error } = await supabase
    .from('quotes')
    .select(`
      *,
      leads (
        first_name,
        last_name,
        email,
        phone,
        address,
        company
      )
    `)
    .order('created_at', { ascending: false });

  if (error) throw error;

  return (data || []).map(quote => ({
    ...quote,
    lead: (quote.leads as any) || undefined,
    leads: undefined,
  }));
}

export async function getQuotesByTechnician(technicianId: string): Promise<Quote[]> {
  const { data, error } = await supabase
    .from('quotes')
    .select(`
      *,
      leads (
        first_name,
        last_name,
        email,
        phone,
        address,
        company
      )
    `)
    .eq('technician_id', technicianId)
    .order('created_at', { ascending: false });

  if (error) throw error;

  return (data || []).map(quote => ({
    ...quote,
    lead: (quote.leads as any) || undefined,
    leads: undefined,
  }));
}

export async function getQuote(id: string): Promise<Quote | null> {
  const { data, error } = await supabase
    .from('quotes')
    .select(`
      *,
      leads (
        first_name,
        last_name,
        email,
        phone,
        address,
        company
      )
    `)
    .eq('id', id)
    .maybeSingle();

  if (error) throw error;

  if (!data) return null;

  const { data: lineItems, error: lineItemsError } = await supabase
    .from('quote_line_items')
    .select('*')
    .eq('quote_id', id)
    .order('created_at', { ascending: true });

  if (lineItemsError) throw lineItemsError;

  return {
    ...data,
    lead: (data.leads as any) || undefined,
    leads: undefined,
    line_items: lineItems || [],
  };
}

interface CreateQuoteData {
  lead_id: string | null;
  technician_id: string | null;
  status: string;
  issue_date: string;
  valid_until: string;
  subtotal: number;
  tax_rate: number;
  tax_amount: number;
  discount: number;
  total: number;
  notes?: string;
  terms?: string;
  line_items: Omit<QuoteLineItem, 'id' | 'quote_id' | 'created_at'>[];
}

export async function createQuote(quoteData: CreateQuoteData): Promise<Quote> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  const quoteNumber = await getNextQuoteNumber();

  const { line_items, ...quote } = quoteData;

  const { data, error } = await supabase
    .from('quotes')
    .insert([{ ...quote, quote_number: quoteNumber, user_id: user.id }])
    .select()
    .single();

  if (error) throw error;

  if (line_items && line_items.length > 0) {
    const lineItemsWithQuoteId = line_items.map(item => ({
      ...item,
      quote_id: data.id,
    }));

    const { error: lineItemsError } = await supabase
      .from('quote_line_items')
      .insert(lineItemsWithQuoteId);

    if (lineItemsError) throw lineItemsError;
  }

  await incrementQuoteNumber();

  return getQuote(data.id) as Promise<Quote>;
}

interface UpdateQuoteData {
  lead_id?: string | null;
  status?: string;
  issue_date?: string;
  valid_until?: string;
  subtotal?: number;
  tax_rate?: number;
  tax_amount?: number;
  discount?: number;
  total?: number;
  notes?: string | null;
  terms?: string | null;
  line_items?: Omit<QuoteLineItem, 'id' | 'quote_id' | 'created_at'>[];
}

export async function updateQuote(id: string, updates: UpdateQuoteData): Promise<Quote> {
  const { line_items, ...quoteUpdates } = updates;

  const { error } = await supabase
    .from('quotes')
    .update({ ...quoteUpdates, updated_at: new Date().toISOString() })
    .eq('id', id);

  if (error) throw error;

  if (line_items !== undefined) {
    await supabase
      .from('quote_line_items')
      .delete()
      .eq('quote_id', id);

    if (line_items.length > 0) {
      const lineItemsWithQuoteId = line_items.map(item => ({
        ...item,
        quote_id: id,
      }));

      const { error: lineItemsError } = await supabase
        .from('quote_line_items')
        .insert(lineItemsWithQuoteId);

      if (lineItemsError) throw lineItemsError;
    }
  }

  return getQuote(id) as Promise<Quote>;
}

export async function deleteQuote(id: string): Promise<void> {
  const { error } = await supabase
    .from('quotes')
    .delete()
    .eq('id', id);

  if (error) throw error;
}

export async function markQuoteAsAccepted(id: string): Promise<Quote> {
  return updateQuote(id, { status: 'accepted' });
}

export async function markQuoteAsDeclined(id: string): Promise<Quote> {
  return updateQuote(id, { status: 'declined' });
}

export async function convertQuoteToInvoice(quoteId: string): Promise<Invoice> {
  const quote = await getQuote(quoteId);
  if (!quote) throw new Error('Quote not found');

  const invoiceData: CreateInvoiceData = {
    lead_id: quote.lead_id,
    technician_id: quote.technician_id,
    status: 'draft',
    issue_date: new Date().toISOString().split('T')[0],
    due_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    subtotal: quote.subtotal,
    tax_rate: quote.tax_rate,
    tax_amount: quote.tax_amount,
    discount: quote.discount,
    total: quote.total,
    notes: quote.notes || undefined,
    payment_terms: 'Net 30',
    line_items: (quote.line_items || []).map(item => ({
      description: item.description,
      quantity: item.quantity,
      unit_price: item.unit_price,
      total: item.total,
    })),
  };

  const invoice = await createInvoice(invoiceData);
  await updateQuote(quoteId, { status: 'accepted' });

  return invoice;
}
