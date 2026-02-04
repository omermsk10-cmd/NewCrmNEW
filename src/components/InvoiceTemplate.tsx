"use client";

import { format } from 'date-fns';
import type { Invoice, BusinessProfile, FieldVisibility } from '../types';

interface InvoiceTemplateProps {
  invoice: Invoice;
  businessProfile: BusinessProfile | null;
}

const defaultFieldVisibility: FieldVisibility = {
  logo: true,
  business_name: true,
  address: true,
  phone: true,
  email: true,
  website: true,
  tax_id: true,
};

export function InvoiceTemplate({ invoice, businessProfile }: InvoiceTemplateProps) {
  const statusColors = {
    draft: { background: '#f3f4f6', color: '#4b5563' },
    sent: { background: '#dbeafe', color: '#1d4ed8' },
    paid: { background: '#d1fae5', color: '#047857' },
    overdue: { background: '#fee2e2', color: '#dc2626' },
  };

  const statusColor = statusColors[invoice.status as keyof typeof statusColors] || statusColors.draft;
  const visibility = businessProfile?.invoice_field_visibility || defaultFieldVisibility;

  return (
    <div
      style={{
        width: '800px',
        minWidth: '800px',
        maxWidth: '800px',
        padding: '60px',
        backgroundColor: '#ffffff',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        color: '#1f2937',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: '40px',
        }}
      >
        <div style={{ flex: '1' }}>
          {visibility.logo && businessProfile?.logo_url && (
            <img
              src={businessProfile.logo_url}
              alt="Logo"
              style={{
                height: '64px',
                width: 'auto',
                marginBottom: '16px',
                objectFit: 'contain',
              }}
            />
          )}
          {visibility.business_name && (
            <h1
              style={{
                fontSize: '20px',
                fontWeight: 700,
                color: '#1f2937',
                marginBottom: '8px',
                margin: '0 0 8px 0',
              }}
            >
              {businessProfile?.business_name || 'Your Business'}
            </h1>
          )}
          <div style={{ fontSize: '14px', color: '#6b7280', lineHeight: '1.6' }}>
            {visibility.address && businessProfile?.address && (
              <p style={{ margin: '2px 0' }}>{businessProfile.address}</p>
            )}
            {visibility.phone && businessProfile?.phone && (
              <p style={{ margin: '2px 0' }}>{businessProfile.phone}</p>
            )}
            {visibility.email && businessProfile?.email && (
              <p style={{ margin: '2px 0' }}>{businessProfile.email}</p>
            )}
            {visibility.website && businessProfile?.website && (
              <p style={{ margin: '2px 0' }}>{businessProfile.website}</p>
            )}
            {visibility.tax_id && businessProfile?.tax_id && (
              <p style={{ margin: '2px 0' }}>Tax ID: {businessProfile.tax_id}</p>
            )}
          </div>
        </div>

        <div style={{ textAlign: 'right', flex: '1' }}>
          <h2
            style={{
              fontSize: '36px',
              fontWeight: 700,
              color: '#3b82f6',
              marginBottom: '8px',
              margin: '0 0 8px 0',
            }}
          >
            INVOICE
          </h2>
          <p style={{ color: '#6b7280', margin: '0 0 16px 0', fontSize: '14px' }}>
            {invoice.invoice_number}
          </p>
          <div style={{ marginTop: '16px', fontSize: '14px' }}>
            <p style={{ color: '#6b7280', margin: '4px 0' }}>
              Issue Date:{' '}
              <span style={{ color: '#1f2937' }}>
                {format(new Date(invoice.issue_date), 'MMM d, yyyy')}
              </span>
            </p>
            <p style={{ color: '#6b7280', margin: '4px 0' }}>
              Due Date:{' '}
              <span style={{ color: '#1f2937' }}>
                {format(new Date(invoice.due_date), 'MMM d, yyyy')}
              </span>
            </p>
          </div>
          <div style={{ marginTop: '16px' }}>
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
              {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
            </span>
          </div>
        </div>
      </div>

      <div style={{ marginBottom: '40px' }}>
        <h3
          style={{
            fontSize: '12px',
            textTransform: 'uppercase',
            color: '#9ca3af',
            fontWeight: 500,
            marginBottom: '8px',
            margin: '0 0 8px 0',
          }}
        >
          Bill To
        </h3>
        {invoice.lead ? (
          <div style={{ color: '#1f2937', lineHeight: '1.6' }}>
            <p style={{ fontWeight: 600, margin: '4px 0' }}>
              {invoice.lead.first_name} {invoice.lead.last_name}
            </p>
            {invoice.lead.company && <p style={{ margin: '4px 0' }}>{invoice.lead.company}</p>}
            {invoice.lead.address && (
              <p style={{ color: '#6b7280', margin: '4px 0' }}>{invoice.lead.address}</p>
            )}
            {invoice.lead.email && (
              <p style={{ color: '#6b7280', margin: '4px 0' }}>{invoice.lead.email}</p>
            )}
            {invoice.lead.phone && (
              <p style={{ color: '#6b7280', margin: '4px 0' }}>{invoice.lead.phone}</p>
            )}
          </div>
        ) : (
          <p style={{ color: '#9ca3af', margin: 0 }}>No customer selected</p>
        )}
      </div>

      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          marginBottom: '32px',
        }}
      >
        <thead>
          <tr style={{ borderBottom: '2px solid #e5e7eb' }}>
            <th
              style={{
                textAlign: 'left',
                padding: '12px',
                fontSize: '12px',
                textTransform: 'uppercase',
                color: '#6b7280',
                fontWeight: 500,
              }}
            >
              Description
            </th>
            <th
              style={{
                textAlign: 'center',
                padding: '12px',
                fontSize: '12px',
                textTransform: 'uppercase',
                color: '#6b7280',
                fontWeight: 500,
                width: '100px',
              }}
            >
              Qty
            </th>
            <th
              style={{
                textAlign: 'right',
                padding: '12px',
                fontSize: '12px',
                textTransform: 'uppercase',
                color: '#6b7280',
                fontWeight: 500,
                width: '120px',
              }}
            >
              Unit Price
            </th>
            <th
              style={{
                textAlign: 'right',
                padding: '12px',
                fontSize: '12px',
                textTransform: 'uppercase',
                color: '#6b7280',
                fontWeight: 500,
                width: '120px',
              }}
            >
              Total
            </th>
          </tr>
        </thead>
        <tbody>
          {invoice.line_items?.map((item, index) => (
            <tr key={item.id || index} style={{ borderBottom: '1px solid #f3f4f6' }}>
              <td style={{ padding: '16px 12px', fontSize: '14px', color: '#1f2937' }}>
                {item.description}
              </td>
              <td style={{ padding: '16px 12px', textAlign: 'center', fontSize: '14px', color: '#6b7280' }}>
                {item.quantity}
              </td>
              <td style={{ padding: '16px 12px', textAlign: 'right', fontSize: '14px', color: '#6b7280' }}>
                ${item.unit_price.toFixed(2)}
              </td>
              <td
                style={{
                  padding: '16px 12px',
                  textAlign: 'right',
                  fontSize: '14px',
                  fontWeight: 500,
                  color: '#1f2937',
                }}
              >
                ${item.total.toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <div style={{ width: '320px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '8px 0',
              fontSize: '14px',
            }}
          >
            <span style={{ color: '#6b7280' }}>Subtotal</span>
            <span style={{ fontWeight: 500, color: '#1f2937' }}>
              ${invoice.subtotal.toFixed(2)}
            </span>
          </div>
          {invoice.tax_rate > 0 && (
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '8px 0',
                fontSize: '14px',
              }}
            >
              <span style={{ color: '#6b7280' }}>Tax ({invoice.tax_rate}%)</span>
              <span style={{ fontWeight: 500, color: '#1f2937' }}>
                ${invoice.tax_amount.toFixed(2)}
              </span>
            </div>
          )}
          {invoice.discount > 0 && (
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '8px 0',
                fontSize: '14px',
              }}
            >
              <span style={{ color: '#6b7280' }}>Discount</span>
              <span style={{ fontWeight: 500, color: '#dc2626' }}>
                -${invoice.discount.toFixed(2)}
              </span>
            </div>
          )}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '12px 0',
              borderTop: '2px solid #1f2937',
              marginTop: '8px',
            }}
          >
            <span style={{ fontSize: '18px', fontWeight: 700, color: '#1f2937' }}>Total</span>
            <span style={{ fontSize: '20px', fontWeight: 700, color: '#1f2937' }}>
              ${invoice.total.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {(invoice.notes || invoice.payment_terms) && (
        <div
          style={{
            marginTop: '40px',
            paddingTop: '24px',
            borderTop: '1px solid #e5e7eb',
          }}
        >
          {invoice.payment_terms && (
            <div style={{ marginBottom: '16px' }}>
              <h3
                style={{
                  fontSize: '14px',
                  fontWeight: 600,
                  color: '#1f2937',
                  marginBottom: '4px',
                  margin: '0 0 4px 0',
                }}
              >
                Payment Terms
              </h3>
              <p style={{ fontSize: '14px', color: '#6b7280', margin: 0, lineHeight: '1.6' }}>
                {invoice.payment_terms}
              </p>
            </div>
          )}
          {invoice.notes && (
            <div>
              <h3
                style={{
                  fontSize: '14px',
                  fontWeight: 600,
                  color: '#1f2937',
                  marginBottom: '4px',
                  margin: '0 0 4px 0',
                }}
              >
                Notes
              </h3>
              <p
                style={{
                  fontSize: '14px',
                  color: '#6b7280',
                  margin: 0,
                  whiteSpace: 'pre-wrap',
                  lineHeight: '1.6',
                }}
              >
                {invoice.notes}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
