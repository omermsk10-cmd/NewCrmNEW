"use client";

import { useEffect, useState, Suspense } from 'react';
import { useRouter, useParams } from 'next/navigation';
import {
  Plus,
  Trash2,
  GripVertical,
  Type,
  Mail,
  Phone,
  AlignLeft,
  List,
  ArrowLeft,
  Save,
  Eye,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/providers/ToastProvider';
import { getForm, createForm, updateForm } from '@/lib/api';
import { generateId, generateEmbedCode, cn } from '@/lib/utils';
import type { FormField, FormTemplate } from '@/types';

const FIELD_TYPES = [
  { type: 'text', label: 'Text Input', icon: Type },
  { type: 'email', label: 'Email', icon: Mail },
  { type: 'phone', label: 'Phone', icon: Phone },
  { type: 'textarea', label: 'Text Area', icon: AlignLeft },
  { type: 'select', label: 'Dropdown', icon: List },
] as const;

type FieldType = typeof FIELD_TYPES[number]['type'];

function FormBuilderContent() {
  const router = useRouter();
  const { id } = useParams();
  const { showToast } = useToast();
  const isEditing = !!id;

  const [formName, setFormName] = useState('');
  const [fields, setFields] = useState<FormField[]>([]);
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [showFieldMenu, setShowFieldMenu] = useState(false);

  useEffect(() => {
    if (isEditing) {
      loadForm();
    }
  }, [id]);

  async function loadForm() {
    try {
      const form = await getForm(id as string);
      if (form) {
        setFormName(form.name);
        setFields(form.fields || []);
      } else {
        showToast('Form not found', 'error');
        router.push('/forms');
      }
    } catch (err) {
      showToast('Failed to load form', 'error');
      router.push('/forms');
    } finally {
      setLoading(false);
    }
  }

  function addField(type: FieldType) {
    const newField: FormField = {
      id: generateId(),
      type,
      label: `New ${type.charAt(0).toUpperCase() + type.slice(1)} Field`,
      placeholder: '',
      required: false,
      options: type === 'select' ? ['Option 1', 'Option 2'] : undefined,
    };
    setFields([...fields, newField]);
    setShowFieldMenu(false);
  }

  function updateField(id: string, updates: Partial<FormField>) {
    setFields(fields.map((f) => (f.id === id ? { ...f, ...updates } : f)));
  }

  function removeField(id: string) {
    setFields(fields.filter((f) => f.id !== id));
  }

  async function handleSave() {
    if (!formName.trim()) {
      showToast('Please enter a form name', 'error');
      return;
    }
    if (fields.length === 0) {
      showToast('Please add at least one field', 'error');
      return;
    }

    setSaving(true);
    try {
      if (isEditing) {
        await updateForm(id as string, { name: formName, fields });
        showToast('Form updated successfully');
      } else {
        const newForm = await createForm({
          name: formName,
          fields,
          is_active: true,
          embed_code: '',
        });
        await updateForm(newForm.id, { embed_code: generateEmbedCode(newForm.id) });
        showToast('Form created successfully');
      }
      router.push('/forms');
    } catch (err) {
      showToast('Failed to save form', 'error');
    } finally {
      setSaving(false);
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
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => router.push('/forms')}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {isEditing ? 'Edit Form' : 'Create Form'}
            </h1>
            <p className="text-gray-500 mt-1">
              {isEditing ? 'Update your form fields' : 'Build your lead capture form'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {isEditing && (
            <Button
              variant="outline"
              onClick={() => window.open(`/forms/${id}/embed`, '_blank')}
            >
              <Eye className="w-4 h-4" />
              Preview
            </Button>
          )}
          <Button onClick={handleSave} isLoading={saving}>
            <Save className="w-4 h-4" />
            Save Form
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 space-y-4">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">Form Name <span className="text-red-500">*</span></label>
            <Input
              value={formName}
              onChange={(e) => setFormName(e.target.value)}
              placeholder="e.g., Contact Form, Newsletter Signup"
              required
            />
          </div>

          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Form Fields</h2>
              <div className="relative">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowFieldMenu(!showFieldMenu)}
                >
                  <Plus className="w-4 h-4" />
                  Add Field
                </Button>
                {showFieldMenu && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setShowFieldMenu(false)}
                    />
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg
                      border border-gray-100 py-1 z-20">
                      {FIELD_TYPES.map(({ type, label, icon: Icon }) => (
                        <button
                          key={type}
                          onClick={() => addField(type)}
                          className="w-full px-3 py-2 text-left text-sm text-gray-700
                            hover:bg-gray-50 flex items-center gap-2"
                        >
                          <Icon className="w-4 h-4 text-gray-400" />
                          {label}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>

            {fields.length === 0 ? (
              <div className="py-12 text-center border-2 border-dashed border-gray-200
                rounded-lg">
                <Type className="w-10 h-10 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500 mb-3">No fields added yet</p>
                <Button variant="outline" size="sm" onClick={() => setShowFieldMenu(true)}>
                  <Plus className="w-4 h-4" />
                  Add Your First Field
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {fields.map((field) => {
                  const FieldIcon = FIELD_TYPES.find((f) => f.type === field.type)?.icon || Type;
                  return (
                    <div
                      key={field.id}
                      className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex items-center gap-2 pt-2">
                          <GripVertical className="w-4 h-4 text-gray-400 cursor-move" />
                          <div className="w-8 h-8 bg-white rounded-lg border border-gray-200
                            flex items-center justify-center">
                            <FieldIcon className="w-4 h-4 text-gray-500" />
                          </div>
                        </div>

                        <div className="flex-1 space-y-3">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs font-medium text-gray-500 mb-1">Label</label>
                              <Input
                                value={field.label}
                                onChange={(e) =>
                                  updateField(field.id, { label: e.target.value })
                                }
                                placeholder="Field label"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-gray-500 mb-1">Placeholder</label>
                              <Input
                                value={field.placeholder}
                                onChange={(e) =>
                                  updateField(field.id, { placeholder: e.target.value })
                                }
                                placeholder="Placeholder text"
                              />
                            </div>
                          </div>

                          {field.type === 'select' && (
                            <div>
                              <label className="block text-xs font-medium text-gray-500 mb-1">Options (comma-separated)</label>
                              <Input
                                value={field.options?.join(', ') || ''}
                                onChange={(e) =>
                                  updateField(field.id, {
                                    options: e.target.value.split(',').map((o) => o.trim()),
                                  })
                                }
                                placeholder="Option 1, Option 2, Option 3"
                              />
                            </div>
                          )}

                          <div className="flex items-center gap-4">
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={field.required}
                                onChange={(e) =>
                                  updateField(field.id, { required: e.target.checked })
                                }
                                className="w-4 h-4 text-blue-600 rounded border-gray-300
                                  focus:ring-blue-500"
                              />
                              <span className="text-sm text-gray-600">Required field</span>
                            </label>
                          </div>
                        </div>

                        <button
                          onClick={() => removeField(field.id)}
                          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50
                            rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 sticky top-24">
            <div className="flex items-center gap-2 mb-4">
              <Eye className="w-5 h-5 text-gray-400" />
              <h2 className="text-lg font-semibold text-gray-900">Live Preview</h2>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 min-h-[300px]">
              {formName && (
                <h3 className="text-lg font-semibold text-gray-900 mb-4">{formName}</h3>
              )}

              {fields.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-400">Add fields to see preview</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {fields.map((field) => (
                    <div key={field.id}>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        {field.label}
                        {field.required && <span className="text-red-500 ml-0.5">*</span>}
                      </label>
                      {field.type === 'textarea' ? (
                        <textarea
                          placeholder={field.placeholder}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                            placeholder:text-gray-400"
                          rows={3}
                          disabled
                        />
                      ) : field.type === 'select' ? (
                        <select
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                            bg-white"
                          disabled
                        >
                          <option>{field.placeholder || 'Select...'}</option>
                          {field.options?.map((opt) => (
                            <option key={opt}>{opt}</option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type={field.type}
                          placeholder={field.placeholder}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                            placeholder:text-gray-400"
                          disabled
                        />
                      )}
                    </div>
                  ))}
                  <button
                    className="w-full py-2.5 px-4 bg-blue-600 text-white font-medium rounded-lg
                      opacity-75 cursor-not-allowed"
                    disabled
                  >
                    Submit
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EditFormPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" /></div>}>
      <FormBuilderContent />
    </Suspense>
  );
}
