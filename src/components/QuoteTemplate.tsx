"use client";

import { format } from 'date-fns';
import type { Quote, BusinessProfile, FieldVisibility } from '../types';

interface QuoteTemplateProps {
  quote: Quote;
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

export function QuoteTemplate({ quote, businessProfile }: QuoteTemplateProps) {
  const statusColors = {
    draft: { background: '#f3f4f6', color: '#4b5563' },
    sent: { background: '#dbeafe', color: '#1d4ed8' },
    accepted: { background: '#d1fae5', color: '#047857' },
    declined: { background: '#fee2e2', color: '#dc2626' },
    expired: { background: '#fef3c7', color: '#d97706' },
  };

  const statusColor = statusColors[quote.status as keyof typeof statusColors] || statusColors.draft;
  const visibility = businessProfile?.quote_field_visibility || defaultFieldVisibility;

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
              color: '#059669',
              marginBottom: '8px',
              margin: '0 0 8px 0',
            }}
          >
            QUOTE
          </h2>
          <p style={{ color: '#6b7280', margin: '0 0 16px 0', fontSize: '14px' }}>
            {quote.quote_number}
          </p>
          <div style={{ marginTop: '16px', fontSize: '14px' }}>
            <p style={{ color: '#6b7280', margin: '4px 0' }}>
              Issue Date:{' '}
              <span style={{ color: '#1f2937' }}>
                {format(new Date(quote.issue_date), 'MMM d, yyyy')}
              </span>
            </p>
            <p style={{ color: '#6b7280', margin: '4px 0' }}>
              Valid Until:{' '}
              <span style={{ color: '#1f2937' }}>
                {format(new Date(quote.valid_until), 'MMM d, yyyy')}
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
              {quote.status.charAt(0).toUpperCase() + quote.status.slice(1)}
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
          Quote For
        </h3>
        {quote.lead ? (
          <div style={{ color: '#1f2937', lineHeight: '1.6' }}>
            <p style={{ fontWeight: 600, margin: '4px 0' }}>
              {quote.lead.first_name} {quote.lead.last_name}
            </p>
            {quote.lead.company && <p style={{ margin: '4px 0' }}>{quote.lead.company}</p>}
            {quote.lead.address && (
              <p style={{ color: '#6b7280', margin: '4px 0' }}>{quote.lead.address}</p>
            )}
            {quote.lead.email && (
              <p style={{ color: '#6b7280', margin: '4px 0' }}>{quote.lead.email}</p>
            )}
            {quote.lead.phone && (
              <p style={{ color: '#6b7280', margin: '4px 0' }}>{quote.lead.phone}</p>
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
          {quote.line_items?.map((item, index) => (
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
              ${quote.subtotal.toFixed(2)}
            </span>
          </div>
          {quote.tax_rate > 0 && (
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '8px 0',
                fontSize: '14px',
              }}
            >
              <span style={{ color: '#6b7280' }}>Tax ({quote.tax_rate}%)</span>
              <span style={{ fontWeight: 500, color: '#1f2937' }}>
                ${quote.tax_amount.toFixed(2)}
              </span>
            </div>
          )}
          {quote.discount > 0 && (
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
                -${quote.discount.toFixed(2)}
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
              ${quote.total.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {(quote.notes || quote.terms) && (
        <div
          style={{
            marginTop: '40px',
            paddingTop: '24px',
            borderTop: '1px solid #e5e7eb',
          }}
        >
          {quote.terms && (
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
                Terms & Conditions
              </h3>
              <p style={{ fontSize: '14px', color: '#6b7280', margin: 0, lineHeight: '1.6' }}>
                {quote.terms}
              </p>
            </div>
          )}
          {quote.notes && (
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
                {quote.notes}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
