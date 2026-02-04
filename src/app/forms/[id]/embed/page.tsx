"use client";

import { useEffect, useState, Suspense } from 'react';
import { useParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { getForm, createLead, incrementFormSubmissions } from '@/lib/api';
import { sendLeadToMake } from '@/lib/webhook';
import type { FormTemplate, FormField } from '@/types';

function FormEmbedContent() {
  const { id } = useParams();
  const [form, setForm] = useState<FormTemplate | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm();

  useEffect(() => {
    if (id) {
      loadForm();
    }
  }, [id]);

  async function loadForm() {
    try {
      const data = await getForm(id as string);
      if (data) {
        setForm(data);
      } else {
        setError('Form not found');
      }
    } catch (err) {
      setError('Failed to load form');
    } finally {
      setLoading(false);
    }
  }

  async function onSubmit(data: Record<string, any>) {
    if (!form) return;

    try {
      const firstName = data.first_name || data.name?.split(' ')[0] || 'Unknown';
      const lastName = data.last_name || data.name?.split(' ').slice(1).join(' ') || '';

      const leadData = {
        first_name: firstName,
        last_name: lastName || 'Lead',
        email: data.email || '',
        phone: data.phone || '',
        company: data.company || '',
        job_title: data.job_title || '',
        zip_code: data.zip_code || '',
        service_type: data.service_type || '',
        address: data.address || '',
        booking_date: data.booking_date || '',
        booking_time: data.booking_time || '',
        lead_source: data.lead_source || '',
        notes: [],
        source: form.name,
        status: 'New' as const,
        tags: [],
        deal_amount: 0,
        quoted_price: 0,
        follow_up_required: false,
        parts_materials: [],
      };

      await createLead(leadData);

      sendLeadToMake({
        ...leadData,
        created_at: new Date().toISOString(),
      });

      await incrementFormSubmissions(form.id);
      setSubmitted(true);
      reset();
    } catch (err) {
      setError('Failed to submit form. Please try again.');
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
      </div>
    );
  }

  if (error && !form) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center
            mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-emerald-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Thank you!</h2>
          <p className="text-gray-600">We'll be in touch soon.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-lg w-full">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">{form?.name}</h1>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center
            gap-2 text-red-700 text-sm">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {form?.fields?.map((field) => (
            <div key={field.id}>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                {field.label}
                {field.required && <span className="text-red-500 ml-0.5">*</span>}
              </label>

              {field.type === 'textarea' ? (
                <textarea
                  {...register(field.id, { required: field.required })}
                  placeholder={field.placeholder}
                  rows={4}
                  className={`w-full px-4 py-3 border rounded-xl text-sm
                    placeholder:text-gray-400 transition-all duration-200
                    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                    ${errors[field.id] ? 'border-red-300 bg-red-50' : 'border-gray-300'}`}
                />
              ) : field.type === 'select' ? (
                <select
                  {...register(field.id, { required: field.required })}
                  className={`w-full px-4 py-3 border rounded-xl text-sm bg-white
                    transition-all duration-200
                    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                    ${errors[field.id] ? 'border-red-300 bg-red-50' : 'border-gray-300'}`}
                >
                  <option value="">{field.placeholder || 'Select...'}</option>
                  {field.options?.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              ) : (
                <input
                  type={field.type}
                  {...register(field.id, {
                    required: field.required,
                    pattern: field.type === 'email' ? {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address',
                    } : undefined,
                  })}
                  placeholder={field.placeholder}
                  className={`w-full px-4 py-3 border rounded-xl text-sm
                    placeholder:text-gray-400 transition-all duration-200
                    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                    ${errors[field.id] ? 'border-red-300 bg-red-50' : 'border-gray-300'}`}
                />
              )}

              {errors[field.id] && (
                <p className="text-sm text-red-600 mt-1">
                  {String(errors[field.id]?.message) || 'This field is required'}
                </p>
              )}
            </div>
          ))}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 px-4 bg-blue-600 text-white font-medium rounded-xl
              hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500
              focus:ring-offset-2 transition-all duration-200 disabled:opacity-50
              disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Submitting...
              </>
            ) : (
              'Submit'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function FormEmbedPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-gray-50"><Loader2 className="w-8 h-8 text-blue-600 animate-spin" /></div>}>
      <FormEmbedContent />
    </Suspense>
  );
}
