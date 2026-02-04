"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, FileText, Code, Pencil, Trash2, Copy, Check, Calendar, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Modal, ConfirmDialog } from '@/components/ui/Modal';
import { useToast } from '@/components/providers/ToastProvider';
import { getForms, deleteForm } from '@/lib/api';
import { formatDate, generateEmbedCode } from '@/lib/utils';
import type { FormTemplate } from '@/types';
import Link from 'next/link';

export default function FormsPage() {
  const router = useRouter();
  const { showToast } = useToast();

  const [forms, setForms] = useState<FormTemplate[]>([]);
  const [loading, setLoading] = useState(true);
  const [showEmbedModal, setShowEmbedModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [selectedForm, setSelectedForm] = useState<FormTemplate | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    loadForms();
  }, []);

  async function loadForms() {
    try {
      const data = await getForms();
      setForms(data);
    } catch (err) {
      showToast('Failed to load forms', 'error');
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete() {
    if (!selectedForm) return;
    try {
      await deleteForm(selectedForm.id);
      showToast('Form deleted successfully');
      await loadForms();
    } catch (err) {
      showToast('Failed to delete form', 'error');
    }
  }

  function copyEmbedCode() {
    if (!selectedForm) return;
    navigator.clipboard.writeText(generateEmbedCode(selectedForm.id));
    setCopied(true);
    showToast('Embed code copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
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
          <h1 className="text-2xl font-bold text-gray-900">Forms</h1>
          <p className="text-gray-500 mt-1">Create and manage lead capture forms</p>
        </div>
        <Button onClick={() => router.push('/forms/new')}>
          <Plus className="w-4 h-4" />
          Create Form
        </Button>
      </div>

      {forms.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-12 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl
            flex items-center justify-center mx-auto mb-6">
            <FileText className="w-10 h-10 text-blue-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Create your first form
          </h3>
          <p className="text-gray-500 max-w-md mx-auto mb-6">
            Build custom lead capture forms and embed them on your website to start
            collecting leads automatically.
          </p>
          <Button onClick={() => router.push('/forms/new')}>
            <Plus className="w-4 h-4" />
            Create Form
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {forms.map((form) => (
            <div
              key={form.id}
              className="bg-white rounded-xl border border-gray-100 shadow-sm
                hover:shadow-md transition-shadow overflow-hidden group"
            >
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-200
                    rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-blue-600" />
                  </div>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full
                    ${form.is_active
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {form.is_active ? 'Active' : 'Inactive'}
                  </span>
                </div>

                <h3 className="font-semibold text-gray-900 mb-1 truncate">
                  {form.name}
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  {form.fields?.length || 0} field{(form.fields?.length || 0) !== 1 ? 's' : ''}
                </p>

                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1.5">
                    <Send className="w-4 h-4" />
                    <span>{form.submission_count || 0} submissions</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(form.created_at)}</span>
                  </div>
                </div>
              </div>

              <div className="px-5 py-3 bg-gray-50 border-t border-gray-100
                flex items-center justify-between">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setSelectedForm(form);
                    setShowEmbedModal(true);
                  }}
                >
                  <Code className="w-4 h-4" />
                  Embed
                </Button>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => router.push(`/forms/${form.id}/edit`)}
                  >
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSelectedForm(form);
                      setShowDeleteConfirm(true);
                    }}
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={showEmbedModal}
        onClose={() => {
          setShowEmbedModal(false);
          setSelectedForm(null);
          setCopied(false);
        }}
        title="Embed Form"
        size="md"
      >
        <div className="p-6">
          <p className="text-gray-600 mb-4">
            Copy this code and paste it into your website's HTML where you want
            the form to appear.
          </p>
          <div className="bg-gray-900 rounded-lg p-4 mb-4">
            <pre className="text-sm text-gray-300 overflow-x-auto whitespace-pre-wrap break-all">
              {selectedForm && generateEmbedCode(selectedForm.id)}
            </pre>
          </div>
          <div className="flex items-center justify-between">
            <Link
              href={selectedForm ? `/forms/${selectedForm.id}/embed` : '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-600 hover:underline"
            >
              Preview form in new tab
            </Link>
            <Button onClick={copyEmbedCode}>
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy Code
                </>
              )}
            </Button>
          </div>
        </div>
      </Modal>

      <ConfirmDialog
        isOpen={showDeleteConfirm}
        onClose={() => {
          setShowDeleteConfirm(false);
          setSelectedForm(null);
        }}
        onConfirm={handleDelete}
        title="Delete Form"
        message={`Are you sure you want to delete "${selectedForm?.name}"? This action cannot be undone.`}
        confirmText="Delete"
      />
    </div>
  );
}
