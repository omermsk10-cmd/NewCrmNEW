# LeadFlow CRM - Complete Source Code

**Full-Stack Business Management Application**
- Next.js 15 + TypeScript + Supabase
- 124 files, 23,788 lines of code
- Features: Leads, Pipeline, Forms, Quotes, Invoices, Dashboard

---

## Quick Setup

```bash
npm install
npm run dev
```

Environment variables are in `.env` file.

---


---

## `.orchids/orchids.json`

```json
{
  "projectId": "fb8e522a-3149-4a01-84b0-a297b7f69282",
  "createdAt": 1768289757143,
  "version": "1.0",
  "startupCommands": [
    "bun install; bun run dev"
  ]
}
```

---

## `components.json`

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "",
    "css": "src/app/globals.css",
    "baseColor": "neutral",
    "cssVariables": true,
    "prefix": ""
  },
  "iconLibrary": "lucide",
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  },
  "registries": {}
}

```

---

## `next.config.ts`

```typescript
import type { NextConfig } from "next";
import path from "node:path";

const isDev = process.env.NODE_ENV === 'development';
const LOADER = path.resolve(__dirname, 'src/visual-edits/component-tagger-loader.js');

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: '**',
      },
    ],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  ...(isDev && {
    turbopack: {
      rules: {
        "*.{jsx,tsx}": {
          loaders: [LOADER]
        }
      }
    }
  })
};

export default nextConfig;

```

---

## `package.json`

```json
{
    "name": "app",
    "version": "0.1.0",
    "private": true,
    "scripts": {
        "dev": "next dev --turbopack",
        "build": "next build",
        "start": "next start",
        "lint": "next lint"
    },
    "dependencies": {
        "@babel/parser": "^7.28.5",
        "@headlessui/react": "^2.2.9",
        "@heroicons/react": "^2.2.0",
        "@hookform/resolvers": "^5.1.1",
        "@libsql/client": "^0.15.15",
        "@netlify/plugin-nextjs": "^5.15.7",
        "@number-flow/react": "^0.5.10",
        "@radix-ui/react-accordion": "^1.2.11",
        "@radix-ui/react-alert-dialog": "^1.1.14",
        "@radix-ui/react-aspect-ratio": "^1.1.7",
        "@radix-ui/react-avatar": "^1.1.10",
        "@radix-ui/react-checkbox": "^1.3.2",
        "@radix-ui/react-collapsible": "^1.1.11",
        "@radix-ui/react-context-menu": "^2.2.15",
        "@radix-ui/react-dialog": "^1.1.14",
        "@radix-ui/react-dropdown-menu": "^2.1.15",
        "@radix-ui/react-hover-card": "^1.1.14",
        "@radix-ui/react-label": "^2.1.7",
        "@radix-ui/react-menubar": "^1.1.15",
        "@radix-ui/react-navigation-menu": "^1.2.13",
        "@radix-ui/react-popover": "^1.1.14",
        "@radix-ui/react-progress": "^1.1.7",
        "@radix-ui/react-radio-group": "^1.3.7",
        "@radix-ui/react-scroll-area": "^1.2.9",
        "@radix-ui/react-select": "^2.2.5",
        "@radix-ui/react-separator": "^1.1.7",
        "@radix-ui/react-slider": "^1.3.5",
        "@radix-ui/react-slot": "^1.2.3",
        "@radix-ui/react-switch": "^1.2.5",
        "@radix-ui/react-tabs": "^1.1.12",
        "@radix-ui/react-toggle": "^1.1.9",
        "@radix-ui/react-toggle-group": "^1.1.10",
        "@radix-ui/react-tooltip": "^1.2.7",
        "@react-three/drei": "^10.4.4",
        "@react-three/fiber": "^9.0.0-alpha.8",
        "@supabase/supabase-js": "^2.90.1",
        "@tabler/icons-react": "^3.35.0",
        "@tailwindcss/typography": "^0.5.19",
        "@tsparticles/engine": "^3.8.1",
        "@tsparticles/react": "^3.0.0",
        "@tsparticles/slim": "^3.8.1",
        "atmn": "^0.0.28",
        "autumn-js": "^0.1.43",
        "bcrypt": "^6.0.0",
        "better-auth": "^1.3.17",
        "class-variance-authority": "^0.7.1",
        "clsx": "^2.1.1",
        "cmdk": "^1.1.1",
        "cobe": "^0.6.5",
        "date-fns": "^4.1.0",
        "dotted-map": "^2.2.3",
        "drizzle-kit": "^0.31.6",
        "drizzle-orm": "^0.44.7",
        "embla-carousel-auto-scroll": "^8.6.0",
        "embla-carousel-autoplay": "^8.6.0",
        "embla-carousel-react": "^8.6.0",
        "estree-walker": "2.0.2",
        "framer-motion": "^12.23.24",
        "html2canvas": "^1.4.1",
        "input-otp": "^1.4.2",
        "jspdf": "^4.0.0",
        "lucide-react": "^0.552.0",
        "mini-svg-data-uri": "^1.4.4",
        "motion": "^12.23.24",
        "motion-dom": "^12.23.23",
        "next": "15.3.8",
        "next-themes": "^0.4.6",
        "qss": "^3.0.0",
        "react": "^19.0.3",
        "react-day-picker": "^9.8.0",
        "react-dom": "^19.0.3",
        "react-dropzone": "^14.3.8",
        "react-fast-marquee": "^1.6.5",
        "react-hook-form": "^7.60.0",
        "react-icons": "^5.5.0",
        "react-intersection-observer": "^10.0.0",
        "react-resizable-panels": "^3.0.3",
        "react-responsive-masonry": "^2.7.1",
        "react-syntax-highlighter": "^15.6.1",
        "react-wrap-balancer": "^1.1.1",
        "recharts": "^3.0.2",
        "simplex-noise": "^4.0.3",
        "sonner": "^2.0.6",
        "stripe": "^19.2.0",
        "swiper": "^12.0.3",
        "tailwind-merge": "^3.3.1",
        "tailwindcss-animate": "^1.0.7",
        "three": "^0.178.0",
        "three-globe": "^2.43.0",
        "vaul": "^1.1.2",
        "xlsx": "^0.18.5",
        "zod": "^4.1.12"
    },
    "devDependencies": {
        "@eslint/eslintrc": "^3.3.1",
        "@tailwindcss/postcss": "^4",
        "@types/node": "^20",
        "@types/react": "^19",
        "@types/react-dom": "^19",
        "@types/react-syntax-highlighter": "^15.5.13",
        "@types/three": "^0.178.0",
        "eslint": "^9.38.0",
        "eslint-config-next": "^16.0.1",
        "tailwindcss": "^4",
        "tw-animate-css": "^1.4.0",
        "typescript": "^5"
    }
}

```

---

## `src/app/(dashboard)/dashboard/page.tsx`

```typescript
"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Users,
  TrendingUp,
  Activity,
  Plus,
  ArrowRight,
  DollarSign,
  XCircle,
  Bell,
  TrendingDown,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/badge';
import { getLeads } from '@/lib/api';
import { formatRelativeTime } from '@/lib/utils';
import type { Lead } from '@/types';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  icon: React.ReactNode;
  gradient: string;
}

function MetricCard({ title, value, subtitle, icon, gradient }: MetricCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm
      hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl ${gradient} flex items-center justify-center
          shadow-lg`}>
          {icon}
        </div>
      </div>
      <div>
        <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
        <p className="text-3xl font-bold text-gray-900 mb-1">{value}</p>
        <p className="text-xs text-gray-400">{subtitle}</p>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await getLeads();
        setLeads(data);
      } catch (err) {
        console.error('Failed to load leads:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const wonLeads = leads.filter((l) => l.status === 'Won');
  const scheduledLeads = leads.filter((l) => l.status === 'Scheduled');
  const followUpLeads = leads.filter((l) => ['Qualified', 'Scheduled', 'Proposal'].includes(l.status));
  const totalDeals = [...wonLeads, ...scheduledLeads].reduce((sum, lead) => sum + (lead.deal_amount || 0), 0);

  const lostLeads = leads.filter((l) => l.status === 'Lost');
  const lostDeals = lostLeads.reduce((sum, lead) => sum + (lead.deal_loss_amount || 0), 0);

  const cleanProfitData = wonLeads.map((lead) => {
    const revenue = lead.deal_amount || 0;
    const partsCosts = (lead.parts_materials || []).reduce((sum, part) => sum + part.cost, 0);
    const profit = revenue - partsCosts;
    return { lead, revenue, partsCosts, profit };
  });

  const totalRevenue = cleanProfitData.reduce((sum, item) => sum + item.revenue, 0);
  const totalPartsCosts = cleanProfitData.reduce((sum, item) => sum + item.partsCosts, 0);
  const totalCleanProfit = totalRevenue - totalPartsCosts;

  const recentLeads = leads.slice(0, 10);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full
          animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Welcome back! Here's your lead overview.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Leads"
          value={leads.length}
          subtitle="All leads in system"
          icon={<Users className="w-6 h-6 text-white" />}
          gradient="bg-gradient-to-br from-blue-500 to-blue-600"
        />
        <MetricCard
          title="Follow-up Leads"
          value={followUpLeads.length}
          subtitle="Needs attention"
          icon={<Bell className="w-6 h-6 text-white" />}
          gradient="bg-gradient-to-br from-amber-500 to-orange-500"
        />
        <MetricCard
          title="Total Deals"
          value={`$${totalDeals.toLocaleString()}`}
          subtitle="From won & scheduled deals"
          icon={<DollarSign className="w-6 h-6 text-white" />}
          gradient="bg-gradient-to-br from-emerald-500 to-emerald-600"
        />
        <MetricCard
          title="Lost Deals"
          value={`$${lostDeals.toLocaleString()}`}
          subtitle="From lost opportunities"
          icon={<XCircle className="w-6 h-6 text-white" />}
          gradient="bg-gradient-to-br from-red-500 to-red-600"
        />
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-teal-600 rounded-lg
            flex items-center justify-center shadow-md">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Clean Profit Analysis</h2>
            <p className="text-sm text-gray-500">Revenue minus parts costs from closed jobs</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg p-4 border
            border-emerald-100">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-4 h-4 text-emerald-600" />
              <p className="text-xs font-semibold text-emerald-700 uppercase tracking-wide">
                Total Revenue
              </p>
            </div>
            <p className="text-2xl font-bold text-emerald-900">
              ${totalRevenue.toLocaleString()}
            </p>
            <p className="text-xs text-emerald-600 mt-1">From {wonLeads.length} won deal{wonLeads.length !== 1 ? 's' : ''}</p>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-lg p-4 border
            border-orange-100">
            <div className="flex items-center gap-2 mb-2">
              <TrendingDown className="w-4 h-4 text-orange-600" />
              <p className="text-xs font-semibold text-orange-700 uppercase tracking-wide">
                Parts Costs
              </p>
            </div>
            <p className="text-2xl font-bold text-orange-900">
              ${totalPartsCosts.toLocaleString()}
            </p>
            <p className="text-xs text-orange-600 mt-1">Total materials expense</p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-4 border-2
            border-green-200 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <p className="text-xs font-semibold text-green-700 uppercase tracking-wide">
                Clean Profit
              </p>
            </div>
            <p className="text-3xl font-bold text-green-900">
              ${totalCleanProfit.toLocaleString()}
            </p>
            <p className="text-xs text-green-600 mt-1">
              {totalRevenue > 0 ? `${((totalCleanProfit / totalRevenue) * 100).toFixed(1)}% profit margin` : 'No deals closed'}
            </p>
          </div>
        </div>

        {cleanProfitData.length > 0 ? (
          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="text-left text-xs font-semibold text-gray-600 uppercase
                      tracking-wide px-4 py-3">
                      Customer
                    </th>
                    <th className="text-right text-xs font-semibold text-gray-600 uppercase
                      tracking-wide px-4 py-3">
                      Revenue
                    </th>
                    <th className="text-right text-xs font-semibold text-gray-600 uppercase
                      tracking-wide px-4 py-3">
                      Parts Cost
                    </th>
                    <th className="text-right text-xs font-semibold text-gray-600 uppercase
                      tracking-wide px-4 py-3">
                      Profit
                    </th>
                    <th className="text-right text-xs font-semibold text-gray-600 uppercase
                      tracking-wide px-4 py-3">
                      Margin %
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {cleanProfitData.map((item) => {
                    const margin = item.revenue > 0 ? (item.profit / item.revenue) * 100 : 0;
                    return (
                      <tr key={item.lead.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3">
                          <div className="font-medium text-gray-900">
                            {item.lead.first_name} {item.lead.last_name}
                          </div>
                          <div className="text-xs text-gray-500">{item.lead.service_type}</div>
                        </td>
                        <td className="px-4 py-3 text-right font-medium text-gray-900">
                          ${item.revenue.toLocaleString()}
                        </td>
                        <td className="px-4 py-3 text-right text-orange-600 font-medium">
                          ${item.partsCosts.toLocaleString()}
                        </td>
                        <td className="px-4 py-3 text-right font-bold text-green-700">
                          ${item.profit.toLocaleString()}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs
                            font-semibold ${
                              margin >= 50 ? 'bg-green-100 text-green-700' :
                              margin >= 30 ? 'bg-emerald-100 text-emerald-700' :
                              margin >= 10 ? 'bg-amber-100 text-amber-700' :
                              'bg-red-100 text-red-700'
                            }`}>
                            {margin.toFixed(1)}%
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <TrendingUp className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p className="font-medium">No closed deals yet</p>
            <p className="text-sm mt-1">Close deals to see profit analysis</p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => router.push('/leads?openAdd=true')}
              >
                <Plus className="w-4 h-4" />
                Add New Lead
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => router.push('/pipeline')}
              >
                <Activity className="w-4 h-4" />
                View Pipeline
              </Button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push('/leads')}
              >
                View All
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>

            {recentLeads.length === 0 ? (
              <div className="p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center
                  justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No leads yet</h3>
                <p className="text-gray-500 mb-4">
                  Add your first lead to get started!
                </p>
                <Button onClick={() => router.push('/leads?openAdd=true')}>
                  <Plus className="w-4 h-4" />
                  Add New Lead
                </Button>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {recentLeads.map((lead) => (
                  <div
                    key={lead.id}
                    className="flex items-center justify-between p-4 hover:bg-gray-50
                      cursor-pointer transition-colors"
                    onClick={() => router.push(`/leads?viewLead=${lead.id}`)}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-200
                        rounded-full flex items-center justify-center">
                        <span className="text-sm font-semibold text-blue-600">
                          {lead.first_name[0]}{lead.last_name[0]}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">
                          {lead.first_name} {lead.last_name}
                        </p>
                        <p className="text-sm text-gray-500">
                          from {lead.source}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <StatusBadge status={lead.status} size="sm" />
                      <span className="text-xs text-gray-400">
                        {formatRelativeTime(lead.created_at)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

```

---

## `src/app/(dashboard)/forms/[id]/edit/page.tsx`

```typescript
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

```

---

## `src/app/(dashboard)/forms/new/page.tsx`

```typescript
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
        setFields(form.fields);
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

export default function NewFormPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" /></div>}>
      <FormBuilderContent />
    </Suspense>
  );
}

```

---

## `src/app/(dashboard)/forms/page.tsx`

```typescript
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

```

---

## `src/app/(dashboard)/layout.tsx`

```typescript
import { Layout } from "@/components/layout/Layout";
import { ProtectedRoute } from "@/components/providers/ProtectedRoute";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute>
      <Layout>
        {children}
      </Layout>
    </ProtectedRoute>
  );
}

```

---

## `src/app/(dashboard)/leads/page.tsx`

```typescript
"use client";

import { useEffect, useState, useMemo, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import {
  Search,
  Plus,
  Download,
  MoreVertical,
  Mail,
  Phone,
  Building2,
  Calendar,
  StickyNote,
  ChevronLeft,
  ChevronRight,
  Users,
  Trash2,
  Eye,
  Pencil,
  MapPin,
  Clock,
  Wrench,
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select } from '@/components/ui/select';
import { DatePicker } from '@/components/ui/DatePicker';
import { TimePicker } from '@/components/ui/TimePicker';
import { StatusBadge } from '@/components/ui/badge';
import { Modal, ConfirmDialog } from '@/components/ui/Modal';
import { useToast } from '@/components/providers/ToastProvider';
import { getLeadsWithTechnicians, createLead, updateLead, deleteLead, addNoteToLead, getTechnicians } from '@/lib/api';
import { formatRelativeTime, formatDateTime } from '@/lib/utils';
import type { Lead, LeadStatus, Technician } from '@/types';
import { LEAD_STATUSES, SERVICE_TYPES, LEAD_SOURCES } from '@/types';
import { exportLeads, type ExportFormat } from '@/lib/leadExport';
import { ExportOptionsModal } from '@/components/ExportOptionsModal';

const ITEMS_PER_PAGE = 25;

interface LeadFormData {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  zip_code: string;
  service_type: string;
  address: string;
  booking_date: string;
  booking_time: string;
  lead_source: string;
  status: LeadStatus;
  assigned_technician_id: string;
  notes: string;
}

function formatPhoneNumber(value: string): string {
  const numbers = value.replace(/\D/g, '');
  if (numbers.length <= 3) return numbers;
  if (numbers.length <= 6) return `(${numbers.slice(0, 3)}) ${numbers.slice(3)}`;
  return `(${numbers.slice(0, 3)}) ${numbers.slice(3, 6)}-${numbers.slice(6, 10)}`;
}

function LeadsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { showToast } = useToast();

  const [leads, setLeads] = useState<Lead[]>([]);
  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sourceFilter, setSourceFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [newNote, setNewNote] = useState('');
  const [savingNote, setSavingNote] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [showExportDropdown, setShowExportDropdown] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportFormat, setExportFormat] = useState<ExportFormat>('csv');

  const { register, handleSubmit, reset, setValue, watch, formState: { errors, isSubmitting } } = useForm<LeadFormData>();

  const phoneValue = watch('phone');
  const bookingDate = watch('booking_date');
  const bookingTime = watch('booking_time');

  useEffect(() => {
    if (phoneValue) {
      const formatted = formatPhoneNumber(phoneValue);
      if (formatted !== phoneValue) {
        setValue('phone', formatted);
      }
    }
  }, [phoneValue, setValue]);

  useEffect(() => {
    loadLeads();
    loadTechnicians();
  }, []);

  useEffect(() => {
    const openAdd = searchParams?.get('openAdd');
    const viewLeadId = searchParams?.get('viewLead');

    if (openAdd === 'true') {
      setShowAddModal(true);
    }
    if (viewLeadId && leads.length > 0) {
      const lead = leads.find((l) => l.id === viewLeadId);
      if (lead) {
        setSelectedLead(lead);
        setShowDetailModal(true);
      }
    }
  }, [searchParams, leads]);

  async function loadLeads() {
    try {
      const data = await getLeadsWithTechnicians();
      setLeads(data);
    } catch (err) {
      showToast('Failed to load leads', 'error');
    } finally {
      setLoading(false);
    }
  }

  async function loadTechnicians() {
    try {
      const data = await getTechnicians();
      setTechnicians(data);
    } catch (err) {
      showToast('Failed to load technicians', 'error');
    }
  }

  const sources = useMemo(() => {
    const uniqueSources = Array.from(new Set(leads.map((l) => l.lead_source || l.source).filter(Boolean)));
    return uniqueSources.sort();
  }, [leads]);

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const searchMatch = searchTerm === '' ||
        `${lead.first_name} ${lead.last_name}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (lead.address || '').toLowerCase().includes(searchTerm.toLowerCase());

      const statusMatch = statusFilter === 'all' || lead.status === statusFilter;
      const leadSource = lead.lead_source || lead.source;
      const sourceMatch = sourceFilter === 'all' || leadSource === sourceFilter;

      return searchMatch && statusMatch && sourceMatch;
    });
  }, [leads, searchTerm, statusFilter, sourceFilter]);

  const totalPages = Math.ceil(filteredLeads.length / ITEMS_PER_PAGE);
  const paginatedLeads = filteredLeads.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  async function onSubmit(data: LeadFormData) {
    try {
      const leadData = {
        first_name: data.first_name,
        last_name: data.last_name,
        email: data.email,
        phone: data.phone,
        company: '',
        job_title: '',
        zip_code: data.zip_code,
        service_type: data.service_type,
        address: data.address,
        booking_date: data.booking_date,
        booking_time: data.booking_time,
        lead_source: data.lead_source,
        source: data.lead_source,
        status: data.status,
        assigned_technician_id: data.assigned_technician_id || undefined,
        tags: [] as string[],
        deal_amount: selectedLead?.deal_amount || 0,
        quoted_price: selectedLead?.quoted_price || 0,
        follow_up_required: selectedLead?.follow_up_required || false,
        parts_materials: selectedLead?.parts_materials || [],
      };

      if (showEditModal && selectedLead) {
        await updateLead(selectedLead.id, {
          ...leadData,
          notes: selectedLead.notes,
        });
        showToast('Lead updated successfully');
      } else {
        await createLead({
          ...leadData,
          notes: data.notes ? [{ text: data.notes, timestamp: new Date().toISOString() }] : [],
        });
        showToast('Lead created successfully');
      }
      await loadLeads();
      setShowAddModal(false);
      setShowEditModal(false);
      reset();
    } catch (err) {
      showToast('Failed to save lead', 'error');
    }
  }

  async function handleDelete() {
    if (!selectedLead) return;
    try {
      await deleteLead(selectedLead.id);
      showToast('Lead deleted successfully');
      await loadLeads();
      setShowDetailModal(false);
      setSelectedLead(null);
    } catch (err) {
      showToast('Failed to delete lead', 'error');
    }
  }

  async function handleAddNote() {
    if (!selectedLead || !newNote.trim()) return;
    setSavingNote(true);
    try {
      const updated = await addNoteToLead(selectedLead.id, newNote.trim());
      setSelectedLead(updated);
      setLeads((prev) => prev.map((l) => (l.id === updated.id ? updated : l)));
      setNewNote('');
      showToast('Note added');
    } catch (err) {
      showToast('Failed to add note', 'error');
    } finally {
      setSavingNote(false);
    }
  }

  function openEditModal(lead: Lead) {
    setSelectedLead(lead);
    reset({
      first_name: lead.first_name,
      last_name: lead.last_name,
      email: lead.email,
      phone: lead.phone,
      zip_code: lead.zip_code || '',
      service_type: lead.service_type || '',
      address: lead.address || '',
      booking_date: lead.booking_date || '',
      booking_time: lead.booking_time || '',
      lead_source: lead.lead_source || lead.source || '',
      status: lead.status,
      assigned_technician_id: lead.assigned_technician_id || '',
      notes: '',
    });
    setShowDetailModal(false);
    setShowEditModal(true);
  }

  function openAddModal() {
    reset({
      first_name: '',
      last_name: '',
      email: '',
      phone: '',
      zip_code: '',
      service_type: '',
      address: '',
      booking_date: '',
      booking_time: '',
      lead_source: '',
      status: 'New',
      assigned_technician_id: '',
      notes: '',
    });
    setShowAddModal(true);
  }

  function getServiceTypeLabel(value: string): string {
    const service = SERVICE_TYPES.find((s) => s.value === value);
    return service?.label || value || '-';
  }

  function getLeadSourceLabel(value: string): string {
    const source = LEAD_SOURCES.find((s) => s.value === value);
    return source?.label || value || '-';
  }

  function handleExport(format: ExportFormat) {
    setExportFormat(format);
    setShowExportDropdown(false);
    setShowExportModal(true);
  }

  function handleExportWithOptions(leads: Lead[], selectedFields: string[]) {
    try {
      exportLeads({
        format: exportFormat,
        leads,
        filename: 'leads',
        includeFields: selectedFields,
      });
      showToast(`Exported ${leads.length} leads as ${exportFormat.toUpperCase()}`, 'success');
    } catch (error) {
      showToast('Export failed', 'error');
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Leads</h1>
          <p className="text-gray-500 mt-1">Manage your contact database</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Button
              variant="outline"
              onClick={() => setShowExportDropdown(!showExportDropdown)}
            >
              <Download className="w-4 h-4" />
              Export
            </Button>
            {showExportDropdown && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setShowExportDropdown(false)}
                />
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-1 z-20">
                  <button
                    onClick={() => handleExport('csv')}
                    className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3"
                  >
                    <Download className="w-4 h-4" />
                    <div>
                      <div className="font-medium">Export as CSV</div>
                      <div className="text-xs text-gray-500">Comma-separated values</div>
                    </div>
                  </button>
                  <button
                    onClick={() => handleExport('excel')}
                    className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3"
                  >
                    <Download className="w-4 h-4" />
                    <div>
                      <div className="font-medium">Export as Excel</div>
                      <div className="text-xs text-gray-500">Microsoft Excel format</div>
                    </div>
                  </button>
                  <button
                    onClick={() => handleExport('pdf')}
                    className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3"
                  >
                    <Download className="w-4 h-4" />
                    <div>
                      <div className="font-medium">Export as PDF</div>
                      <div className="text-xs text-gray-500">Printable document</div>
                    </div>
                  </button>
                  <button
                    onClick={() => handleExport('json')}
                    className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3"
                  >
                    <Download className="w-4 h-4" />
                    <div>
                      <div className="font-medium">Export as JSON</div>
                      <div className="text-xs text-gray-500">Complete data export</div>
                    </div>
                  </button>
                  <div className="border-t border-gray-100 mt-1 pt-1 px-4 py-2">
                    <div className="text-xs text-gray-500">
                      {filteredLeads.length} lead{filteredLeads.length !== 1 ? 's' : ''} will be exported
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
          <Button onClick={openAddModal}>
            <Plus className="w-4 h-4" />
            Add Lead
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
        <div className="p-4 border-b border-gray-100">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, email, or address..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm
                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-3">
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Status</option>
                {LEAD_STATUSES.map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
              <select
                value={sourceFilter}
                onChange={(e) => {
                  setSourceFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Sources</option>
                {sources.map((source) => (
                  <option key={source} value={source}>{getLeadSourceLabel(source)}</option>
                ))}
              </select>
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-3">
            Showing {paginatedLeads.length} of {filteredLeads.length} leads
          </p>
        </div>

        {paginatedLeads.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center
              justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No leads found</h3>
            <p className="text-gray-500 mb-4">
              {searchTerm || statusFilter !== 'all' || sourceFilter !== 'all'
                ? 'Try adjusting your filters'
                : 'Create a form to start capturing leads!'}
            </p>
            {!searchTerm && statusFilter === 'all' && sourceFilter === 'all' && (
              <Button onClick={openAddModal}>
                <Plus className="w-4 h-4" />
                Add Lead
              </Button>
            )}
          </div>
        ) : (
          <>
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase">
                      Name
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase">
                      Contact
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase">
                      Service
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase">
                      Status
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase">
                      Source
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase">
                      Booking
                    </th>
                    <th className="w-12"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {paginatedLeads.map((lead) => (
                    <tr
                      key={lead.id}
                      className="hover:bg-gray-50 cursor-pointer transition-colors"
                      onClick={() => {
                        setSelectedLead(lead);
                        setShowDetailModal(true);
                      }}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-blue-200
                            rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-xs font-semibold text-blue-600">
                              {lead.first_name[0]}{lead.last_name[0]}
                            </span>
                          </div>
                          <span className="font-medium text-gray-900">
                            {lead.first_name} {lead.last_name}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm">
                          <p className="text-gray-600">{lead.email}</p>
                          <p className="text-gray-400">{lead.phone || '-'}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-600 text-sm">
                        {getServiceTypeLabel(lead.service_type)}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={lead.status} size="sm" />
                      </td>
                      <td className="px-4 py-3 text-gray-600 text-sm">
                        {getLeadSourceLabel(lead.lead_source || lead.source)}
                      </td>
                      <td className="px-4 py-3 text-gray-500 text-sm">
                        {lead.booking_date || '-'}
                      </td>
                      <td className="px-4 py-3">
                        <div className="relative">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveDropdown(activeDropdown === lead.id ? null : lead.id);
                            }}
                            className="p-1 text-gray-400 hover:text-gray-600 rounded"
                          >
                            <MoreVertical className="w-4 h-4" />
                          </button>
                          {activeDropdown === lead.id && (
                            <>
                              <div
                                className="fixed inset-0 z-10"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setActiveDropdown(null);
                                }}
                              />
                              <div className="absolute right-0 mt-1 w-36 bg-white rounded-lg
                                shadow-lg border border-gray-100 py-1 z-20">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedLead(lead);
                                    setShowDetailModal(true);
                                    setActiveDropdown(null);
                                  }}
                                  className="w-full px-3 py-2 text-left text-sm text-gray-700
                                    hover:bg-gray-50 flex items-center gap-2"
                                >
                                  <Eye className="w-4 h-4" /> View
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    openEditModal(lead);
                                    setActiveDropdown(null);
                                  }}
                                  className="w-full px-3 py-2 text-left text-sm text-gray-700
                                    hover:bg-gray-50 flex items-center gap-2"
                                >
                                  <Pencil className="w-4 h-4" /> Edit
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedLead(lead);
                                    setShowDeleteConfirm(true);
                                    setActiveDropdown(null);
                                  }}
                                  className="w-full px-3 py-2 text-left text-sm text-red-600
                                    hover:bg-red-50 flex items-center gap-2"
                                >
                                  <Trash2 className="w-4 h-4" /> Delete
                                </button>
                              </div>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="md:hidden divide-y divide-gray-100">
              {paginatedLeads.map((lead) => (
                <div
                  key={lead.id}
                  className="p-4 hover:bg-gray-50 cursor-pointer"
                  onClick={() => {
                    setSelectedLead(lead);
                    setShowDetailModal(true);
                  }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-200
                        rounded-full flex items-center justify-center">
                        <span className="text-sm font-semibold text-blue-600">
                          {lead.first_name[0]}{lead.last_name[0]}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">
                          {lead.first_name} {lead.last_name}
                        </p>
                        <p className="text-sm text-gray-500">{lead.email}</p>
                      </div>
                    </div>
                    <StatusBadge status={lead.status} size="sm" />
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>{getServiceTypeLabel(lead.service_type)}</span>
                    <span>{lead.booking_date || formatRelativeTime(lead.created_at)}</span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {totalPages > 1 && (
          <div className="flex items-center justify-between p-4 border-t border-gray-100">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </Button>
            <span className="text-sm text-gray-500">
              Page {currentPage} of {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>

      <Modal
        isOpen={showAddModal || showEditModal}
        onClose={() => {
          setShowAddModal(false);
          setShowEditModal(false);
          reset();
        }}
        title={showEditModal ? 'Edit Lead' : 'Add New Lead'}
        size="lg"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="First Name"
              placeholder="John"
              {...register('first_name', { required: 'First name is required' })}
              required
            />
            <Input
              label="Last Name"
              placeholder="Doe"
              {...register('last_name', { required: 'Last name is required' })}
              required
            />
          </div>

          <Input
            label="Email"
            type="email"
            placeholder="john@example.com"
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Invalid email address',
              },
            })}
            required
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Phone Number"
              type="tel"
              placeholder="(XXX) XXX-XXXX"
              {...register('phone', {
                required: 'Phone number is required',
                pattern: {
                  value: /^\(\d{3}\) \d{3}-\d{4}$/,
                  message: 'Format: (XXX) XXX-XXXX',
                },
              })}
              required
            />
            <Input
              label="Zip Code"
              placeholder="90001"
              {...register('zip_code', {
                required: 'Zip code is required',
                pattern: {
                  value: /^\d{5}$/,
                  message: 'Must be 5 digits',
                },
              })}
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-gray-700">
              Service Type <span className="text-red-500">*</span>
            </label>
            <select
              {...register('service_type', { required: 'Service type is required' })}
              className="w-full px-3 py-2 border rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select service type...</option>
              {SERVICE_TYPES.map((s) => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </div>

          <Input
            label="Address"
            placeholder="123 Main St, Los Angeles, CA"
            {...register('address', { required: 'Address is required' })}
            required
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <DatePicker
              label="Booking Date"
              value={bookingDate || ''}
              onChange={(val) => setValue('booking_date', val, { shouldValidate: true })}
              required
            />
            <TimePicker
              label="Booking Time (PST)"
              value={bookingTime || ''}
              onChange={(val) => setValue('booking_time', val, { shouldValidate: true })}
              required
            />
          </div>
          <input type="hidden" {...register('booking_date', { required: 'Booking date is required' })} />
          <input type="hidden" {...register('booking_time', { required: 'Booking time is required' })} />

          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-gray-700">
              Lead Source <span className="text-red-500">*</span>
            </label>
            <select
              {...register('lead_source', { required: 'Lead source is required' })}
              className="w-full px-3 py-2 border rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select lead source...</option>
              {LEAD_SOURCES.map((s) => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-gray-700">
              Status
            </label>
            <select
              {...register('status')}
              className="w-full px-3 py-2 border rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {LEAD_STATUSES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-gray-700">
              Assign Technician
            </label>
            <select
              {...register('assigned_technician_id')}
              className="w-full px-3 py-2 border rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">No technician assigned</option>
              {technicians.map((t) => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
          </div>

          {!showEditModal && (
            <Textarea
              label="Notes"
              {...register('notes')}
              placeholder="Add any initial notes..."
            />
          )}

          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setShowAddModal(false);
                setShowEditModal(false);
                reset();
              }}
            >
              Cancel
            </Button>
            <Button type="submit" isLoading={isSubmitting}>
              {showEditModal ? 'Save Changes' : 'Add Lead'}
            </Button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={showDetailModal}
        onClose={() => {
          setShowDetailModal(false);
          setSelectedLead(null);
        }}
        title="Lead Details"
        size="lg"
      >
        {selectedLead && (
          <div className="p-6">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-blue-200
                  rounded-full flex items-center justify-center">
                  <span className="text-xl font-bold text-blue-600">
                    {selectedLead.first_name[0]}{selectedLead.last_name[0]}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {selectedLead.first_name} {selectedLead.last_name}
                  </h3>
                  <p className="text-gray-500">
                    {getServiceTypeLabel(selectedLead.service_type)}
                  </p>
                </div>
              </div>
              <StatusBadge status={selectedLead.status} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-gray-600">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <a href={`mailto:${selectedLead.email}`} className="hover:text-blue-600">
                    {selectedLead.email}
                  </a>
                </div>
                {selectedLead.phone && (
                  <div className="flex items-center gap-3 text-gray-600">
                    <Phone className="w-5 h-5 text-gray-400" />
                    <a href={`tel:${selectedLead.phone}`} className="hover:text-blue-600">
                      {selectedLead.phone}
                    </a>
                  </div>
                )}
                {selectedLead.address && (
                  <div className="flex items-start gap-3 text-gray-600">
                    <MapPin className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                    <span>{selectedLead.address}</span>
                  </div>
                )}
                {selectedLead.zip_code && (
                  <div className="flex items-center gap-3 text-gray-600">
                    <Building2 className="w-5 h-5 text-gray-400" />
                    <span>Zip: {selectedLead.zip_code}</span>
                  </div>
                )}
              </div>
              <div className="space-y-4">
                {selectedLead.service_type && (
                  <div className="flex items-center gap-3 text-gray-600">
                    <Wrench className="w-5 h-5 text-gray-400" />
                    <span>{getServiceTypeLabel(selectedLead.service_type)}</span>
                  </div>
                )}
                {selectedLead.booking_date && (
                  <div className="flex items-center gap-3 text-gray-600">
                    <Calendar className="w-5 h-5 text-gray-400" />
                    <span>{selectedLead.booking_date}</span>
                  </div>
                )}
                {selectedLead.booking_time && (
                  <div className="flex items-center gap-3 text-gray-600">
                    <Clock className="w-5 h-5 text-gray-400" />
                    <span>{selectedLead.booking_time}</span>
                  </div>
                )}
                <div className="flex items-center gap-3 text-gray-600">
                  <span className="text-sm text-gray-500">
                    Source: {getLeadSourceLabel(selectedLead.lead_source || selectedLead.source)}
                  </span>
                </div>
                {selectedLead.assigned_technician_name && (
                  <div className="flex items-center gap-3 text-gray-600">
                    <Users className="w-5 h-5 text-gray-400" />
                    <span>Technician: {selectedLead.assigned_technician_name}</span>
                  </div>
                )}
                <div className="flex items-center gap-3 text-gray-500 text-sm">
                  <span>Created {formatDateTime(selectedLead.created_at)}</span>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-6">
              <div className="flex items-center gap-2 mb-4">
                <StickyNote className="w-5 h-5 text-gray-400" />
                <h4 className="font-medium text-gray-900">Notes</h4>
              </div>

              {selectedLead.notes && selectedLead.notes.length > 0 ? (
                <div className="space-y-3 mb-4 max-h-48 overflow-y-auto">
                  {selectedLead.notes.map((note, idx) => (
                    <div key={idx} className="bg-gray-50 rounded-lg p-3">
                      <p className="text-gray-700 text-sm">{note.text}</p>
                      <p className="text-xs text-gray-400 mt-1">
                        {formatDateTime(note.timestamp)}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-sm mb-4">No notes yet.</p>
              )}

              <div className="flex gap-2">
                <textarea
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="Add a note..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm
                    resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={2}
                />
                <Button
                  onClick={handleAddNote}
                  disabled={!newNote.trim()}
                  isLoading={savingNote}
                >
                  Add
                </Button>
              </div>
            </div>

            <div className="flex justify-between pt-6 border-t border-gray-100 mt-6">
              <Button
                variant="destructive"
                onClick={() => setShowDeleteConfirm(true)}
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </Button>
              <Button onClick={() => openEditModal(selectedLead)}>
                <Pencil className="w-4 h-4" />
                Edit Lead
              </Button>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={handleDelete}
        title="Delete Lead"
        message={`Are you sure you want to delete ${selectedLead?.first_name} ${selectedLead?.last_name}? This action cannot be undone.`}
        confirmText="Delete"
      />

      <ExportOptionsModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        onExport={handleExportWithOptions}
        leads={filteredLeads}
        format={exportFormat}
      />
    </div>
  );
}

export default function LeadsPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" /></div>}>
      <LeadsContent />
    </Suspense>
  );
}

```

---

## `src/app/(dashboard)/pipeline/page.tsx`

```typescript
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

```

---

## `src/app/(dashboard)/technician/invoices/[id]/edit/page.tsx`

```typescript
"use client";

import { useEffect, useState, useMemo, Suspense } from 'react';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import { ArrowLeft, Plus, Trash2, Save, Send } from 'lucide-react';
import {
  getInvoice,
  createInvoice,
  updateInvoice,
  getLeadsByTechnician,
  getBusinessProfile,
  getTechnicians,
} from '@/lib/api';
import type { Lead, BusinessProfile, Technician } from '@/types';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/providers/ToastProvider';
import { format, addDays } from 'date-fns';

interface LineItemForm {
  id: string;
  description: string;
  quantity: number;
  unit_price: number;
}

function InvoiceEditContent() {
  const router = useRouter();
  const { id } = useParams();
  const searchParams = useSearchParams();
  const technicianId = searchParams?.get('tech') || '';
  const { showToast } = useToast();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const [businessProfile, setBusinessProfile] = useState<BusinessProfile | null>(null);

  const [formData, setFormData] = useState({
    lead_id: '',
    issue_date: format(new Date(), 'yyyy-MM-dd'),
    due_date: format(addDays(new Date(), 30), 'yyyy-MM-dd'),
    tax_rate: 0,
    discount: 0,
    notes: '',
    payment_terms: 'Net 30',
    status: 'draft' as const,
  });

  const [lineItems, setLineItems] = useState<LineItemForm[]>([
    { id: crypto.randomUUID(), description: '', quantity: 1, unit_price: 0 },
  ]);

  useEffect(() => {
    loadInitialData();
  }, []);

  async function loadInitialData() {
    try {
      const [leadsData, techniciansData, profile] = await Promise.all([
        technicianId ? getLeadsByTechnician(technicianId) : Promise.resolve([]),
        getTechnicians(),
        getBusinessProfile(),
      ]);

      setLeads(leadsData);
      setTechnicians(techniciansData);
      setBusinessProfile(profile);

      if (id) {
        const invoice = await getInvoice(id as string);
        if (invoice) {
          setFormData({
            lead_id: invoice.lead_id || '',
            issue_date: invoice.issue_date,
            due_date: invoice.due_date,
            tax_rate: Number(invoice.tax_rate),
            discount: Number(invoice.discount),
            notes: invoice.notes || '',
            payment_terms: invoice.payment_terms || '',
            status: invoice.status,
          });

          if (invoice.line_items && invoice.line_items.length > 0) {
            setLineItems(
              invoice.line_items.map((item) => ({
                id: item.id,
                description: item.description,
                quantity: Number(item.quantity),
                unit_price: Number(item.unit_price),
              }))
            );
          }
        }
      }
    } catch (err) {
      console.error('Failed to load data:', err);
      showToast('Failed to load data', 'error');
    } finally {
      setLoading(false);
    }
  }

  const selectedLead = useMemo(() => {
    return leads.find((l) => l.id === formData.lead_id);
  }, [leads, formData.lead_id]);

  const calculations = useMemo(() => {
    const subtotal = lineItems.reduce((sum, item) => {
      return sum + item.quantity * item.unit_price;
    }, 0);

    const taxAmount = subtotal * (formData.tax_rate / 100);
    const total = subtotal + taxAmount - formData.discount;

    return { subtotal, taxAmount, total: Math.max(0, total) };
  }, [lineItems, formData.tax_rate, formData.discount]);

  function addLineItem() {
    setLineItems([
      ...lineItems,
      { id: crypto.randomUUID(), description: '', quantity: 1, unit_price: 0 },
    ]);
  }

  function removeLineItem(id: string) {
    if (lineItems.length > 1) {
      setLineItems(lineItems.filter((item) => item.id !== id));
    }
  }

  function updateLineItem(id: string, field: keyof LineItemForm, value: string | number) {
    setLineItems(
      lineItems.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  }

  async function handleSubmit(sendInvoice: boolean = false) {
    if (!formData.lead_id) {
      showToast('Please select a customer', 'error');
      return;
    }

    if (lineItems.every((item) => !item.description)) {
      showToast('Please add at least one line item with a description', 'error');
      return;
    }

    setSaving(true);

    try {
      const invoiceData = {
        lead_id: formData.lead_id,
        technician_id: technicianId,
        status: sendInvoice ? 'sent' : formData.status,
        issue_date: formData.issue_date,
        due_date: formData.due_date,
        subtotal: calculations.subtotal,
        tax_rate: formData.tax_rate,
        tax_amount: calculations.taxAmount,
        discount: formData.discount,
        total: calculations.total,
        notes: formData.notes || undefined,
        payment_terms: formData.payment_terms || undefined,
        line_items: lineItems
          .filter((item) => item.description)
          .map((item) => ({
            description: item.description,
            quantity: item.quantity,
            unit_price: item.unit_price,
            total: item.quantity * item.unit_price,
          })),
      };

      await updateInvoice(id as string, invoiceData);
      showToast(sendInvoice ? 'Invoice sent' : 'Invoice updated');

      router.push(`/technician/invoices?tech=${technicianId}`);
    } catch (err) {
      console.error('Failed to save invoice:', err);
      showToast('Failed to save invoice', 'error');
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-4">
        <button
          onClick={() => router.push(`/technician/invoices?tech=${technicianId}`)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Edit Invoice</h1>
          <p className="text-gray-500 mt-1">Update invoice details</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Customer Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Select Customer *
              </label>
              <select
                value={formData.lead_id}
                onChange={(e) => setFormData({ ...formData, lead_id: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Choose a customer...</option>
                {leads.map((lead) => (
                  <option key={lead.id} value={lead.id}>
                    {lead.first_name} {lead.last_name}
                    {lead.company ? ` - ${lead.company}` : ''}
                  </option>
                ))}
              </select>
            </div>

            {selectedLead && (
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="font-medium text-gray-900">
                  {selectedLead.first_name} {selectedLead.last_name}
                </p>
                {selectedLead.company && (
                  <p className="text-sm text-gray-600">{selectedLead.company}</p>
                )}
                {selectedLead.email && (
                  <p className="text-sm text-gray-600">{selectedLead.email}</p>
                )}
                {selectedLead.phone && (
                  <p className="text-sm text-gray-600">{selectedLead.phone}</p>
                )}
                {selectedLead.address && (
                  <p className="text-sm text-gray-600 mt-1">{selectedLead.address}</p>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Invoice Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Issue Date
              </label>
              <input
                type="date"
                value={formData.issue_date}
                onChange={(e) => setFormData({ ...formData, issue_date: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Due Date
              </label>
              <input
                type="date"
                value={formData.due_date}
                onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Payment Terms
              </label>
              <input
                type="text"
                value={formData.payment_terms}
                onChange={(e) => setFormData({ ...formData, payment_terms: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Net 30"
              />
            </div>
          </div>
        </div>

        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Line Items</h2>
            <Button
              onClick={addLineItem}
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Item
            </Button>
          </div>

          <div className="space-y-3">
            <div className="hidden sm:grid sm:grid-cols-12 gap-3 px-2 text-xs font-medium text-gray-500 uppercase">
              <div className="col-span-5">Description</div>
              <div className="col-span-2 text-center">Qty</div>
              <div className="col-span-2 text-center">Unit Price</div>
              <div className="col-span-2 text-right">Total</div>
              <div className="col-span-1"></div>
            </div>

            {lineItems.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 sm:grid-cols-12 gap-3 p-3 bg-gray-50 rounded-lg items-center"
              >
                <div className="sm:col-span-5">
                  <label className="sm:hidden text-xs font-medium text-gray-500 mb-1 block">
                    Description
                  </label>
                  <input
                    type="text"
                    value={item.description}
                    onChange={(e) => updateLineItem(item.id, 'description', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                      focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Service or product description"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="sm:hidden text-xs font-medium text-gray-500 mb-1 block">
                    Quantity
                  </label>
                  <input
                    type="number"
                    min="1"
                    step="1"
                    value={item.quantity}
                    onChange={(e) =>
                      updateLineItem(item.id, 'quantity', parseFloat(e.target.value) || 1)
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-center
                      focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="sm:hidden text-xs font-medium text-gray-500 mb-1 block">
                    Unit Price
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={item.unit_price}
                      onChange={(e) =>
                        updateLineItem(item.id, 'unit_price', parseFloat(e.target.value) || 0)
                      }
                      className="w-full pl-7 pr-3 py-2 border border-gray-300 rounded-lg text-sm text-center
                        focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div className="sm:col-span-2 text-right">
                  <label className="sm:hidden text-xs font-medium text-gray-500 mb-1 block">
                    Total
                  </label>
                  <span className="font-semibold text-gray-900">
                    ${(item.quantity * item.unit_price).toFixed(2)}
                  </span>
                </div>
                <div className="sm:col-span-1 flex justify-end">
                  <button
                    onClick={() => removeLineItem(item.id)}
                    disabled={lineItems.length === 1}
                    className="p-2 text-gray-400 hover:text-red-500 disabled:opacity-30
                      disabled:cursor-not-allowed transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 border-b border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Notes
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                  focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                placeholder="Additional notes or instructions..."
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between py-2">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium text-gray-900">
                  ${calculations.subtotal.toFixed(2)}
                </span>
              </div>

              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-2">
                  <span className="text-gray-600">Tax Rate</span>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    step="0.1"
                    value={formData.tax_rate}
                    onChange={(e) =>
                      setFormData({ ...formData, tax_rate: parseFloat(e.target.value) || 0 })
                    }
                    className="w-16 px-2 py-1 border border-gray-300 rounded text-sm text-center
                      focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <span className="text-gray-500">%</span>
                </div>
                <span className="font-medium text-gray-900">
                  ${calculations.taxAmount.toFixed(2)}
                </span>
              </div>

              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-2">
                  <span className="text-gray-600">Discount</span>
                  <div className="relative">
                    <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
                      $
                    </span>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={formData.discount}
                      onChange={(e) =>
                        setFormData({ ...formData, discount: parseFloat(e.target.value) || 0 })
                      }
                      className="w-20 pl-5 pr-2 py-1 border border-gray-300 rounded text-sm text-center
                        focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <span className="font-medium text-red-600">
                  -${formData.discount.toFixed(2)}
                </span>
              </div>

              <div className="flex items-center justify-between py-3 border-t border-gray-200">
                <span className="text-lg font-semibold text-gray-900">Total</span>
                <span className="text-2xl font-bold text-gray-900">
                  ${calculations.total.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 flex flex-col sm:flex-row items-center justify-end gap-3">
          <Button
            variant="outline"
            onClick={() => router.push(`/technician/invoices?tech=${technicianId}`)}
          >
            Cancel
          </Button>
          <Button
            onClick={() => handleSubmit(false)}
            disabled={saving}
            variant="outline"
            className="flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
          <Button
            onClick={() => handleSubmit(true)}
            disabled={saving}
            className="flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            {saving ? 'Saving...' : 'Update & Send'}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function EditInvoicePage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" /></div>}>
      <InvoiceEditContent />
    </Suspense>
  );
}

```

---

## `src/app/(dashboard)/technician/invoices/[id]/page.tsx`

```typescript
"use client";

import { useEffect, useState, useRef, Suspense } from 'react';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import {
  ArrowLeft,
  Edit,
  Trash2,
  Download,
  CheckCircle,
  Send,
  Printer,
  CreditCard,
  Loader2,
} from 'lucide-react';
import {
  getInvoice,
  deleteInvoice,
  updateInvoice,
  markInvoiceAsPaid,
  getBusinessProfile,
} from '@/lib/api';
import type { Invoice, BusinessProfile, InvoiceStatus } from '@/types';
import { INVOICE_STATUS_COLORS, PAYMENT_METHODS } from '@/types';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/Modal';
import { useToast } from '@/components/providers/ToastProvider';
import { format } from 'date-fns';
import { generateInvoicePDF } from '@/lib/pdfGenerator';

function InvoiceStatusBadge({ status }: { status: InvoiceStatus }) {
  const colorClass = INVOICE_STATUS_COLORS[status] || 'bg-gray-100 text-gray-700';
  const label = status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${colorClass}`}>
      {label}
    </span>
  );
}

function InvoiceDetailContent() {
  const router = useRouter();
  const { id } = useParams();
  const searchParams = useSearchParams();
  const technicianId = searchParams?.get('tech') || '';
  const { showToast } = useToast();
  const printRef = useRef<HTMLDivElement>(null);

  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [businessProfile, setBusinessProfile] = useState<BusinessProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('cash');
  const [actionLoading, setActionLoading] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, [id]);

  async function loadData() {
    if (!id) return;

    try {
      const [invoiceData, profile] = await Promise.all([
        getInvoice(id as string),
        getBusinessProfile(),
      ]);

      setInvoice(invoiceData);
      setBusinessProfile(profile);
    } catch (err) {
      console.error('Failed to load invoice:', err);
      showToast('Failed to load invoice', 'error');
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete() {
    if (!id) return;

    setActionLoading(true);
    try {
      await deleteInvoice(id as string);
      showToast('Invoice deleted');
      router.push(`/technician/invoices?tech=${technicianId}`);
    } catch (err) {
      console.error('Failed to delete invoice:', err);
      showToast('Failed to delete invoice', 'error');
    } finally {
      setActionLoading(false);
      setIsDeleteModalOpen(false);
    }
  }

  async function handleMarkAsSent() {
    if (!id) return;

    setActionLoading(true);
    try {
      const updated = await updateInvoice(id as string, { status: 'sent' });
      setInvoice(updated);
      showToast('Invoice marked as sent');
    } catch (err) {
      console.error('Failed to update invoice:', err);
      showToast('Failed to update invoice', 'error');
    } finally {
      setActionLoading(false);
    }
  }

  async function handleMarkAsPaid() {
    if (!id) return;

    setActionLoading(true);
    try {
      const updated = await markInvoiceAsPaid(id as string, selectedPaymentMethod);
      setInvoice(updated);
      showToast('Invoice marked as paid');
      setIsPaymentModalOpen(false);
    } catch (err) {
      console.error('Failed to mark as paid:', err);
      showToast('Failed to mark as paid', 'error');
    } finally {
      setActionLoading(false);
    }
  }

  function handlePrint() {
    const printContent = printRef.current;
    if (!printContent) return;

    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      showToast('Please allow popups to print', 'error');
      return;
    }

    const logoUrl = businessProfile?.logo_url
      ? businessProfile.logo_url.startsWith('/')
        ? window.location.origin + businessProfile.logo_url
        : businessProfile.logo_url
      : '';

    let htmlContent = printContent.innerHTML;
    if (logoUrl && businessProfile?.logo_url) {
      htmlContent = htmlContent.replace(
        new RegExp(`src="${businessProfile.logo_url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`, 'g'),
        `src="${logoUrl}"`
      );
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Invoice ${invoice?.invoice_number}</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { font-family: system-ui, -apple-system, sans-serif; padding: 40px; color: #1f2937; }
            img { max-height: 64px; width: auto; object-fit: contain; margin-bottom: 16px; }
            .invoice-header { display: flex; justify-content: space-between; margin-bottom: 40px; }
            .business-info h1 { font-size: 24px; color: #1f2937; margin-bottom: 8px; }
            .business-info p { font-size: 14px; color: #6b7280; line-height: 1.5; }
            .invoice-meta { text-align: right; }
            .invoice-meta h2 { font-size: 32px; color: #3b82f6; margin-bottom: 8px; }
            .invoice-meta p { font-size: 14px; color: #6b7280; }
            .addresses { display: flex; gap: 60px; margin-bottom: 40px; }
            .address-block h3 { font-size: 12px; text-transform: uppercase; color: #9ca3af; margin-bottom: 8px; }
            .address-block p { font-size: 14px; color: #1f2937; line-height: 1.6; }
            table { width: 100%; border-collapse: collapse; margin-bottom: 30px; }
            th { text-align: left; padding: 12px; background: #f3f4f6; font-size: 12px; text-transform: uppercase; color: #6b7280; }
            td { padding: 12px; border-bottom: 1px solid #e5e7eb; font-size: 14px; }
            .text-right { text-align: right; }
            .totals { max-width: 300px; margin-left: auto; }
            .totals-row { display: flex; justify-content: space-between; padding: 8px 0; font-size: 14px; }
            .totals-row.total { border-top: 2px solid #1f2937; font-size: 18px; font-weight: bold; padding-top: 12px; margin-top: 8px; }
            .notes { margin-top: 40px; padding-top: 20px; border-top: 1px solid #e5e7eb; }
            .notes h3 { font-size: 14px; font-weight: 600; margin-bottom: 8px; }
            .notes p { font-size: 14px; color: #6b7280; }
            .status-badge { display: inline-block; padding: 4px 12px; border-radius: 9999px; font-size: 12px; font-weight: 500; }
            .status-paid { background: #d1fae5; color: #047857; }
            .status-sent { background: #dbeafe; color: #1d4ed8; }
            .status-draft { background: #f3f4f6; color: #4b5563; }
            .status-overdue { background: #fee2e2; color: #dc2626; }
            @media print {
              body { padding: 20px; }
              @page { margin: 0.5in; }
            }
          </style>
        </head>
        <body>
          ${htmlContent}
        </body>
      </html>
    `);

    printWindow.document.close();
    printWindow.focus();

    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 250);
  }

  async function handleDownloadPDF() {
    if (!invoice) return;

    setPdfLoading(true);
    try {
      await generateInvoicePDF(
        invoice,
        businessProfile,
        `${invoice.invoice_number}.pdf`
      );
      showToast('PDF downloaded successfully');
    } catch (err) {
      console.error('Failed to generate PDF:', err);
      showToast('Failed to generate PDF', 'error');
    } finally {
      setPdfLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!invoice) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Invoice not found</p>
        <Button
          onClick={() => router.push(`/technician/invoices?tech=${technicianId}`)}
          className="mt-4"
        >
          Back to Invoices
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push(`/technician/invoices?tech=${technicianId}`)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-gray-900">{invoice.invoice_number}</h1>
              <InvoiceStatusBadge status={invoice.status} />
            </div>
            <p className="text-gray-500 mt-1">
              Created {format(new Date(invoice.created_at), 'MMM d, yyyy')}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            onClick={handlePrint}
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
          >
            <Printer className="w-4 h-4" />
            <span className="hidden sm:inline">Print</span>
          </Button>
          <Button
            onClick={handleDownloadPDF}
            disabled={pdfLoading}
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
          >
            {pdfLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="hidden sm:inline">Generating...</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">PDF</span>
              </>
            )}
          </Button>

          {invoice.status === 'draft' && (
            <Button
              onClick={handleMarkAsSent}
              disabled={actionLoading}
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Mark Sent</span>
            </Button>
          )}

          {(invoice.status === 'sent' || invoice.status === 'overdue') && (
            <Button
              onClick={() => setIsPaymentModalOpen(true)}
              size="sm"
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700"
            >
              <CheckCircle className="w-4 h-4" />
              <span className="hidden sm:inline">Mark Paid</span>
            </Button>
          )}

          {invoice.status !== 'paid' && (
            <Button
              onClick={() => router.push(`/technician/invoices/${id}/edit?tech=${technicianId}`)}
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <Edit className="w-4 h-4" />
              <span className="hidden sm:inline">Edit</span>
            </Button>
          )}

          <Button
            onClick={() => setIsDeleteModalOpen(true)}
            variant="outline"
            size="sm"
            className="flex items-center gap-2 text-red-600 hover:bg-red-50"
          >
            <Trash2 className="w-4 h-4" />
            <span className="hidden sm:inline">Delete</span>
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div ref={printRef} className="p-8">
          <div className="flex flex-col sm:flex-row sm:justify-between gap-6 mb-10">
            <div>
              {businessProfile?.invoice_field_visibility?.logo !== false && businessProfile?.logo_url && (
                <img
                  src={businessProfile.logo_url}
                  alt="Logo"
                  className="h-16 w-auto mb-4 object-contain"
                />
              )}
              {businessProfile?.invoice_field_visibility?.business_name !== false && (
                <h1 className="text-xl font-bold text-gray-900 mb-2">
                  {businessProfile?.business_name || 'Your Business'}
                </h1>
              )}
              <div className="text-sm text-gray-600 space-y-0.5">
                {businessProfile?.invoice_field_visibility?.address !== false && businessProfile?.address && (
                  <p>{businessProfile.address}</p>
                )}
                {businessProfile?.invoice_field_visibility?.phone !== false && businessProfile?.phone && (
                  <p>{businessProfile.phone}</p>
                )}
                {businessProfile?.invoice_field_visibility?.email !== false && businessProfile?.email && (
                  <p>{businessProfile.email}</p>
                )}
                {businessProfile?.invoice_field_visibility?.website !== false && businessProfile?.website && (
                  <p>{businessProfile.website}</p>
                )}
                {businessProfile?.invoice_field_visibility?.tax_id !== false && businessProfile?.tax_id && (
                  <p>Tax ID: {businessProfile.tax_id}</p>
                )}
              </div>
            </div>

            <div className="sm:text-right">
              <h2 className="text-3xl font-bold text-blue-600 mb-2">INVOICE</h2>
              <p className="text-gray-600">{invoice.invoice_number}</p>
              <div className="mt-4 space-y-1 text-sm">
                <p className="text-gray-500">
                  Issue Date:{' '}
                  <span className="text-gray-900">
                    {format(new Date(invoice.issue_date), 'MMM d, yyyy')}
                  </span>
                </p>
                <p className="text-gray-500">
                  Due Date:{' '}
                  <span className="text-gray-900">
                    {format(new Date(invoice.due_date), 'MMM d, yyyy')}
                  </span>
                </p>
              </div>
              <div className="mt-4">
                <span
                  style={{
                    display: 'inline-block',
                    padding: '4px 12px',
                    borderRadius: '9999px',
                    fontSize: '12px',
                    fontWeight: 500,
                    ...(invoice.status === 'paid' && { background: '#d1fae5', color: '#047857' }),
                    ...(invoice.status === 'sent' && { background: '#dbeafe', color: '#1d4ed8' }),
                    ...(invoice.status === 'draft' && { background: '#f3f4f6', color: '#4b5563' }),
                    ...(invoice.status === 'overdue' && { background: '#fee2e2', color: '#dc2626' }),
                  }}
                >
                  {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                </span>
              </div>
            </div>
          </div>

          <div className="mb-10">
            <h3 className="text-xs uppercase text-gray-500 font-medium mb-2">Bill To</h3>
            {invoice.lead ? (
              <div className="text-gray-900">
                <p className="font-semibold">
                  {invoice.lead.first_name} {invoice.lead.last_name}
                </p>
                {invoice.lead.company && <p>{invoice.lead.company}</p>}
                {invoice.lead.address && <p className="text-gray-600">{invoice.lead.address}</p>}
                {invoice.lead.email && <p className="text-gray-600">{invoice.lead.email}</p>}
                {invoice.lead.phone && <p className="text-gray-600">{invoice.lead.phone}</p>}
              </div>
            ) : (
              <p className="text-gray-400">No customer selected</p>
            )}
          </div>

          <table className="w-full mb-8">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="text-left py-3 text-xs uppercase text-gray-500 font-medium">
                  Description
                </th>
                <th className="text-center py-3 text-xs uppercase text-gray-500 font-medium w-24">
                  Qty
                </th>
                <th className="text-right py-3 text-xs uppercase text-gray-500 font-medium w-32">
                  Unit Price
                </th>
                <th className="text-right py-3 text-xs uppercase text-gray-500 font-medium w-32">
                  Total
                </th>
              </tr>
            </thead>
            <tbody>
              {invoice.line_items?.map((item) => (
                <tr key={item.id} className="border-b border-gray-100">
                  <td className="py-4 text-gray-900">{item.description}</td>
                  <td className="py-4 text-center text-gray-600">{Number(item.quantity)}</td>
                  <td className="py-4 text-right text-gray-600">${Number(item.unit_price).toFixed(2)}</td>
                  <td className="py-4 text-right font-medium text-gray-900">
                    ${Number(item.total).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex justify-end">
            <div className="w-full max-w-xs space-y-2">
              <div className="flex justify-between py-2 text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium text-gray-900">${Number(invoice.subtotal).toFixed(2)}</span>
              </div>
              {Number(invoice.tax_rate) > 0 && (
                <div className="flex justify-between py-2 text-sm">
                  <span className="text-gray-600">Tax ({Number(invoice.tax_rate)}%)</span>
                  <span className="font-medium text-gray-900">
                    ${Number(invoice.tax_amount).toFixed(2)}
                  </span>
                </div>
              )}
              {Number(invoice.discount) > 0 && (
                <div className="flex justify-between py-2 text-sm">
                  <span className="text-gray-600">Discount</span>
                  <span className="font-medium text-red-600">-${Number(invoice.discount).toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between py-3 border-t-2 border-gray-900">
                <span className="text-lg font-bold text-gray-900">Total</span>
                <span className="text-xl font-bold text-gray-900">${Number(invoice.total).toFixed(2)}</span>
              </div>
            </div>
          </div>

          {(invoice.notes || invoice.payment_terms) && (
            <div className="mt-10 pt-6 border-t border-gray-200">
              {invoice.payment_terms && (
                <div className="mb-4">
                  <h3 className="text-sm font-semibold text-gray-900 mb-1">Payment Terms</h3>
                  <p className="text-sm text-gray-600">{invoice.payment_terms}</p>
                </div>
              )}
              {invoice.notes && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-1">Notes</h3>
                  <p className="text-sm text-gray-600 whitespace-pre-wrap">{invoice.notes}</p>
                </div>
              )}
            </div>
          )}

          {invoice.status === 'paid' && invoice.paid_date && (
            <div className="mt-6 p-4 bg-emerald-50 rounded-lg">
              <div className="flex items-center gap-2 text-emerald-700">
                <CheckCircle className="w-5 h-5" />
                <span className="font-medium">
                  Paid on {format(new Date(invoice.paid_date), 'MMM d, yyyy')}
                  {invoice.payment_method && (
                    <span className="text-emerald-600 font-normal">
                      {' '}
                      via{' '}
                      {PAYMENT_METHODS.find((m) => m.value === invoice.payment_method)?.label ||
                        invoice.payment_method}
                    </span>
                  )}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Delete Invoice"
      >
        <div className="p-6">
          <p className="text-gray-600 mb-6">
            Are you sure you want to delete invoice{' '}
            <span className="font-semibold">{invoice.invoice_number}</span>? This action cannot be
            undone.
          </p>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsDeleteModalOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleDelete}
              disabled={actionLoading}
              variant="destructive"
            >
              {actionLoading ? 'Deleting...' : 'Delete Invoice'}
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        title="Mark as Paid"
      >
        <div className="space-y-4 p-6">
          <p className="text-gray-600">
            Record payment for invoice{' '}
            <span className="font-semibold">{invoice.invoice_number}</span>
          </p>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Payment Method
            </label>
            <div className="grid grid-cols-2 gap-2">
              {PAYMENT_METHODS.map((method) => (
                <button
                  key={method.value}
                  onClick={() => setSelectedPaymentMethod(method.value)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-lg border text-sm font-medium transition-colors ${
                    selectedPaymentMethod === method.value
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-300 hover:bg-gray-50 text-gray-700'
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  {method.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" onClick={() => setIsPaymentModalOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleMarkAsPaid}
              disabled={actionLoading}
              className="bg-emerald-600 hover:bg-emerald-700 flex items-center gap-2"
            >
              <CheckCircle className="w-4 h-4" />
              {actionLoading ? 'Processing...' : 'Confirm Payment'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default function InvoiceDetailPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" /></div>}>
      <InvoiceDetailContent />
    </Suspense>
  );
}

```

---

## `src/app/(dashboard)/technician/invoices/new/page.tsx`

```typescript
"use client";

import { useEffect, useState, useMemo, Suspense } from 'react';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import { ArrowLeft, Plus, Trash2, Save, Send } from 'lucide-react';
import {
  getInvoice,
  createInvoice,
  updateInvoice,
  getLeadsByTechnician,
  getBusinessProfile,
  getTechnicians,
} from '@/lib/api';
import type { Lead, InvoiceLineItem, BusinessProfile, Technician } from '@/types';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/providers/ToastProvider';
import { format, addDays } from 'date-fns';

interface LineItemForm {
  id: string;
  description: string;
  quantity: number;
  unit_price: number;
}

function InvoiceFormContent() {
  const router = useRouter();
  const { id } = useParams();
  const searchParams = useSearchParams();
  const technicianId = searchParams?.get('tech') || '';
  const preselectedLeadId = searchParams?.get('lead') || '';
  const { showToast } = useToast();

  const isEditing = Boolean(id);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const [businessProfile, setBusinessProfile] = useState<BusinessProfile | null>(null);

  const [formData, setFormData] = useState({
    lead_id: preselectedLeadId,
    issue_date: format(new Date(), 'yyyy-MM-dd'),
    due_date: format(addDays(new Date(), 30), 'yyyy-MM-dd'),
    tax_rate: 0,
    discount: 0,
    notes: '',
    payment_terms: 'Net 30',
    status: 'draft' as const,
  });

  const [lineItems, setLineItems] = useState<LineItemForm[]>([
    { id: crypto.randomUUID(), description: '', quantity: 1, unit_price: 0 },
  ]);

  useEffect(() => {
    loadInitialData();
  }, []);

  async function loadInitialData() {
    try {
      const [leadsData, techniciansData, profile] = await Promise.all([
        technicianId ? getLeadsByTechnician(technicianId) : Promise.resolve([]),
        getTechnicians(),
        getBusinessProfile(),
      ]);

      setLeads(leadsData);
      setTechnicians(techniciansData);
      setBusinessProfile(profile);

      if (profile) {
        setFormData((prev) => ({
          ...prev,
          tax_rate: Number(profile.default_tax_rate),
        }));
      }

      if (isEditing && id) {
        const invoice = await getInvoice(id as string);
        if (invoice) {
          setFormData({
            lead_id: invoice.lead_id || '',
            issue_date: invoice.issue_date,
            due_date: invoice.due_date,
            tax_rate: Number(invoice.tax_rate),
            discount: Number(invoice.discount),
            notes: invoice.notes || '',
            payment_terms: invoice.payment_terms || '',
            status: invoice.status,
          });

          if (invoice.line_items && invoice.line_items.length > 0) {
            setLineItems(
              invoice.line_items.map((item) => ({
                id: item.id,
                description: item.description,
                quantity: Number(item.quantity),
                unit_price: Number(item.unit_price),
              }))
            );
          }
        }
      }
    } catch (err) {
      console.error('Failed to load data:', err);
      showToast('Failed to load data', 'error');
    } finally {
      setLoading(false);
    }
  }

  const selectedLead = useMemo(() => {
    return leads.find((l) => l.id === formData.lead_id);
  }, [leads, formData.lead_id]);

  const calculations = useMemo(() => {
    const subtotal = lineItems.reduce((sum, item) => {
      return sum + item.quantity * item.unit_price;
    }, 0);

    const taxAmount = subtotal * (formData.tax_rate / 100);
    const total = subtotal + taxAmount - formData.discount;

    return { subtotal, taxAmount, total: Math.max(0, total) };
  }, [lineItems, formData.tax_rate, formData.discount]);

  function addLineItem() {
    setLineItems([
      ...lineItems,
      { id: crypto.randomUUID(), description: '', quantity: 1, unit_price: 0 },
    ]);
  }

  function removeLineItem(id: string) {
    if (lineItems.length > 1) {
      setLineItems(lineItems.filter((item) => item.id !== id));
    }
  }

  function updateLineItem(id: string, field: keyof LineItemForm, value: string | number) {
    setLineItems(
      lineItems.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  }

  async function handleLeadChange(leadId: string) {
    setFormData({ ...formData, lead_id: leadId });

    if (!leadId || isEditing) return;

    const selectedLead = leads.find((l) => l.id === leadId);
    if (!selectedLead) return;

    if (selectedLead.status === 'Won' && selectedLead.deal_amount && Number(selectedLead.deal_amount) > 0) {
      const newLineItem = {
        id: crypto.randomUUID(),
        description: 'Service completed',
        quantity: 1,
        unit_price: Number(selectedLead.deal_amount),
      };
      setLineItems([newLineItem]);
      showToast(`Invoice amount auto-populated: $${Number(selectedLead.deal_amount).toFixed(2)}`, 'success');
    }
  }

  async function handleSubmit(sendInvoice: boolean = false) {
    if (!formData.lead_id) {
      showToast('Please select a customer', 'error');
      return;
    }

    if (lineItems.every((item) => !item.description)) {
      showToast('Please add at least one line item with a description', 'error');
      return;
    }

    setSaving(true);

    try {
      const invoiceData = {
        lead_id: formData.lead_id,
        technician_id: technicianId,
        status: sendInvoice ? 'sent' : formData.status,
        issue_date: formData.issue_date,
        due_date: formData.due_date,
        subtotal: calculations.subtotal,
        tax_rate: formData.tax_rate,
        tax_amount: calculations.taxAmount,
        discount: formData.discount,
        total: calculations.total,
        notes: formData.notes || undefined,
        payment_terms: formData.payment_terms || undefined,
        line_items: lineItems
          .filter((item) => item.description)
          .map((item) => ({
            description: item.description,
            quantity: item.quantity,
            unit_price: item.unit_price,
            total: item.quantity * item.unit_price,
          })),
      };

      if (isEditing && id) {
        await updateInvoice(id as string, invoiceData);
        showToast(sendInvoice ? 'Invoice sent' : 'Invoice updated');
      } else {
        await createInvoice(invoiceData);
        showToast(sendInvoice ? 'Invoice created and sent' : 'Invoice created');
      }

      router.push(`/technician/invoices?tech=${technicianId}`);
    } catch (err) {
      console.error('Failed to save invoice:', err);
      showToast('Failed to save invoice', 'error');
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-4">
        <button
          onClick={() => router.push(`/technician/invoices?tech=${technicianId}`)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {isEditing ? 'Edit Invoice' : 'Create Invoice'}
          </h1>
          <p className="text-gray-500 mt-1">
            {isEditing ? 'Update invoice details' : 'Create a new invoice for a customer'}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Customer Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Select Customer *
              </label>
              <select
                value={formData.lead_id}
                onChange={(e) => handleLeadChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Choose a customer...</option>
                {leads.map((lead) => (
                  <option key={lead.id} value={lead.id}>
                    {lead.first_name} {lead.last_name}
                    {lead.company ? ` - ${lead.company}` : ''}
                    {lead.status === 'Won' && Number(lead.deal_amount) > 0
                      ? ` (Closed - $${Number(lead.deal_amount).toFixed(2)})`
                      : ''}
                  </option>
                ))}
              </select>
            </div>

            {selectedLead && (
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <p className="font-medium text-gray-900">
                    {selectedLead.first_name} {selectedLead.last_name}
                  </p>
                  {selectedLead.status === 'Won' && (
                    <span className="px-2 py-0.5 text-xs font-medium bg-green-100 text-green-700 rounded">
                      Closed Job
                    </span>
                  )}
                </div>
                {selectedLead.company && (
                  <p className="text-sm text-gray-600">{selectedLead.company}</p>
                )}
                {selectedLead.email && (
                  <p className="text-sm text-gray-600">{selectedLead.email}</p>
                )}
                {selectedLead.phone && (
                  <p className="text-sm text-gray-600">{selectedLead.phone}</p>
                )}
                {selectedLead.address && (
                  <p className="text-sm text-gray-600 mt-1">{selectedLead.address}</p>
                )}
                {selectedLead.status === 'Won' && Number(selectedLead.deal_amount) > 0 && (
                  <p className="text-sm font-medium text-green-700 mt-2">
                    Deal Amount: ${Number(selectedLead.deal_amount).toFixed(2)}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Invoice Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Issue Date
              </label>
              <input
                type="date"
                value={formData.issue_date}
                onChange={(e) => setFormData({ ...formData, issue_date: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Due Date
              </label>
              <input
                type="date"
                value={formData.due_date}
                onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Payment Terms
              </label>
              <input
                type="text"
                value={formData.payment_terms}
                onChange={(e) => setFormData({ ...formData, payment_terms: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Net 30"
              />
            </div>
          </div>
        </div>

        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Line Items</h2>
            <Button
              onClick={addLineItem}
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Item
            </Button>
          </div>

          <div className="space-y-3">
            <div className="hidden sm:grid sm:grid-cols-12 gap-3 px-2 text-xs font-medium text-gray-500 uppercase">
              <div className="col-span-5">Description</div>
              <div className="col-span-2 text-center">Qty</div>
              <div className="col-span-2 text-center">Unit Price</div>
              <div className="col-span-2 text-right">Total</div>
              <div className="col-span-1"></div>
            </div>

            {lineItems.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 sm:grid-cols-12 gap-3 p-3 bg-gray-50 rounded-lg items-center"
              >
                <div className="sm:col-span-5">
                  <label className="sm:hidden text-xs font-medium text-gray-500 mb-1 block">
                    Description
                  </label>
                  <input
                    type="text"
                    value={item.description}
                    onChange={(e) => updateLineItem(item.id, 'description', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                      focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Service or product description"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="sm:hidden text-xs font-medium text-gray-500 mb-1 block">
                    Quantity
                  </label>
                  <input
                    type="number"
                    min="1"
                    step="1"
                    value={item.quantity}
                    onChange={(e) =>
                      updateLineItem(item.id, 'quantity', parseFloat(e.target.value) || 1)
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-center
                      focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="sm:hidden text-xs font-medium text-gray-500 mb-1 block">
                    Unit Price
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={item.unit_price}
                      onChange={(e) =>
                        updateLineItem(item.id, 'unit_price', parseFloat(e.target.value) || 0)
                      }
                      className="w-full pl-7 pr-3 py-2 border border-gray-300 rounded-lg text-sm text-center
                        focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div className="sm:col-span-2 text-right">
                  <label className="sm:hidden text-xs font-medium text-gray-500 mb-1 block">
                    Total
                  </label>
                  <span className="font-semibold text-gray-900">
                    ${(item.quantity * item.unit_price).toFixed(2)}
                  </span>
                </div>
                <div className="sm:col-span-1 flex justify-end">
                  <button
                    onClick={() => removeLineItem(item.id)}
                    disabled={lineItems.length === 1}
                    className="p-2 text-gray-400 hover:text-red-500 disabled:opacity-30
                      disabled:cursor-not-allowed transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 border-b border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Notes
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                  focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                placeholder="Additional notes or instructions..."
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between py-2">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium text-gray-900">
                  ${calculations.subtotal.toFixed(2)}
                </span>
              </div>

              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-2">
                  <span className="text-gray-600">Tax Rate</span>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    step="0.1"
                    value={formData.tax_rate}
                    onChange={(e) =>
                      setFormData({ ...formData, tax_rate: parseFloat(e.target.value) || 0 })
                    }
                    className="w-16 px-2 py-1 border border-gray-300 rounded text-sm text-center
                      focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <span className="text-gray-500">%</span>
                </div>
                <span className="font-medium text-gray-900">
                  ${calculations.taxAmount.toFixed(2)}
                </span>
              </div>

              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-2">
                  <span className="text-gray-600">Discount</span>
                  <div className="relative">
                    <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
                      $
                    </span>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={formData.discount}
                      onChange={(e) =>
                        setFormData({ ...formData, discount: parseFloat(e.target.value) || 0 })
                      }
                      className="w-20 pl-5 pr-2 py-1 border border-gray-300 rounded text-sm text-center
                        focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <span className="font-medium text-red-600">
                  -${formData.discount.toFixed(2)}
                </span>
              </div>

              <div className="flex items-center justify-between py-3 border-t border-gray-200">
                <span className="text-lg font-semibold text-gray-900">Total</span>
                <span className="text-2xl font-bold text-gray-900">
                  ${calculations.total.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 flex flex-col sm:flex-row items-center justify-end gap-3">
          <Button
            variant="outline"
            onClick={() => router.push(`/technician/invoices?tech=${technicianId}`)}
          >
            Cancel
          </Button>
          <Button
            onClick={() => handleSubmit(false)}
            disabled={saving}
            variant="outline"
            className="flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saving...' : 'Save as Draft'}
          </Button>
          <Button
            onClick={() => handleSubmit(true)}
            disabled={saving}
            className="flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            {saving ? 'Saving...' : isEditing ? 'Update & Send' : 'Create & Send'}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function NewInvoicePage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" /></div>}>
      <InvoiceFormContent />
    </Suspense>
  );
}

```

---

## `src/app/(dashboard)/technician/invoices/page.tsx`

```typescript
"use client";

import { useEffect, useState, useMemo, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Plus, Search, FileText, DollarSign, Clock, CheckCircle, Settings, Filter, Eye } from 'lucide-react';
import { getInvoicesByTechnician, getTechnicians, getBusinessProfile } from '@/lib/api';
import type { Invoice, Technician, InvoiceStatus, BusinessProfile } from '@/types';
import { INVOICE_STATUS_COLORS } from '@/types';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/providers/ToastProvider';
import { format } from 'date-fns';
import { BusinessSettingsModal } from '@/components/BusinessSettingsModal';
import { InvoicePreviewModal } from '@/components/InvoicePreviewModal';

function InvoiceStatusBadge({ status }: { status: InvoiceStatus }) {
  const colorClass = INVOICE_STATUS_COLORS[status] || 'bg-gray-100 text-gray-700';
  const label = status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClass}`}>
      {label}
    </span>
  );
}

function TechnicianInvoicesContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const techId = searchParams?.get('tech');
  const { showToast } = useToast();

  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const [selectedTechnicianId, setSelectedTechnicianId] = useState<string>(techId || '');
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingInvoices, setLoadingInvoices] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<InvoiceStatus | 'all'>('all');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [previewInvoice, setPreviewInvoice] = useState<Invoice | null>(null);
  const [businessProfile, setBusinessProfile] = useState<BusinessProfile | null>(null);

  useEffect(() => {
    loadTechnicians();
    loadBusinessProfile();
  }, []);

  useEffect(() => {
    if (selectedTechnicianId) {
      loadInvoices();
    } else {
      setInvoices([]);
    }
  }, [selectedTechnicianId]);

  async function loadTechnicians() {
    try {
      const data = await getTechnicians();
      setTechnicians(data);
      if (techId && data.some(t => t.id === techId)) {
        setSelectedTechnicianId(techId);
      }
    } catch (err) {
      console.error('Failed to load technicians:', err);
      showToast('Failed to load technicians', 'error');
    } finally {
      setLoading(false);
    }
  }

  async function loadInvoices() {
    setLoadingInvoices(true);
    try {
      const data = await getInvoicesByTechnician(selectedTechnicianId);
      setInvoices(data);
    } catch (err) {
      console.error('Failed to load invoices:', err);
      showToast('Failed to load invoices', 'error');
    } finally {
      setLoadingInvoices(false);
    }
  }

  async function loadBusinessProfile() {
    try {
      const profile = await getBusinessProfile();
      setBusinessProfile(profile);
    } catch (err) {
      console.error('Failed to load business profile:', err);
    }
  }

  function handlePreview(invoice: Invoice, e: React.MouseEvent) {
    e.stopPropagation();
    setPreviewInvoice(invoice);
    setIsPreviewOpen(true);
  }

  const filteredInvoices = useMemo(() => {
    return invoices.filter(invoice => {
      const matchesSearch = searchTerm === '' ||
        invoice.invoice_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (invoice.lead && `${invoice.lead.first_name} ${invoice.lead.last_name}`.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesStatus = statusFilter === 'all' || invoice.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [invoices, searchTerm, statusFilter]);

  const stats = useMemo(() => {
    const total = invoices.length;
    const paid = invoices.filter(i => i.status === 'paid').reduce((sum, i) => sum + Number(i.total), 0);
    const pending = invoices.filter(i => i.status === 'sent' || i.status === 'draft').reduce((sum, i) => sum + Number(i.total), 0);
    const overdue = invoices.filter(i => i.status === 'overdue').reduce((sum, i) => sum + Number(i.total), 0);

    return { total, paid, pending, overdue };
  }, [invoices]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Invoices</h1>
          <p className="text-gray-500 mt-1">Manage invoices for your jobs</p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            onClick={() => setIsSettingsOpen(true)}
            variant="outline"
            className="flex items-center gap-2"
          >
            <Settings className="w-4 h-4" />
            <span className="hidden sm:inline">Settings</span>
          </Button>
          {selectedTechnicianId && (
            <Button
              onClick={() => router.push(`/technician/invoices/new?tech=${selectedTechnicianId}`)}
              className="flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>New Invoice</span>
            </Button>
          )}
        </div>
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

      {selectedTechnicianId && (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Total Invoices</p>
                  <p className="text-xl font-bold text-gray-900">{stats.total}</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Paid</p>
                  <p className="text-xl font-bold text-emerald-600">${stats.paid.toFixed(2)}</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Pending</p>
                  <p className="text-xl font-bold text-amber-600">${stats.pending.toFixed(2)}</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Overdue</p>
                  <p className="text-xl font-bold text-red-600">${stats.overdue.toFixed(2)}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
            <div className="p-4 border-b border-gray-100">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search invoices..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm
                      focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-gray-400" />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as InvoiceStatus | 'all')}
                    className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white
                      focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Statuses</option>
                    <option value="draft">Draft</option>
                    <option value="sent">Sent</option>
                    <option value="paid">Paid</option>
                    <option value="overdue">Overdue</option>
                  </select>
                </div>
              </div>
            </div>

            {loadingInvoices ? (
              <div className="flex items-center justify-center h-64">
                <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
              </div>
            ) : filteredInvoices.length === 0 ? (
              <div className="p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No Invoices Found</h3>
                <p className="text-gray-500 mb-4">
                  {invoices.length === 0
                    ? 'Create your first invoice to get started'
                    : 'No invoices match your search criteria'}
                </p>
                {invoices.length === 0 && (
                  <Button
                    onClick={() => router.push(`/technician/invoices/new?tech=${selectedTechnicianId}`)}
                    className="inline-flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Create Invoice
                  </Button>
                )}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Invoice
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Customer
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Due Date
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Amount
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredInvoices.map((invoice) => (
                      <tr
                        key={invoice.id}
                        onClick={() => router.push(`/technician/invoices/${invoice.id}?tech=${selectedTechnicianId}`)}
                        className="hover:bg-gray-50 cursor-pointer transition-colors"
                      >
                        <td className="px-4 py-4">
                          <span className="font-medium text-gray-900">{invoice.invoice_number}</span>
                        </td>
                        <td className="px-4 py-4">
                          {invoice.lead ? (
                            <div>
                              <p className="font-medium text-gray-900">
                                {invoice.lead.first_name} {invoice.lead.last_name}
                              </p>
                              {invoice.lead.company && (
                                <p className="text-sm text-gray-500">{invoice.lead.company}</p>
                              )}
                            </div>
                          ) : (
                            <span className="text-gray-400">-</span>
                          )}
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-600">
                          {format(new Date(invoice.issue_date), 'MMM d, yyyy')}
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-600">
                          {format(new Date(invoice.due_date), 'MMM d, yyyy')}
                        </td>
                        <td className="px-4 py-4">
                          <span className="font-semibold text-gray-900">
                            ${Number(invoice.total).toFixed(2)}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <InvoiceStatusBadge status={invoice.status} />
                        </td>
                        <td className="px-4 py-4 text-right">
                          <button
                            onClick={(e) => handlePreview(invoice, e)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 text-sm text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Preview Invoice"
                          >
                            <Eye className="w-4 h-4" />
                            Preview
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}

      {!selectedTechnicianId && (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Technician Selected</h3>
          <p className="text-gray-500">Please select a technician to view their invoices</p>
        </div>
      )}

      <BusinessSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />

      {previewInvoice && (
        <InvoicePreviewModal
          isOpen={isPreviewOpen}
          onClose={() => {
            setIsPreviewOpen(false);
            setPreviewInvoice(null);
          }}
          invoiceNumber={previewInvoice.invoice_number}
          lead={previewInvoice.lead || null}
          issueDate={previewInvoice.issue_date}
          dueDate={previewInvoice.due_date}
          lineItems={(previewInvoice.line_items || []).map(item => ({
            description: item.description,
            quantity: Number(item.quantity),
            unit_price: Number(item.unit_price)
          }))}
          subtotal={Number(previewInvoice.subtotal)}
          taxRate={Number(previewInvoice.tax_rate)}
          taxAmount={Number(previewInvoice.tax_amount)}
          discount={Number(previewInvoice.discount)}
          total={Number(previewInvoice.total)}
          notes={previewInvoice.notes || ''}
          payment_terms={previewInvoice.payment_terms || ''}
          businessProfile={businessProfile}
          status={previewInvoice.status}
        />
      )}
    </div>
  );
}

export default function TechnicianInvoicesPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" /></div>}>
      <TechnicianInvoicesContent />
    </Suspense>
  );
}

```

---

## `src/app/(dashboard)/technician/jobs/page.tsx`

```typescript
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

```

---

## `src/app/(dashboard)/technician/quotes/[id]/edit/page.tsx`

```typescript
"use client";

import { useEffect, useState, useMemo, Suspense } from 'react';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import { ArrowLeft, Plus, Trash2, Save, Send } from 'lucide-react';
import {
  getQuote,
  createQuote,
  updateQuote,
  getLeadsByTechnician,
  getBusinessProfile,
  getTechnicians,
} from '@/lib/api';
import type { Lead, BusinessProfile, Technician } from '@/types';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/providers/ToastProvider';
import { format, addDays } from 'date-fns';

interface LineItemForm {
  id: string;
  description: string;
  quantity: number;
  unit_price: number;
}

function QuoteEditContent() {
  const router = useRouter();
  const { id } = useParams();
  const searchParams = useSearchParams();
  const technicianId = searchParams?.get('tech') || '';
  const { showToast } = useToast();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const [businessProfile, setBusinessProfile] = useState<BusinessProfile | null>(null);

  const [formData, setFormData] = useState({
    lead_id: '',
    issue_date: format(new Date(), 'yyyy-MM-dd'),
    valid_until: format(addDays(new Date(), 30), 'yyyy-MM-dd'),
    tax_rate: 0,
    discount: 0,
    notes: '',
    terms: 'This quote is valid for 30 days from the issue date.',
    status: 'draft' as const,
  });

  const [lineItems, setLineItems] = useState<LineItemForm[]>([
    { id: crypto.randomUUID(), description: '', quantity: 1, unit_price: 0 },
  ]);

  useEffect(() => {
    loadInitialData();
  }, []);

  async function loadInitialData() {
    try {
      const [leadsData, techniciansData, profile] = await Promise.all([
        technicianId ? getLeadsByTechnician(technicianId) : Promise.resolve([]),
        getTechnicians(),
        getBusinessProfile(),
      ]);

      setLeads(leadsData);
      setTechnicians(techniciansData);
      setBusinessProfile(profile);

      if (id) {
        const quote = await getQuote(id as string);
        if (quote) {
          setFormData({
            lead_id: quote.lead_id || '',
            issue_date: quote.issue_date,
            valid_until: quote.valid_until,
            tax_rate: Number(quote.tax_rate),
            discount: Number(quote.discount),
            notes: quote.notes || '',
            terms: quote.terms || '',
            status: quote.status,
          });

          if (quote.line_items && quote.line_items.length > 0) {
            setLineItems(
              quote.line_items.map((item) => ({
                id: item.id,
                description: item.description,
                quantity: Number(item.quantity),
                unit_price: Number(item.unit_price),
              }))
            );
          }
        }
      }
    } catch (err) {
      console.error('Failed to load data:', err);
      showToast('Failed to load data', 'error');
    } finally {
      setLoading(false);
    }
  }

  const selectedLead = useMemo(() => {
    return leads.find((l) => l.id === formData.lead_id);
  }, [leads, formData.lead_id]);

  const calculations = useMemo(() => {
    const subtotal = lineItems.reduce((sum, item) => {
      return sum + item.quantity * item.unit_price;
    }, 0);

    const taxAmount = subtotal * (formData.tax_rate / 100);
    const total = subtotal + taxAmount - formData.discount;

    return { subtotal, taxAmount, total: Math.max(0, total) };
  }, [lineItems, formData.tax_rate, formData.discount]);

  function addLineItem() {
    setLineItems([
      ...lineItems,
      { id: crypto.randomUUID(), description: '', quantity: 1, unit_price: 0 },
    ]);
  }

  function removeLineItem(id: string) {
    if (lineItems.length > 1) {
      setLineItems(lineItems.filter((item) => item.id !== id));
    }
  }

  function updateLineItem(id: string, field: keyof LineItemForm, value: string | number) {
    setLineItems(
      lineItems.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  }

  async function handleSubmit(sendQuote: boolean = false) {
    if (!formData.lead_id) {
      showToast('Please select a customer', 'error');
      return;
    }

    if (lineItems.every((item) => !item.description)) {
      showToast('Please add at least one line item with a description', 'error');
      return;
    }

    setSaving(true);

    try {
      const quoteData = {
        lead_id: formData.lead_id,
        technician_id: technicianId,
        status: sendQuote ? 'sent' : formData.status,
        issue_date: formData.issue_date,
        valid_until: formData.valid_until,
        subtotal: calculations.subtotal,
        tax_rate: formData.tax_rate,
        tax_amount: calculations.taxAmount,
        discount: formData.discount,
        total: calculations.total,
        notes: formData.notes || undefined,
        terms: formData.terms || undefined,
        line_items: lineItems
          .filter((item) => item.description)
          .map((item) => ({
            description: item.description,
            quantity: item.quantity,
            unit_price: item.unit_price,
            total: item.quantity * item.unit_price,
          })),
      };

      await updateQuote(id as string, quoteData);
      showToast(sendQuote ? 'Quote sent' : 'Quote updated');

      router.push(`/technician/quotes?tech=${technicianId}`);
    } catch (err) {
      console.error('Failed to save quote:', err);
      showToast('Failed to save quote', 'error');
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-4">
        <button
          onClick={() => router.push(`/technician/quotes?tech=${technicianId}`)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Edit Quote</h1>
          <p className="text-gray-500 mt-1">Update quote details</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Customer Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Select Customer *
              </label>
              <select
                value={formData.lead_id}
                onChange={(e) => setFormData({ ...formData, lead_id: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Choose a customer...</option>
                {leads.map((lead) => (
                  <option key={lead.id} value={lead.id}>
                    {lead.first_name} {lead.last_name}
                    {lead.company ? ` - ${lead.company}` : ''}
                  </option>
                ))}
              </select>
            </div>

            {selectedLead && (
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="font-medium text-gray-900">
                  {selectedLead.first_name} {selectedLead.last_name}
                </p>
                {selectedLead.company && (
                  <p className="text-sm text-gray-600">{selectedLead.company}</p>
                )}
                {selectedLead.email && (
                  <p className="text-sm text-gray-600">{selectedLead.email}</p>
                )}
                {selectedLead.phone && (
                  <p className="text-sm text-gray-600">{selectedLead.phone}</p>
                )}
                {selectedLead.address && (
                  <p className="text-sm text-gray-600 mt-1">{selectedLead.address}</p>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quote Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Issue Date
              </label>
              <input
                type="date"
                value={formData.issue_date}
                onChange={(e) => setFormData({ ...formData, issue_date: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Valid Until
              </label>
              <input
                type="date"
                value={formData.valid_until}
                onChange={(e) => setFormData({ ...formData, valid_until: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Terms
              </label>
              <input
                type="text"
                value={formData.terms}
                onChange={(e) => setFormData({ ...formData, terms: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Quote validity terms"
              />
            </div>
          </div>
        </div>

        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Line Items</h2>
            <Button
              onClick={addLineItem}
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Item
            </Button>
          </div>

          <div className="space-y-3">
            <div className="hidden sm:grid sm:grid-cols-12 gap-3 px-2 text-xs font-medium text-gray-500 uppercase">
              <div className="col-span-5">Description</div>
              <div className="col-span-2 text-center">Qty</div>
              <div className="col-span-2 text-center">Unit Price</div>
              <div className="col-span-2 text-right">Total</div>
              <div className="col-span-1"></div>
            </div>

            {lineItems.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 sm:grid-cols-12 gap-3 p-3 bg-gray-50 rounded-lg items-center"
              >
                <div className="sm:col-span-5">
                  <label className="sm:hidden text-xs font-medium text-gray-500 mb-1 block">
                    Description
                  </label>
                  <input
                    type="text"
                    value={item.description}
                    onChange={(e) => updateLineItem(item.id, 'description', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                      focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Service or product description"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="sm:hidden text-xs font-medium text-gray-500 mb-1 block">
                    Quantity
                  </label>
                  <input
                    type="number"
                    min="1"
                    step="1"
                    value={item.quantity}
                    onChange={(e) =>
                      updateLineItem(item.id, 'quantity', parseFloat(e.target.value) || 1)
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-center
                      focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="sm:hidden text-xs font-medium text-gray-500 mb-1 block">
                    Unit Price
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={item.unit_price}
                      onChange={(e) =>
                        updateLineItem(item.id, 'unit_price', parseFloat(e.target.value) || 0)
                      }
                      className="w-full pl-7 pr-3 py-2 border border-gray-300 rounded-lg text-sm text-center
                        focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div className="sm:col-span-2 text-right">
                  <label className="sm:hidden text-xs font-medium text-gray-500 mb-1 block">
                    Total
                  </label>
                  <span className="font-semibold text-gray-900">
                    ${(item.quantity * item.unit_price).toFixed(2)}
                  </span>
                </div>
                <div className="sm:col-span-1 flex justify-end">
                  <button
                    onClick={() => removeLineItem(item.id)}
                    disabled={lineItems.length === 1}
                    className="p-2 text-gray-400 hover:text-red-500 disabled:opacity-30
                      disabled:cursor-not-allowed transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 border-b border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Notes
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                  focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                placeholder="Additional notes or instructions..."
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between py-2">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium text-gray-900">
                  ${calculations.subtotal.toFixed(2)}
                </span>
              </div>

              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-2">
                  <span className="text-gray-600">Tax Rate</span>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    step="0.1"
                    value={formData.tax_rate}
                    onChange={(e) =>
                      setFormData({ ...formData, tax_rate: parseFloat(e.target.value) || 0 })
                    }
                    className="w-16 px-2 py-1 border border-gray-300 rounded text-sm text-center
                      focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <span className="text-gray-500">%</span>
                </div>
                <span className="font-medium text-gray-900">
                  ${calculations.taxAmount.toFixed(2)}
                </span>
              </div>

              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-2">
                  <span className="text-gray-600">Discount</span>
                  <div className="relative">
                    <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
                      $
                    </span>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={formData.discount}
                      onChange={(e) =>
                        setFormData({ ...formData, discount: parseFloat(e.target.value) || 0 })
                      }
                      className="w-20 pl-5 pr-2 py-1 border border-gray-300 rounded text-sm text-center
                        focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <span className="font-medium text-red-600">
                  -${formData.discount.toFixed(2)}
                </span>
              </div>

              <div className="flex items-center justify-between py-3 border-t border-gray-200">
                <span className="text-lg font-semibold text-gray-900">Total</span>
                <span className="text-2xl font-bold text-gray-900">
                  ${calculations.total.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 flex flex-col sm:flex-row items-center justify-end gap-3">
          <Button
            variant="outline"
            onClick={() => router.push(`/technician/quotes?tech=${technicianId}`)}
          >
            Cancel
          </Button>
          <Button
            onClick={() => handleSubmit(false)}
            disabled={saving}
            variant="outline"
            className="flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
          <Button
            onClick={() => handleSubmit(true)}
            disabled={saving}
            className="flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            {saving ? 'Saving...' : 'Update & Send'}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function EditQuotePage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" /></div>}>
      <QuoteEditContent />
    </Suspense>
  );
}

```

---

## `src/app/(dashboard)/technician/quotes/[id]/page.tsx`

```typescript
"use client";

import { useEffect, useState, useRef, Suspense } from 'react';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import {
  ArrowLeft,
  Edit,
  Trash2,
  Download,
  CheckCircle,
  Send,
  Printer,
  XCircle,
  FileText,
  Loader2,
} from 'lucide-react';
import {
  getQuote,
  deleteQuote,
  updateQuote,
  convertQuoteToInvoice,
  getBusinessProfile,
} from '@/lib/api';
import type { Quote, BusinessProfile, QuoteStatus } from '@/types';
import { QUOTE_STATUS_COLORS } from '@/types';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/Modal';
import { useToast } from '@/components/providers/ToastProvider';
import { format } from 'date-fns';
import { generateInvoicePDF } from '@/lib/pdfGenerator';

function QuoteStatusBadge({ status }: { status: QuoteStatus }) {
  const colorClass = QUOTE_STATUS_COLORS[status] || 'bg-gray-100 text-gray-700';
  const label = status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${colorClass}`}>
      {label}
    </span>
  );
}

function QuoteDetailContent() {
  const router = useRouter();
  const { id } = useParams();
  const searchParams = useSearchParams();
  const technicianId = searchParams?.get('tech') || '';
  const { showToast } = useToast();
  const printRef = useRef<HTMLDivElement>(null);

  const [quote, setQuote] = useState<Quote | null>(null);
  const [businessProfile, setBusinessProfile] = useState<BusinessProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isConvertModalOpen, setIsConvertModalOpen] = useState(false);
  const [isDeclineModalOpen, setIsDeclineModalOpen] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, [id]);

  async function loadData() {
    if (!id) return;

    try {
      const [quoteData, profile] = await Promise.all([
        getQuote(id as string),
        getBusinessProfile(),
      ]);

      setQuote(quoteData);
      setBusinessProfile(profile);
    } catch (err) {
      console.error('Failed to load quote:', err);
      showToast('Failed to load quote', 'error');
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete() {
    if (!id) return;

    setActionLoading(true);
    try {
      await deleteQuote(id as string);
      showToast('Quote deleted');
      router.push(`/technician/quotes?tech=${technicianId}`);
    } catch (err) {
      console.error('Failed to delete quote:', err);
      showToast('Failed to delete quote', 'error');
    } finally {
      setActionLoading(false);
      setIsDeleteModalOpen(false);
    }
  }

  async function handleMarkAsSent() {
    if (!id) return;

    setActionLoading(true);
    try {
      const updated = await updateQuote(id as string, { status: 'sent' });
      setQuote(updated);
      showToast('Quote marked as sent');
    } catch (err) {
      console.error('Failed to update quote:', err);
      showToast('Failed to update quote', 'error');
    } finally {
      setActionLoading(false);
    }
  }

  async function handleAccept() {
    if (!id) return;

    setActionLoading(true);
    try {
      const updated = await updateQuote(id as string, { status: 'accepted' });
      setQuote(updated);
      showToast('Quote marked as accepted');
    } catch (err) {
      console.error('Failed to accept quote:', err);
      showToast('Failed to accept quote', 'error');
    } finally {
      setActionLoading(false);
    }
  }

  async function handleDecline() {
    if (!id) return;

    setActionLoading(true);
    try {
      const updated = await updateQuote(id as string, { status: 'declined' });
      setQuote(updated);
      showToast('Quote marked as declined');
      setIsDeclineModalOpen(false);
    } catch (err) {
      console.error('Failed to decline quote:', err);
      showToast('Failed to decline quote', 'error');
    } finally {
      setActionLoading(false);
    }
  }

  async function handleConvertToInvoice() {
    if (!id) return;

    setActionLoading(true);
    try {
      const invoice = await convertQuoteToInvoice(id as string);
      showToast('Quote converted to invoice');
      setIsConvertModalOpen(false);
      router.push(`/technician/invoices/${invoice.id}?tech=${technicianId}`);
    } catch (err) {
      console.error('Failed to convert quote:', err);
      showToast('Failed to convert quote to invoice', 'error');
    } finally {
      setActionLoading(false);
    }
  }

  function handlePrint() {
    const printContent = printRef.current;
    if (!printContent) return;

    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      showToast('Please allow popups to print', 'error');
      return;
    }

    const logoUrl = businessProfile?.logo_url
      ? businessProfile.logo_url.startsWith('/')
        ? window.location.origin + businessProfile.logo_url
        : businessProfile.logo_url
      : '';

    let htmlContent = printContent.innerHTML;
    if (logoUrl && businessProfile?.logo_url) {
      htmlContent = htmlContent.replace(
        new RegExp(`src="${businessProfile.logo_url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`, 'g'),
        `src="${logoUrl}"`
      );
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Quote ${quote?.quote_number}</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { font-family: system-ui, -apple-system, sans-serif; padding: 40px; color: #1f2937; }
            img { max-height: 64px; width: auto; object-fit: contain; margin-bottom: 16px; }
            .invoice-header { display: flex; justify-content: space-between; margin-bottom: 40px; }
            .business-info h1 { font-size: 24px; color: #1f2937; margin-bottom: 8px; }
            .business-info p { font-size: 14px; color: #6b7280; line-height: 1.5; }
            .invoice-meta { text-align: right; }
            .invoice-meta h2 { font-size: 32px; color: #059669; margin-bottom: 8px; }
            .invoice-meta p { font-size: 14px; color: #6b7280; }
            .addresses { display: flex; gap: 60px; margin-bottom: 40px; }
            .address-block h3 { font-size: 12px; text-transform: uppercase; color: #9ca3af; margin-bottom: 8px; }
            .address-block p { font-size: 14px; color: #1f2937; line-height: 1.6; }
            table { width: 100%; border-collapse: collapse; margin-bottom: 30px; }
            th { text-align: left; padding: 12px; background: #f3f4f6; font-size: 12px; text-transform: uppercase; color: #6b7280; }
            td { padding: 12px; border-bottom: 1px solid #e5e7eb; font-size: 14px; }
            .text-right { text-align: right; }
            .totals { max-width: 300px; margin-left: auto; }
            .totals-row { display: flex; justify-content: space-between; padding: 8px 0; font-size: 14px; }
            .totals-row.total { border-top: 2px solid #1f2937; font-size: 18px; font-weight: bold; padding-top: 12px; margin-top: 8px; }
            .notes { margin-top: 40px; padding-top: 20px; border-top: 1px solid #e5e7eb; }
            .notes h3 { font-size: 14px; font-weight: 600; margin-bottom: 8px; }
            .notes p { font-size: 14px; color: #6b7280; }
            .status-badge { display: inline-block; padding: 4px 12px; border-radius: 9999px; font-size: 12px; font-weight: 500; }
            .status-accepted { background: #d1fae5; color: #047857; }
            .status-sent { background: #dbeafe; color: #1d4ed8; }
            .status-draft { background: #f3f4f6; color: #4b5563; }
            .status-declined { background: #fee2e2; color: #dc2626; }
            .status-expired { background: #fef3c7; color: #d97706; }
            @media print {
              body { padding: 20px; }
              @page { margin: 0.5in; }
            }
          </style>
        </head>
        <body>
          ${htmlContent}
        </body>
      </html>
    `);

    printWindow.document.close();
    printWindow.focus();

    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 250);
  }

  async function handleDownloadPDF() {
    if (!quote || !printRef.current) return;

    setPdfLoading(true);
    try {
      await generateInvoicePDF(
        quote as any,
        businessProfile,
        `${quote.quote_number}.pdf`
      );
      showToast('PDF downloaded successfully');
    } catch (err) {
      console.error('Failed to generate PDF:', err);
      showToast('Failed to generate PDF', 'error');
    } finally {
      setPdfLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!quote) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Quote not found</p>
        <Button
          onClick={() => router.push(`/technician/quotes?tech=${technicianId}`)}
          className="mt-4"
        >
          Back to Quotes
        </Button>
      </div>
    );
  }

  const canEdit = quote.status === 'draft' || quote.status === 'sent';
  const canAccept = quote.status === 'sent';
  const canConvert = quote.status === 'accepted';

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push(`/technician/quotes?tech=${technicianId}`)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-gray-900">{quote.quote_number}</h1>
              <QuoteStatusBadge status={quote.status} />
            </div>
            <p className="text-gray-500 mt-1">
              Created {format(new Date(quote.created_at), 'MMM d, yyyy')}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            onClick={handlePrint}
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
          >
            <Printer className="w-4 h-4" />
            <span className="hidden sm:inline">Print</span>
          </Button>
          <Button
            onClick={handleDownloadPDF}
            disabled={pdfLoading}
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
          >
            {pdfLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="hidden sm:inline">Generating...</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">PDF</span>
              </>
            )}
          </Button>

          {quote.status === 'draft' && (
            <Button
              onClick={handleMarkAsSent}
              disabled={actionLoading}
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Mark Sent</span>
            </Button>
          )}

          {canAccept && (
            <>
              <Button
                onClick={handleAccept}
                disabled={actionLoading}
                size="sm"
                className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700"
              >
                <CheckCircle className="w-4 h-4" />
                <span className="hidden sm:inline">Accept</span>
              </Button>
              <Button
                onClick={() => setIsDeclineModalOpen(true)}
                disabled={actionLoading}
                variant="outline"
                size="sm"
                className="flex items-center gap-2 text-red-600 hover:bg-red-50"
              >
                <XCircle className="w-4 h-4" />
                <span className="hidden sm:inline">Decline</span>
              </Button>
            </>
          )}

          {canConvert && (
            <Button
              onClick={() => setIsConvertModalOpen(true)}
              disabled={actionLoading}
              size="sm"
              className="flex items-center gap-2"
            >
              <FileText className="w-4 h-4" />
              <span className="hidden sm:inline">Convert to Invoice</span>
            </Button>
          )}

          {canEdit && (
            <Button
              onClick={() => router.push(`/technician/quotes/${id}/edit?tech=${technicianId}`)}
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <Edit className="w-4 h-4" />
              <span className="hidden sm:inline">Edit</span>
            </Button>
          )}

          <Button
            onClick={() => setIsDeleteModalOpen(true)}
            variant="outline"
            size="sm"
            className="flex items-center gap-2 text-red-600 hover:bg-red-50"
          >
            <Trash2 className="w-4 h-4" />
            <span className="hidden sm:inline">Delete</span>
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div ref={printRef} className="p-8">
          <div className="flex flex-col sm:flex-row sm:justify-between gap-6 mb-10">
            <div>
              {businessProfile?.logo_url && (
                <img
                  src={businessProfile.logo_url}
                  alt="Logo"
                  className="h-16 w-auto mb-4 object-contain"
                />
              )}
              <h1 className="text-xl font-bold text-gray-900 mb-2">
                {businessProfile?.business_name || 'Your Business'}
              </h1>
              <div className="text-sm text-gray-600 space-y-0.5">
                {businessProfile?.address && <p>{businessProfile.address}</p>}
                {businessProfile?.phone && <p>{businessProfile.phone}</p>}
                {businessProfile?.email && <p>{businessProfile.email}</p>}
                {businessProfile?.website && <p>{businessProfile.website}</p>}
              </div>
            </div>

            <div className="sm:text-right">
              <h2 className="text-3xl font-bold text-emerald-600 mb-2">QUOTE</h2>
              <p className="text-gray-600">{quote.quote_number}</p>
              <div className="mt-4 space-y-1 text-sm">
                <p className="text-gray-500">
                  Issue Date:{' '}
                  <span className="text-gray-900">
                    {format(new Date(quote.issue_date), 'MMM d, yyyy')}
                  </span>
                </p>
                <p className="text-gray-500">
                  Valid Until:{' '}
                  <span className="text-gray-900">
                    {format(new Date(quote.valid_until), 'MMM d, yyyy')}
                  </span>
                </p>
              </div>
              <div className="mt-4">
                <span
                  style={{
                    display: 'inline-block',
                    padding: '4px 12px',
                    borderRadius: '9999px',
                    fontSize: '12px',
                    fontWeight: 500,
                    ...(quote.status === 'accepted' && { background: '#d1fae5', color: '#047857' }),
                    ...(quote.status === 'sent' && { background: '#dbeafe', color: '#1d4ed8' }),
                    ...(quote.status === 'draft' && { background: '#f3f4f6', color: '#4b5563' }),
                    ...(quote.status === 'declined' && { background: '#fee2e2', color: '#dc2626' }),
                    ...(quote.status === 'expired' && { background: '#fef3c7', color: '#d97706' }),
                  }}
                >
                  {quote.status.charAt(0).toUpperCase() + quote.status.slice(1)}
                </span>
              </div>
            </div>
          </div>

          <div className="mb-10">
            <h3 className="text-xs uppercase text-gray-500 font-medium mb-2">Quote For</h3>
            {quote.lead ? (
              <div className="text-gray-900">
                <p className="font-semibold">
                  {quote.lead.first_name} {quote.lead.last_name}
                </p>
                {quote.lead.company && <p>{quote.lead.company}</p>}
                {quote.lead.address && <p className="text-gray-600">{quote.lead.address}</p>}
                {quote.lead.email && <p className="text-gray-600">{quote.lead.email}</p>}
                {quote.lead.phone && <p className="text-gray-600">{quote.lead.phone}</p>}
              </div>
            ) : (
              <p className="text-gray-400">No customer selected</p>
            )}
          </div>

          <table className="w-full mb-8">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="text-left py-3 text-xs uppercase text-gray-500 font-medium">
                  Description
                </th>
                <th className="text-center py-3 text-xs uppercase text-gray-500 font-medium w-24">
                  Qty
                </th>
                <th className="text-right py-3 text-xs uppercase text-gray-500 font-medium w-32">
                  Unit Price
                </th>
                <th className="text-right py-3 text-xs uppercase text-gray-500 font-medium w-32">
                  Total
                </th>
              </tr>
            </thead>
            <tbody>
              {quote.line_items?.map((item) => (
                <tr key={item.id} className="border-b border-gray-100">
                  <td className="py-4 text-gray-900">{item.description}</td>
                  <td className="py-4 text-center text-gray-600">{Number(item.quantity)}</td>
                  <td className="py-4 text-right text-gray-600">${Number(item.unit_price).toFixed(2)}</td>
                  <td className="py-4 text-right font-medium text-gray-900">
                    ${Number(item.total).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex justify-end">
            <div className="w-full max-w-xs space-y-2">
              <div className="flex justify-between py-2 text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium text-gray-900">${Number(quote.subtotal).toFixed(2)}</span>
              </div>
              {Number(quote.tax_rate) > 0 && (
                <div className="flex justify-between py-2 text-sm">
                  <span className="text-gray-600">Tax ({Number(quote.tax_rate)}%)</span>
                  <span className="font-medium text-gray-900">
                    ${Number(quote.tax_amount).toFixed(2)}
                  </span>
                </div>
              )}
              {Number(quote.discount) > 0 && (
                <div className="flex justify-between py-2 text-sm">
                  <span className="text-gray-600">Discount</span>
                  <span className="font-medium text-red-600">-${Number(quote.discount).toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between py-3 border-t-2 border-gray-900">
                <span className="text-lg font-bold text-gray-900">Total</span>
                <span className="text-xl font-bold text-gray-900">${Number(quote.total).toFixed(2)}</span>
              </div>
            </div>
          </div>

          {(quote.notes || quote.terms) && (
            <div className="mt-10 pt-6 border-t border-gray-200">
              {quote.terms && (
                <div className="mb-4">
                  <h3 className="text-sm font-semibold text-gray-900 mb-1">Terms & Conditions</h3>
                  <p className="text-sm text-gray-600">{quote.terms}</p>
                </div>
              )}
              {quote.notes && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-1">Notes</h3>
                  <p className="text-sm text-gray-600 whitespace-pre-wrap">{quote.notes}</p>
                </div>
              )}
            </div>
          )}

          {quote.status === 'accepted' && (
            <div className="mt-6 p-4 bg-emerald-50 rounded-lg">
              <div className="flex items-center gap-2 text-emerald-700">
                <CheckCircle className="w-5 h-5" />
                <span className="font-medium">
                  Quote accepted
                </span>
              </div>
            </div>
          )}

          {quote.status === 'declined' && (
            <div className="mt-6 p-4 bg-red-50 rounded-lg">
              <div className="flex items-center gap-2 text-red-700">
                <XCircle className="w-5 h-5" />
                <span className="font-medium">
                  Quote declined
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Delete Quote"
      >
        <div className="p-6">
          <p className="text-gray-600 mb-6">
            Are you sure you want to delete quote{' '}
            <span className="font-semibold">{quote.quote_number}</span>? This action cannot be
            undone.
          </p>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsDeleteModalOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleDelete}
              disabled={actionLoading}
              variant="destructive"
            >
              {actionLoading ? 'Deleting...' : 'Delete Quote'}
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={isDeclineModalOpen}
        onClose={() => setIsDeclineModalOpen(false)}
        title="Decline Quote"
      >
        <div className="p-6">
          <p className="text-gray-600 mb-6">
            Are you sure you want to mark quote{' '}
            <span className="font-semibold">{quote.quote_number}</span> as declined?
          </p>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsDeclineModalOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleDecline}
              disabled={actionLoading}
              variant="destructive"
            >
              {actionLoading ? 'Processing...' : 'Decline Quote'}
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={isConvertModalOpen}
        onClose={() => setIsConvertModalOpen(false)}
        title="Convert to Invoice"
      >
        <div className="p-6">
          <p className="text-gray-600 mb-6">
            Convert quote{' '}
            <span className="font-semibold">{quote.quote_number}</span> to an invoice?
            This will create a new draft invoice with the same line items.
          </p>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsConvertModalOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleConvertToInvoice}
              disabled={actionLoading}
              className="flex items-center gap-2"
            >
              <FileText className="w-4 h-4" />
              {actionLoading ? 'Converting...' : 'Convert to Invoice'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default function QuoteDetailPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" /></div>}>
      <QuoteDetailContent />
    </Suspense>
  );
}

```

---

## `src/app/(dashboard)/technician/quotes/new/page.tsx`

```typescript
"use client";

import { useEffect, useState, useMemo, Suspense } from 'react';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import { ArrowLeft, Plus, Trash2, Save, Send } from 'lucide-react';
import {
  getQuote,
  createQuote,
  updateQuote,
  getLeadsByTechnician,
  getBusinessProfile,
  getTechnicians,
} from '@/lib/api';
import type { Lead, BusinessProfile, Technician } from '@/types';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/providers/ToastProvider';
import { format, addDays } from 'date-fns';

interface LineItemForm {
  id: string;
  description: string;
  quantity: number;
  unit_price: number;
}

function QuoteFormContent() {
  const router = useRouter();
  const { id } = useParams();
  const searchParams = useSearchParams();
  const technicianId = searchParams?.get('tech') || '';
  const preselectedLeadId = searchParams?.get('lead') || '';
  const { showToast } = useToast();

  const isEditing = Boolean(id);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const [businessProfile, setBusinessProfile] = useState<BusinessProfile | null>(null);

  const [formData, setFormData] = useState({
    lead_id: preselectedLeadId,
    issue_date: format(new Date(), 'yyyy-MM-dd'),
    valid_until: format(addDays(new Date(), 30), 'yyyy-MM-dd'),
    tax_rate: 0,
    discount: 0,
    notes: '',
    terms: 'This quote is valid for 30 days from the issue date.',
    status: 'draft' as const,
  });

  const [lineItems, setLineItems] = useState<LineItemForm[]>([
    { id: crypto.randomUUID(), description: '', quantity: 1, unit_price: 0 },
  ]);

  useEffect(() => {
    loadInitialData();
  }, []);

  async function loadInitialData() {
    try {
      const [leadsData, techniciansData, profile] = await Promise.all([
        technicianId ? getLeadsByTechnician(technicianId) : Promise.resolve([]),
        getTechnicians(),
        getBusinessProfile(),
      ]);

      setLeads(leadsData);
      setTechnicians(techniciansData);
      setBusinessProfile(profile);

      if (profile) {
        setFormData((prev) => ({
          ...prev,
          tax_rate: Number(profile.default_tax_rate),
        }));
      }

      if (isEditing && id) {
        const quote = await getQuote(id as string);
        if (quote) {
          setFormData({
            lead_id: quote.lead_id || '',
            issue_date: quote.issue_date,
            valid_until: quote.valid_until,
            tax_rate: Number(quote.tax_rate),
            discount: Number(quote.discount),
            notes: quote.notes || '',
            terms: quote.terms || '',
            status: quote.status,
          });

          if (quote.line_items && quote.line_items.length > 0) {
            setLineItems(
              quote.line_items.map((item) => ({
                id: item.id,
                description: item.description,
                quantity: Number(item.quantity),
                unit_price: Number(item.unit_price),
              }))
            );
          }
        }
      }
    } catch (err) {
      console.error('Failed to load data:', err);
      showToast('Failed to load data', 'error');
    } finally {
      setLoading(false);
    }
  }

  const selectedLead = useMemo(() => {
    return leads.find((l) => l.id === formData.lead_id);
  }, [leads, formData.lead_id]);

  const calculations = useMemo(() => {
    const subtotal = lineItems.reduce((sum, item) => {
      return sum + item.quantity * item.unit_price;
    }, 0);

    const taxAmount = subtotal * (formData.tax_rate / 100);
    const total = subtotal + taxAmount - formData.discount;

    return { subtotal, taxAmount, total: Math.max(0, total) };
  }, [lineItems, formData.tax_rate, formData.discount]);

  function addLineItem() {
    setLineItems([
      ...lineItems,
      { id: crypto.randomUUID(), description: '', quantity: 1, unit_price: 0 },
    ]);
  }

  function removeLineItem(id: string) {
    if (lineItems.length > 1) {
      setLineItems(lineItems.filter((item) => item.id !== id));
    }
  }

  function updateLineItem(id: string, field: keyof LineItemForm, value: string | number) {
    setLineItems(
      lineItems.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  }

  async function handleSubmit(sendQuote: boolean = false) {
    if (!formData.lead_id) {
      showToast('Please select a customer', 'error');
      return;
    }

    if (lineItems.every((item) => !item.description)) {
      showToast('Please add at least one line item with a description', 'error');
      return;
    }

    setSaving(true);

    try {
      const quoteData = {
        lead_id: formData.lead_id,
        technician_id: technicianId,
        status: sendQuote ? 'sent' : formData.status,
        issue_date: formData.issue_date,
        valid_until: formData.valid_until,
        subtotal: calculations.subtotal,
        tax_rate: formData.tax_rate,
        tax_amount: calculations.taxAmount,
        discount: formData.discount,
        total: calculations.total,
        notes: formData.notes || undefined,
        terms: formData.terms || undefined,
        line_items: lineItems
          .filter((item) => item.description)
          .map((item) => ({
            description: item.description,
            quantity: item.quantity,
            unit_price: item.unit_price,
            total: item.quantity * item.unit_price,
          })),
      };

      if (isEditing && id) {
        await updateQuote(id as string, quoteData);
        showToast(sendQuote ? 'Quote sent' : 'Quote updated');
      } else {
        await createQuote(quoteData);
        showToast(sendQuote ? 'Quote created and sent' : 'Quote created');
      }

      router.push(`/technician/quotes?tech=${technicianId}`);
    } catch (err) {
      console.error('Failed to save quote:', err);
      showToast('Failed to save quote', 'error');
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-4">
        <button
          onClick={() => router.push(`/technician/quotes?tech=${technicianId}`)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {isEditing ? 'Edit Quote' : 'Create Quote'}
          </h1>
          <p className="text-gray-500 mt-1">
            {isEditing ? 'Update quote details' : 'Create a new quote for a customer'}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Customer Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Select Customer *
              </label>
              <select
                value={formData.lead_id}
                onChange={(e) => setFormData({ ...formData, lead_id: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Choose a customer...</option>
                {leads.map((lead) => (
                  <option key={lead.id} value={lead.id}>
                    {lead.first_name} {lead.last_name}
                    {lead.company ? ` - ${lead.company}` : ''}
                  </option>
                ))}
              </select>
            </div>

            {selectedLead && (
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="font-medium text-gray-900">
                  {selectedLead.first_name} {selectedLead.last_name}
                </p>
                {selectedLead.company && (
                  <p className="text-sm text-gray-600">{selectedLead.company}</p>
                )}
                {selectedLead.email && (
                  <p className="text-sm text-gray-600">{selectedLead.email}</p>
                )}
                {selectedLead.phone && (
                  <p className="text-sm text-gray-600">{selectedLead.phone}</p>
                )}
                {selectedLead.address && (
                  <p className="text-sm text-gray-600 mt-1">{selectedLead.address}</p>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quote Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Issue Date
              </label>
              <input
                type="date"
                value={formData.issue_date}
                onChange={(e) => setFormData({ ...formData, issue_date: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Valid Until
              </label>
              <input
                type="date"
                value={formData.valid_until}
                onChange={(e) => setFormData({ ...formData, valid_until: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Terms
              </label>
              <input
                type="text"
                value={formData.terms}
                onChange={(e) => setFormData({ ...formData, terms: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Quote validity terms"
              />
            </div>
          </div>
        </div>

        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Line Items</h2>
            <Button
              onClick={addLineItem}
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Item
            </Button>
          </div>

          <div className="space-y-3">
            <div className="hidden sm:grid sm:grid-cols-12 gap-3 px-2 text-xs font-medium text-gray-500 uppercase">
              <div className="col-span-5">Description</div>
              <div className="col-span-2 text-center">Qty</div>
              <div className="col-span-2 text-center">Unit Price</div>
              <div className="col-span-2 text-right">Total</div>
              <div className="col-span-1"></div>
            </div>

            {lineItems.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 sm:grid-cols-12 gap-3 p-3 bg-gray-50 rounded-lg items-center"
              >
                <div className="sm:col-span-5">
                  <label className="sm:hidden text-xs font-medium text-gray-500 mb-1 block">
                    Description
                  </label>
                  <input
                    type="text"
                    value={item.description}
                    onChange={(e) => updateLineItem(item.id, 'description', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                      focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Service or product description"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="sm:hidden text-xs font-medium text-gray-500 mb-1 block">
                    Quantity
                  </label>
                  <input
                    type="number"
                    min="1"
                    step="1"
                    value={item.quantity}
                    onChange={(e) =>
                      updateLineItem(item.id, 'quantity', parseFloat(e.target.value) || 1)
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-center
                      focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="sm:hidden text-xs font-medium text-gray-500 mb-1 block">
                    Unit Price
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={item.unit_price}
                      onChange={(e) =>
                        updateLineItem(item.id, 'unit_price', parseFloat(e.target.value) || 0)
                      }
                      className="w-full pl-7 pr-3 py-2 border border-gray-300 rounded-lg text-sm text-center
                        focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div className="sm:col-span-2 text-right">
                  <label className="sm:hidden text-xs font-medium text-gray-500 mb-1 block">
                    Total
                  </label>
                  <span className="font-semibold text-gray-900">
                    ${(item.quantity * item.unit_price).toFixed(2)}
                  </span>
                </div>
                <div className="sm:col-span-1 flex justify-end">
                  <button
                    onClick={() => removeLineItem(item.id)}
                    disabled={lineItems.length === 1}
                    className="p-2 text-gray-400 hover:text-red-500 disabled:opacity-30
                      disabled:cursor-not-allowed transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 border-b border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Notes
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                  focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                placeholder="Additional notes or instructions..."
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between py-2">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium text-gray-900">
                  ${calculations.subtotal.toFixed(2)}
                </span>
              </div>

              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-2">
                  <span className="text-gray-600">Tax Rate</span>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    step="0.1"
                    value={formData.tax_rate}
                    onChange={(e) =>
                      setFormData({ ...formData, tax_rate: parseFloat(e.target.value) || 0 })
                    }
                    className="w-16 px-2 py-1 border border-gray-300 rounded text-sm text-center
                      focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <span className="text-gray-500">%</span>
                </div>
                <span className="font-medium text-gray-900">
                  ${calculations.taxAmount.toFixed(2)}
                </span>
              </div>

              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-2">
                  <span className="text-gray-600">Discount</span>
                  <div className="relative">
                    <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
                      $
                    </span>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={formData.discount}
                      onChange={(e) =>
                        setFormData({ ...formData, discount: parseFloat(e.target.value) || 0 })
                      }
                      className="w-20 pl-5 pr-2 py-1 border border-gray-300 rounded text-sm text-center
                        focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <span className="font-medium text-red-600">
                  -${formData.discount.toFixed(2)}
                </span>
              </div>

              <div className="flex items-center justify-between py-3 border-t border-gray-200">
                <span className="text-lg font-semibold text-gray-900">Total</span>
                <span className="text-2xl font-bold text-gray-900">
                  ${calculations.total.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 flex flex-col sm:flex-row items-center justify-end gap-3">
          <Button
            variant="outline"
            onClick={() => router.push(`/technician/quotes?tech=${technicianId}`)}
          >
            Cancel
          </Button>
          <Button
            onClick={() => handleSubmit(false)}
            disabled={saving}
            variant="outline"
            className="flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saving...' : 'Save as Draft'}
          </Button>
          <Button
            onClick={() => handleSubmit(true)}
            disabled={saving}
            className="flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            {saving ? 'Saving...' : isEditing ? 'Update & Send' : 'Create & Send'}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function NewQuotePage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" /></div>}>
      <QuoteFormContent />
    </Suspense>
  );
}

```

---

## `src/app/(dashboard)/technician/quotes/page.tsx`

```typescript
"use client";

import { useEffect, useState, useMemo, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Plus, Search, FileText, Clock, CheckCircle, XCircle, Settings, Filter, Eye } from 'lucide-react';
import { getQuotesByTechnician, getTechnicians, getBusinessProfile } from '@/lib/api';
import type { Quote, Technician, QuoteStatus, BusinessProfile } from '@/types';
import { QUOTE_STATUS_COLORS } from '@/types';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/providers/ToastProvider';
import { format } from 'date-fns';
import { BusinessSettingsModal } from '@/components/BusinessSettingsModal';
import { QuotePreviewModal } from '@/components/QuotePreviewModal';

function QuoteStatusBadge({ status }: { status: QuoteStatus }) {
  const colorClass = QUOTE_STATUS_COLORS[status] || 'bg-gray-100 text-gray-700';
  const label = status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClass}`}>
      {label}
    </span>
  );
}

function TechnicianQuotesContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const techId = searchParams?.get('tech');
  const { showToast } = useToast();

  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const [selectedTechnicianId, setSelectedTechnicianId] = useState<string>(techId || '');
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingQuotes, setLoadingQuotes] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<QuoteStatus | 'all'>('all');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [previewQuote, setPreviewQuote] = useState<Quote | null>(null);
  const [businessProfile, setBusinessProfile] = useState<BusinessProfile | null>(null);

  useEffect(() => {
    loadTechnicians();
    loadBusinessProfile();
  }, []);

  useEffect(() => {
    if (selectedTechnicianId) {
      loadQuotes();
    } else {
      setQuotes([]);
    }
  }, [selectedTechnicianId]);

  async function loadTechnicians() {
    try {
      const data = await getTechnicians();
      setTechnicians(data);
      if (techId && data.some(t => t.id === techId)) {
        setSelectedTechnicianId(techId);
      }
    } catch (err) {
      console.error('Failed to load technicians:', err);
      showToast('Failed to load technicians', 'error');
    } finally {
      setLoading(false);
    }
  }

  async function loadQuotes() {
    setLoadingQuotes(true);
    try {
      const data = await getQuotesByTechnician(selectedTechnicianId);
      setQuotes(data);
    } catch (err) {
      console.error('Failed to load quotes:', err);
      showToast('Failed to load quotes', 'error');
    } finally {
      setLoadingQuotes(false);
    }
  }

  async function loadBusinessProfile() {
    try {
      const profile = await getBusinessProfile();
      setBusinessProfile(profile);
    } catch (err) {
      console.error('Failed to load business profile:', err);
    }
  }

  function handlePreview(quote: Quote, e: React.MouseEvent) {
    e.stopPropagation();
    setPreviewQuote(quote);
    setIsPreviewOpen(true);
  }

  const filteredQuotes = useMemo(() => {
    return quotes.filter(quote => {
      const matchesSearch = searchTerm === '' ||
        quote.quote_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (quote.lead && `${quote.lead.first_name} ${quote.lead.last_name}`.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesStatus = statusFilter === 'all' || quote.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [quotes, searchTerm, statusFilter]);

  const stats = useMemo(() => {
    const total = quotes.length;
    const accepted = quotes.filter(q => q.status === 'accepted').reduce((sum, q) => sum + Number(q.total), 0);
    const pending = quotes.filter(q => q.status === 'sent' || q.status === 'draft').reduce((sum, q) => sum + Number(q.total), 0);
    const declined = quotes.filter(q => q.status === 'declined').reduce((sum, q) => sum + Number(q.total), 0);

    return { total, accepted, pending, declined };
  }, [quotes]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Quotes</h1>
          <p className="text-gray-500 mt-1">Create and manage quotes for your customers</p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            onClick={() => setIsSettingsOpen(true)}
            variant="outline"
            className="flex items-center gap-2"
          >
            <Settings className="w-4 h-4" />
            <span className="hidden sm:inline">Settings</span>
          </Button>
          {selectedTechnicianId && (
            <Button
              onClick={() => router.push(`/technician/quotes/new?tech=${selectedTechnicianId}`)}
              className="flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>New Quote</span>
            </Button>
          )}
        </div>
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

      {selectedTechnicianId && (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Total Quotes</p>
                  <p className="text-xl font-bold text-gray-900">{stats.total}</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Accepted</p>
                  <p className="text-xl font-bold text-emerald-600">${stats.accepted.toFixed(2)}</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Pending</p>
                  <p className="text-xl font-bold text-amber-600">${stats.pending.toFixed(2)}</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <XCircle className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Declined</p>
                  <p className="text-xl font-bold text-red-600">${stats.declined.toFixed(2)}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
            <div className="p-4 border-b border-gray-100">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search quotes..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm
                      focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-gray-400" />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as QuoteStatus | 'all')}
                    className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white
                      focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Statuses</option>
                    <option value="draft">Draft</option>
                    <option value="sent">Sent</option>
                    <option value="accepted">Accepted</option>
                    <option value="declined">Declined</option>
                    <option value="expired">Expired</option>
                  </select>
                </div>
              </div>
            </div>

            {loadingQuotes ? (
              <div className="flex items-center justify-center h-64">
                <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
              </div>
            ) : filteredQuotes.length === 0 ? (
              <div className="p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No Quotes Found</h3>
                <p className="text-gray-500 mb-4">
                  {quotes.length === 0
                    ? 'Create your first quote to get started'
                    : 'No quotes match your search criteria'}
                </p>
                {quotes.length === 0 && (
                  <Button
                    onClick={() => router.push(`/technician/quotes/new?tech=${selectedTechnicianId}`)}
                    className="inline-flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Create Quote
                  </Button>
                )}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Quote
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Customer
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Valid Until
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Amount
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredQuotes.map((quote) => (
                      <tr
                        key={quote.id}
                        onClick={() => router.push(`/technician/quotes/${quote.id}?tech=${selectedTechnicianId}`)}
                        className="hover:bg-gray-50 cursor-pointer transition-colors"
                      >
                        <td className="px-4 py-4">
                          <span className="font-medium text-gray-900">{quote.quote_number}</span>
                        </td>
                        <td className="px-4 py-4">
                          {quote.lead ? (
                            <div>
                              <p className="font-medium text-gray-900">
                                {quote.lead.first_name} {quote.lead.last_name}
                              </p>
                              {quote.lead.company && (
                                <p className="text-sm text-gray-500">{quote.lead.company}</p>
                              )}
                            </div>
                          ) : (
                            <span className="text-gray-400">-</span>
                          )}
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-600">
                          {format(new Date(quote.issue_date), 'MMM d, yyyy')}
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-600">
                          {format(new Date(quote.valid_until), 'MMM d, yyyy')}
                        </td>
                        <td className="px-4 py-4">
                          <span className="font-semibold text-gray-900">
                            ${Number(quote.total).toFixed(2)}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <QuoteStatusBadge status={quote.status} />
                        </td>
                        <td className="px-4 py-4 text-right">
                          <button
                            onClick={(e) => handlePreview(quote, e)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 text-sm text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                            title="Preview Quote"
                          >
                            <Eye className="w-4 h-4" />
                            Preview
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}

      {!selectedTechnicianId && (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Technician Selected</h3>
          <p className="text-gray-500">Please select a technician to view their quotes</p>
        </div>
      )}

      <BusinessSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />

      {previewQuote && (
        <QuotePreviewModal
          isOpen={isPreviewOpen}
          onClose={() => {
            setIsPreviewOpen(false);
            setPreviewQuote(null);
          }}
          quoteNumber={previewQuote.quote_number}
          lead={previewQuote.lead || null}
          issueDate={previewQuote.issue_date}
          validUntil={previewQuote.valid_until}
          lineItems={(previewQuote.line_items || []).map(item => ({
            description: item.description,
            quantity: Number(item.quantity),
            unit_price: Number(item.unit_price)
          }))}
          subtotal={Number(previewQuote.subtotal)}
          taxRate={Number(previewQuote.tax_rate)}
          taxAmount={Number(previewQuote.tax_amount)}
          discount={Number(previewQuote.discount)}
          total={Number(previewQuote.total)}
          notes={previewQuote.notes || ''}
          terms={previewQuote.terms || ''}
          businessProfile={businessProfile}
          status={previewQuote.status}
        />
      )}
    </div>
  );
}

export default function TechnicianQuotesPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" /></div>}>
      <TechnicianQuotesContent />
    </Suspense>
  );
}

```

---

## `src/app/forgot-password/page.tsx`

```typescript
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Mail, ArrowLeft, AlertCircle, CheckCircle } from 'lucide-react';
import { useAuth } from '@/components/providers/AuthProvider';
import { Button } from '@/components/ui/button';

export default function ForgotPasswordPage() {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { error } = await resetPassword(email);

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      setSuccess(true);
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-green-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Check Your Email</h1>
              <p className="text-gray-600">
                We've sent a password reset link to <strong>{email}</strong>
              </p>
            </div>

            <Link href="/login">
              <Button variant="outline" className="w-full">
                <ArrowLeft className="w-4 h-4" />
                Back to Login
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Mail className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Reset Password</h1>
            <p className="text-gray-500 mt-2">Enter your email to receive a reset link</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full"
              isLoading={loading}
            >
              Send Reset Link
            </Button>
          </form>

          <div className="mt-6 text-center">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

```

---

## `src/app/forms/[id]/embed/page.tsx`

```typescript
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

```

---

## `src/app/global-error.tsx`

```typescript
"use client";

import ErrorReporter from "@/components/ErrorReporter";

export default ErrorReporter;

```

---

## `src/app/globals.css`

```css
@import "tailwindcss";
@import "tw-animate-css";

@custom-variant dark (&:is(.dark *));

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
  --color-sidebar-ring: var(--sidebar-ring);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar: var(--sidebar);
  --color-chart-5: var(--chart-5);
  --color-chart-4: var(--chart-4);
  --color-chart-3: var(--chart-3);
  --color-chart-2: var(--chart-2);
  --color-chart-1: var(--chart-1);
  --color-ring: var(--ring);
  --color-input: var(--input);
  --color-border: var(--border);
  --color-destructive: var(--destructive);
  --color-accent-foreground: var(--accent-foreground);
  --color-accent: var(--accent);
  --color-muted-foreground: var(--muted-foreground);
  --color-muted: var(--muted);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-secondary: var(--secondary);
  --color-primary-foreground: var(--primary-foreground);
  --color-primary: var(--primary);
  --color-popover-foreground: var(--popover-foreground);
  --color-popover: var(--popover);
  --color-card-foreground: var(--card-foreground);
  --color-card: var(--card);
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
}

:root {
  --radius: 0.625rem;
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.145 0 0);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.145 0 0);
  --primary: oklch(0.205 0 0);
  --primary-foreground: oklch(0.985 0 0);
  --secondary: oklch(0.97 0 0);
  --secondary-foreground: oklch(0.205 0 0);
  --muted: oklch(0.97 0 0);
  --muted-foreground: oklch(0.556 0 0);
  --accent: oklch(0.97 0 0);
  --accent-foreground: oklch(0.205 0 0);
  --destructive: oklch(0.577 0.245 27.325);
  --border: oklch(0.922 0 0);
  --input: oklch(0.922 0 0);
  --ring: oklch(0.708 0 0);
  --chart-1: oklch(0.646 0.222 41.116);
  --chart-2: oklch(0.6 0.118 184.704);
  --chart-3: oklch(0.398 0.07 227.392);
  --chart-4: oklch(0.828 0.189 84.429);
  --chart-5: oklch(0.769 0.188 70.08);
  --sidebar: oklch(0.985 0 0);
  --sidebar-foreground: oklch(0.145 0 0);
  --sidebar-primary: oklch(0.205 0 0);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.97 0 0);
  --sidebar-accent-foreground: oklch(0.205 0 0);
  --sidebar-border: oklch(0.922 0 0);
  --sidebar-ring: oklch(0.708 0 0);
}

.dark {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
  --card: oklch(0.205 0 0);
  --card-foreground: oklch(0.985 0 0);
  --popover: oklch(0.205 0 0);
  --popover-foreground: oklch(0.985 0 0);
  --primary: oklch(0.922 0 0);
  --primary-foreground: oklch(0.205 0 0);
  --secondary: oklch(0.269 0 0);
  --secondary-foreground: oklch(0.985 0 0);
  --muted: oklch(0.269 0 0);
  --muted-foreground: oklch(0.708 0 0);
  --accent: oklch(0.269 0 0);
  --accent-foreground: oklch(0.985 0 0);
  --destructive: oklch(0.704 0.191 22.216);
  --border: oklch(1 0 0 / 10%);
  --input: oklch(1 0 0 / 15%);
  --ring: oklch(0.556 0 0);
  --chart-1: oklch(0.488 0.243 264.376);
  --chart-2: oklch(0.696 0.17 162.48);
  --chart-3: oklch(0.769 0.188 70.08);
  --chart-4: oklch(0.627 0.265 303.9);
  --chart-5: oklch(0.645 0.246 16.439);
  --sidebar: oklch(0.205 0 0);
  --sidebar-foreground: oklch(0.985 0 0);
  --sidebar-primary: oklch(0.488 0.243 264.376);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.269 0 0);
  --sidebar-accent-foreground: oklch(0.985 0 0);
  --sidebar-border: oklch(1 0 0 / 10%);
  --sidebar-ring: oklch(0.556 0 0);
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  body {
    @apply bg-background text-foreground;
  }
}

```

---

## `src/app/layout.tsx`

```typescript
import type { Metadata } from "next";
import "./globals.css";
import VisualEditsMessenger from "../visual-edits/VisualEditsMessenger";
import ErrorReporter from "@/components/ErrorReporter";
import Script from "next/script";
import { Providers } from "@/components/providers/Providers";

export const metadata: Metadata = {
  title: "LeadFlow CRM",
  description: "CRM System for managing leads and business operations",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Script
          id="orchids-browser-logs"
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts/orchids-browser-logs.js"
          strategy="afterInteractive"
          data-orchids-project-id="fb8e522a-3149-4a01-84b0-a297b7f69282"
        />
        <ErrorReporter />
        <Script
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts//route-messenger.js"
          strategy="afterInteractive"
          data-target-origin="*"
          data-message-type="ROUTE_CHANGE"
          data-include-search-params="true"
          data-only-in-iframe="true"
          data-debug="true"
          data-custom-data='{"appName": "LeadFlow", "version": "1.0.0", "greeting": "hi"}'
        />
        <Providers>
          {children}
        </Providers>
        <VisualEditsMessenger />
      </body>
    </html>
  );
}

```

---

## `src/app/login/page.tsx`

```typescript
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { LogIn, Mail, Lock, AlertCircle } from 'lucide-react';
import { useAuth } from '@/components/providers/AuthProvider';
import { Button } from '@/components/ui/button';

export default function LoginPage() {
  const router = useRouter();
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { error } = await signIn(email, password);

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      router.push('/dashboard');
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <LogIn className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Welcome Back</h1>
            <p className="text-gray-500 mt-2">Sign in to your CRM account</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your password"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <Link
                href="/forgot-password"
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Forgot password?
              </Link>
            </div>

            <Button
              type="submit"
              className="w-full"
              isLoading={loading}
            >
              Sign In
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-600">
            Don't have an account?{' '}
            <Link href="/signup" className="text-blue-600 hover:text-blue-700 font-medium">
              Sign up
            </Link>
          </div>
        </div>

        <p className="text-center text-sm text-gray-500 mt-6">
          Secure CRM system for managing your business
        </p>
      </div>
    </div>
  );
}

```

---

## `src/app/page.tsx`

```typescript
"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function RootPage() {
  const router = useRouter();

  useEffect(() => {
    router.push('/dashboard');
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

```

---

## `src/app/signup/page.tsx`

```typescript
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { UserPlus, Mail, Lock, AlertCircle, CheckCircle } from 'lucide-react';
import { useAuth } from '@/components/providers/AuthProvider';
import { Button } from '@/components/ui/button';

export default function SignupPage() {
  const router = useRouter();
  const { signUp } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    const { error } = await signUp(email, password);

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      setSuccess(true);
      setLoading(false);
      setTimeout(() => {
        router.push('/dashboard');
      }, 2000);
    }
  }

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-green-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Account Created!</h1>
            <p className="text-gray-600">
              Your account has been created successfully. Redirecting to dashboard...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <UserPlus className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Create Account</h1>
            <p className="text-gray-500 mt-2">Get started with your CRM</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="At least 6 characters"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Confirm your password"
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full"
              isLoading={loading}
            >
              Create Account
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-600">
            Already have an account?{' '}
            <Link href="/login" className="text-blue-600 hover:text-blue-700 font-medium">
              Sign in
            </Link>
          </div>
        </div>

        <p className="text-center text-sm text-gray-500 mt-6">
          By signing up, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
}

```

---

## `src/components/BusinessSettingsModal.tsx`

```typescript
"use client";

import { useEffect, useState } from 'react';
import { X, Building2, Save, FileText, Receipt, Eye, EyeOff } from 'lucide-react';
import { getBusinessProfile, updateBusinessProfile } from '../lib/api';
import type { BusinessProfile, FieldVisibility } from '../types';
import { Button } from './ui/button';
import { useToast } from './providers/ToastProvider';

interface BusinessSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type TabType = 'general' | 'invoice' | 'quote';

const defaultFieldVisibility: FieldVisibility = {
  logo: true,
  business_name: true,
  address: true,
  phone: true,
  email: true,
  website: true,
  tax_id: true,
};

export function BusinessSettingsModal({ isOpen, onClose }: BusinessSettingsModalProps) {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('general');
  const [profile, setProfile] = useState<Partial<BusinessProfile>>({
    business_name: '',
    email: '',
    phone: '',
    address: '',
    website: '',
    logo_url: '',
    tax_id: '',
    default_tax_rate: 0,
    invoice_prefix: 'INV-',
    next_invoice_number: 1001,
    quote_prefix: 'QT-',
    next_quote_number: 1001,
    invoice_field_visibility: defaultFieldVisibility,
    quote_field_visibility: defaultFieldVisibility,
  });

  useEffect(() => {
    if (isOpen) {
      loadProfile();
    }
  }, [isOpen]);

  async function loadProfile() {
    setLoading(true);
    try {
      const data = await getBusinessProfile();
      if (data) {
        setProfile({
          ...data,
          invoice_field_visibility: data.invoice_field_visibility || defaultFieldVisibility,
          quote_field_visibility: data.quote_field_visibility || defaultFieldVisibility,
        });
      }
    } catch (err) {
      console.error('Failed to load business profile:', err);
    } finally {
      setLoading(false);
    }
  }

  async function handleSave() {
    setSaving(true);
    try {
      await updateBusinessProfile(profile);
      showToast('Business settings saved');
      onClose();
    } catch (err) {
      console.error('Failed to save settings:', err);
      showToast('Failed to save settings', 'error');
    } finally {
      setSaving(false);
    }
  }

  function handleReset(type: 'invoice' | 'quote') {
    if (type === 'invoice') {
      setProfile({
        ...profile,
        invoice_field_visibility: defaultFieldVisibility,
      });
    } else {
      setProfile({
        ...profile,
        quote_field_visibility: defaultFieldVisibility,
      });
    }
    showToast(`${type === 'invoice' ? 'Invoice' : 'Quote'} field visibility reset to defaults`, 'info');
  }

  function toggleFieldVisibility(type: 'invoice' | 'quote', field: keyof FieldVisibility) {
    const visibilityKey = type === 'invoice' ? 'invoice_field_visibility' : 'quote_field_visibility';
    const currentVisibility = (profile[visibilityKey] as FieldVisibility) || defaultFieldVisibility;

    setProfile({
      ...profile,
      [visibilityKey]: {
        ...currentVisibility,
        [field]: !currentVisibility[field],
      },
    });
  }

  if (!isOpen) return null;

  const tabs = [
    { id: 'general', label: 'General', icon: Building2 },
    { id: 'invoice', label: 'Invoice Fields', icon: Receipt },
    { id: 'quote', label: 'Quote Fields', icon: FileText },
  ] as const;

  const fieldLabels: Record<keyof FieldVisibility, string> = {
    logo: 'Company Logo',
    business_name: 'Business Name',
    address: 'Business Address',
    phone: 'Phone Number',
    email: 'Email Address',
    website: 'Website',
    tax_id: 'Tax ID / Registration Number',
  };

  const fieldDescriptions: Record<keyof FieldVisibility, string> = {
    logo: 'Display your company logo on documents',
    business_name: 'Show your business name (required)',
    address: 'Include your business address',
    phone: 'Show contact phone number',
    email: 'Display contact email',
    website: 'Include website URL',
    tax_id: 'Show tax identification or registration number',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white rounded-xl shadow-xl w-full max-w-3xl mx-4 max-h-[90vh] overflow-hidden flex flex-col">
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between rounded-t-xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Building2 className="w-5 h-5 text-blue-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">Business Settings</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="border-b border-gray-200">
          <div className="flex px-6">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {loading ? (
          <div className="p-6 flex items-center justify-center flex-1">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto">
            {activeTab === 'general' && (
              <div className="p-6 space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Business Name *
                  </label>
                  <input
                    type="text"
                    value={profile.business_name || ''}
                    onChange={(e) => setProfile({ ...profile, business_name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                      focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Your Business Name"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      value={profile.email || ''}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                        focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="contact@business.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={profile.phone || ''}
                      onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                        focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="(555) 000-0000"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Address
                  </label>
                  <textarea
                    value={profile.address || ''}
                    onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                      focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    placeholder="123 Business St, City, State 12345"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Website
                    </label>
                    <input
                      type="url"
                      value={profile.website || ''}
                      onChange={(e) => setProfile({ ...profile, website: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                        focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="https://yourbusiness.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Tax ID / Registration Number
                    </label>
                    <input
                      type="text"
                      value={profile.tax_id || ''}
                      onChange={(e) => setProfile({ ...profile, tax_id: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                        focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="12-3456789"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Logo URL
                  </label>
                  <input
                    type="url"
                    value={profile.logo_url || ''}
                    onChange={(e) => setProfile({ ...profile, logo_url: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                      focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="https://example.com/logo.png"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Enter a direct URL to your company logo image
                  </p>
                </div>

                <div className="border-t border-gray-200 pt-5 mt-5">
                  <h3 className="text-sm font-semibold text-gray-900 mb-4">Document Settings</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Default Tax Rate (%)
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        max="100"
                        value={profile.default_tax_rate || 0}
                        onChange={(e) => setProfile({ ...profile, default_tax_rate: parseFloat(e.target.value) || 0 })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                          focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Invoice Prefix
                      </label>
                      <input
                        type="text"
                        value={profile.invoice_prefix || 'INV-'}
                        onChange={(e) => setProfile({ ...profile, invoice_prefix: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                          focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Next Invoice Number
                      </label>
                      <input
                        type="number"
                        min="1"
                        value={profile.next_invoice_number || 1001}
                        onChange={(e) => setProfile({ ...profile, next_invoice_number: parseInt(e.target.value) || 1001 })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                          focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Quote Prefix
                      </label>
                      <input
                        type="text"
                        value={profile.quote_prefix || 'QT-'}
                        onChange={(e) => setProfile({ ...profile, quote_prefix: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                          focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'invoice' && (
              <div className="p-6 space-y-5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-base font-semibold text-gray-900">Invoice Field Visibility</h3>
                    <p className="text-sm text-gray-500 mt-1">
                      Control which business information appears on invoices
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleReset('invoice')}
                    className="text-sm"
                  >
                    Reset to Default
                  </Button>
                </div>

                <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 mb-4">
                  <div className="flex items-start gap-3">
                    <Eye className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-blue-900">Field Visibility Settings</p>
                      <p className="text-sm text-blue-700 mt-1">
                        Toggle fields to control what information appears on generated invoices. Hidden fields won't be shown even if they contain data.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  {(Object.keys(fieldLabels) as Array<keyof FieldVisibility>).map((field) => {
                    const isVisible = profile.invoice_field_visibility?.[field] ?? true;
                    const isRequired = field === 'business_name';

                    return (
                      <div
                        key={field}
                        className={`flex items-start gap-4 p-4 rounded-lg border transition-colors ${
                          isVisible
                            ? 'bg-white border-gray-200'
                            : 'bg-gray-50 border-gray-200'
                        }`}
                      >
                        <button
                          onClick={() => !isRequired && toggleFieldVisibility('invoice', field)}
                          disabled={isRequired}
                          className={`flex-shrink-0 mt-0.5 ${
                            isRequired ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
                          }`}
                        >
                          {isVisible ? (
                            <Eye className="w-5 h-5 text-blue-600" />
                          ) : (
                            <EyeOff className="w-5 h-5 text-gray-400" />
                          )}
                        </button>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-gray-900">
                              {fieldLabels[field]}
                            </span>
                            {isRequired && (
                              <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full">
                                Required
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-500 mt-0.5">
                            {fieldDescriptions[field]}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'quote' && (
              <div className="p-6 space-y-5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-base font-semibold text-gray-900">Quote Field Visibility</h3>
                    <p className="text-sm text-gray-500 mt-1">
                      Control which business information appears on quotes
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleReset('quote')}
                    className="text-sm"
                  >
                    Reset to Default
                  </Button>
                </div>

                <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 mb-4">
                  <div className="flex items-start gap-3">
                    <Eye className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-blue-900">Field Visibility Settings</p>
                      <p className="text-sm text-blue-700 mt-1">
                        Toggle fields to control what information appears on generated quotes. Hidden fields won't be shown even if they contain data.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  {(Object.keys(fieldLabels) as Array<keyof FieldVisibility>).map((field) => {
                    const isVisible = profile.quote_field_visibility?.[field] ?? true;
                    const isRequired = field === 'business_name';

                    return (
                      <div
                        key={field}
                        className={`flex items-start gap-4 p-4 rounded-lg border transition-colors ${
                          isVisible
                            ? 'bg-white border-gray-200'
                            : 'bg-gray-50 border-gray-200'
                        }`}
                      >
                        <button
                          onClick={() => !isRequired && toggleFieldVisibility('quote', field)}
                          disabled={isRequired}
                          className={`flex-shrink-0 mt-0.5 ${
                            isRequired ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
                          }`}
                        >
                          {isVisible ? (
                            <Eye className="w-5 h-5 text-blue-600" />
                          ) : (
                            <EyeOff className="w-5 h-5 text-gray-400" />
                          )}
                        </button>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-gray-900">
                              {fieldLabels[field]}
                            </span>
                            {isRequired && (
                              <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full">
                                Required
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-500 mt-0.5">
                            {fieldDescriptions[field]}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6 flex justify-end gap-3">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={saving} className="flex items-center gap-2">
            <Save className="w-4 h-4" />
            {saving ? 'Saving...' : 'Save Settings'}
          </Button>
        </div>
      </div>
    </div>
  );
}

```

---

## `src/components/ErrorReporter.tsx`

```typescript
"use client";

import { useEffect, useRef } from "react";

type ReporterProps = {
  /*  ⎯⎯ props are only provided on the global-error page ⎯⎯ */
  error?: Error & { digest?: string };
  reset?: () => void;
};

export default function ErrorReporter({ error, reset }: ReporterProps) {
  /* ─ instrumentation shared by every route ─ */
  const lastOverlayMsg = useRef("");
  const pollRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    const inIframe = window.parent !== window;
    if (!inIframe) return;

    const send = (payload: unknown) => window.parent.postMessage(payload, "*");

    const onError = (e: ErrorEvent) =>
      send({
        type: "ERROR_CAPTURED",
        error: {
          message: e.message,
          stack: e.error?.stack,
          filename: e.filename,
          lineno: e.lineno,
          colno: e.colno,
          source: "window.onerror",
        },
        timestamp: Date.now(),
      });

    const onReject = (e: PromiseRejectionEvent) =>
      send({
        type: "ERROR_CAPTURED",
        error: {
          message: e.reason?.message ?? String(e.reason),
          stack: e.reason?.stack,
          source: "unhandledrejection",
        },
        timestamp: Date.now(),
      });

    const pollOverlay = () => {
      const overlay = document.querySelector("[data-nextjs-dialog-overlay]");
      const node =
        overlay?.querySelector(
          "h1, h2, .error-message, [data-nextjs-dialog-body]"
        ) ?? null;
      const txt = node?.textContent ?? node?.innerHTML ?? "";
      if (txt && txt !== lastOverlayMsg.current) {
        lastOverlayMsg.current = txt;
        send({
          type: "ERROR_CAPTURED",
          error: { message: txt, source: "nextjs-dev-overlay" },
          timestamp: Date.now(),
        });
      }
    };

    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onReject);
    pollRef.current = setInterval(pollOverlay, 1000);

    return () => {
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onReject);
      pollRef.current && clearInterval(pollRef.current);
    };
  }, []);

  /* ─ extra postMessage when on the global-error route ─ */
  useEffect(() => {
    if (!error) return;
    window.parent.postMessage(
      {
        type: "global-error-reset",
        error: {
          message: error.message,
          stack: error.stack,
          digest: error.digest,
          name: error.name,
        },
        timestamp: Date.now(),
        userAgent: navigator.userAgent,
      },
      "*"
    );
  }, [error]);

  /* ─ ordinary pages render nothing ─ */
  if (!error) return null;

  /* ─ global-error UI ─ */
  return (
    <html>
      <body className="min-h-screen bg-background text-foreground flex items-center justify-center p-4">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-destructive">
              Something went wrong!
            </h1>
            <p className="text-muted-foreground">
              An unexpected error occurred. Please try again fixing with Orchids
            </p>
          </div>
          <div className="space-y-2">
            {process.env.NODE_ENV === "development" && (
              <details className="mt-4 text-left">
                <summary className="cursor-pointer text-sm text-muted-foreground hover:text-foreground">
                  Error details
                </summary>
                <pre className="mt-2 text-xs bg-muted p-2 rounded overflow-auto">
                  {error.message}
                  {error.stack && (
                    <div className="mt-2 text-muted-foreground">
                      {error.stack}
                    </div>
                  )}
                  {error.digest && (
                    <div className="mt-2 text-muted-foreground">
                      Digest: {error.digest}
                    </div>
                  )}
                </pre>
              </details>
            )}
          </div>
        </div>
      </body>
    </html>
  );
}

```

---

## `src/components/ExportOptionsModal.tsx`

```typescript
'use client';

import { useState, useMemo } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DatePicker } from '@/components/ui/DatePicker';
import { Separator } from '@/components/ui/separator';
import type { Lead } from '@/types';
import type { ExportFormat } from '@/lib/leadExport';
import { Calendar, FileText, Filter } from 'lucide-react';

interface ExportOptionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExport: (leads: Lead[], selectedFields: string[]) => void;
  leads: Lead[];
  format: ExportFormat;
}

interface DatePreset {
  label: string;
  getValue: () => { from: Date | undefined; to: Date | undefined };
}

const DATE_PRESETS: DatePreset[] = [
  {
    label: 'All Time',
    getValue: () => ({ from: undefined, to: undefined }),
  },
  {
    label: 'Today',
    getValue: () => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return { from: today, to: new Date() };
    },
  },
  {
    label: 'This Week',
    getValue: () => {
      const today = new Date();
      const firstDay = new Date(today.setDate(today.getDate() - today.getDay()));
      firstDay.setHours(0, 0, 0, 0);
      return { from: firstDay, to: new Date() };
    },
  },
  {
    label: 'This Month',
    getValue: () => {
      const today = new Date();
      const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
      return { from: firstDay, to: new Date() };
    },
  },
  {
    label: 'Last 30 Days',
    getValue: () => {
      const today = new Date();
      const from = new Date(today.setDate(today.getDate() - 30));
      return { from, to: new Date() };
    },
  },
  {
    label: 'Last 90 Days',
    getValue: () => {
      const today = new Date();
      const from = new Date(today.setDate(today.getDate() - 90));
      return { from, to: new Date() };
    },
  },
];

const AVAILABLE_FIELDS = [
  { id: 'first_name', label: 'First Name', category: 'Contact Info' },
  { id: 'last_name', label: 'Last Name', category: 'Contact Info' },
  { id: 'email', label: 'Email', category: 'Contact Info' },
  { id: 'phone', label: 'Phone', category: 'Contact Info' },
  { id: 'address', label: 'Address', category: 'Location' },
  { id: 'zip_code', label: 'Zip Code', category: 'Location' },
  { id: 'service_type', label: 'Service Type', category: 'Service Details' },
  { id: 'booking_date', label: 'Booking Date', category: 'Service Details' },
  { id: 'booking_time', label: 'Booking Time', category: 'Service Details' },
  { id: 'status', label: 'Status', category: 'Status & Source' },
  { id: 'source', label: 'Lead Source', category: 'Status & Source' },
  { id: 'assigned_technician_name', label: 'Assigned Technician', category: 'Assignment' },
  { id: 'deal_amount', label: 'Deal Amount', category: 'Financial' },
  { id: 'quoted_price', label: 'Quoted Price', category: 'Financial' },
  { id: 'created_at', label: 'Created At', category: 'Metadata' },
  { id: 'updated_at', label: 'Updated At', category: 'Metadata' },
  { id: 'notes', label: 'Notes', category: 'Notes' },
];

export function ExportOptionsModal({
  isOpen,
  onClose,
  onExport,
  leads,
  format,
}: ExportOptionsModalProps) {
  const [dateField, setDateField] = useState<'created_at' | 'booking_date' | 'updated_at'>('created_at');
  const [dateFrom, setDateFrom] = useState<Date | undefined>(undefined);
  const [dateTo, setDateTo] = useState<Date | undefined>(undefined);
  const [selectedFields, setSelectedFields] = useState<string[]>(
    AVAILABLE_FIELDS.map(f => f.id)
  );

  const filteredLeads = useMemo(() => {
    return leads.filter(lead => {
      if (!dateFrom && !dateTo) return true;

      let dateToCheck: Date | null = null;

      if (dateField === 'created_at' && lead.created_at) {
        dateToCheck = new Date(lead.created_at);
      } else if (dateField === 'booking_date' && lead.booking_date) {
        dateToCheck = new Date(lead.booking_date);
      } else if (dateField === 'updated_at' && lead.updated_at) {
        dateToCheck = new Date(lead.updated_at);
      }

      if (!dateToCheck) return false;

      if (dateFrom && dateToCheck < dateFrom) return false;
      if (dateTo && dateToCheck > dateTo) return false;

      return true;
    });
  }, [leads, dateFrom, dateTo, dateField]);

  const fieldsByCategory = useMemo(() => {
    const grouped: Record<string, typeof AVAILABLE_FIELDS> = {};
    AVAILABLE_FIELDS.forEach(field => {
      if (!grouped[field.category]) {
        grouped[field.category] = [];
      }
      grouped[field.category].push(field);
    });
    return grouped;
  }, []);

  const handlePresetClick = (preset: DatePreset) => {
    const { from, to } = preset.getValue();
    setDateFrom(from);
    setDateTo(to);
  };

  const handleFieldToggle = (fieldId: string) => {
    setSelectedFields(prev =>
      prev.includes(fieldId)
        ? prev.filter(id => id !== fieldId)
        : [...prev, fieldId]
    );
  };

  const handleSelectAll = () => {
    setSelectedFields(AVAILABLE_FIELDS.map(f => f.id));
  };

  const handleDeselectAll = () => {
    setSelectedFields([]);
  };

  const handleExport = () => {
    if (selectedFields.length === 0) {
      alert('Please select at least one field to export');
      return;
    }
    if (filteredLeads.length === 0) {
      alert('No leads match the selected criteria');
      return;
    }
    onExport(filteredLeads, selectedFields);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Export Options - {format.toUpperCase()}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <h3 className="font-semibold">Date Range Filter</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Filter By</Label>
                <Select value={dateField} onValueChange={(value: any) => setDateField(value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="created_at">Created Date</SelectItem>
                    <SelectItem value="booking_date">Booking Date</SelectItem>
                    <SelectItem value="updated_at">Updated Date</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Quick Presets</Label>
                <div className="flex flex-wrap gap-2">
                  {DATE_PRESETS.map(preset => (
                    <Button
                      key={preset.label}
                      variant="outline"
                      size="sm"
                      onClick={() => handlePresetClick(preset)}
                    >
                      {preset.label}
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>From Date</Label>
                <DatePicker
                  date={dateFrom}
                  onDateChange={setDateFrom}
                />
              </div>

              <div className="space-y-2">
                <Label>To Date</Label>
                <DatePicker
                  date={dateTo}
                  onDateChange={setDateTo}
                />
              </div>
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                <h3 className="font-semibold">Select Fields to Export</h3>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={handleSelectAll}>
                  Select All
                </Button>
                <Button variant="outline" size="sm" onClick={handleDeselectAll}>
                  Deselect All
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(fieldsByCategory).map(([category, fields]) => (
                <div key={category} className="space-y-2">
                  <h4 className="font-medium text-sm text-muted-foreground">{category}</h4>
                  <div className="space-y-2">
                    {fields.map(field => (
                      <div key={field.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={field.id}
                          checked={selectedFields.includes(field.id)}
                          onCheckedChange={() => handleFieldToggle(field.id)}
                        />
                        <Label
                          htmlFor={field.id}
                          className="text-sm font-normal cursor-pointer"
                        >
                          {field.label}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          <div className="bg-muted/50 p-4 rounded-lg space-y-2">
            <h3 className="font-semibold">Export Summary</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Total Leads</p>
                <p className="font-semibold text-lg">{filteredLeads.length}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Fields Selected</p>
                <p className="font-semibold text-lg">{selectedFields.length}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Format</p>
                <p className="font-semibold text-lg uppercase">{format}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Date Range</p>
                <p className="font-semibold text-sm">
                  {dateFrom || dateTo
                    ? `${dateFrom ? dateFrom.toLocaleDateString() : 'Start'} - ${dateTo ? dateTo.toLocaleDateString() : 'End'}`
                    : 'All Time'}
                </p>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            onClick={handleExport}
            disabled={selectedFields.length === 0 || filteredLeads.length === 0}
          >
            Export {filteredLeads.length} Lead{filteredLeads.length !== 1 ? 's' : ''}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

```

---

## `src/components/InvoicePreviewModal.tsx`

```typescript
"use client";

import { X } from 'lucide-react';
import { format } from 'date-fns';
import type { BusinessProfile, Lead } from '../types';

interface LineItem {
  description: string;
  quantity: number;
  unit_price: number;
}

interface InvoicePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  invoiceNumber: string;
  lead: Lead | null;
  issueDate: string;
  dueDate: string;
  lineItems: LineItem[];
  subtotal: number;
  taxRate: number;
  taxAmount: number;
  discount: number;
  total: number;
  notes: string;
  payment_terms: string;
  businessProfile: BusinessProfile | null;
  status: string;
}

export function InvoicePreviewModal({
  isOpen,
  onClose,
  invoiceNumber,
  lead,
  issueDate,
  dueDate,
  lineItems,
  subtotal,
  taxRate,
  taxAmount,
  discount,
  total,
  notes,
  payment_terms,
  businessProfile,
  status,
}: InvoicePreviewModalProps) {
  if (!isOpen) return null;

  const statusColors = {
    draft: { background: '#f3f4f6', color: '#4b5563' },
    sent: { background: '#dbeafe', color: '#1d4ed8' },
    paid: { background: '#d1fae5', color: '#047857' },
    overdue: { background: '#fee2e2', color: '#dc2626' },
  };

  const statusColor = statusColors[status as keyof typeof statusColors] || statusColors.draft;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Invoice Preview</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 bg-gray-50">
          <div className="bg-white rounded-lg shadow-sm p-8 mx-auto" style={{ maxWidth: '800px' }}>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-6 mb-10">
              <div>
                {businessProfile?.invoice_field_visibility?.logo !== false && businessProfile?.logo_url && (
                  <img
                    src={businessProfile.logo_url}
                    alt="Logo"
                    className="h-16 w-auto mb-4 object-contain"
                  />
                )}
                {businessProfile?.invoice_field_visibility?.business_name !== false && (
                  <h1 className="text-xl font-bold text-gray-900 mb-2">
                    {businessProfile?.business_name || 'Your Business'}
                  </h1>
                )}
                <div className="text-sm text-gray-600 space-y-0.5">
                  {businessProfile?.invoice_field_visibility?.address !== false && businessProfile?.address && (
                    <p>{businessProfile.address}</p>
                  )}
                  {businessProfile?.invoice_field_visibility?.phone !== false && businessProfile?.phone && (
                    <p>{businessProfile.phone}</p>
                  )}
                  {businessProfile?.invoice_field_visibility?.email !== false && businessProfile?.email && (
                    <p>{businessProfile.email}</p>
                  )}
                  {businessProfile?.invoice_field_visibility?.website !== false && businessProfile?.website && (
                    <p>{businessProfile.website}</p>
                  )}
                  {businessProfile?.invoice_field_visibility?.tax_id !== false && businessProfile?.tax_id && (
                    <p>Tax ID: {businessProfile.tax_id}</p>
                  )}
                </div>
              </div>

              <div className="sm:text-right">
                <h2 className="text-3xl font-bold text-blue-600 mb-2">INVOICE</h2>
                <p className="text-gray-600">{invoiceNumber}</p>
                <div className="mt-4 space-y-1 text-sm">
                  <p className="text-gray-500">
                    Issue Date:{' '}
                    <span className="text-gray-900">
                      {format(new Date(issueDate), 'MMM d, yyyy')}
                    </span>
                  </p>
                  <p className="text-gray-500">
                    Due Date:{' '}
                    <span className="text-gray-900">
                      {format(new Date(dueDate), 'MMM d, yyyy')}
                    </span>
                  </p>
                </div>
                <div className="mt-4">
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
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </span>
                </div>
              </div>
            </div>

            <div className="mb-10">
              <h3 className="text-xs uppercase text-gray-500 font-medium mb-2">Bill To</h3>
              {lead ? (
                <div className="text-gray-900">
                  <p className="font-semibold">
                    {lead.first_name} {lead.last_name}
                  </p>
                  {lead.company && <p>{lead.company}</p>}
                  {lead.address && <p className="text-gray-600">{lead.address}</p>}
                  {lead.email && <p className="text-gray-600">{lead.email}</p>}
                  {lead.phone && <p className="text-gray-600">{lead.phone}</p>}
                </div>
              ) : (
                <p className="text-gray-400">No customer selected</p>
              )}
            </div>

            <table className="w-full mb-8">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 text-xs uppercase text-gray-500 font-medium">
                    Description
                  </th>
                  <th className="text-center py-3 text-xs uppercase text-gray-500 font-medium w-24">
                    Qty
                  </th>
                  <th className="text-right py-3 text-xs uppercase text-gray-500 font-medium w-32">
                    Unit Price
                  </th>
                  <th className="text-right py-3 text-xs uppercase text-gray-500 font-medium w-32">
                    Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {lineItems.filter(item => item.description).map((item, index) => (
                  <tr key={index} className="border-b border-gray-100">
                    <td className="py-4 text-gray-900">{item.description}</td>
                    <td className="py-4 text-center text-gray-600">{item.quantity}</td>
                    <td className="py-4 text-right text-gray-600">${item.unit_price.toFixed(2)}</td>
                    <td className="py-4 text-right font-medium text-gray-900">
                      ${(item.quantity * item.unit_price).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="flex justify-end">
              <div className="w-full max-w-xs space-y-2">
                <div className="flex justify-between py-2 text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium text-gray-900">${subtotal.toFixed(2)}</span>
                </div>
                {taxRate > 0 && (
                  <div className="flex justify-between py-2 text-sm">
                    <span className="text-gray-600">Tax ({taxRate}%)</span>
                    <span className="font-medium text-gray-900">${taxAmount.toFixed(2)}</span>
                  </div>
                )}
                {discount > 0 && (
                  <div className="flex justify-between py-2 text-sm">
                    <span className="text-gray-600">Discount</span>
                    <span className="font-medium text-red-600">-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between py-3 border-t-2 border-gray-900">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <span className="text-xl font-bold text-gray-900">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {(notes || payment_terms) && (
              <div className="mt-10 pt-6 border-t border-gray-200">
                {payment_terms && (
                  <div className="mb-4">
                    <h3 className="text-sm font-semibold text-gray-900 mb-1">Payment Terms</h3>
                    <p className="text-sm text-gray-600">{payment_terms}</p>
                  </div>
                )}
                {notes && (
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-1">Notes</h3>
                    <p className="text-sm text-gray-600 whitespace-pre-wrap">{notes}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="p-4 border-t border-gray-200 bg-white">
          <div className="flex justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors"
            >
              Close Preview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

```

---

## `src/components/InvoiceTemplate.tsx`

```typescript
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

```

---

## `src/components/LeadClosingModal.tsx`

```typescript
"use client";

import { useState } from 'react';
import { DollarSign, Tag, Bell, Package, Plus, Trash2 } from 'lucide-react';
import { Modal } from './ui/Modal';
import { Button } from './ui/button';
import { Input } from './ui/input';
import type { Lead, PartMaterial } from '../types';

interface LeadClosingModalProps {
  lead: Lead;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updates: Partial<Lead>) => Promise<void>;
}

export function LeadClosingModal({ lead, isOpen, onClose, onSave }: LeadClosingModalProps) {
  const [dealAmount, setDealAmount] = useState(lead.deal_amount?.toString() || '0');
  const [quotedPrice, setQuotedPrice] = useState(lead.quoted_price?.toString() || '');
  const [followUpRequired, setFollowUpRequired] = useState(lead.follow_up_required || false);
  const [parts, setParts] = useState<PartMaterial[]>(lead.parts_materials || []);
  const [newPartName, setNewPartName] = useState('');
  const [newPartCost, setNewPartCost] = useState('');
  const [saving, setSaving] = useState(false);

  const handleAddPart = () => {
    if (newPartName.trim()) {
      const cost = parseFloat(newPartCost) || 0;
      setParts([...parts, { name: newPartName.trim(), cost }]);
      setNewPartName('');
      setNewPartCost('');
    }
  };

  const handleRemovePart = (index: number) => {
    setParts(parts.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSave({
        deal_amount: parseFloat(dealAmount) || 0,
        quoted_price: parseFloat(quotedPrice) || 0,
        follow_up_required: followUpRequired,
        parts_materials: parts,
      });
      onClose();
    } catch (error) {
      console.error('Failed to save:', error);
    } finally {
      setSaving(false);
    }
  };

  const totalPartsCost = parts.reduce((sum, part) => sum + part.cost, 0);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Update Closing Details">
      <div className="space-y-6 p-6">
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
            <DollarSign className="w-4 h-4" />
            Deal Amount
          </label>
          <Input
            type="number"
            step="0.01"
            value={dealAmount}
            onChange={(e) => setDealAmount(e.target.value)}
            placeholder="0.00"
          />
          <p className="text-xs text-gray-500 mt-1">${parseFloat(dealAmount) || 0}</p>
        </div>

        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
            <Tag className="w-4 h-4" />
            Quoted Price
          </label>
          <Input
            type="number"
            step="0.01"
            value={quotedPrice}
            onChange={(e) => setQuotedPrice(e.target.value)}
            placeholder="N/A"
          />
        </div>

        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-3">
            <Bell className="w-4 h-4" />
            Follow-up Required
          </label>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setFollowUpRequired(false)}
              className={`flex-1 px-4 py-2 rounded-lg border-2 font-medium transition-all ${
                !followUpRequired
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
              }`}
            >
              No
            </button>
            <button
              type="button"
              onClick={() => setFollowUpRequired(true)}
              className={`flex-1 px-4 py-2 rounded-lg border-2 font-medium transition-all ${
                followUpRequired
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
              }`}
            >
              Yes
            </button>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-5 border-2 border-green-200">
          <label className="flex items-center gap-2 text-sm font-medium text-gray-800 mb-4">
            <Package className="w-4 h-4" />
            Parts & Materials
          </label>

          <div className="space-y-3 mb-4">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs font-medium text-gray-600 mb-1 block">
                  Part Name
                </label>
                <Input
                  type="text"
                  value={newPartName}
                  onChange={(e) => setNewPartName(e.target.value)}
                  placeholder="e.g., Dryer Belt"
                  className="bg-white"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 mb-1 block">
                  Cost ($)
                </label>
                <Input
                  type="number"
                  step="0.01"
                  value={newPartCost}
                  onChange={(e) => setNewPartCost(e.target.value)}
                  placeholder="0.00"
                  className="bg-white"
                />
              </div>
            </div>
            <Button
              onClick={handleAddPart}
              variant="secondary"
              className="w-full bg-rose-400 hover:bg-rose-500 text-white border-0"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Part
            </Button>
          </div>

          {parts.length === 0 ? (
            <div className="text-center py-6 border-2 border-dashed border-gray-300 rounded-lg bg-white/50">
              <p className="text-sm text-gray-500">No parts added yet</p>
            </div>
          ) : (
            <div className="space-y-2">
              {parts.map((part, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between bg-white rounded-lg p-3 border border-gray-200"
                >
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{part.name}</p>
                    <p className="text-sm text-gray-600">${part.cost.toFixed(2)}</p>
                  </div>
                  <button
                    onClick={() => handleRemovePart(index)}
                    className="text-red-500 hover:text-red-700 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <div className="flex justify-between items-center pt-2 border-t border-gray-300">
                <span className="text-sm font-semibold text-gray-700">Total Parts Cost:</span>
                <span className="text-sm font-bold text-gray-900">${totalPartsCost.toFixed(2)}</span>
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-3 pt-4">
          <Button onClick={onClose} variant="outline" className="flex-1">
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={saving} className="flex-1">
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

```

---

## `src/components/QuotePreviewModal.tsx`

```typescript
"use client";

import { X } from 'lucide-react';
import { format } from 'date-fns';
import type { BusinessProfile, Lead } from '../types';

interface LineItem {
  description: string;
  quantity: number;
  unit_price: number;
}

interface QuotePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  quoteNumber: string;
  lead: Lead | null;
  issueDate: string;
  validUntil: string;
  lineItems: LineItem[];
  subtotal: number;
  taxRate: number;
  taxAmount: number;
  discount: number;
  total: number;
  notes: string;
  terms: string;
  businessProfile: BusinessProfile | null;
  status: string;
}

export function QuotePreviewModal({
  isOpen,
  onClose,
  quoteNumber,
  lead,
  issueDate,
  validUntil,
  lineItems,
  subtotal,
  taxRate,
  taxAmount,
  discount,
  total,
  notes,
  terms,
  businessProfile,
  status,
}: QuotePreviewModalProps) {
  if (!isOpen) return null;

  const statusColors = {
    draft: { background: '#f3f4f6', color: '#4b5563' },
    sent: { background: '#dbeafe', color: '#1d4ed8' },
    accepted: { background: '#d1fae5', color: '#047857' },
    declined: { background: '#fee2e2', color: '#dc2626' },
    expired: { background: '#fef3c7', color: '#d97706' },
  };

  const statusColor = statusColors[status as keyof typeof statusColors] || statusColors.draft;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Quote Preview</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 bg-gray-50">
          <div className="bg-white rounded-lg shadow-sm p-8 mx-auto" style={{ maxWidth: '800px' }}>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-6 mb-10">
              <div>
                {businessProfile?.logo_url && (
                  <img
                    src={businessProfile.logo_url}
                    alt="Logo"
                    className="h-16 w-auto mb-4 object-contain"
                  />
                )}
                <h1 className="text-xl font-bold text-gray-900 mb-2">
                  {businessProfile?.business_name || 'Your Business'}
                </h1>
                <div className="text-sm text-gray-600 space-y-0.5">
                  {businessProfile?.address && <p>{businessProfile.address}</p>}
                  {businessProfile?.phone && <p>{businessProfile.phone}</p>}
                  {businessProfile?.email && <p>{businessProfile.email}</p>}
                  {businessProfile?.website && <p>{businessProfile.website}</p>}
                </div>
              </div>

              <div className="sm:text-right">
                <h2 className="text-3xl font-bold text-emerald-600 mb-2">QUOTE</h2>
                <p className="text-gray-600">{quoteNumber}</p>
                <div className="mt-4 space-y-1 text-sm">
                  <p className="text-gray-500">
                    Issue Date:{' '}
                    <span className="text-gray-900">
                      {format(new Date(issueDate), 'MMM d, yyyy')}
                    </span>
                  </p>
                  <p className="text-gray-500">
                    Valid Until:{' '}
                    <span className="text-gray-900">
                      {format(new Date(validUntil), 'MMM d, yyyy')}
                    </span>
                  </p>
                </div>
                <div className="mt-4">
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
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </span>
                </div>
              </div>
            </div>

            <div className="mb-10">
              <h3 className="text-xs uppercase text-gray-500 font-medium mb-2">Quote For</h3>
              {lead ? (
                <div className="text-gray-900">
                  <p className="font-semibold">
                    {lead.first_name} {lead.last_name}
                  </p>
                  {lead.company && <p>{lead.company}</p>}
                  {lead.address && <p className="text-gray-600">{lead.address}</p>}
                  {lead.email && <p className="text-gray-600">{lead.email}</p>}
                  {lead.phone && <p className="text-gray-600">{lead.phone}</p>}
                </div>
              ) : (
                <p className="text-gray-400">No customer selected</p>
              )}
            </div>

            <table className="w-full mb-8">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 text-xs uppercase text-gray-500 font-medium">
                    Description
                  </th>
                  <th className="text-center py-3 text-xs uppercase text-gray-500 font-medium w-24">
                    Qty
                  </th>
                  <th className="text-right py-3 text-xs uppercase text-gray-500 font-medium w-32">
                    Unit Price
                  </th>
                  <th className="text-right py-3 text-xs uppercase text-gray-500 font-medium w-32">
                    Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {lineItems.filter(item => item.description && item.unit_price > 0).map((item, index) => (
                  <tr key={index} className="border-b border-gray-100">
                    <td className="py-4 text-gray-900">{item.description}</td>
                    <td className="py-4 text-center text-gray-600">{item.quantity}</td>
                    <td className="py-4 text-right text-gray-600">${item.unit_price.toFixed(2)}</td>
                    <td className="py-4 text-right font-medium text-gray-900">
                      ${(item.quantity * item.unit_price).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="flex justify-end">
              <div className="w-full max-w-xs space-y-2">
                <div className="flex justify-between py-2 text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium text-gray-900">${subtotal.toFixed(2)}</span>
                </div>
                {taxRate > 0 && (
                  <div className="flex justify-between py-2 text-sm">
                    <span className="text-gray-600">Tax ({taxRate}%)</span>
                    <span className="font-medium text-gray-900">${taxAmount.toFixed(2)}</span>
                  </div>
                )}
                {discount > 0 && (
                  <div className="flex justify-between py-2 text-sm">
                    <span className="text-gray-600">Discount</span>
                    <span className="font-medium text-red-600">-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between py-3 border-t-2 border-gray-900">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <span className="text-xl font-bold text-gray-900">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {(notes || terms) && (
              <div className="mt-10 pt-6 border-t border-gray-200">
                {terms && (
                  <div className="mb-4">
                    <h3 className="text-sm font-semibold text-gray-900 mb-1">Terms & Conditions</h3>
                    <p className="text-sm text-gray-600">{terms}</p>
                  </div>
                )}
                {notes && (
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-1">Notes</h3>
                    <p className="text-sm text-gray-600 whitespace-pre-wrap">{notes}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="p-4 border-t border-gray-200 bg-white">
          <div className="flex justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors"
            >
              Close Preview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

```

---

## `src/components/QuoteTemplate.tsx`

```typescript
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

```

---

## `src/components/layout/Header.tsx`

```typescript
"use client";

import { useState } from 'react';
import { Menu, Bell, Search, User, LogOut, Settings } from 'lucide-react';
import { useAuth } from '../providers/AuthProvider';
import { useRouter } from 'next/navigation';

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const { user, signOut } = useAuth();
  const router = useRouter();
  const [showUserMenu, setShowUserMenu] = useState(false);

  async function handleSignOut() {
    await signOut();
    router.push('/login');
  }

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center
      justify-between px-4 md:px-6 sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="md:hidden p-2 text-gray-600 hover:text-gray-900
            hover:bg-gray-100 rounded-lg transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="hidden md:flex items-center gap-2 bg-gray-100 rounded-lg px-3 py-2
          focus-within:ring-2 focus-within:ring-blue-500 focus-within:bg-white
          transition-all w-64 lg:w-80">
          <Search className="w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent border-none outline-none text-sm flex-1
              placeholder:text-gray-400"
          />
          <kbd className="hidden lg:inline-flex items-center px-1.5 py-0.5 text-xs
            text-gray-400 bg-white rounded border border-gray-200">
            /
          </kbd>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100
          rounded-lg transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        <div className="w-px h-8 bg-gray-200 mx-2" />

        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-3 p-1.5 hover:bg-gray-100 rounded-lg
              transition-colors"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full
              flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-sm font-medium text-gray-900">
                {user?.email?.split('@')[0] || 'User'}
              </p>
              <p className="text-xs text-gray-500">{user?.email}</p>
            </div>
          </button>

          {showUserMenu && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setShowUserMenu(false)}
              />
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg
                border border-gray-100 py-2 z-50">
                <div className="px-4 py-3 border-b border-gray-100">
                  <p className="text-sm font-medium text-gray-900">Signed in as</p>
                  <p className="text-sm text-gray-600 truncate">{user?.email}</p>
                </div>
                <button
                  onClick={() => {
                    setShowUserMenu(false);
                  }}
                  className="w-full px-4 py-2 text-left text-sm text-gray-700
                    hover:bg-gray-50 flex items-center gap-3"
                >
                  <Settings className="w-4 h-4" />
                  Settings
                </button>
                <div className="border-t border-gray-100 my-1" />
                <button
                  onClick={handleSignOut}
                  className="w-full px-4 py-2 text-left text-sm text-red-600
                    hover:bg-red-50 flex items-center gap-3"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

```

---

## `src/components/layout/Layout.tsx`

```typescript
"use client";

import { useState, type ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-h-screen md:ml-0">
        <Header onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 p-4 md:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

```

---

## `src/components/layout/Sidebar.tsx`

```typescript
"use client";

import { NavLink, useLocation } from 'react-router-dom';
import { Home, Users, Trello, UserCog, X, Zap, Briefcase, FileText, ClipboardList, ChevronDown } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navItems = [
  { to: '/dashboard', icon: Home, label: 'Dashboard' },
  { to: '/leads', icon: Users, label: 'Leads' },
  { to: '/pipeline', icon: Trello, label: 'Pipeline' },
];

const technicianSubItems = [
  { to: '/technician/jobs', icon: Briefcase, label: 'Jobs' },
  { to: '/technician/quotes', icon: ClipboardList, label: 'Quotes' },
  { to: '/technician/invoices', icon: FileText, label: 'Invoices' },
];

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const isTechnicianRoute = pathname?.startsWith('/technician');
  const [techExpanded, setTechExpanded] = useState(isTechnicianRoute);

  useEffect(() => {
    if (isTechnicianRoute) {
      setTechExpanded(true);
    }
  }, [isTechnicianRoute]);

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={cn(
          'fixed top-0 left-0 h-full w-60 bg-white border-r border-gray-200',
          'flex flex-col z-50 transition-transform duration-300',
          'md:translate-x-0 md:static',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="h-16 flex items-center justify-between px-5 border-b border-gray-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg
              flex items-center justify-center shadow-md">
              <Zap className="w-4.5 h-4.5 text-white" />
            </div>
            <span className="font-bold text-gray-900 text-lg">LeadFlow</span>
          </div>
          <button
            onClick={onClose}
            className="md:hidden p-2 text-gray-400 hover:text-gray-600 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 py-4 px-3">
          <ul className="space-y-1">
            {navItems.map(({ to, icon: Icon, label }) => (
              <li key={to}>
                <Link
                  href={to}
                  onClick={onClose}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium',
                    'transition-all duration-200',
                    pathname === to
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  )}
                >
                  <Icon className="w-5 h-5" />
                  {label}
                </Link>
              </li>
            ))}

            <li>
              <button
                onClick={() => setTechExpanded(!techExpanded)}
                className={cn(
                  'w-full flex items-center justify-between px-3 py-2.5 rounded-lg font-medium',
                  'transition-all duration-200',
                  isTechnicianRoute
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                )}
              >
                <div className="flex items-center gap-3">
                  <UserCog className="w-5 h-5" />
                  Technician
                </div>
                <ChevronDown
                  className={cn(
                    'w-4 h-4 transition-transform duration-200',
                    techExpanded ? 'rotate-180' : ''
                  )}
                />
              </button>

              {techExpanded && (
                <ul className="mt-1 ml-4 pl-4 border-l border-gray-200 space-y-1">
                  {technicianSubItems.map(({ to, icon: Icon, label }) => (
                    <li key={to}>
                      <Link
                        href={to}
                        onClick={onClose}
                        className={cn(
                          'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium',
                          'transition-all duration-200',
                          pathname === to
                            ? 'bg-blue-50 text-blue-600'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        )}
                      >
                        <Icon className="w-4 h-4" />
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          </ul>
        </nav>

        <div className="p-4 border-t border-gray-100">
          <div className="bg-gradient-to-br from-blue-50 to-sky-50 rounded-xl p-4">
            <p className="text-sm font-medium text-gray-800 mb-1">
              Need help?
            </p>
            <p className="text-xs text-gray-600 mb-3">
              Check out our documentation
            </p>
            <button className="w-full py-2 px-3 bg-white text-blue-600 text-sm font-medium
              rounded-lg shadow-sm hover:shadow transition-all border border-blue-100">
              View Docs
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

```

---

## `src/components/providers/AuthProvider.tsx`

```typescript
"use client";

import { createContext, useContext, useEffect, useState } from 'react';
import { User, Session, AuthError } from '@supabase/supabase-js';
import { supabase } from '../../lib/supabase';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signUp: (email: string, password: string) => Promise<{ error: AuthError | null }>;
  signIn: (email: string, password: string) => Promise<{ error: AuthError | null }>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ error: AuthError | null }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signUp = async (email: string, password: string) => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/dashboard`,
      },
    });
    return { error };
  };

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { error };
  };

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  const resetPassword = async (email: string) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    return { error };
  };

  return (
    <AuthContext.Provider value={{ user, session, loading, signUp, signIn, signOut, resetPassword }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

```

---

## `src/components/providers/ProtectedRoute.tsx`

```typescript
"use client";

import { useRouter } from 'next/navigation';
import { useAuth } from './AuthProvider';
import { useEffect } from 'react';

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return <>{children}</>;
}

```

---

## `src/components/providers/Providers.tsx`

```typescript
"use client";

import { AuthProvider } from './AuthProvider';
import { ToastProvider } from './ToastProvider';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <ToastProvider>
        {children}
      </ToastProvider>
    </AuthProvider>
  );
}

```

---

## `src/components/providers/ToastProvider.tsx`

```typescript
"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';

type ToastType = 'success' | 'error' | 'info';

interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastContextType {
  showToast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextType | null>(null);

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used within ToastProvider');
  return context;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback((message: string, type: ToastType = 'success') => {
    const id = crypto.randomUUID();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-emerald-500" />,
    error: <AlertCircle className="w-5 h-5 text-red-500" />,
    info: <Info className="w-5 h-5 text-blue-500" />,
  };

  const styles = {
    success: 'border-emerald-200 bg-emerald-50',
    error: 'border-red-200 bg-red-50',
    info: 'border-blue-200 bg-blue-50',
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg border shadow-lg
              animate-slide-in ${styles[toast.type]} min-w-[280px] max-w-md`}
          >
            {icons[toast.type]}
            <p className="flex-1 text-sm text-gray-700">{toast.message}</p>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

```

---

## `src/components/ui/DatePicker.tsx`

```typescript
"use client";

import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import { cn } from '../../lib/utils';

interface DatePickerProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  error?: string;
  required?: boolean;
  placeholder?: string;
}

const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export function DatePicker({
  value,
  onChange,
  label,
  error,
  required,
  placeholder = 'Select date',
}: DatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [viewDate, setViewDate] = useState(() => {
    if (value) {
      const [day, month, year] = value.split('/').map(Number);
      return new Date(year, month - 1, day);
    }
    return new Date();
  });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const days: { day: number; isCurrentMonth: boolean; date: Date }[] = [];

  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    const day = daysInPrevMonth - i;
    days.push({ day, isCurrentMonth: false, date: new Date(year, month - 1, day) });
  }

  for (let i = 1; i <= daysInMonth; i++) {
    days.push({ day: i, isCurrentMonth: true, date: new Date(year, month, i) });
  }

  const remainingDays = 42 - days.length;
  for (let i = 1; i <= remainingDays; i++) {
    days.push({ day: i, isCurrentMonth: false, date: new Date(year, month + 1, i) });
  }

  function prevMonth() {
    setViewDate(new Date(year, month - 1, 1));
  }

  function nextMonth() {
    setViewDate(new Date(year, month + 1, 1));
  }

  function selectDate(date: Date) {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    onChange(`${day}/${month}/${year}`);
    setIsOpen(false);
  }

  function isSelected(date: Date): boolean {
    if (!value) return false;
    const [day, month, year] = value.split('/').map(Number);
    return (
      date.getDate() === day &&
      date.getMonth() === month - 1 &&
      date.getFullYear() === year
    );
  }

  function isToday(date: Date): boolean {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  }

  return (
    <div className="space-y-1.5" ref={containerRef}>
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
      )}
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            'w-full px-3 py-2 border rounded-lg text-sm text-left',
            'flex items-center justify-between',
            'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent',
            'transition-all duration-200',
            error
              ? 'border-red-300 bg-red-50 focus:ring-red-500'
              : 'border-gray-300 bg-white',
            !value && 'text-gray-400'
          )}
        >
          <span>{value || placeholder}</span>
          <Calendar className="w-4 h-4 text-gray-400" />
        </button>

        {isOpen && (
          <div className="absolute z-50 mt-1 bg-white rounded-xl shadow-lg border border-gray-200 p-4 w-72">
            <div className="flex items-center justify-between mb-4">
              <button
                type="button"
                onClick={prevMonth}
                className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <span className="font-semibold text-gray-900">
                {MONTHS[month]} {year}
              </span>
              <button
                type="button"
                onClick={nextMonth}
                className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="grid grid-cols-7 gap-1 mb-2">
              {DAYS.map((day) => (
                <div
                  key={day}
                  className="text-center text-xs font-medium text-gray-500 py-1"
                >
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {days.map(({ day, isCurrentMonth, date }, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => selectDate(date)}
                  className={cn(
                    'w-9 h-9 rounded-lg text-sm font-medium transition-all',
                    'hover:bg-blue-50 hover:text-blue-600',
                    !isCurrentMonth && 'text-gray-300',
                    isCurrentMonth && 'text-gray-700',
                    isToday(date) && !isSelected(date) && 'border border-blue-500',
                    isSelected(date) && 'bg-blue-600 text-white hover:bg-blue-700 hover:text-white'
                  )}
                >
                  {day}
                </button>
              ))}
            </div>

            <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between">
              <button
                type="button"
                onClick={() => {
                  const today = new Date();
                  setViewDate(today);
                  selectDate(today);
                }}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Today
              </button>
              <button
                type="button"
                onClick={() => {
                  onChange('');
                  setIsOpen(false);
                }}
                className="text-sm text-gray-500 hover:text-gray-700"
              >
                Clear
              </button>
            </div>
          </div>
        )}
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}

```

---

## `src/components/ui/Modal.tsx`

```typescript
"use client";

import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
}

export function Modal({ isOpen, onClose, title, children, size = 'md' }: ModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    if (isOpen) {
      window.addEventListener('keydown', handleEscape);
      return () => window.removeEventListener('keydown', handleEscape);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
    full: 'max-w-full mx-4 md:mx-8',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        className={`relative bg-white rounded-xl shadow-2xl w-full ${sizeClasses[size]}
          max-h-[90vh] overflow-hidden flex flex-col animate-scale-in
          md:max-h-[85vh]`}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100
              rounded-lg transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}

interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'warning';
}

export function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'danger',
}: ConfirmDialogProps) {
  if (!isOpen) return null;

  const buttonStyles = {
    danger: 'bg-red-600 hover:bg-red-700 text-white',
    warning: 'bg-amber-500 hover:bg-amber-600 text-white',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-md p-6 animate-scale-in">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 mb-6">{message}</p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200
              rounded-lg font-medium transition-colors"
          >
            {cancelText}
          </button>
          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${buttonStyles[variant]}`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}

```

---

## `src/components/ui/TimePicker.tsx`

```typescript
"use client";

import { useState, useRef, useEffect } from 'react';
import { Clock } from 'lucide-react';
import { cn } from '../../lib/utils';

interface TimePickerProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  error?: string;
  required?: boolean;
  placeholder?: string;
}

const HOURS = Array.from({ length: 12 }, (_, i) => i + 1);
const MINUTES = ['00', '15', '30', '45'];
const PERIODS = ['AM', 'PM'] as const;

export function TimePicker({
  value,
  onChange,
  label,
  error,
  required,
  placeholder = 'Select time',
}: TimePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const hourRef = useRef<HTMLDivElement>(null);
  const minuteRef = useRef<HTMLDivElement>(null);

  const parseValue = () => {
    if (!value) return { hour: 12, minute: '00', period: 'AM' as const };
    const match = value.match(/(\d+):(\d+)\s*(AM|PM)/i);
    if (match) {
      return {
        hour: parseInt(match[1]),
        minute: match[2],
        period: match[3].toUpperCase() as 'AM' | 'PM',
      };
    }
    return { hour: 12, minute: '00', period: 'AM' as const };
  };

  const { hour: selectedHour, minute: selectedMinute, period: selectedPeriod } = parseValue();

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen && hourRef.current) {
      const selectedElement = hourRef.current.querySelector('[data-selected="true"]');
      if (selectedElement) {
        selectedElement.scrollIntoView({ block: 'center', behavior: 'auto' });
      }
    }
    if (isOpen && minuteRef.current) {
      const selectedElement = minuteRef.current.querySelector('[data-selected="true"]');
      if (selectedElement) {
        selectedElement.scrollIntoView({ block: 'center', behavior: 'auto' });
      }
    }
  }, [isOpen]);

  function updateTime(hour: number, minute: string, period: 'AM' | 'PM') {
    onChange(`${hour}:${minute} ${period} PST`);
  }

  function selectHour(hour: number) {
    updateTime(hour, selectedMinute, selectedPeriod);
  }

  function selectMinute(minute: string) {
    updateTime(selectedHour, minute, selectedPeriod);
  }

  function selectPeriod(period: 'AM' | 'PM') {
    updateTime(selectedHour, selectedMinute, period);
  }

  return (
    <div className="space-y-1.5" ref={containerRef}>
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
      )}
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            'w-full px-3 py-2 border rounded-lg text-sm text-left',
            'flex items-center justify-between',
            'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent',
            'transition-all duration-200',
            error
              ? 'border-red-300 bg-red-50 focus:ring-red-500'
              : 'border-gray-300 bg-white',
            !value && 'text-gray-400'
          )}
        >
          <span>{value || placeholder}</span>
          <Clock className="w-4 h-4 text-gray-400" />
        </button>

        {isOpen && (
          <div className="absolute z-50 mt-1 bg-white rounded-xl shadow-lg border border-gray-200 p-4 w-72">
            <div className="text-center mb-3">
              <span className="text-lg font-semibold text-gray-900">
                {selectedHour}:{selectedMinute} {selectedPeriod} PST
              </span>
            </div>

            <div className="flex gap-2">
              <div className="flex-1">
                <p className="text-xs font-medium text-gray-500 text-center mb-2">Hour</p>
                <div
                  ref={hourRef}
                  className="h-40 overflow-y-auto rounded-lg border border-gray-200 scroll-smooth"
                >
                  {HOURS.map((hour) => (
                    <button
                      key={hour}
                      type="button"
                      data-selected={hour === selectedHour}
                      onClick={() => selectHour(hour)}
                      className={cn(
                        'w-full py-2.5 text-center text-sm font-medium transition-colors',
                        hour === selectedHour
                          ? 'bg-blue-600 text-white'
                          : 'text-gray-700 hover:bg-blue-50'
                      )}
                    >
                      {hour}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex-1">
                <p className="text-xs font-medium text-gray-500 text-center mb-2">Minute</p>
                <div
                  ref={minuteRef}
                  className="h-40 overflow-y-auto rounded-lg border border-gray-200"
                >
                  {MINUTES.map((minute) => (
                    <button
                      key={minute}
                      type="button"
                      data-selected={minute === selectedMinute}
                      onClick={() => selectMinute(minute)}
                      className={cn(
                        'w-full py-2.5 text-center text-sm font-medium transition-colors',
                        minute === selectedMinute
                          ? 'bg-blue-600 text-white'
                          : 'text-gray-700 hover:bg-blue-50'
                      )}
                    >
                      {minute}
                    </button>
                  ))}
                </div>
              </div>

              <div className="w-20">
                <p className="text-xs font-medium text-gray-500 text-center mb-2">Period</p>
                <div className="h-40 rounded-lg border border-gray-200 flex flex-col">
                  {PERIODS.map((period) => (
                    <button
                      key={period}
                      type="button"
                      onClick={() => selectPeriod(period)}
                      className={cn(
                        'flex-1 text-center text-sm font-medium transition-colors',
                        period === selectedPeriod
                          ? 'bg-blue-600 text-white'
                          : 'text-gray-700 hover:bg-blue-50',
                        period === 'AM' && 'rounded-t-lg',
                        period === 'PM' && 'rounded-b-lg'
                      )}
                    >
                      {period}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between">
              <button
                type="button"
                onClick={() => {
                  const now = new Date();
                  let hours = now.getHours();
                  const period = hours >= 12 ? 'PM' : 'AM';
                  hours = hours % 12 || 12;
                  const minutes = now.getMinutes();
                  const roundedMinute = MINUTES.reduce((prev, curr) => {
                    return Math.abs(parseInt(curr) - minutes) < Math.abs(parseInt(prev) - minutes)
                      ? curr
                      : prev;
                  });
                  updateTime(hours, roundedMinute, period);
                }}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Now
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-sm bg-blue-600 text-white px-4 py-1.5 rounded-lg hover:bg-blue-700 font-medium"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}

```

---

## `src/components/ui/accordion.tsx`

```typescript
"use client"

import * as React from "react"
import * as AccordionPrimitive from "@radix-ui/react-accordion"
import { ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function Accordion({
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return <AccordionPrimitive.Root data-slot="accordion" {...props} />
}

function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn("border-b last:border-b-0", className)}
      {...props}
    />
  )
}

function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180",
          className
        )}
        {...props}
      >
        {children}
        <ChevronDownIcon className="text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200" />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden text-sm"
      {...props}
    >
      <div className={cn("pt-0 pb-4", className)}>{children}</div>
    </AccordionPrimitive.Content>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }

```

---

## `src/components/ui/alert-dialog.tsx`

```typescript
"use client"

import * as React from "react"
import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

function AlertDialog({
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Root>) {
  return <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />
}

function AlertDialogTrigger({
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Trigger>) {
  return (
    <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />
  )
}

function AlertDialogPortal({
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Portal>) {
  return (
    <AlertDialogPrimitive.Portal data-slot="alert-dialog-portal" {...props} />
  )
}

function AlertDialogOverlay({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Overlay>) {
  return (
    <AlertDialogPrimitive.Overlay
      data-slot="alert-dialog-overlay"
      className={cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogContent({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Content>) {
  return (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <AlertDialogPrimitive.Content
        data-slot="alert-dialog-content"
        className={cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg",
          className
        )}
        {...props}
      />
    </AlertDialogPortal>
  )
}

function AlertDialogHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-header"
      className={cn("flex flex-col gap-2 text-center sm:text-left", className)}
      {...props}
    />
  )
}

function AlertDialogFooter({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={cn(
        "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogTitle({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Title>) {
  return (
    <AlertDialogPrimitive.Title
      data-slot="alert-dialog-title"
      className={cn("text-lg font-semibold", className)}
      {...props}
    />
  )
}

function AlertDialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Description>) {
  return (
    <AlertDialogPrimitive.Description
      data-slot="alert-dialog-description"
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  )
}

function AlertDialogAction({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Action>) {
  return (
    <AlertDialogPrimitive.Action
      className={cn(buttonVariants(), className)}
      {...props}
    />
  )
}

function AlertDialogCancel({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Cancel>) {
  return (
    <AlertDialogPrimitive.Cancel
      className={cn(buttonVariants({ variant: "outline" }), className)}
      {...props}
    />
  )
}

export {
  AlertDialog,
  AlertDialogPortal,
  AlertDialogOverlay,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
}

```

---

## `src/components/ui/alert.tsx`

```typescript
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const alertVariants = cva(
  "relative w-full rounded-lg border px-4 py-3 text-sm grid has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] grid-cols-[0_1fr] has-[>svg]:gap-x-3 gap-y-0.5 items-start [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current",
  {
    variants: {
      variant: {
        default: "bg-card text-card-foreground",
        destructive:
          "text-destructive bg-card [&>svg]:text-current *:data-[slot=alert-description]:text-destructive/90",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Alert({
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "col-start-2 line-clamp-1 min-h-4 font-medium tracking-tight",
        className
      )}
      {...props}
    />
  )
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "text-muted-foreground col-start-2 grid justify-items-start gap-1 text-sm [&_p]:leading-relaxed",
        className
      )}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription }

```

---

## `src/components/ui/aspect-ratio.tsx`

```typescript
"use client"

import * as AspectRatioPrimitive from "@radix-ui/react-aspect-ratio"

function AspectRatio({
  ...props
}: React.ComponentProps<typeof AspectRatioPrimitive.Root>) {
  return <AspectRatioPrimitive.Root data-slot="aspect-ratio" {...props} />
}

export { AspectRatio }

```

---

## `src/components/ui/avatar.tsx`

```typescript
"use client"

import * as React from "react"
import * as AvatarPrimitive from "@radix-ui/react-avatar"

import { cn } from "@/lib/utils"

function Avatar({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root>) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      className={cn(
        "relative flex size-8 shrink-0 overflow-hidden rounded-full",
        className
      )}
      {...props}
    />
  )
}

function AvatarImage({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn("aspect-square size-full", className)}
      {...props}
    />
  )
}

function AvatarFallback({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "bg-muted flex size-full items-center justify-center rounded-full",
        className
      )}
      {...props}
    />
  )
}

export { Avatar, AvatarImage, AvatarFallback }

```

---

## `src/components/ui/badge.tsx`

```typescript
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import type { LeadStatus } from "../../types"
import { STATUS_COLORS } from "../../types"

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
        destructive:
          "border-transparent bg-destructive text-white [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline:
          "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "span"

  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

interface StatusBadgeProps {
  status: LeadStatus;
  size?: 'sm' | 'md';
}

function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center font-medium rounded-full',
        sizes[size],
        STATUS_COLORS[status]
      )}
    >
      {status}
    </span>
  );
}

export { Badge, badgeVariants, StatusBadge }

```

---

## `src/components/ui/breadcrumb.tsx`

```typescript
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { ChevronRight, MoreHorizontal } from "lucide-react"

import { cn } from "@/lib/utils"

function Breadcrumb({ ...props }: React.ComponentProps<"nav">) {
  return <nav aria-label="breadcrumb" data-slot="breadcrumb" {...props} />
}

function BreadcrumbList({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn(
        "text-muted-foreground flex flex-wrap items-center gap-1.5 text-sm break-words sm:gap-2.5",
        className
      )}
      {...props}
    />
  )
}

function BreadcrumbItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-item"
      className={cn("inline-flex items-center gap-1.5", className)}
      {...props}
    />
  )
}

function BreadcrumbLink({
  asChild,
  className,
  ...props
}: React.ComponentProps<"a"> & {
  asChild?: boolean
}) {
  const Comp = asChild ? Slot : "a"

  return (
    <Comp
      data-slot="breadcrumb-link"
      className={cn("hover:text-foreground transition-colors", className)}
      {...props}
    />
  )
}

function BreadcrumbPage({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="breadcrumb-page"
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cn("text-foreground font-normal", className)}
      {...props}
    />
  )
}

function BreadcrumbSeparator({
  children,
  className,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn("[&>svg]:size-3.5", className)}
      {...props}
    >
      {children ?? <ChevronRight />}
    </li>
  )
}

function BreadcrumbEllipsis({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      aria-hidden="true"
      className={cn("flex size-9 items-center justify-center", className)}
      {...props}
    >
      <MoreHorizontal className="size-4" />
      <span className="sr-only">More</span>
    </span>
  )
}

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
}

```

---

## `src/components/ui/button-group.tsx`

```typescript
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Separator } from "@/components/ui/separator"

const buttonGroupVariants = cva(
  "flex w-fit items-stretch [&>*]:focus-visible:z-10 [&>*]:focus-visible:relative [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1 has-[select[aria-hidden=true]:last-child]:[&>[data-slot=select-trigger]:last-of-type]:rounded-r-md has-[>[data-slot=button-group]]:gap-2",
  {
    variants: {
      orientation: {
        horizontal:
          "[&>*:not(:first-child)]:rounded-l-none [&>*:not(:first-child)]:border-l-0 [&>*:not(:last-child)]:rounded-r-none",
        vertical:
          "flex-col [&>*:not(:first-child)]:rounded-t-none [&>*:not(:first-child)]:border-t-0 [&>*:not(:last-child)]:rounded-b-none",
      },
    },
    defaultVariants: {
      orientation: "horizontal",
    },
  }
)

function ButtonGroup({
  className,
  orientation,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof buttonGroupVariants>) {
  return (
    <div
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      className={cn(buttonGroupVariants({ orientation }), className)}
      {...props}
    />
  )
}

function ButtonGroupText({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"div"> & {
  asChild?: boolean
}) {
  const Comp = asChild ? Slot : "div"

  return (
    <Comp
      className={cn(
        "bg-muted flex items-center gap-2 rounded-md border px-4 text-sm font-medium shadow-xs [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function ButtonGroupSeparator({
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="button-group-separator"
      orientation={orientation}
      className={cn(
        "bg-input relative !m-0 self-stretch data-[orientation=vertical]:h-auto",
        className
      )}
      {...props}
    />
  )
}

export {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  buttonGroupVariants,
}

```

---

## `src/components/ui/button.tsx`

```typescript
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
        destructive:
          "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline:
          "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
        secondary:
          "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80",
        ghost:
          "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }

```

---

## `src/components/ui/calendar.tsx`

```typescript
"use client"

import * as React from "react"
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "lucide-react"
import { DayButton, DayPicker, getDefaultClassNames } from "react-day-picker"

import { cn } from "@/lib/utils"
import { Button, buttonVariants } from "@/components/ui/button"

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  buttonVariant = "ghost",
  formatters,
  components,
  ...props
}: React.ComponentProps<typeof DayPicker> & {
  buttonVariant?: React.ComponentProps<typeof Button>["variant"]
}) {
  const defaultClassNames = getDefaultClassNames()

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn(
        "bg-background group/calendar p-3 [--cell-size:--spacing(8)] [[data-slot=card-content]_&]:bg-transparent [[data-slot=popover-content]_&]:bg-transparent",
        String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`,
        String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`,
        className
      )}
      captionLayout={captionLayout}
      formatters={{
        formatMonthDropdown: (date) =>
          date.toLocaleString("default", { month: "short" }),
        ...formatters,
      }}
      classNames={{
        root: cn("w-fit", defaultClassNames.root),
        months: cn(
          "flex gap-4 flex-col md:flex-row relative",
          defaultClassNames.months
        ),
        month: cn("flex flex-col w-full gap-4", defaultClassNames.month),
        nav: cn(
          "flex items-center gap-1 w-full absolute top-0 inset-x-0 justify-between",
          defaultClassNames.nav
        ),
        button_previous: cn(
          buttonVariants({ variant: buttonVariant }),
          "size-(--cell-size) aria-disabled:opacity-50 p-0 select-none",
          defaultClassNames.button_previous
        ),
        button_next: cn(
          buttonVariants({ variant: buttonVariant }),
          "size-(--cell-size) aria-disabled:opacity-50 p-0 select-none",
          defaultClassNames.button_next
        ),
        month_caption: cn(
          "flex items-center justify-center h-(--cell-size) w-full px-(--cell-size)",
          defaultClassNames.month_caption
        ),
        dropdowns: cn(
          "w-full flex items-center text-sm font-medium justify-center h-(--cell-size) gap-1.5",
          defaultClassNames.dropdowns
        ),
        dropdown_root: cn(
          "relative has-focus:border-ring border border-input shadow-xs has-focus:ring-ring/50 has-focus:ring-[3px] rounded-md",
          defaultClassNames.dropdown_root
        ),
        dropdown: cn(
          "absolute bg-popover inset-0 opacity-0",
          defaultClassNames.dropdown
        ),
        caption_label: cn(
          "select-none font-medium",
          captionLayout === "label"
            ? "text-sm"
            : "rounded-md pl-2 pr-1 flex items-center gap-1 text-sm h-8 [&>svg]:text-muted-foreground [&>svg]:size-3.5",
          defaultClassNames.caption_label
        ),
        table: "w-full border-collapse",
        weekdays: cn("flex", defaultClassNames.weekdays),
        weekday: cn(
          "text-muted-foreground rounded-md flex-1 font-normal text-[0.8rem] select-none",
          defaultClassNames.weekday
        ),
        week: cn("flex w-full mt-2", defaultClassNames.week),
        week_number_header: cn(
          "select-none w-(--cell-size)",
          defaultClassNames.week_number_header
        ),
        week_number: cn(
          "text-[0.8rem] select-none text-muted-foreground",
          defaultClassNames.week_number
        ),
        day: cn(
          "relative w-full h-full p-0 text-center [&:first-child[data-selected=true]_button]:rounded-l-md [&:last-child[data-selected=true]_button]:rounded-r-md group/day aspect-square select-none",
          defaultClassNames.day
        ),
        range_start: cn(
          "rounded-l-md bg-accent",
          defaultClassNames.range_start
        ),
        range_middle: cn("rounded-none", defaultClassNames.range_middle),
        range_end: cn("rounded-r-md bg-accent", defaultClassNames.range_end),
        today: cn(
          "bg-accent text-accent-foreground rounded-md data-[selected=true]:rounded-none",
          defaultClassNames.today
        ),
        outside: cn(
          "text-muted-foreground aria-selected:text-muted-foreground",
          defaultClassNames.outside
        ),
        disabled: cn(
          "text-muted-foreground opacity-50",
          defaultClassNames.disabled
        ),
        hidden: cn("invisible", defaultClassNames.hidden),
        ...classNames,
      }}
      components={{
        Root: ({ className, rootRef, ...props }) => {
          return (
            <div
              data-slot="calendar"
              ref={rootRef}
              className={cn(className)}
              {...props}
            />
          )
        },
        Chevron: ({ className, orientation, ...props }) => {
          if (orientation === "left") {
            return (
              <ChevronLeftIcon className={cn("size-4", className)} {...props} />
            )
          }

          if (orientation === "right") {
            return (
              <ChevronRightIcon
                className={cn("size-4", className)}
                {...props}
              />
            )
          }

          return (
            <ChevronDownIcon className={cn("size-4", className)} {...props} />
          )
        },
        DayButton: CalendarDayButton,
        WeekNumber: ({ children, ...props }) => {
          return (
            <td {...props}>
              <div className="flex size-(--cell-size) items-center justify-center text-center">
                {children}
              </div>
            </td>
          )
        },
        ...components,
      }}
      {...props}
    />
  )
}

function CalendarDayButton({
  className,
  day,
  modifiers,
  ...props
}: React.ComponentProps<typeof DayButton>) {
  const defaultClassNames = getDefaultClassNames()

  const ref = React.useRef<HTMLButtonElement>(null)
  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus()
  }, [modifiers.focused])

  return (
    <Button
      ref={ref}
      variant="ghost"
      size="icon"
      data-day={day.date.toLocaleDateString()}
      data-selected-single={
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle
      }
      data-range-start={modifiers.range_start}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      className={cn(
        "data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground data-[range-middle=true]:bg-accent data-[range-middle=true]:text-accent-foreground data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground group-data-[focused=true]/day:border-ring group-data-[focused=true]/day:ring-ring/50 dark:hover:text-accent-foreground flex aspect-square size-auto w-full min-w-(--cell-size) flex-col gap-1 leading-none font-normal group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:ring-[3px] data-[range-end=true]:rounded-md data-[range-end=true]:rounded-r-md data-[range-middle=true]:rounded-none data-[range-start=true]:rounded-md data-[range-start=true]:rounded-l-md [&>span]:text-xs [&>span]:opacity-70",
        defaultClassNames.day,
        className
      )}
      {...props}
    />
  )
}

export { Calendar, CalendarDayButton }

```

---

## `src/components/ui/card.tsx`

```typescript
import * as React from "react"

import { cn } from "@/lib/utils"

function Card({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card"
      className={cn(
        "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm",
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn("leading-none font-semibold", className)}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-6", className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn("flex items-center px-6 [.border-t]:pt-6", className)}
      {...props}
    />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
}

```

---

## `src/components/ui/carousel.tsx`

```typescript
"use client"

import * as React from "react"
import useEmblaCarousel, {
  type UseEmblaCarouselType,
} from "embla-carousel-react"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

type CarouselApi = UseEmblaCarouselType[1]
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>
type CarouselOptions = UseCarouselParameters[0]
type CarouselPlugin = UseCarouselParameters[1]

type CarouselProps = {
  opts?: CarouselOptions
  plugins?: CarouselPlugin
  orientation?: "horizontal" | "vertical"
  setApi?: (api: CarouselApi) => void
}

type CarouselContextProps = {
  carouselRef: ReturnType<typeof useEmblaCarousel>[0]
  api: ReturnType<typeof useEmblaCarousel>[1]
  scrollPrev: () => void
  scrollNext: () => void
  canScrollPrev: boolean
  canScrollNext: boolean
} & CarouselProps

const CarouselContext = React.createContext<CarouselContextProps | null>(null)

function useCarousel() {
  const context = React.useContext(CarouselContext)

  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />")
  }

  return context
}

function Carousel({
  orientation = "horizontal",
  opts,
  setApi,
  plugins,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & CarouselProps) {
  const [carouselRef, api] = useEmblaCarousel(
    {
      ...opts,
      axis: orientation === "horizontal" ? "x" : "y",
    },
    plugins
  )
  const [canScrollPrev, setCanScrollPrev] = React.useState(false)
  const [canScrollNext, setCanScrollNext] = React.useState(false)

  const onSelect = React.useCallback((api: CarouselApi) => {
    if (!api) return
    setCanScrollPrev(api.canScrollPrev())
    setCanScrollNext(api.canScrollNext())
  }, [])

  const scrollPrev = React.useCallback(() => {
    api?.scrollPrev()
  }, [api])

  const scrollNext = React.useCallback(() => {
    api?.scrollNext()
  }, [api])

  const handleKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault()
        scrollPrev()
      } else if (event.key === "ArrowRight") {
        event.preventDefault()
        scrollNext()
      }
    },
    [scrollPrev, scrollNext]
  )

  React.useEffect(() => {
    if (!api || !setApi) return
    setApi(api)
  }, [api, setApi])

  React.useEffect(() => {
    if (!api) return
    onSelect(api)
    api.on("reInit", onSelect)
    api.on("select", onSelect)

    return () => {
      api?.off("select", onSelect)
    }
  }, [api, onSelect])

  return (
    <CarouselContext.Provider
      value={{
        carouselRef,
        api: api,
        opts,
        orientation:
          orientation || (opts?.axis === "y" ? "vertical" : "horizontal"),
        scrollPrev,
        scrollNext,
        canScrollPrev,
        canScrollNext,
      }}
    >
      <div
        onKeyDownCapture={handleKeyDown}
        className={cn("relative", className)}
        role="region"
        aria-roledescription="carousel"
        data-slot="carousel"
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  )
}

function CarouselContent({ className, ...props }: React.ComponentProps<"div">) {
  const { carouselRef, orientation } = useCarousel()

  return (
    <div
      ref={carouselRef}
      className="overflow-hidden"
      data-slot="carousel-content"
    >
      <div
        className={cn(
          "flex",
          orientation === "horizontal" ? "-ml-4" : "-mt-4 flex-col",
          className
        )}
        {...props}
      />
    </div>
  )
}

function CarouselItem({ className, ...props }: React.ComponentProps<"div">) {
  const { orientation } = useCarousel()

  return (
    <div
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={cn(
        "min-w-0 shrink-0 grow-0 basis-full",
        orientation === "horizontal" ? "pl-4" : "pt-4",
        className
      )}
      {...props}
    />
  )
}

function CarouselPrevious({
  className,
  variant = "outline",
  size = "icon",
  ...props
}: React.ComponentProps<typeof Button>) {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel()

  return (
    <Button
      data-slot="carousel-previous"
      variant={variant}
      size={size}
      className={cn(
        "absolute size-8 rounded-full",
        orientation === "horizontal"
          ? "top-1/2 -left-12 -translate-y-1/2"
          : "-top-12 left-1/2 -translate-x-1/2 rotate-90",
        className
      )}
      disabled={!canScrollPrev}
      onClick={scrollPrev}
      {...props}
    >
      <ArrowLeft />
      <span className="sr-only">Previous slide</span>
    </Button>
  )
}

function CarouselNext({
  className,
  variant = "outline",
  size = "icon",
  ...props
}: React.ComponentProps<typeof Button>) {
  const { orientation, scrollNext, canScrollNext } = useCarousel()

  return (
    <Button
      data-slot="carousel-next"
      variant={variant}
      size={size}
      className={cn(
        "absolute size-8 rounded-full",
        orientation === "horizontal"
          ? "top-1/2 -right-12 -translate-y-1/2"
          : "-bottom-12 left-1/2 -translate-x-1/2 rotate-90",
        className
      )}
      disabled={!canScrollNext}
      onClick={scrollNext}
      {...props}
    >
      <ArrowRight />
      <span className="sr-only">Next slide</span>
    </Button>
  )
}

export {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
}

```

---

## `src/components/ui/chart.tsx`

```typescript
"use client"

import * as React from "react"
import * as RechartsPrimitive from "recharts"

import { cn } from "@/lib/utils"

// Format: { THEME_NAME: CSS_SELECTOR }
const THEMES = { light: "", dark: ".dark" } as const

export type ChartConfig = {
  [k in string]: {
    label?: React.ReactNode
    icon?: React.ComponentType
  } & (
    | { color?: string; theme?: never }
    | { color?: never; theme: Record<keyof typeof THEMES, string> }
  )
}

type ChartContextProps = {
  config: ChartConfig
}

const ChartContext = React.createContext<ChartContextProps | null>(null)

function useChart() {
  const context = React.useContext(ChartContext)

  if (!context) {
    throw new Error("useChart must be used within a <ChartContainer />")
  }

  return context
}

function ChartContainer({
  id,
  className,
  children,
  config,
  ...props
}: React.ComponentProps<"div"> & {
  config: ChartConfig
  children: React.ComponentProps<
    typeof RechartsPrimitive.ResponsiveContainer
  >["children"]
}) {
  const uniqueId = React.useId()
  const chartId = `chart-${id || uniqueId.replace(/:/g, "")}`

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-slot="chart"
        data-chart={chartId}
        className={cn(
          "[&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-border/50 [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-polar-grid_[stroke='#ccc']]:stroke-border [&_.recharts-radial-bar-background-sector]:fill-muted [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&_.recharts-reference-line_[stroke='#ccc']]:stroke-border flex aspect-video justify-center text-xs [&_.recharts-dot[stroke='#fff']]:stroke-transparent [&_.recharts-layer]:outline-hidden [&_.recharts-sector]:outline-hidden [&_.recharts-sector[stroke='#fff']]:stroke-transparent [&_.recharts-surface]:outline-hidden",
          className
        )}
        {...props}
      >
        <ChartStyle id={chartId} config={config} />
        <RechartsPrimitive.ResponsiveContainer>
          {children}
        </RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  )
}

const ChartStyle = ({ id, config }: { id: string; config: ChartConfig }) => {
  const colorConfig = Object.entries(config).filter(
    ([, config]) => config.theme || config.color
  )

  if (!colorConfig.length) {
    return null
  }

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: Object.entries(THEMES)
          .map(
            ([theme, prefix]) => `
${prefix} [data-chart=${id}] {
${colorConfig
  .map(([key, itemConfig]) => {
    const color =
      itemConfig.theme?.[theme as keyof typeof itemConfig.theme] ||
      itemConfig.color
    return color ? `  --color-${key}: ${color};` : null
  })
  .join("\n")}
}
`
          )
          .join("\n"),
      }}
    />
  )
}

const ChartTooltip = RechartsPrimitive.Tooltip

function ChartTooltipContent({
  active,
  payload,
  className,
  indicator = "dot",
  hideLabel = false,
  hideIndicator = false,
  label,
  labelFormatter,
  labelClassName,
  formatter,
  color,
  nameKey,
  labelKey,
}: React.ComponentProps<typeof RechartsPrimitive.Tooltip> &
  React.ComponentProps<"div"> & {
    hideLabel?: boolean
    hideIndicator?: boolean
    indicator?: "line" | "dot" | "dashed"
    nameKey?: string
    labelKey?: string
  }) {
  const { config } = useChart()

  const tooltipLabel = React.useMemo(() => {
    if (hideLabel || !payload?.length) {
      return null
    }

    const [item] = payload
    const key = `${labelKey || item?.dataKey || item?.name || "value"}`
    const itemConfig = getPayloadConfigFromPayload(config, item, key)
    const value =
      !labelKey && typeof label === "string"
        ? config[label as keyof typeof config]?.label || label
        : itemConfig?.label

    if (labelFormatter) {
      return (
        <div className={cn("font-medium", labelClassName)}>
          {labelFormatter(value, payload)}
        </div>
      )
    }

    if (!value) {
      return null
    }

    return <div className={cn("font-medium", labelClassName)}>{value}</div>
  }, [
    label,
    labelFormatter,
    payload,
    hideLabel,
    labelClassName,
    config,
    labelKey,
  ])

  if (!active || !payload?.length) {
    return null
  }

  const nestLabel = payload.length === 1 && indicator !== "dot"

  return (
    <div
      className={cn(
        "border-border/50 bg-background grid min-w-[8rem] items-start gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs shadow-xl",
        className
      )}
    >
      {!nestLabel ? tooltipLabel : null}
      <div className="grid gap-1.5">
        {payload.map((item, index) => {
          const key = `${nameKey || item.name || item.dataKey || "value"}`
          const itemConfig = getPayloadConfigFromPayload(config, item, key)
          const indicatorColor = color || item.payload.fill || item.color

          return (
            <div
              key={item.dataKey}
              className={cn(
                "[&>svg]:text-muted-foreground flex w-full flex-wrap items-stretch gap-2 [&>svg]:h-2.5 [&>svg]:w-2.5",
                indicator === "dot" && "items-center"
              )}
            >
              {formatter && item?.value !== undefined && item.name ? (
                formatter(item.value, item.name, item, index, item.payload)
              ) : (
                <>
                  {itemConfig?.icon ? (
                    <itemConfig.icon />
                  ) : (
                    !hideIndicator && (
                      <div
                        className={cn(
                          "shrink-0 rounded-[2px] border-(--color-border) bg-(--color-bg)",
                          {
                            "h-2.5 w-2.5": indicator === "dot",
                            "w-1": indicator === "line",
                            "w-0 border-[1.5px] border-dashed bg-transparent":
                              indicator === "dashed",
                            "my-0.5": nestLabel && indicator === "dashed",
                          }
                        )}
                        style={
                          {
                            "--color-bg": indicatorColor,
                            "--color-border": indicatorColor,
                          } as React.CSSProperties
                        }
                      />
                    )
                  )}
                  <div
                    className={cn(
                      "flex flex-1 justify-between leading-none",
                      nestLabel ? "items-end" : "items-center"
                    )}
                  >
                    <div className="grid gap-1.5">
                      {nestLabel ? tooltipLabel : null}
                      <span className="text-muted-foreground">
                        {itemConfig?.label || item.name}
                      </span>
                    </div>
                    {item.value && (
                      <span className="text-foreground font-mono font-medium tabular-nums">
                        {item.value.toLocaleString()}
                      </span>
                    )}
                  </div>
                </>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

const ChartLegend = RechartsPrimitive.Legend

function ChartLegendContent({
  className,
  hideIcon = false,
  payload,
  verticalAlign = "bottom",
  nameKey,
}: React.ComponentProps<"div"> &
  Pick<RechartsPrimitive.LegendProps, "payload" | "verticalAlign"> & {
    hideIcon?: boolean
    nameKey?: string
  }) {
  const { config } = useChart()

  if (!payload?.length) {
    return null
  }

  return (
    <div
      className={cn(
        "flex items-center justify-center gap-4",
        verticalAlign === "top" ? "pb-3" : "pt-3",
        className
      )}
    >
      {payload.map((item) => {
        const key = `${nameKey || item.dataKey || "value"}`
        const itemConfig = getPayloadConfigFromPayload(config, item, key)

        return (
          <div
            key={item.value}
            className={cn(
              "[&>svg]:text-muted-foreground flex items-center gap-1.5 [&>svg]:h-3 [&>svg]:w-3"
            )}
          >
            {itemConfig?.icon && !hideIcon ? (
              <itemConfig.icon />
            ) : (
              <div
                className="h-2 w-2 shrink-0 rounded-[2px]"
                style={{
                  backgroundColor: item.color,
                }}
              />
            )}
            {itemConfig?.label}
          </div>
        )
      })}
    </div>
  )
}

// Helper to extract item config from a payload.
function getPayloadConfigFromPayload(
  config: ChartConfig,
  payload: unknown,
  key: string
) {
  if (typeof payload !== "object" || payload === null) {
    return undefined
  }

  const payloadPayload =
    "payload" in payload &&
    typeof payload.payload === "object" &&
    payload.payload !== null
      ? payload.payload
      : undefined

  let configLabelKey: string = key

  if (
    key in payload &&
    typeof payload[key as keyof typeof payload] === "string"
  ) {
    configLabelKey = payload[key as keyof typeof payload] as string
  } else if (
    payloadPayload &&
    key in payloadPayload &&
    typeof payloadPayload[key as keyof typeof payloadPayload] === "string"
  ) {
    configLabelKey = payloadPayload[
      key as keyof typeof payloadPayload
    ] as string
  }

  return configLabelKey in config
    ? config[configLabelKey]
    : config[key as keyof typeof config]
}

export {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  ChartStyle,
}

```

---

## `src/components/ui/checkbox.tsx`

```typescript
"use client"

import * as React from "react"
import * as CheckboxPrimitive from "@radix-ui/react-checkbox"
import { CheckIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer border-input dark:bg-input/30 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground dark:data-[state=checked]:bg-primary data-[state=checked]:border-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive size-4 shrink-0 rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="flex items-center justify-center text-current transition-none"
      >
        <CheckIcon className="size-3.5" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }

```

---

## `src/components/ui/collapsible.tsx`

```typescript
"use client"

import * as CollapsiblePrimitive from "@radix-ui/react-collapsible"

function Collapsible({
  ...props
}: React.ComponentProps<typeof CollapsiblePrimitive.Root>) {
  return <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />
}

function CollapsibleTrigger({
  ...props
}: React.ComponentProps<typeof CollapsiblePrimitive.CollapsibleTrigger>) {
  return (
    <CollapsiblePrimitive.CollapsibleTrigger
      data-slot="collapsible-trigger"
      {...props}
    />
  )
}

function CollapsibleContent({
  ...props
}: React.ComponentProps<typeof CollapsiblePrimitive.CollapsibleContent>) {
  return (
    <CollapsiblePrimitive.CollapsibleContent
      data-slot="collapsible-content"
      {...props}
    />
  )
}

export { Collapsible, CollapsibleTrigger, CollapsibleContent }

```

---

## `src/components/ui/command.tsx`

```typescript
"use client"

import * as React from "react"
import { Command as CommandPrimitive } from "cmdk"
import { SearchIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

function Command({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive>) {
  return (
    <CommandPrimitive
      data-slot="command"
      className={cn(
        "bg-popover text-popover-foreground flex h-full w-full flex-col overflow-hidden rounded-md",
        className
      )}
      {...props}
    />
  )
}

function CommandDialog({
  title = "Command Palette",
  description = "Search for a command to run...",
  children,
  className,
  showCloseButton = true,
  ...props
}: React.ComponentProps<typeof Dialog> & {
  title?: string
  description?: string
  className?: string
  showCloseButton?: boolean
}) {
  return (
    <Dialog {...props}>
      <DialogHeader className="sr-only">
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{description}</DialogDescription>
      </DialogHeader>
      <DialogContent
        className={cn("overflow-hidden p-0", className)}
        showCloseButton={showCloseButton}
      >
        <Command className="[&_[cmdk-group-heading]]:text-muted-foreground **:data-[slot=command-input-wrapper]:h-12 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group]]:px-2 [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-input-wrapper]_svg]:h-5 [&_[cmdk-input-wrapper]_svg]:w-5 [&_[cmdk-input]]:h-12 [&_[cmdk-item]]:px-2 [&_[cmdk-item]]:py-3 [&_[cmdk-item]_svg]:h-5 [&_[cmdk-item]_svg]:w-5">
          {children}
        </Command>
      </DialogContent>
    </Dialog>
  )
}

function CommandInput({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Input>) {
  return (
    <div
      data-slot="command-input-wrapper"
      className="flex h-9 items-center gap-2 border-b px-3"
    >
      <SearchIcon className="size-4 shrink-0 opacity-50" />
      <CommandPrimitive.Input
        data-slot="command-input"
        className={cn(
          "placeholder:text-muted-foreground flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-hidden disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        {...props}
      />
    </div>
  )
}

function CommandList({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      data-slot="command-list"
      className={cn(
        "max-h-[300px] scroll-py-1 overflow-x-hidden overflow-y-auto",
        className
      )}
      {...props}
    />
  )
}

function CommandEmpty({
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Empty>) {
  return (
    <CommandPrimitive.Empty
      data-slot="command-empty"
      className="py-6 text-center text-sm"
      {...props}
    />
  )
}

function CommandGroup({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      data-slot="command-group"
      className={cn(
        "text-foreground [&_[cmdk-group-heading]]:text-muted-foreground overflow-hidden p-1 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium",
        className
      )}
      {...props}
    />
  )
}

function CommandSeparator({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Separator>) {
  return (
    <CommandPrimitive.Separator
      data-slot="command-separator"
      className={cn("bg-border -mx-1 h-px", className)}
      {...props}
    />
  )
}

function CommandItem({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Item>) {
  return (
    <CommandPrimitive.Item
      data-slot="command-item"
      className={cn(
        "data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function CommandShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn(
        "text-muted-foreground ml-auto text-xs tracking-widest",
        className
      )}
      {...props}
    />
  )
}

export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
}

```

---

## `src/components/ui/context-menu.tsx`

```typescript
"use client"

import * as React from "react"
import * as ContextMenuPrimitive from "@radix-ui/react-context-menu"
import { CheckIcon, ChevronRightIcon, CircleIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function ContextMenu({
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Root>) {
  return <ContextMenuPrimitive.Root data-slot="context-menu" {...props} />
}

function ContextMenuTrigger({
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Trigger>) {
  return (
    <ContextMenuPrimitive.Trigger data-slot="context-menu-trigger" {...props} />
  )
}

function ContextMenuGroup({
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Group>) {
  return (
    <ContextMenuPrimitive.Group data-slot="context-menu-group" {...props} />
  )
}

function ContextMenuPortal({
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Portal>) {
  return (
    <ContextMenuPrimitive.Portal data-slot="context-menu-portal" {...props} />
  )
}

function ContextMenuSub({
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Sub>) {
  return <ContextMenuPrimitive.Sub data-slot="context-menu-sub" {...props} />
}

function ContextMenuRadioGroup({
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.RadioGroup>) {
  return (
    <ContextMenuPrimitive.RadioGroup
      data-slot="context-menu-radio-group"
      {...props}
    />
  )
}

function ContextMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.SubTrigger> & {
  inset?: boolean
}) {
  return (
    <ContextMenuPrimitive.SubTrigger
      data-slot="context-menu-sub-trigger"
      data-inset={inset}
      className={cn(
        "focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground flex cursor-default items-center rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ml-auto" />
    </ContextMenuPrimitive.SubTrigger>
  )
}

function ContextMenuSubContent({
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.SubContent>) {
  return (
    <ContextMenuPrimitive.SubContent
      data-slot="context-menu-sub-content"
      className={cn(
        "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 min-w-[8rem] origin-(--radix-context-menu-content-transform-origin) overflow-hidden rounded-md border p-1 shadow-lg",
        className
      )}
      {...props}
    />
  )
}

function ContextMenuContent({
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Content>) {
  return (
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.Content
        data-slot="context-menu-content"
        className={cn(
          "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 max-h-(--radix-context-menu-content-available-height) min-w-[8rem] origin-(--radix-context-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md",
          className
        )}
        {...props}
      />
    </ContextMenuPrimitive.Portal>
  )
}

function ContextMenuItem({
  className,
  inset,
  variant = "default",
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Item> & {
  inset?: boolean
  variant?: "default" | "destructive"
}) {
  return (
    <ContextMenuPrimitive.Item
      data-slot="context-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        "focus:bg-accent focus:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 dark:data-[variant=destructive]:focus:bg-destructive/20 data-[variant=destructive]:focus:text-destructive data-[variant=destructive]:*:[svg]:!text-destructive [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function ContextMenuCheckboxItem({
  className,
  children,
  checked,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.CheckboxItem>) {
  return (
    <ContextMenuPrimitive.CheckboxItem
      data-slot="context-menu-checkbox-item"
      className={cn(
        "focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      checked={checked}
      {...props}
    >
      <span className="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
        <ContextMenuPrimitive.ItemIndicator>
          <CheckIcon className="size-4" />
        </ContextMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.CheckboxItem>
  )
}

function ContextMenuRadioItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.RadioItem>) {
  return (
    <ContextMenuPrimitive.RadioItem
      data-slot="context-menu-radio-item"
      className={cn(
        "focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <span className="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
        <ContextMenuPrimitive.ItemIndicator>
          <CircleIcon className="size-2 fill-current" />
        </ContextMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.RadioItem>
  )
}

function ContextMenuLabel({
  className,
  inset,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Label> & {
  inset?: boolean
}) {
  return (
    <ContextMenuPrimitive.Label
      data-slot="context-menu-label"
      data-inset={inset}
      className={cn(
        "text-foreground px-2 py-1.5 text-sm font-medium data-[inset]:pl-8",
        className
      )}
      {...props}
    />
  )
}

function ContextMenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Separator>) {
  return (
    <ContextMenuPrimitive.Separator
      data-slot="context-menu-separator"
      className={cn("bg-border -mx-1 my-1 h-px", className)}
      {...props}
    />
  )
}

function ContextMenuShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="context-menu-shortcut"
      className={cn(
        "text-muted-foreground ml-auto text-xs tracking-widest",
        className
      )}
      {...props}
    />
  )
}

export {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuGroup,
  ContextMenuPortal,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuRadioGroup,
}

```

---

## `src/components/ui/dialog.tsx`

```typescript
"use client"

import * as React from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function Dialog({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}

function DialogTrigger({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}

function DialogPortal({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Portal>) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />
}

function DialogClose({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Close>) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}

function DialogOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      data-slot="dialog-overlay"
      className={cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className
      )}
      {...props}
    />
  )
}

function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & {
  showCloseButton?: boolean
}) {
  return (
    <DialogPortal data-slot="dialog-portal">
      <DialogOverlay />
      <DialogPrimitive.Content
        data-slot="dialog-content"
        className={cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg",
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            className="ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
          >
            <XIcon />
            <span className="sr-only">Close</span>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPortal>
  )
}

function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("flex flex-col gap-2 text-center sm:text-left", className)}
      {...props}
    />
  )
}

function DialogFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className
      )}
      {...props}
    />
  )
}

function DialogTitle({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn("text-lg leading-none font-semibold", className)}
      {...props}
    />
  )
}

function DialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  )
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
}

```

---

## `src/components/ui/drawer.tsx`

```typescript
"use client"

import * as React from "react"
import { Drawer as DrawerPrimitive } from "vaul"

import { cn } from "@/lib/utils"

function Drawer({
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Root>) {
  return <DrawerPrimitive.Root data-slot="drawer" {...props} />
}

function DrawerTrigger({
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Trigger>) {
  return <DrawerPrimitive.Trigger data-slot="drawer-trigger" {...props} />
}

function DrawerPortal({
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Portal>) {
  return <DrawerPrimitive.Portal data-slot="drawer-portal" {...props} />
}

function DrawerClose({
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Close>) {
  return <DrawerPrimitive.Close data-slot="drawer-close" {...props} />
}

function DrawerOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Overlay>) {
  return (
    <DrawerPrimitive.Overlay
      data-slot="drawer-overlay"
      className={cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className
      )}
      {...props}
    />
  )
}

function DrawerContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Content>) {
  return (
    <DrawerPortal data-slot="drawer-portal">
      <DrawerOverlay />
      <DrawerPrimitive.Content
        data-slot="drawer-content"
        className={cn(
          "group/drawer-content bg-background fixed z-50 flex h-auto flex-col",
          "data-[vaul-drawer-direction=top]:inset-x-0 data-[vaul-drawer-direction=top]:top-0 data-[vaul-drawer-direction=top]:mb-24 data-[vaul-drawer-direction=top]:max-h-[80vh] data-[vaul-drawer-direction=top]:rounded-b-lg data-[vaul-drawer-direction=top]:border-b",
          "data-[vaul-drawer-direction=bottom]:inset-x-0 data-[vaul-drawer-direction=bottom]:bottom-0 data-[vaul-drawer-direction=bottom]:mt-24 data-[vaul-drawer-direction=bottom]:max-h-[80vh] data-[vaul-drawer-direction=bottom]:rounded-t-lg data-[vaul-drawer-direction=bottom]:border-t",
          "data-[vaul-drawer-direction=right]:inset-y-0 data-[vaul-drawer-direction=right]:right-0 data-[vaul-drawer-direction=right]:w-3/4 data-[vaul-drawer-direction=right]:border-l data-[vaul-drawer-direction=right]:sm:max-w-sm",
          "data-[vaul-drawer-direction=left]:inset-y-0 data-[vaul-drawer-direction=left]:left-0 data-[vaul-drawer-direction=left]:w-3/4 data-[vaul-drawer-direction=left]:border-r data-[vaul-drawer-direction=left]:sm:max-w-sm",
          className
        )}
        {...props}
      >
        <div className="bg-muted mx-auto mt-4 hidden h-2 w-[100px] shrink-0 rounded-full group-data-[vaul-drawer-direction=bottom]/drawer-content:block" />
        {children}
      </DrawerPrimitive.Content>
    </DrawerPortal>
  )
}

function DrawerHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-header"
      className={cn(
        "flex flex-col gap-0.5 p-4 group-data-[vaul-drawer-direction=bottom]/drawer-content:text-center group-data-[vaul-drawer-direction=top]/drawer-content:text-center md:gap-1.5 md:text-left",
        className
      )}
      {...props}
    />
  )
}

function DrawerFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-footer"
      className={cn("mt-auto flex flex-col gap-2 p-4", className)}
      {...props}
    />
  )
}

function DrawerTitle({
  className,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Title>) {
  return (
    <DrawerPrimitive.Title
      data-slot="drawer-title"
      className={cn("text-foreground font-semibold", className)}
      {...props}
    />
  )
}

function DrawerDescription({
  className,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Description>) {
  return (
    <DrawerPrimitive.Description
      data-slot="drawer-description"
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  )
}

export {
  Drawer,
  DrawerPortal,
  DrawerOverlay,
  DrawerTrigger,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
}

```

---

## `src/components/ui/dropdown-menu.tsx`

```typescript
"use client"

import * as React from "react"
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu"
import { CheckIcon, ChevronRightIcon, CircleIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function DropdownMenu({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Root>) {
  return <DropdownMenuPrimitive.Root data-slot="dropdown-menu" {...props} />
}

function DropdownMenuPortal({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Portal>) {
  return (
    <DropdownMenuPrimitive.Portal data-slot="dropdown-menu-portal" {...props} />
  )
}

function DropdownMenuTrigger({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Trigger>) {
  return (
    <DropdownMenuPrimitive.Trigger
      data-slot="dropdown-menu-trigger"
      {...props}
    />
  )
}

function DropdownMenuContent({
  className,
  sideOffset = 4,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Content>) {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        data-slot="dropdown-menu-content"
        sideOffset={sideOffset}
        className={cn(
          "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 max-h-(--radix-dropdown-menu-content-available-height) min-w-[8rem] origin-(--radix-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md",
          className
        )}
        {...props}
      />
    </DropdownMenuPrimitive.Portal>
  )
}

function DropdownMenuGroup({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Group>) {
  return (
    <DropdownMenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />
  )
}

function DropdownMenuItem({
  className,
  inset,
  variant = "default",
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Item> & {
  inset?: boolean
  variant?: "default" | "destructive"
}) {
  return (
    <DropdownMenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        "focus:bg-accent focus:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 dark:data-[variant=destructive]:focus:bg-destructive/20 data-[variant=destructive]:focus:text-destructive data-[variant=destructive]:*:[svg]:!text-destructive [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function DropdownMenuCheckboxItem({
  className,
  children,
  checked,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.CheckboxItem>) {
  return (
    <DropdownMenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      className={cn(
        "focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      checked={checked}
      {...props}
    >
      <span className="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
        <DropdownMenuPrimitive.ItemIndicator>
          <CheckIcon className="size-4" />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.CheckboxItem>
  )
}

function DropdownMenuRadioGroup({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioGroup>) {
  return (
    <DropdownMenuPrimitive.RadioGroup
      data-slot="dropdown-menu-radio-group"
      {...props}
    />
  )
}

function DropdownMenuRadioItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioItem>) {
  return (
    <DropdownMenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      className={cn(
        "focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <span className="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
        <DropdownMenuPrimitive.ItemIndicator>
          <CircleIcon className="size-2 fill-current" />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.RadioItem>
  )
}

function DropdownMenuLabel({
  className,
  inset,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Label> & {
  inset?: boolean
}) {
  return (
    <DropdownMenuPrimitive.Label
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={cn(
        "px-2 py-1.5 text-sm font-medium data-[inset]:pl-8",
        className
      )}
      {...props}
    />
  )
}

function DropdownMenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Separator>) {
  return (
    <DropdownMenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={cn("bg-border -mx-1 my-1 h-px", className)}
      {...props}
    />
  )
}

function DropdownMenuShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={cn(
        "text-muted-foreground ml-auto text-xs tracking-widest",
        className
      )}
      {...props}
    />
  )
}

function DropdownMenuSub({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Sub>) {
  return <DropdownMenuPrimitive.Sub data-slot="dropdown-menu-sub" {...props} />
}

function DropdownMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubTrigger> & {
  inset?: boolean
}) {
  return (
    <DropdownMenuPrimitive.SubTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset}
      className={cn(
        "focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground flex cursor-default items-center rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[inset]:pl-8",
        className
      )}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ml-auto size-4" />
    </DropdownMenuPrimitive.SubTrigger>
  )
}

function DropdownMenuSubContent({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubContent>) {
  return (
    <DropdownMenuPrimitive.SubContent
      data-slot="dropdown-menu-sub-content"
      className={cn(
        "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 min-w-[8rem] origin-(--radix-dropdown-menu-content-transform-origin) overflow-hidden rounded-md border p-1 shadow-lg",
        className
      )}
      {...props}
    />
  )
}

export {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
}

```

---

## `src/components/ui/empty.tsx`

```typescript
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

function Empty({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty"
      className={cn(
        "flex min-w-0 flex-1 flex-col items-center justify-center gap-6 rounded-lg border-dashed p-6 text-center text-balance md:p-12",
        className
      )}
      {...props}
    />
  )
}

function EmptyHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-header"
      className={cn(
        "flex max-w-sm flex-col items-center gap-2 text-center",
        className
      )}
      {...props}
    />
  )
}

const emptyMediaVariants = cva(
  "flex shrink-0 items-center justify-center mb-2 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        icon: "bg-muted text-foreground flex size-10 shrink-0 items-center justify-center rounded-lg [&_svg:not([class*='size-'])]:size-6",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function EmptyMedia({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof emptyMediaVariants>) {
  return (
    <div
      data-slot="empty-icon"
      data-variant={variant}
      className={cn(emptyMediaVariants({ variant, className }))}
      {...props}
    />
  )
}

function EmptyTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-title"
      className={cn("text-lg font-medium tracking-tight", className)}
      {...props}
    />
  )
}

function EmptyDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <div
      data-slot="empty-description"
      className={cn(
        "text-muted-foreground [&>a:hover]:text-primary text-sm/relaxed [&>a]:underline [&>a]:underline-offset-4",
        className
      )}
      {...props}
    />
  )
}

function EmptyContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-content"
      className={cn(
        "flex w-full max-w-sm min-w-0 flex-col items-center gap-4 text-sm text-balance",
        className
      )}
      {...props}
    />
  )
}

export {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
  EmptyMedia,
}

```

---

## `src/components/ui/field.tsx`

```typescript
"use client"

import { useMemo } from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

function FieldSet({ className, ...props }: React.ComponentProps<"fieldset">) {
  return (
    <fieldset
      data-slot="field-set"
      className={cn(
        "flex flex-col gap-6",
        "has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3",
        className
      )}
      {...props}
    />
  )
}

function FieldLegend({
  className,
  variant = "legend",
  ...props
}: React.ComponentProps<"legend"> & { variant?: "legend" | "label" }) {
  return (
    <legend
      data-slot="field-legend"
      data-variant={variant}
      className={cn(
        "mb-3 font-medium",
        "data-[variant=legend]:text-base",
        "data-[variant=label]:text-sm",
        className
      )}
      {...props}
    />
  )
}

function FieldGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-group"
      className={cn(
        "group/field-group @container/field-group flex w-full flex-col gap-7 data-[slot=checkbox-group]:gap-3 [&>[data-slot=field-group]]:gap-4",
        className
      )}
      {...props}
    />
  )
}

const fieldVariants = cva(
  "group/field flex w-full gap-3 data-[invalid=true]:text-destructive",
  {
    variants: {
      orientation: {
        vertical: ["flex-col [&>*]:w-full [&>.sr-only]:w-auto"],
        horizontal: [
          "flex-row items-center",
          "[&>[data-slot=field-label]]:flex-auto",
          "has-[>[data-slot=field-content]]:items-start has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px",
        ],
        responsive: [
          "flex-col [&>*]:w-full [&>.sr-only]:w-auto @md/field-group:flex-row @md/field-group:items-center @md/field-group:[&>*]:w-auto",
          "@md/field-group:[&>[data-slot=field-label]]:flex-auto",
          "@md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px",
        ],
      },
    },
    defaultVariants: {
      orientation: "vertical",
    },
  }
)

function Field({
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof fieldVariants>) {
  return (
    <div
      role="group"
      data-slot="field"
      data-orientation={orientation}
      className={cn(fieldVariants({ orientation }), className)}
      {...props}
    />
  )
}

function FieldContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-content"
      className={cn(
        "group/field-content flex flex-1 flex-col gap-1.5 leading-snug",
        className
      )}
      {...props}
    />
  )
}

function FieldLabel({
  className,
  ...props
}: React.ComponentProps<typeof Label>) {
  return (
    <Label
      data-slot="field-label"
      className={cn(
        "group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:opacity-50",
        "has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col has-[>[data-slot=field]]:rounded-md has-[>[data-slot=field]]:border [&>*]:data-[slot=field]:p-4",
        "has-data-[state=checked]:bg-primary/5 has-data-[state=checked]:border-primary dark:has-data-[state=checked]:bg-primary/10",
        className
      )}
      {...props}
    />
  )
}

function FieldTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-label"
      className={cn(
        "flex w-fit items-center gap-2 text-sm leading-snug font-medium group-data-[disabled=true]/field:opacity-50",
        className
      )}
      {...props}
    />
  )
}

function FieldDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="field-description"
      className={cn(
        "text-muted-foreground text-sm leading-normal font-normal group-has-[[data-orientation=horizontal]]/field:text-balance",
        "last:mt-0 nth-last-2:-mt-1 [[data-variant=legend]+&]:-mt-1.5",
        "[&>a:hover]:text-primary [&>a]:underline [&>a]:underline-offset-4",
        className
      )}
      {...props}
    />
  )
}

function FieldSeparator({
  children,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  children?: React.ReactNode
}) {
  return (
    <div
      data-slot="field-separator"
      data-content={!!children}
      className={cn(
        "relative -my-2 h-5 text-sm group-data-[variant=outline]/field-group:-mb-2",
        className
      )}
      {...props}
    >
      <Separator className="absolute inset-0 top-1/2" />
      {children && (
        <span
          className="bg-background text-muted-foreground relative mx-auto block w-fit px-2"
          data-slot="field-separator-content"
        >
          {children}
        </span>
      )}
    </div>
  )
}

function FieldError({
  className,
  children,
  errors,
  ...props
}: React.ComponentProps<"div"> & {
  errors?: Array<{ message?: string } | undefined>
}) {
  const content = useMemo(() => {
    if (children) {
      return children
    }

    if (!errors?.length) {
      return null
    }

    const uniqueErrors = [
      ...new Map(errors.map((error) => [error?.message, error])).values(),
    ]

    if (uniqueErrors?.length == 1) {
      return uniqueErrors[0]?.message
    }

    return (
      <ul className="ml-4 flex list-disc flex-col gap-1">
        {uniqueErrors.map(
          (error, index) =>
            error?.message && <li key={index}>{error.message}</li>
        )}
      </ul>
    )
  }, [children, errors])

  if (!content) {
    return null
  }

  return (
    <div
      role="alert"
      data-slot="field-error"
      className={cn("text-destructive text-sm font-normal", className)}
      {...props}
    >
      {content}
    </div>
  )
}

export {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldContent,
  FieldTitle,
}

```

---

## `src/components/ui/form.tsx`

```typescript
"use client"

import * as React from "react"
import * as LabelPrimitive from "@radix-ui/react-label"
import { Slot } from "@radix-ui/react-slot"
import {
  Controller,
  FormProvider,
  useFormContext,
  useFormState,
  type ControllerProps,
  type FieldPath,
  type FieldValues,
} from "react-hook-form"

import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"

const Form = FormProvider

type FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = {
  name: TName
}

const FormFieldContext = React.createContext<FormFieldContextValue>(
  {} as FormFieldContextValue
)

const FormField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  ...props
}: ControllerProps<TFieldValues, TName>) => {
  return (
    <FormFieldContext.Provider value={{ name: props.name }}>
      <Controller {...props} />
    </FormFieldContext.Provider>
  )
}

const useFormField = () => {
  const fieldContext = React.useContext(FormFieldContext)
  const itemContext = React.useContext(FormItemContext)
  const { getFieldState } = useFormContext()
  const formState = useFormState({ name: fieldContext.name })
  const fieldState = getFieldState(fieldContext.name, formState)

  if (!fieldContext) {
    throw new Error("useFormField should be used within <FormField>")
  }

  const { id } = itemContext

  return {
    id,
    name: fieldContext.name,
    formItemId: `${id}-form-item`,
    formDescriptionId: `${id}-form-item-description`,
    formMessageId: `${id}-form-item-message`,
    ...fieldState,
  }
}

type FormItemContextValue = {
  id: string
}

const FormItemContext = React.createContext<FormItemContextValue>(
  {} as FormItemContextValue
)

function FormItem({ className, ...props }: React.ComponentProps<"div">) {
  const id = React.useId()

  return (
    <FormItemContext.Provider value={{ id }}>
      <div
        data-slot="form-item"
        className={cn("grid gap-2", className)}
        {...props}
      />
    </FormItemContext.Provider>
  )
}

function FormLabel({
  className,
  ...props
}: React.ComponentProps<typeof LabelPrimitive.Root>) {
  const { error, formItemId } = useFormField()

  return (
    <Label
      data-slot="form-label"
      data-error={!!error}
      className={cn("data-[error=true]:text-destructive", className)}
      htmlFor={formItemId}
      {...props}
    />
  )
}

function FormControl({ ...props }: React.ComponentProps<typeof Slot>) {
  const { error, formItemId, formDescriptionId, formMessageId } = useFormField()

  return (
    <Slot
      data-slot="form-control"
      id={formItemId}
      aria-describedby={
        !error
          ? `${formDescriptionId}`
          : `${formDescriptionId} ${formMessageId}`
      }
      aria-invalid={!!error}
      {...props}
    />
  )
}

function FormDescription({ className, ...props }: React.ComponentProps<"p">) {
  const { formDescriptionId } = useFormField()

  return (
    <p
      data-slot="form-description"
      id={formDescriptionId}
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  )
}

function FormMessage({ className, ...props }: React.ComponentProps<"p">) {
  const { error, formMessageId } = useFormField()
  const body = error ? String(error?.message ?? "") : props.children

  if (!body) {
    return null
  }

  return (
    <p
      data-slot="form-message"
      id={formMessageId}
      className={cn("text-destructive text-sm", className)}
      {...props}
    >
      {body}
    </p>
  )
}

export {
  useFormField,
  Form,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
  FormField,
}

```

---

## `src/components/ui/hover-card.tsx`

```typescript
"use client"

import * as React from "react"
import * as HoverCardPrimitive from "@radix-ui/react-hover-card"

import { cn } from "@/lib/utils"

function HoverCard({
  ...props
}: React.ComponentProps<typeof HoverCardPrimitive.Root>) {
  return <HoverCardPrimitive.Root data-slot="hover-card" {...props} />
}

function HoverCardTrigger({
  ...props
}: React.ComponentProps<typeof HoverCardPrimitive.Trigger>) {
  return (
    <HoverCardPrimitive.Trigger data-slot="hover-card-trigger" {...props} />
  )
}

function HoverCardContent({
  className,
  align = "center",
  sideOffset = 4,
  ...props
}: React.ComponentProps<typeof HoverCardPrimitive.Content>) {
  return (
    <HoverCardPrimitive.Portal data-slot="hover-card-portal">
      <HoverCardPrimitive.Content
        data-slot="hover-card-content"
        align={align}
        sideOffset={sideOffset}
        className={cn(
          "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-64 origin-(--radix-hover-card-content-transform-origin) rounded-md border p-4 shadow-md outline-hidden",
          className
        )}
        {...props}
      />
    </HoverCardPrimitive.Portal>
  )
}

export { HoverCard, HoverCardTrigger, HoverCardContent }

```

---

## `src/components/ui/input-group.tsx`

```typescript
"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

function InputGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-group"
      role="group"
      className={cn(
        "group/input-group border-input dark:bg-input/30 relative flex w-full items-center rounded-md border shadow-xs transition-[color,box-shadow] outline-none",
        "h-9 min-w-0 has-[>textarea]:h-auto",

        // Variants based on alignment.
        "has-[>[data-align=inline-start]]:[&>input]:pl-2",
        "has-[>[data-align=inline-end]]:[&>input]:pr-2",
        "has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>[data-align=block-start]]:[&>input]:pb-3",
        "has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-end]]:[&>input]:pt-3",

        // Focus state.
        "has-[[data-slot=input-group-control]:focus-visible]:border-ring has-[[data-slot=input-group-control]:focus-visible]:ring-ring/50 has-[[data-slot=input-group-control]:focus-visible]:ring-[3px]",

        // Error state.
        "has-[[data-slot][aria-invalid=true]]:ring-destructive/20 has-[[data-slot][aria-invalid=true]]:border-destructive dark:has-[[data-slot][aria-invalid=true]]:ring-destructive/40",

        className
      )}
      {...props}
    />
  )
}

const inputGroupAddonVariants = cva(
  "text-muted-foreground flex h-auto cursor-text items-center justify-center gap-2 py-1.5 text-sm font-medium select-none [&>svg:not([class*='size-'])]:size-4 [&>kbd]:rounded-[calc(var(--radius)-5px)] group-data-[disabled=true]/input-group:opacity-50",
  {
    variants: {
      align: {
        "inline-start":
          "order-first pl-3 has-[>button]:ml-[-0.45rem] has-[>kbd]:ml-[-0.35rem]",
        "inline-end":
          "order-last pr-3 has-[>button]:mr-[-0.45rem] has-[>kbd]:mr-[-0.35rem]",
        "block-start":
          "order-first w-full justify-start px-3 pt-3 [.border-b]:pb-3 group-has-[>input]/input-group:pt-2.5",
        "block-end":
          "order-last w-full justify-start px-3 pb-3 [.border-t]:pt-3 group-has-[>input]/input-group:pb-2.5",
      },
    },
    defaultVariants: {
      align: "inline-start",
    },
  }
)

function InputGroupAddon({
  className,
  align = "inline-start",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof inputGroupAddonVariants>) {
  return (
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={cn(inputGroupAddonVariants({ align }), className)}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("button")) {
          return
        }
        e.currentTarget.parentElement?.querySelector("input")?.focus()
      }}
      {...props}
    />
  )
}

const inputGroupButtonVariants = cva(
  "text-sm shadow-none flex gap-2 items-center",
  {
    variants: {
      size: {
        xs: "h-6 gap-1 px-2 rounded-[calc(var(--radius)-5px)] [&>svg:not([class*='size-'])]:size-3.5 has-[>svg]:px-2",
        sm: "h-8 px-2.5 gap-1.5 rounded-md has-[>svg]:px-2.5",
        "icon-xs":
          "size-6 rounded-[calc(var(--radius)-5px)] p-0 has-[>svg]:p-0",
        "icon-sm": "size-8 p-0 has-[>svg]:p-0",
      },
    },
    defaultVariants: {
      size: "xs",
    },
  }
)

function InputGroupButton({
  className,
  type = "button",
  variant = "ghost",
  size = "xs",
  ...props
}: Omit<React.ComponentProps<typeof Button>, "size"> &
  VariantProps<typeof inputGroupButtonVariants>) {
  return (
    <Button
      type={type}
      data-size={size}
      variant={variant}
      className={cn(inputGroupButtonVariants({ size }), className)}
      {...props}
    />
  )
}

function InputGroupText({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "text-muted-foreground flex items-center gap-2 text-sm [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function InputGroupInput({
  className,
  ...props
}: React.ComponentProps<"input">) {
  return (
    <Input
      data-slot="input-group-control"
      className={cn(
        "flex-1 rounded-none border-0 bg-transparent shadow-none focus-visible:ring-0 dark:bg-transparent",
        className
      )}
      {...props}
    />
  )
}

function InputGroupTextarea({
  className,
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <Textarea
      data-slot="input-group-control"
      className={cn(
        "flex-1 resize-none rounded-none border-0 bg-transparent py-3 shadow-none focus-visible:ring-0 dark:bg-transparent",
        className
      )}
      {...props}
    />
  )
}

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupInput,
  InputGroupTextarea,
}

```

---

## `src/components/ui/input-otp.tsx`

```typescript
"use client"

import * as React from "react"
import { OTPInput, OTPInputContext } from "input-otp"
import { MinusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function InputOTP({
  className,
  containerClassName,
  ...props
}: React.ComponentProps<typeof OTPInput> & {
  containerClassName?: string
}) {
  return (
    <OTPInput
      data-slot="input-otp"
      containerClassName={cn(
        "flex items-center gap-2 has-disabled:opacity-50",
        containerClassName
      )}
      className={cn("disabled:cursor-not-allowed", className)}
      {...props}
    />
  )
}

function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-group"
      className={cn("flex items-center", className)}
      {...props}
    />
  )
}

function InputOTPSlot({
  index,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  index: number
}) {
  const inputOTPContext = React.useContext(OTPInputContext)
  const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {}

  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive}
      className={cn(
        "data-[active=true]:border-ring data-[active=true]:ring-ring/50 data-[active=true]:aria-invalid:ring-destructive/20 dark:data-[active=true]:aria-invalid:ring-destructive/40 aria-invalid:border-destructive data-[active=true]:aria-invalid:border-destructive dark:bg-input/30 border-input relative flex h-9 w-9 items-center justify-center border-y border-r text-sm shadow-xs transition-all outline-none first:rounded-l-md first:border-l last:rounded-r-md data-[active=true]:z-10 data-[active=true]:ring-[3px]",
        className
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="animate-caret-blink bg-foreground h-4 w-px duration-1000" />
        </div>
      )}
    </div>
  )
}

function InputOTPSeparator({ ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="input-otp-separator" role="separator" {...props}>
      <MinusIcon />
    </div>
  )
}

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator }

```

---

## `src/components/ui/input.tsx`

```typescript
import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        className
      )}
      {...props}
    />
  )
}

export { Input }

```

---

## `src/components/ui/item.tsx`

```typescript
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Separator } from "@/components/ui/separator"

function ItemGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="list"
      data-slot="item-group"
      className={cn("group/item-group flex flex-col", className)}
      {...props}
    />
  )
}

function ItemSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="item-separator"
      orientation="horizontal"
      className={cn("my-0", className)}
      {...props}
    />
  )
}

const itemVariants = cva(
  "group/item flex items-center border border-transparent text-sm rounded-md transition-colors [a]:hover:bg-accent/50 [a]:transition-colors duration-100 flex-wrap outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline: "border-border",
        muted: "bg-muted/50",
      },
      size: {
        default: "p-4 gap-4 ",
        sm: "py-3 px-4 gap-2.5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Item({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof itemVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "div"
  return (
    <Comp
      data-slot="item"
      data-variant={variant}
      data-size={size}
      className={cn(itemVariants({ variant, size, className }))}
      {...props}
    />
  )
}

const itemMediaVariants = cva(
  "flex shrink-0 items-center justify-center gap-2 group-has-[[data-slot=item-description]]/item:self-start [&_svg]:pointer-events-none group-has-[[data-slot=item-description]]/item:translate-y-0.5",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        icon: "size-8 border rounded-sm bg-muted [&_svg:not([class*='size-'])]:size-4",
        image:
          "size-10 rounded-sm overflow-hidden [&_img]:size-full [&_img]:object-cover",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function ItemMedia({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof itemMediaVariants>) {
  return (
    <div
      data-slot="item-media"
      data-variant={variant}
      className={cn(itemMediaVariants({ variant, className }))}
      {...props}
    />
  )
}

function ItemContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-content"
      className={cn(
        "flex flex-1 flex-col gap-1 [&+[data-slot=item-content]]:flex-none",
        className
      )}
      {...props}
    />
  )
}

function ItemTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-title"
      className={cn(
        "flex w-fit items-center gap-2 text-sm leading-snug font-medium",
        className
      )}
      {...props}
    />
  )
}

function ItemDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="item-description"
      className={cn(
        "text-muted-foreground line-clamp-2 text-sm leading-normal font-normal text-balance",
        "[&>a:hover]:text-primary [&>a]:underline [&>a]:underline-offset-4",
        className
      )}
      {...props}
    />
  )
}

function ItemActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-actions"
      className={cn("flex items-center gap-2", className)}
      {...props}
    />
  )
}

function ItemHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-header"
      className={cn(
        "flex basis-full items-center justify-between gap-2",
        className
      )}
      {...props}
    />
  )
}

function ItemFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-footer"
      className={cn(
        "flex basis-full items-center justify-between gap-2",
        className
      )}
      {...props}
    />
  )
}

export {
  Item,
  ItemMedia,
  ItemContent,
  ItemActions,
  ItemGroup,
  ItemSeparator,
  ItemTitle,
  ItemDescription,
  ItemHeader,
  ItemFooter,
}

```

---

## `src/components/ui/kbd.tsx`

```typescript
import { cn } from "@/lib/utils"

function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "bg-muted text-muted-foreground pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-sm px-1 font-sans text-xs font-medium select-none",
        "[&_svg:not([class*='size-'])]:size-3",
        "[[data-slot=tooltip-content]_&]:bg-background/20 [[data-slot=tooltip-content]_&]:text-background dark:[[data-slot=tooltip-content]_&]:bg-background/10",
        className
      )}
      {...props}
    />
  )
}

function KbdGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <kbd
      data-slot="kbd-group"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  )
}

export { Kbd, KbdGroup }

```

---

## `src/components/ui/label.tsx`

```typescript
"use client"

import * as React from "react"
import * as LabelPrimitive from "@radix-ui/react-label"

import { cn } from "@/lib/utils"

function Label({
  className,
  ...props
}: React.ComponentProps<typeof LabelPrimitive.Root>) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Label }

```

---

## `src/components/ui/menubar.tsx`

```typescript
"use client"

import * as React from "react"
import * as MenubarPrimitive from "@radix-ui/react-menubar"
import { CheckIcon, ChevronRightIcon, CircleIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function Menubar({
  className,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Root>) {
  return (
    <MenubarPrimitive.Root
      data-slot="menubar"
      className={cn(
        "bg-background flex h-9 items-center gap-1 rounded-md border p-1 shadow-xs",
        className
      )}
      {...props}
    />
  )
}

function MenubarMenu({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Menu>) {
  return <MenubarPrimitive.Menu data-slot="menubar-menu" {...props} />
}

function MenubarGroup({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Group>) {
  return <MenubarPrimitive.Group data-slot="menubar-group" {...props} />
}

function MenubarPortal({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Portal>) {
  return <MenubarPrimitive.Portal data-slot="menubar-portal" {...props} />
}

function MenubarRadioGroup({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.RadioGroup>) {
  return (
    <MenubarPrimitive.RadioGroup data-slot="menubar-radio-group" {...props} />
  )
}

function MenubarTrigger({
  className,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Trigger>) {
  return (
    <MenubarPrimitive.Trigger
      data-slot="menubar-trigger"
      className={cn(
        "focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground flex items-center rounded-sm px-2 py-1 text-sm font-medium outline-hidden select-none",
        className
      )}
      {...props}
    />
  )
}

function MenubarContent({
  className,
  align = "start",
  alignOffset = -4,
  sideOffset = 8,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Content>) {
  return (
    <MenubarPortal>
      <MenubarPrimitive.Content
        data-slot="menubar-content"
        align={align}
        alignOffset={alignOffset}
        sideOffset={sideOffset}
        className={cn(
          "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 min-w-[12rem] origin-(--radix-menubar-content-transform-origin) overflow-hidden rounded-md border p-1 shadow-md",
          className
        )}
        {...props}
      />
    </MenubarPortal>
  )
}

function MenubarItem({
  className,
  inset,
  variant = "default",
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Item> & {
  inset?: boolean
  variant?: "default" | "destructive"
}) {
  return (
    <MenubarPrimitive.Item
      data-slot="menubar-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        "focus:bg-accent focus:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 dark:data-[variant=destructive]:focus:bg-destructive/20 data-[variant=destructive]:focus:text-destructive data-[variant=destructive]:*:[svg]:!text-destructive [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function MenubarCheckboxItem({
  className,
  children,
  checked,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.CheckboxItem>) {
  return (
    <MenubarPrimitive.CheckboxItem
      data-slot="menubar-checkbox-item"
      className={cn(
        "focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-xs py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      checked={checked}
      {...props}
    >
      <span className="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
        <MenubarPrimitive.ItemIndicator>
          <CheckIcon className="size-4" />
        </MenubarPrimitive.ItemIndicator>
      </span>
      {children}
    </MenubarPrimitive.CheckboxItem>
  )
}

function MenubarRadioItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.RadioItem>) {
  return (
    <MenubarPrimitive.RadioItem
      data-slot="menubar-radio-item"
      className={cn(
        "focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-xs py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <span className="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
        <MenubarPrimitive.ItemIndicator>
          <CircleIcon className="size-2 fill-current" />
        </MenubarPrimitive.ItemIndicator>
      </span>
      {children}
    </MenubarPrimitive.RadioItem>
  )
}

function MenubarLabel({
  className,
  inset,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Label> & {
  inset?: boolean
}) {
  return (
    <MenubarPrimitive.Label
      data-slot="menubar-label"
      data-inset={inset}
      className={cn(
        "px-2 py-1.5 text-sm font-medium data-[inset]:pl-8",
        className
      )}
      {...props}
    />
  )
}

function MenubarSeparator({
  className,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Separator>) {
  return (
    <MenubarPrimitive.Separator
      data-slot="menubar-separator"
      className={cn("bg-border -mx-1 my-1 h-px", className)}
      {...props}
    />
  )
}

function MenubarShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="menubar-shortcut"
      className={cn(
        "text-muted-foreground ml-auto text-xs tracking-widest",
        className
      )}
      {...props}
    />
  )
}

function MenubarSub({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Sub>) {
  return <MenubarPrimitive.Sub data-slot="menubar-sub" {...props} />
}

function MenubarSubTrigger({
  className,
  inset,
  children,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.SubTrigger> & {
  inset?: boolean
}) {
  return (
    <MenubarPrimitive.SubTrigger
      data-slot="menubar-sub-trigger"
      data-inset={inset}
      className={cn(
        "focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground flex cursor-default items-center rounded-sm px-2 py-1.5 text-sm outline-none select-none data-[inset]:pl-8",
        className
      )}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ml-auto h-4 w-4" />
    </MenubarPrimitive.SubTrigger>
  )
}

function MenubarSubContent({
  className,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.SubContent>) {
  return (
    <MenubarPrimitive.SubContent
      data-slot="menubar-sub-content"
      className={cn(
        "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 min-w-[8rem] origin-(--radix-menubar-content-transform-origin) overflow-hidden rounded-md border p-1 shadow-lg",
        className
      )}
      {...props}
    />
  )
}

export {
  Menubar,
  MenubarPortal,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarGroup,
  MenubarSeparator,
  MenubarLabel,
  MenubarItem,
  MenubarShortcut,
  MenubarCheckboxItem,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSub,
  MenubarSubTrigger,
  MenubarSubContent,
}

```

---

## `src/components/ui/navigation-menu.tsx`

```typescript
import * as React from "react"
import * as NavigationMenuPrimitive from "@radix-ui/react-navigation-menu"
import { cva } from "class-variance-authority"
import { ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function NavigationMenu({
  className,
  children,
  viewport = true,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Root> & {
  viewport?: boolean
}) {
  return (
    <NavigationMenuPrimitive.Root
      data-slot="navigation-menu"
      data-viewport={viewport}
      className={cn(
        "group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",
        className
      )}
      {...props}
    >
      {children}
      {viewport && <NavigationMenuViewport />}
    </NavigationMenuPrimitive.Root>
  )
}

function NavigationMenuList({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.List>) {
  return (
    <NavigationMenuPrimitive.List
      data-slot="navigation-menu-list"
      className={cn(
        "group flex flex-1 list-none items-center justify-center gap-1",
        className
      )}
      {...props}
    />
  )
}

function NavigationMenuItem({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Item>) {
  return (
    <NavigationMenuPrimitive.Item
      data-slot="navigation-menu-item"
      className={cn("relative", className)}
      {...props}
    />
  )
}

const navigationMenuTriggerStyle = cva(
  "group inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground disabled:pointer-events-none disabled:opacity-50 data-[state=open]:hover:bg-accent data-[state=open]:text-accent-foreground data-[state=open]:focus:bg-accent data-[state=open]:bg-accent/50 focus-visible:ring-ring/50 outline-none transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1"
)

function NavigationMenuTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Trigger>) {
  return (
    <NavigationMenuPrimitive.Trigger
      data-slot="navigation-menu-trigger"
      className={cn(navigationMenuTriggerStyle(), "group", className)}
      {...props}
    >
      {children}{" "}
      <ChevronDownIcon
        className="relative top-[1px] ml-1 size-3 transition duration-300 group-data-[state=open]:rotate-180"
        aria-hidden="true"
      />
    </NavigationMenuPrimitive.Trigger>
  )
}

function NavigationMenuContent({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Content>) {
  return (
    <NavigationMenuPrimitive.Content
      data-slot="navigation-menu-content"
      className={cn(
        "data-[motion^=from-]:animate-in data-[motion^=to-]:animate-out data-[motion^=from-]:fade-in data-[motion^=to-]:fade-out data-[motion=from-end]:slide-in-from-right-52 data-[motion=from-start]:slide-in-from-left-52 data-[motion=to-end]:slide-out-to-right-52 data-[motion=to-start]:slide-out-to-left-52 top-0 left-0 w-full p-2 pr-2.5 md:absolute md:w-auto",
        "group-data-[viewport=false]/navigation-menu:bg-popover group-data-[viewport=false]/navigation-menu:text-popover-foreground group-data-[viewport=false]/navigation-menu:data-[state=open]:animate-in group-data-[viewport=false]/navigation-menu:data-[state=closed]:animate-out group-data-[viewport=false]/navigation-menu:data-[state=closed]:zoom-out-95 group-data-[viewport=false]/navigation-menu:data-[state=open]:zoom-in-95 group-data-[viewport=false]/navigation-menu:data-[state=open]:fade-in-0 group-data-[viewport=false]/navigation-menu:data-[state=closed]:fade-out-0 group-data-[viewport=false]/navigation-menu:top-full group-data-[viewport=false]/navigation-menu:mt-1.5 group-data-[viewport=false]/navigation-menu:overflow-hidden group-data-[viewport=false]/navigation-menu:rounded-md group-data-[viewport=false]/navigation-menu:border group-data-[viewport=false]/navigation-menu:shadow group-data-[viewport=false]/navigation-menu:duration-200 **:data-[slot=navigation-menu-link]:focus:ring-0 **:data-[slot=navigation-menu-link]:focus:outline-none",
        className
      )}
      {...props}
    />
  )
}

function NavigationMenuViewport({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Viewport>) {
  return (
    <div
      className={cn(
        "absolute top-full left-0 isolate z-50 flex justify-center"
      )}
    >
      <NavigationMenuPrimitive.Viewport
        data-slot="navigation-menu-viewport"
        className={cn(
          "origin-top-center bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-90 relative mt-1.5 h-[var(--radix-navigation-menu-viewport-height)] w-full overflow-hidden rounded-md border shadow md:w-[var(--radix-navigation-menu-viewport-width)]",
          className
        )}
        {...props}
      />
    </div>
  )
}

function NavigationMenuLink({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Link>) {
  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      className={cn(
        "data-[active=true]:focus:bg-accent data-[active=true]:hover:bg-accent data-[active=true]:bg-accent/50 data-[active=true]:text-accent-foreground hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus-visible:ring-ring/50 [&_svg:not([class*='text-'])]:text-muted-foreground flex flex-col gap-1 rounded-sm p-2 text-sm transition-all outline-none focus-visible:ring-[3px] focus-visible:outline-1 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function NavigationMenuIndicator({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Indicator>) {
  return (
    <NavigationMenuPrimitive.Indicator
      data-slot="navigation-menu-indicator"
      className={cn(
        "data-[state=visible]:animate-in data-[state=hidden]:animate-out data-[state=hidden]:fade-out data-[state=visible]:fade-in top-full z-[1] flex h-1.5 items-end justify-center overflow-hidden",
        className
      )}
      {...props}
    >
      <div className="bg-border relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm shadow-md" />
    </NavigationMenuPrimitive.Indicator>
  )
}

export {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuContent,
  NavigationMenuTrigger,
  NavigationMenuLink,
  NavigationMenuIndicator,
  NavigationMenuViewport,
  navigationMenuTriggerStyle,
}

```

---

## `src/components/ui/pagination.tsx`

```typescript
import * as React from "react"
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MoreHorizontalIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button, buttonVariants } from "@/components/ui/button"

function Pagination({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      role="navigation"
      aria-label="pagination"
      data-slot="pagination"
      className={cn("mx-auto flex w-full justify-center", className)}
      {...props}
    />
  )
}

function PaginationContent({
  className,
  ...props
}: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="pagination-content"
      className={cn("flex flex-row items-center gap-1", className)}
      {...props}
    />
  )
}

function PaginationItem({ ...props }: React.ComponentProps<"li">) {
  return <li data-slot="pagination-item" {...props} />
}

type PaginationLinkProps = {
  isActive?: boolean
} & Pick<React.ComponentProps<typeof Button>, "size"> &
  React.ComponentProps<"a">

function PaginationLink({
  className,
  isActive,
  size = "icon",
  ...props
}: PaginationLinkProps) {
  return (
    <a
      aria-current={isActive ? "page" : undefined}
      data-slot="pagination-link"
      data-active={isActive}
      className={cn(
        buttonVariants({
          variant: isActive ? "outline" : "ghost",
          size,
        }),
        className
      )}
      {...props}
    />
  )
}

function PaginationPrevious({
  className,
  ...props
}: React.ComponentProps<typeof PaginationLink>) {
  return (
    <PaginationLink
      aria-label="Go to previous page"
      size="default"
      className={cn("gap-1 px-2.5 sm:pl-2.5", className)}
      {...props}
    >
      <ChevronLeftIcon />
      <span className="hidden sm:block">Previous</span>
    </PaginationLink>
  )
}

function PaginationNext({
  className,
  ...props
}: React.ComponentProps<typeof PaginationLink>) {
  return (
    <PaginationLink
      aria-label="Go to next page"
      size="default"
      className={cn("gap-1 px-2.5 sm:pr-2.5", className)}
      {...props}
    >
      <span className="hidden sm:block">Next</span>
      <ChevronRightIcon />
    </PaginationLink>
  )
}

function PaginationEllipsis({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden
      data-slot="pagination-ellipsis"
      className={cn("flex size-9 items-center justify-center", className)}
      {...props}
    >
      <MoreHorizontalIcon className="size-4" />
      <span className="sr-only">More pages</span>
    </span>
  )
}

export {
  Pagination,
  PaginationContent,
  PaginationLink,
  PaginationItem,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
}

```

---

## `src/components/ui/popover.tsx`

```typescript
"use client"

import * as React from "react"
import * as PopoverPrimitive from "@radix-ui/react-popover"

import { cn } from "@/lib/utils"

function Popover({
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Root>) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />
}

function PopoverTrigger({
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Trigger>) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />
}

function PopoverContent({
  className,
  align = "center",
  sideOffset = 4,
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Content>) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        data-slot="popover-content"
        align={align}
        sideOffset={sideOffset}
        className={cn(
          "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-72 origin-(--radix-popover-content-transform-origin) rounded-md border p-4 shadow-md outline-hidden",
          className
        )}
        {...props}
      />
    </PopoverPrimitive.Portal>
  )
}

function PopoverAnchor({
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Anchor>) {
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />
}

export { Popover, PopoverTrigger, PopoverContent, PopoverAnchor }

```

---

## `src/components/ui/progress.tsx`

```typescript
"use client"

import * as React from "react"
import * as ProgressPrimitive from "@radix-ui/react-progress"

import { cn } from "@/lib/utils"

function Progress({
  className,
  value,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root>) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      className={cn(
        "bg-primary/20 relative h-2 w-full overflow-hidden rounded-full",
        className
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className="bg-primary h-full w-full flex-1 transition-all"
        style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
      />
    </ProgressPrimitive.Root>
  )
}

export { Progress }

```

---

## `src/components/ui/radio-group.tsx`

```typescript
"use client"

import * as React from "react"
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group"
import { CircleIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function RadioGroup({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      className={cn("grid gap-3", className)}
      {...props}
    />
  )
}

function RadioGroupItem({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        "border-input text-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 aspect-square size-4 shrink-0 rounded-full border shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="relative flex items-center justify-center"
      >
        <CircleIcon className="fill-primary absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  )
}

export { RadioGroup, RadioGroupItem }

```

---

## `src/components/ui/resizable.tsx`

```typescript
"use client"

import * as React from "react"
import { GripVerticalIcon } from "lucide-react"
import * as ResizablePrimitive from "react-resizable-panels"

import { cn } from "@/lib/utils"

function ResizablePanelGroup({
  className,
  ...props
}: React.ComponentProps<typeof ResizablePrimitive.PanelGroup>) {
  return (
    <ResizablePrimitive.PanelGroup
      data-slot="resizable-panel-group"
      className={cn(
        "flex h-full w-full data-[panel-group-direction=vertical]:flex-col",
        className
      )}
      {...props}
    />
  )
}

function ResizablePanel({
  ...props
}: React.ComponentProps<typeof ResizablePrimitive.Panel>) {
  return <ResizablePrimitive.Panel data-slot="resizable-panel" {...props} />
}

function ResizableHandle({
  withHandle,
  className,
  ...props
}: React.ComponentProps<typeof ResizablePrimitive.PanelResizeHandle> & {
  withHandle?: boolean
}) {
  return (
    <ResizablePrimitive.PanelResizeHandle
      data-slot="resizable-handle"
      className={cn(
        "bg-border focus-visible:ring-ring relative flex w-px items-center justify-center after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2 focus-visible:ring-1 focus-visible:ring-offset-1 focus-visible:outline-hidden data-[panel-group-direction=vertical]:h-px data-[panel-group-direction=vertical]:w-full data-[panel-group-direction=vertical]:after:left-0 data-[panel-group-direction=vertical]:after:h-1 data-[panel-group-direction=vertical]:after:w-full data-[panel-group-direction=vertical]:after:translate-x-0 data-[panel-group-direction=vertical]:after:-translate-y-1/2 [&[data-panel-group-direction=vertical]>div]:rotate-90",
        className
      )}
      {...props}
    >
      {withHandle && (
        <div className="bg-border z-10 flex h-4 w-3 items-center justify-center rounded-xs border">
          <GripVerticalIcon className="size-2.5" />
        </div>
      )}
    </ResizablePrimitive.PanelResizeHandle>
  )
}

export { ResizablePanelGroup, ResizablePanel, ResizableHandle }

```

---

## `src/components/ui/scroll-area.tsx`

```typescript
"use client"

import * as React from "react"
import * as ScrollAreaPrimitive from "@radix-ui/react-scroll-area"

import { cn } from "@/lib/utils"

function ScrollArea({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ScrollAreaPrimitive.Root>) {
  return (
    <ScrollAreaPrimitive.Root
      data-slot="scroll-area"
      className={cn("relative", className)}
      {...props}
    >
      <ScrollAreaPrimitive.Viewport
        data-slot="scroll-area-viewport"
        className="focus-visible:ring-ring/50 size-full rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:outline-1"
      >
        {children}
      </ScrollAreaPrimitive.Viewport>
      <ScrollBar />
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  )
}

function ScrollBar({
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<typeof ScrollAreaPrimitive.ScrollAreaScrollbar>) {
  return (
    <ScrollAreaPrimitive.ScrollAreaScrollbar
      data-slot="scroll-area-scrollbar"
      orientation={orientation}
      className={cn(
        "flex touch-none p-px transition-colors select-none",
        orientation === "vertical" &&
          "h-full w-2.5 border-l border-l-transparent",
        orientation === "horizontal" &&
          "h-2.5 flex-col border-t border-t-transparent",
        className
      )}
      {...props}
    >
      <ScrollAreaPrimitive.ScrollAreaThumb
        data-slot="scroll-area-thumb"
        className="bg-border relative flex-1 rounded-full"
      />
    </ScrollAreaPrimitive.ScrollAreaScrollbar>
  )
}

export { ScrollArea, ScrollBar }

```

---

## `src/components/ui/select.tsx`

```typescript
"use client"

import * as React from "react"
import * as SelectPrimitive from "@radix-ui/react-select"
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function Select({
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Root>) {
  return <SelectPrimitive.Root data-slot="select" {...props} />
}

function SelectGroup({
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Group>) {
  return <SelectPrimitive.Group data-slot="select-group" {...props} />
}

function SelectValue({
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Value>) {
  return <SelectPrimitive.Value data-slot="select-value" {...props} />
}

function SelectTrigger({
  className,
  size = "default",
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Trigger> & {
  size?: "sm" | "default"
}) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      className={cn(
        "border-input data-[placeholder]:text-muted-foreground [&_svg:not([class*='text-'])]:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 dark:hover:bg-input/50 flex w-fit items-center justify-between gap-2 rounded-md border bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-9 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <ChevronDownIcon className="size-4 opacity-50" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
}

function SelectContent({
  className,
  children,
  position = "popper",
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="select-content"
        className={cn(
          "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border shadow-md",
          position === "popper" &&
            "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
          className
        )}
        position={position}
        {...props}
      >
        <SelectScrollUpButton />
        <SelectPrimitive.Viewport
          className={cn(
            "p-1",
            position === "popper" &&
              "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)] scroll-my-1"
          )}
        >
          {children}
        </SelectPrimitive.Viewport>
        <SelectScrollDownButton />
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  )
}

function SelectLabel({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Label>) {
  return (
    <SelectPrimitive.Label
      data-slot="select-label"
      className={cn("text-muted-foreground px-2 py-1.5 text-xs", className)}
      {...props}
    />
  )
}

function SelectItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "focus:bg-accent focus:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
        className
      )}
      {...props}
    >
      <span className="absolute right-2 flex size-3.5 items-center justify-center">
        <SelectPrimitive.ItemIndicator>
          <CheckIcon className="size-4" />
        </SelectPrimitive.ItemIndicator>
      </span>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  )
}

function SelectSeparator({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Separator>) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("bg-border pointer-events-none -mx-1 my-1 h-px", className)}
      {...props}
    />
  )
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpButton>) {
  return (
    <SelectPrimitive.ScrollUpButton
      data-slot="select-scroll-up-button"
      className={cn(
        "flex cursor-default items-center justify-center py-1",
        className
      )}
      {...props}
    >
      <ChevronUpIcon className="size-4" />
    </SelectPrimitive.ScrollUpButton>
  )
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownButton>) {
  return (
    <SelectPrimitive.ScrollDownButton
      data-slot="select-scroll-down-button"
      className={cn(
        "flex cursor-default items-center justify-center py-1",
        className
      )}
      {...props}
    >
      <ChevronDownIcon className="size-4" />
    </SelectPrimitive.ScrollDownButton>
  )
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
}

```

---

## `src/components/ui/separator.tsx`

```typescript
"use client"

import * as React from "react"
import * as SeparatorPrimitive from "@radix-ui/react-separator"

import { cn } from "@/lib/utils"

function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}: React.ComponentProps<typeof SeparatorPrimitive.Root>) {
  return (
    <SeparatorPrimitive.Root
      data-slot="separator"
      decorative={decorative}
      orientation={orientation}
      className={cn(
        "bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
        className
      )}
      {...props}
    />
  )
}

export { Separator }

```

---

## `src/components/ui/sheet.tsx`

```typescript
"use client"

import * as React from "react"
import * as SheetPrimitive from "@radix-ui/react-dialog"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function Sheet({ ...props }: React.ComponentProps<typeof SheetPrimitive.Root>) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />
}

function SheetTrigger({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Trigger>) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />
}

function SheetClose({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Close>) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />
}

function SheetPortal({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Portal>) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />
}

function SheetOverlay({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Overlay>) {
  return (
    <SheetPrimitive.Overlay
      data-slot="sheet-overlay"
      className={cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className
      )}
      {...props}
    />
  )
}

function SheetContent({
  className,
  children,
  side = "right",
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Content> & {
  side?: "top" | "right" | "bottom" | "left"
}) {
  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Content
        data-slot="sheet-content"
        className={cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out fixed z-50 flex flex-col gap-4 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500",
          side === "right" &&
            "data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm",
          side === "left" &&
            "data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm",
          side === "top" &&
            "data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top inset-x-0 top-0 h-auto border-b",
          side === "bottom" &&
            "data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom inset-x-0 bottom-0 h-auto border-t",
          className
        )}
        {...props}
      >
        {children}
        <SheetPrimitive.Close className="ring-offset-background focus:ring-ring data-[state=open]:bg-secondary absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none">
          <XIcon className="size-4" />
          <span className="sr-only">Close</span>
        </SheetPrimitive.Close>
      </SheetPrimitive.Content>
    </SheetPortal>
  )
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-header"
      className={cn("flex flex-col gap-1.5 p-4", className)}
      {...props}
    />
  )
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn("mt-auto flex flex-col gap-2 p-4", className)}
      {...props}
    />
  )
}

function SheetTitle({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Title>) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn("text-foreground font-semibold", className)}
      {...props}
    />
  )
}

function SheetDescription({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Description>) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  )
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
}

```

---

## `src/components/ui/sidebar.tsx`

```typescript
"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, VariantProps } from "class-variance-authority"
import { PanelLeftIcon } from "lucide-react"

import { useIsMobile } from "@/hooks/use-mobile"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const SIDEBAR_COOKIE_NAME = "sidebar_state"
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7
const SIDEBAR_WIDTH = "16rem"
const SIDEBAR_WIDTH_MOBILE = "18rem"
const SIDEBAR_WIDTH_ICON = "3rem"
const SIDEBAR_KEYBOARD_SHORTCUT = "b"

type SidebarContextProps = {
  state: "expanded" | "collapsed"
  open: boolean
  setOpen: (open: boolean) => void
  openMobile: boolean
  setOpenMobile: (open: boolean) => void
  isMobile: boolean
  toggleSidebar: () => void
}

const SidebarContext = React.createContext<SidebarContextProps | null>(null)

function useSidebar() {
  const context = React.useContext(SidebarContext)
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.")
  }

  return context
}

function SidebarProvider({
  defaultOpen = true,
  open: openProp,
  onOpenChange: setOpenProp,
  className,
  style,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  const isMobile = useIsMobile()
  const [openMobile, setOpenMobile] = React.useState(false)

  // This is the internal state of the sidebar.
  // We use openProp and setOpenProp for control from outside the component.
  const [_open, _setOpen] = React.useState(defaultOpen)
  const open = openProp ?? _open
  const setOpen = React.useCallback(
    (value: boolean | ((value: boolean) => boolean)) => {
      const openState = typeof value === "function" ? value(open) : value
      if (setOpenProp) {
        setOpenProp(openState)
      } else {
        _setOpen(openState)
      }

      // This sets the cookie to keep the sidebar state.
      document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`
    },
    [setOpenProp, open]
  )

  // Helper to toggle the sidebar.
  const toggleSidebar = React.useCallback(() => {
    return isMobile ? setOpenMobile((open) => !open) : setOpen((open) => !open)
  }, [isMobile, setOpen, setOpenMobile])

  // Adds a keyboard shortcut to toggle the sidebar.
  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === SIDEBAR_KEYBOARD_SHORTCUT &&
        (event.metaKey || event.ctrlKey)
      ) {
        event.preventDefault()
        toggleSidebar()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [toggleSidebar])

  // We add a state so that we can do data-state="expanded" or "collapsed".
  // This makes it easier to style the sidebar with Tailwind classes.
  const state = open ? "expanded" : "collapsed"

  const contextValue = React.useMemo<SidebarContextProps>(
    () => ({
      state,
      open,
      setOpen,
      isMobile,
      openMobile,
      setOpenMobile,
      toggleSidebar,
    }),
    [state, open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar]
  )

  return (
    <SidebarContext.Provider value={contextValue}>
      <TooltipProvider delayDuration={0}>
        <div
          data-slot="sidebar-wrapper"
          style={
            {
              "--sidebar-width": SIDEBAR_WIDTH,
              "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
              ...style,
            } as React.CSSProperties
          }
          className={cn(
            "group/sidebar-wrapper has-data-[variant=inset]:bg-sidebar flex min-h-svh w-full",
            className
          )}
          {...props}
        >
          {children}
        </div>
      </TooltipProvider>
    </SidebarContext.Provider>
  )
}

function Sidebar({
  side = "left",
  variant = "sidebar",
  collapsible = "offcanvas",
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  side?: "left" | "right"
  variant?: "sidebar" | "floating" | "inset"
  collapsible?: "offcanvas" | "icon" | "none"
}) {
  const { isMobile, state, openMobile, setOpenMobile } = useSidebar()

  if (collapsible === "none") {
    return (
      <div
        data-slot="sidebar"
        className={cn(
          "bg-sidebar text-sidebar-foreground flex h-full w-(--sidebar-width) flex-col",
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }

  if (isMobile) {
    return (
      <Sheet open={openMobile} onOpenChange={setOpenMobile} {...props}>
        <SheetContent
          data-sidebar="sidebar"
          data-slot="sidebar"
          data-mobile="true"
          className="bg-sidebar text-sidebar-foreground w-(--sidebar-width) p-0 [&>button]:hidden"
          style={
            {
              "--sidebar-width": SIDEBAR_WIDTH_MOBILE,
            } as React.CSSProperties
          }
          side={side}
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Sidebar</SheetTitle>
            <SheetDescription>Displays the mobile sidebar.</SheetDescription>
          </SheetHeader>
          <div className="flex h-full w-full flex-col">{children}</div>
        </SheetContent>
      </Sheet>
    )
  }

  return (
    <div
      className="group peer text-sidebar-foreground hidden md:block"
      data-state={state}
      data-collapsible={state === "collapsed" ? collapsible : ""}
      data-variant={variant}
      data-side={side}
      data-slot="sidebar"
    >
      {/* This is what handles the sidebar gap on desktop */}
      <div
        data-slot="sidebar-gap"
        className={cn(
          "relative w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-linear",
          "group-data-[collapsible=offcanvas]:w-0",
          "group-data-[side=right]:rotate-180",
          variant === "floating" || variant === "inset"
            ? "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]"
            : "group-data-[collapsible=icon]:w-(--sidebar-width-icon)"
        )}
      />
      <div
        data-slot="sidebar-container"
        className={cn(
          "fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-200 ease-linear md:flex",
          side === "left"
            ? "left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]"
            : "right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]",
          // Adjust the padding for floating and inset variants.
          variant === "floating" || variant === "inset"
            ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]"
            : "group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[side=left]:border-r group-data-[side=right]:border-l",
          className
        )}
        {...props}
      >
        <div
          data-sidebar="sidebar"
          data-slot="sidebar-inner"
          className="bg-sidebar group-data-[variant=floating]:border-sidebar-border flex h-full w-full flex-col group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:border group-data-[variant=floating]:shadow-sm"
        >
          {children}
        </div>
      </div>
    </div>
  )
}

function SidebarTrigger({
  className,
  onClick,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { toggleSidebar } = useSidebar()

  return (
    <Button
      data-sidebar="trigger"
      data-slot="sidebar-trigger"
      variant="ghost"
      size="icon"
      className={cn("size-7", className)}
      onClick={(event) => {
        onClick?.(event)
        toggleSidebar()
      }}
      {...props}
    >
      <PanelLeftIcon />
      <span className="sr-only">Toggle Sidebar</span>
    </Button>
  )
}

function SidebarRail({ className, ...props }: React.ComponentProps<"button">) {
  const { toggleSidebar } = useSidebar()

  return (
    <button
      data-sidebar="rail"
      data-slot="sidebar-rail"
      aria-label="Toggle Sidebar"
      tabIndex={-1}
      onClick={toggleSidebar}
      title="Toggle Sidebar"
      className={cn(
        "hover:after:bg-sidebar-border absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 transition-all ease-linear group-data-[side=left]:-right-4 group-data-[side=right]:left-0 after:absolute after:inset-y-0 after:left-1/2 after:w-[2px] sm:flex",
        "in-data-[side=left]:cursor-w-resize in-data-[side=right]:cursor-e-resize",
        "[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize",
        "hover:group-data-[collapsible=offcanvas]:bg-sidebar group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full",
        "[[data-side=left][data-collapsible=offcanvas]_&]:-right-2",
        "[[data-side=right][data-collapsible=offcanvas]_&]:-left-2",
        className
      )}
      {...props}
    />
  )
}

function SidebarInset({ className, ...props }: React.ComponentProps<"main">) {
  return (
    <main
      data-slot="sidebar-inset"
      className={cn(
        "bg-background relative flex w-full flex-1 flex-col",
        "md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow-sm md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2",
        className
      )}
      {...props}
    />
  )
}

function SidebarInput({
  className,
  ...props
}: React.ComponentProps<typeof Input>) {
  return (
    <Input
      data-slot="sidebar-input"
      data-sidebar="input"
      className={cn("bg-background h-8 w-full shadow-none", className)}
      {...props}
    />
  )
}

function SidebarHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-header"
      data-sidebar="header"
      className={cn("flex flex-col gap-2 p-2", className)}
      {...props}
    />
  )
}

function SidebarFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-footer"
      data-sidebar="footer"
      className={cn("flex flex-col gap-2 p-2", className)}
      {...props}
    />
  )
}

function SidebarSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="sidebar-separator"
      data-sidebar="separator"
      className={cn("bg-sidebar-border mx-2 w-auto", className)}
      {...props}
    />
  )
}

function SidebarContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-content"
      data-sidebar="content"
      className={cn(
        "flex min-h-0 flex-1 flex-col gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden",
        className
      )}
      {...props}
    />
  )
}

function SidebarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group"
      data-sidebar="group"
      className={cn("relative flex w-full min-w-0 flex-col p-2", className)}
      {...props}
    />
  )
}

function SidebarGroupLabel({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"div"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "div"

  return (
    <Comp
      data-slot="sidebar-group-label"
      data-sidebar="group-label"
      className={cn(
        "text-sidebar-foreground/70 ring-sidebar-ring flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium outline-hidden transition-[margin,opacity] duration-200 ease-linear focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
        "group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0",
        className
      )}
      {...props}
    />
  )
}

function SidebarGroupAction({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="sidebar-group-action"
      data-sidebar="group-action"
      className={cn(
        "text-sidebar-foreground ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground absolute top-3.5 right-3 flex aspect-square w-5 items-center justify-center rounded-md p-0 outline-hidden transition-transform focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
        // Increases the hit area of the button on mobile.
        "after:absolute after:-inset-2 md:after:hidden",
        "group-data-[collapsible=icon]:hidden",
        className
      )}
      {...props}
    />
  )
}

function SidebarGroupContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group-content"
      data-sidebar="group-content"
      className={cn("w-full text-sm", className)}
      {...props}
    />
  )
}

function SidebarMenu({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="sidebar-menu"
      data-sidebar="menu"
      className={cn("flex w-full min-w-0 flex-col gap-1", className)}
      {...props}
    />
  )
}

function SidebarMenuItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="sidebar-menu-item"
      data-sidebar="menu-item"
      className={cn("group/menu-item relative", className)}
      {...props}
    />
  )
}

const sidebarMenuButtonVariants = cva(
  "peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm outline-hidden ring-sidebar-ring transition-[width,height,padding] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 group-has-data-[sidebar=menu-action]/menu-item:pr-8 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2! [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
        outline:
          "bg-background shadow-[0_0_0_1px_hsl(var(--sidebar-border))] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-[0_0_0_1px_hsl(var(--sidebar-accent))]",
      },
      size: {
        default: "h-8 text-sm",
        sm: "h-7 text-xs",
        lg: "h-12 text-sm group-data-[collapsible=icon]:p-0!",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function SidebarMenuButton({
  asChild = false,
  isActive = false,
  variant = "default",
  size = "default",
  tooltip,
  className,
  ...props
}: React.ComponentProps<"button"> & {
  asChild?: boolean
  isActive?: boolean
  tooltip?: string | React.ComponentProps<typeof TooltipContent>
} & VariantProps<typeof sidebarMenuButtonVariants>) {
  const Comp = asChild ? Slot : "button"
  const { isMobile, state } = useSidebar()

  const button = (
    <Comp
      data-slot="sidebar-menu-button"
      data-sidebar="menu-button"
      data-size={size}
      data-active={isActive}
      className={cn(sidebarMenuButtonVariants({ variant, size }), className)}
      {...props}
    />
  )

  if (!tooltip) {
    return button
  }

  if (typeof tooltip === "string") {
    tooltip = {
      children: tooltip,
    }
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent
        side="right"
        align="center"
        hidden={state !== "collapsed" || isMobile}
        {...tooltip}
      />
    </Tooltip>
  )
}

function SidebarMenuAction({
  className,
  asChild = false,
  showOnHover = false,
  ...props
}: React.ComponentProps<"button"> & {
  asChild?: boolean
  showOnHover?: boolean
}) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="sidebar-menu-action"
      data-sidebar="menu-action"
      className={cn(
        "text-sidebar-foreground ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground peer-hover/menu-button:text-sidebar-accent-foreground absolute top-1.5 right-1 flex aspect-square w-5 items-center justify-center rounded-md p-0 outline-hidden transition-transform focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
        // Increases the hit area of the button on mobile.
        "after:absolute after:-inset-2 md:after:hidden",
        "peer-data-[size=sm]/menu-button:top-1",
        "peer-data-[size=default]/menu-button:top-1.5",
        "peer-data-[size=lg]/menu-button:top-2.5",
        "group-data-[collapsible=icon]:hidden",
        showOnHover &&
          "peer-data-[active=true]/menu-button:text-sidebar-accent-foreground group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 data-[state=open]:opacity-100 md:opacity-0",
        className
      )}
      {...props}
    />
  )
}

function SidebarMenuBadge({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-menu-badge"
      data-sidebar="menu-badge"
      className={cn(
        "text-sidebar-foreground pointer-events-none absolute right-1 flex h-5 min-w-5 items-center justify-center rounded-md px-1 text-xs font-medium tabular-nums select-none",
        "peer-hover/menu-button:text-sidebar-accent-foreground peer-data-[active=true]/menu-button:text-sidebar-accent-foreground",
        "peer-data-[size=sm]/menu-button:top-1",
        "peer-data-[size=default]/menu-button:top-1.5",
        "peer-data-[size=lg]/menu-button:top-2.5",
        "group-data-[collapsible=icon]:hidden",
        className
      )}
      {...props}
    />
  )
}

function SidebarMenuSkeleton({
  className,
  showIcon = false,
  ...props
}: React.ComponentProps<"div"> & {
  showIcon?: boolean
}) {
  // Random width between 50 to 90%.
  const width = React.useMemo(() => {
    return `${Math.floor(Math.random() * 40) + 50}%`
  }, [])

  return (
    <div
      data-slot="sidebar-menu-skeleton"
      data-sidebar="menu-skeleton"
      className={cn("flex h-8 items-center gap-2 rounded-md px-2", className)}
      {...props}
    >
      {showIcon && (
        <Skeleton
          className="size-4 rounded-md"
          data-sidebar="menu-skeleton-icon"
        />
      )}
      <Skeleton
        className="h-4 max-w-(--skeleton-width) flex-1"
        data-sidebar="menu-skeleton-text"
        style={
          {
            "--skeleton-width": width,
          } as React.CSSProperties
        }
      />
    </div>
  )
}

function SidebarMenuSub({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="sidebar-menu-sub"
      data-sidebar="menu-sub"
      className={cn(
        "border-sidebar-border mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l px-2.5 py-0.5",
        "group-data-[collapsible=icon]:hidden",
        className
      )}
      {...props}
    />
  )
}

function SidebarMenuSubItem({
  className,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="sidebar-menu-sub-item"
      data-sidebar="menu-sub-item"
      className={cn("group/menu-sub-item relative", className)}
      {...props}
    />
  )
}

function SidebarMenuSubButton({
  asChild = false,
  size = "md",
  isActive = false,
  className,
  ...props
}: React.ComponentProps<"a"> & {
  asChild?: boolean
  size?: "sm" | "md"
  isActive?: boolean
}) {
  const Comp = asChild ? Slot : "a"

  return (
    <Comp
      data-slot="sidebar-menu-sub-button"
      data-sidebar="menu-sub-button"
      data-size={size}
      data-active={isActive}
      className={cn(
        "text-sidebar-foreground ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground active:bg-sidebar-accent active:text-sidebar-accent-foreground [&>svg]:text-sidebar-accent-foreground flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-md px-2 outline-hidden focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0",
        "data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground",
        size === "sm" && "text-xs",
        size === "md" && "text-sm",
        "group-data-[collapsible=icon]:hidden",
        className
      )}
      {...props}
    />
  )
}

export {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
}

```

---

## `src/components/ui/skeleton.tsx`

```typescript
import { cn } from "@/lib/utils"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("bg-accent animate-pulse rounded-md", className)}
      {...props}
    />
  )
}

export { Skeleton }

```

---

## `src/components/ui/slider.tsx`

```typescript
"use client"

import * as React from "react"
import * as SliderPrimitive from "@radix-ui/react-slider"

import { cn } from "@/lib/utils"

function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  ...props
}: React.ComponentProps<typeof SliderPrimitive.Root>) {
  const _values = React.useMemo(
    () =>
      Array.isArray(value)
        ? value
        : Array.isArray(defaultValue)
          ? defaultValue
          : [min, max],
    [value, defaultValue, min, max]
  )

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      className={cn(
        "relative flex w-full touch-none items-center select-none data-[disabled]:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col",
        className
      )}
      {...props}
    >
      <SliderPrimitive.Track
        data-slot="slider-track"
        className={cn(
          "bg-muted relative grow overflow-hidden rounded-full data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5"
        )}
      >
        <SliderPrimitive.Range
          data-slot="slider-range"
          className={cn(
            "bg-primary absolute data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full"
          )}
        />
      </SliderPrimitive.Track>
      {Array.from({ length: _values.length }, (_, index) => (
        <SliderPrimitive.Thumb
          data-slot="slider-thumb"
          key={index}
          className="border-primary bg-background ring-ring/50 block size-4 shrink-0 rounded-full border shadow-sm transition-[color,box-shadow] hover:ring-4 focus-visible:ring-4 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50"
        />
      ))}
    </SliderPrimitive.Root>
  )
}

export { Slider }

```

---

## `src/components/ui/sonner.tsx`

```typescript
"use client"

import { useTheme } from "next-themes"
import { Toaster as Sonner, ToasterProps } from "sonner"

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

export { Toaster }

```

---

## `src/components/ui/spinner.tsx`

```typescript
import { Loader2Icon } from "lucide-react"

import { cn } from "@/lib/utils"

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <Loader2Icon
      role="status"
      aria-label="Loading"
      className={cn("size-4 animate-spin", className)}
      {...props}
    />
  )
}

export { Spinner }

```

---

## `src/components/ui/switch.tsx`

```typescript
"use client"

import * as React from "react"
import * as SwitchPrimitive from "@radix-ui/react-switch"

import { cn } from "@/lib/utils"

function Switch({
  className,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "peer data-[state=checked]:bg-primary data-[state=unchecked]:bg-input focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-input/80 inline-flex h-[1.15rem] w-8 shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "bg-background dark:data-[state=unchecked]:bg-foreground dark:data-[state=checked]:bg-primary-foreground pointer-events-none block size-4 rounded-full ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0"
        )}
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }

```

---

## `src/components/ui/table.tsx`

```typescript
"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div
      data-slot="table-container"
      className="relative w-full overflow-x-auto"
    >
      <table
        data-slot="table"
        className={cn("w-full caption-bottom text-sm", className)}
        {...props}
      />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn("[&_tr]:border-b", className)}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn("[&_tr:last-child]:border-0", className)}
      {...props}
    />
  )
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "bg-muted/50 border-t font-medium [&>tr]:last:border-b-0",
        className
      )}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors",
        className
      )}
      {...props}
    />
  )
}

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "text-foreground h-10 px-2 text-left align-middle font-medium whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
        className
      )}
      {...props}
    />
  )
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
        className
      )}
      {...props}
    />
  )
}

function TableCaption({
  className,
  ...props
}: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("text-muted-foreground mt-4 text-sm", className)}
      {...props}
    />
  )
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
}

```

---

## `src/components/ui/tabs.tsx`

```typescript
"use client"

import * as React from "react"
import * as TabsPrimitive from "@radix-ui/react-tabs"

import { cn } from "@/lib/utils"

function Tabs({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      className={cn("flex flex-col gap-2", className)}
      {...props}
    />
  )
}

function TabsList({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn(
        "bg-muted text-muted-foreground inline-flex h-9 w-fit items-center justify-center rounded-lg p-[3px]",
        className
      )}
      {...props}
    />
  )
}

function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "data-[state=active]:bg-background dark:data-[state=active]:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 text-foreground dark:text-muted-foreground inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:shadow-sm [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("flex-1 outline-none", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent }

```

---

## `src/components/ui/textarea.tsx`

```typescript
import * as React from "react"

import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }

```

---

## `src/components/ui/toggle-group.tsx`

```typescript
"use client"

import * as React from "react"
import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group"
import { type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { toggleVariants } from "@/components/ui/toggle"

const ToggleGroupContext = React.createContext<
  VariantProps<typeof toggleVariants>
>({
  size: "default",
  variant: "default",
})

function ToggleGroup({
  className,
  variant,
  size,
  children,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Root> &
  VariantProps<typeof toggleVariants>) {
  return (
    <ToggleGroupPrimitive.Root
      data-slot="toggle-group"
      data-variant={variant}
      data-size={size}
      className={cn(
        "group/toggle-group flex w-fit items-center rounded-md data-[variant=outline]:shadow-xs",
        className
      )}
      {...props}
    >
      <ToggleGroupContext.Provider value={{ variant, size }}>
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive.Root>
  )
}

function ToggleGroupItem({
  className,
  children,
  variant,
  size,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Item> &
  VariantProps<typeof toggleVariants>) {
  const context = React.useContext(ToggleGroupContext)

  return (
    <ToggleGroupPrimitive.Item
      data-slot="toggle-group-item"
      data-variant={context.variant || variant}
      data-size={context.size || size}
      className={cn(
        toggleVariants({
          variant: context.variant || variant,
          size: context.size || size,
        }),
        "min-w-0 flex-1 shrink-0 rounded-none shadow-none first:rounded-l-md last:rounded-r-md focus:z-10 focus-visible:z-10 data-[variant=outline]:border-l-0 data-[variant=outline]:first:border-l",
        className
      )}
      {...props}
    >
      {children}
    </ToggleGroupPrimitive.Item>
  )
}

export { ToggleGroup, ToggleGroupItem }

```

---

## `src/components/ui/toggle.tsx`

```typescript
"use client"

import * as React from "react"
import * as TogglePrimitive from "@radix-ui/react-toggle"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const toggleVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium hover:bg-muted hover:text-muted-foreground disabled:pointer-events-none disabled:opacity-50 data-[state=on]:bg-accent data-[state=on]:text-accent-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0 focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] outline-none transition-[color,box-shadow] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive whitespace-nowrap",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline:
          "border border-input bg-transparent shadow-xs hover:bg-accent hover:text-accent-foreground",
      },
      size: {
        default: "h-9 px-2 min-w-9",
        sm: "h-8 px-1.5 min-w-8",
        lg: "h-10 px-2.5 min-w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Toggle({
  className,
  variant,
  size,
  ...props
}: React.ComponentProps<typeof TogglePrimitive.Root> &
  VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive.Root
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Toggle, toggleVariants }

```

---

## `src/components/ui/tooltip.tsx`

```typescript
"use client"

import * as React from "react"
import * as TooltipPrimitive from "@radix-ui/react-tooltip"

import { cn } from "@/lib/utils"

function TooltipProvider({
  delayDuration = 0,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Provider>) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delayDuration={delayDuration}
      {...props}
    />
  )
}

function Tooltip({
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Root>) {
  return (
    <TooltipProvider>
      <TooltipPrimitive.Root data-slot="tooltip" {...props} />
    </TooltipProvider>
  )
}

function TooltipTrigger({
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Trigger>) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
}

function TooltipContent({
  className,
  sideOffset = 0,
  children,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Content>) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        className={cn(
          "bg-primary text-primary-foreground animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-fit origin-(--radix-tooltip-content-transform-origin) rounded-md px-3 py-1.5 text-xs text-balance",
          className
        )}
        {...props}
      >
        {children}
        <TooltipPrimitive.Arrow className="bg-primary fill-primary z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-[2px]" />
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }

```

---

## `src/hooks/use-mobile.ts`

```typescript
import * as React from "react"

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }
    mql.addEventListener("change", onChange)
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    return () => mql.removeEventListener("change", onChange)
  }, [])

  return !!isMobile
}

```

---

## `src/lib/api.ts`

```typescript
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

```

---

## `src/lib/hooks/use-mobile.tsx`

```typescript
import * as React from 'react';

const MOBILE_BREAKPOINT = 768;

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(
    undefined,
  );

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };
    mql.addEventListener('change', onChange);
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  return !!isMobile;
}

```

---

## `src/lib/leadExport.ts`

```typescript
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

```

---

## `src/lib/pdfGenerator.ts`

```typescript
"use client";

import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { InvoiceTemplate } from '../components/InvoiceTemplate';
import { QuoteTemplate } from '../components/QuoteTemplate';
import type { Invoice, Quote, BusinessProfile } from '../types';

declare const html2canvas: any;
declare const jspdf: { jsPDF: any };

async function convertImagesToBase64(element: HTMLElement): Promise<void> {
  const images = element.querySelectorAll('img');
  const promises = Array.from(images).map(async (img) => {
    if (!img.src || img.src.startsWith('data:')) return;

    try {
      const response = await fetch(img.src);
      const blob = await response.blob();
      const base64 = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(blob);
      });
      img.src = base64;
    } catch (err) {
      console.warn('Could not convert image to base64:', err.src);
    }
  });

  await Promise.all(promises);
}

export async function generateInvoicePDF(
  invoice: Invoice,
  businessProfile: BusinessProfile | null,
  filename: string
) {
  const container = document.createElement('div');
  container.style.position = 'absolute';
  container.style.left = '-9999px';
  container.style.top = '0';
  container.style.width = '800px';
  document.body.appendChild(container);

  try {
    const root = createRoot(container);

    await new Promise<void>((resolve) => {
      root.render(createElement(InvoiceTemplate, { invoice, businessProfile }));
      setTimeout(() => resolve(), 100);
    });

    await convertImagesToBase64(container);
    await new Promise(resolve => setTimeout(resolve, 200));

    const canvas = await html2canvas(container, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      logging: false,
      backgroundColor: '#ffffff',
      width: 800,
      windowWidth: 800,
    });

    root.unmount();
    document.body.removeChild(container);

    const imgData = canvas.toDataURL('image/png');
    const { jsPDF } = jspdf;
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const imgWidth = 210;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= 297;

    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= 297;
    }

    pdf.save(filename);
  } catch (error) {
    console.error('Error generating PDF:', error);
    if (container.parentNode) {
      document.body.removeChild(container);
    }
    throw error;
  }
}

export async function generateQuotePDF(
  quote: Quote,
  businessProfile: BusinessProfile | null,
  filename: string
) {
  const container = document.createElement('div');
  container.style.position = 'absolute';
  container.style.left = '-9999px';
  container.style.top = '0';
  container.style.width = '800px';
  document.body.appendChild(container);

  try {
    const root = createRoot(container);

    await new Promise<void>((resolve) => {
      root.render(createElement(QuoteTemplate, { quote, businessProfile }));
      setTimeout(() => resolve(), 100);
    });

    await convertImagesToBase64(container);
    await new Promise(resolve => setTimeout(resolve, 200));

    const canvas = await html2canvas(container, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      logging: false,
      backgroundColor: '#ffffff',
      width: 800,
      windowWidth: 800,
    });

    root.unmount();
    document.body.removeChild(container);

    const imgData = canvas.toDataURL('image/png');
    const { jsPDF } = jspdf;
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const imgWidth = 210;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= 297;

    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= 297;
    }

    pdf.save(filename);
  } catch (error) {
    console.error('Error generating PDF:', error);
    if (container.parentNode) {
      document.body.removeChild(container);
    }
    throw error;
  }
}

```

---

## `src/lib/supabase.ts`

```typescript
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

```

---

## `src/lib/utils.ts`

```typescript
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import { formatDistanceToNow, format, isThisMonth } from 'date-fns';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function generateId(): string {
  return crypto.randomUUID();
}

export function formatRelativeTime(date: string | Date): string {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
}

export function formatDate(date: string | Date): string {
  return format(new Date(date), 'MMM d, yyyy');
}

export function formatDateTime(date: string | Date): string {
  return format(new Date(date), 'MMM d, yyyy h:mm a');
}

export function isCurrentMonth(date: string | Date): boolean {
  return isThisMonth(new Date(date));
}

export function generateEmbedCode(formId: string): string {
  if (typeof window === 'undefined') return '';
  const baseUrl = window.location.origin;
  return `<iframe src="${baseUrl}/forms/${formId}/embed" width="100%" height="500" frameborder="0"></iframe>`;
}

```

---

## `src/lib/webhook.ts`

```typescript
const MAKE_WEBHOOK_URL = 'https://hook.us2.make.com/xmgosutc7sywyytfxuvwtgcd8cbeo191';

interface WebhookLeadData {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  company: string;
  job_title: string;
  zip_code?: string;
  service_type?: string;
  address?: string;
  booking_date?: string;
  booking_time?: string;
  lead_source?: string;
  source: string;
  status: string;
  created_at: string;
}

export async function sendLeadToMake(leadData: WebhookLeadData): Promise<void> {
  try {
    await fetch(MAKE_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...leadData,
        app_url: typeof window !== 'undefined' ? window.location.origin : '',
      }),
    });
  } catch (error) {
    console.error('Failed to send lead to Make.com:', error);
  }
}

```

---

## `src/types/index.ts`

```typescript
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

```

---

## `src/visual-edits/VisualEditsMessenger.tsx`

```typescript
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState, useRef } from "react";

export const CHANNEL = "ORCHIDS_HOVER_v1" as const;
const VISUAL_EDIT_MODE_KEY = "orchids_visual_edit_mode" as const;
const FOCUSED_ELEMENT_KEY = "orchids_focused_element" as const;

// Deduplicate helper for high-frequency traffic (HIT / FOCUS_MOVED / SCROLL)
// -----------------------------------------------------------------------------
let _orchidsLastMsg = "";
const postMessageDedup = (data: any) => {
  try {
    const key = JSON.stringify(data);
    if (key === _orchidsLastMsg) return; // identical – drop
    _orchidsLastMsg = key;
  } catch {
    // if stringify fails, fall through
  }
  window.parent.postMessage(data, "*");
};

export type ParentToChild =
  | { type: typeof CHANNEL; msg: "POINTER"; x: number; y: number }
  | { type: typeof CHANNEL; msg: "VISUAL_EDIT_MODE"; active: boolean }
  | { type: typeof CHANNEL; msg: "SCROLL"; dx: number; dy: number }
  | { type: typeof CHANNEL; msg: "CLEAR_INLINE_STYLES"; elementId: string }
  | {
      type: typeof CHANNEL;
      msg: "PREVIEW_FONT";
      elementId: string;
      fontFamily: string;
    }
  | {
      type: typeof CHANNEL;
      msg: "RESIZE_ELEMENT";
      elementId: string;
      width: number;
      height: number;
    }
  | {
      type: typeof CHANNEL;
      msg: "SHOW_ELEMENT_HOVER";
      elementId: string | null;
    };

export type ChildToParent =
  | {
      type: typeof CHANNEL;
      msg: "HIT";
      id: string | null;
      tag: string | null;
      rect: { top: number; left: number; width: number; height: number } | null;
    }
  | {
      type: typeof CHANNEL;
      msg: "ELEMENT_CLICKED";
      id: string | null;
      tag: string | null;
      rect: { top: number; left: number; width: number; height: number };
      clickPosition: { x: number; y: number };
      isEditable?: boolean;
      currentStyles?: {
        fontSize?: string;
        color?: string;
        fontWeight?: string;
        fontStyle?: string;
        textDecoration?: string;
        textAlign?: string;
        lineHeight?: string;
        letterSpacing?: string;
        paddingLeft?: string;
        paddingRight?: string;
        paddingTop?: string;
        paddingBottom?: string;
        marginLeft?: string;
        marginRight?: string;
        marginTop?: string;
        marginBottom?: string;
        backgroundColor?: string;
        backgroundImage?: string;
        borderRadius?: string;
        fontFamily?: string;
        opacity?: string;
        display?: string;
        flexDirection?: string;
        alignItems?: string;
        justifyContent?: string;
        gap?: string;
      };
      className?: string;
      src?: string;
    }
  | { type: typeof CHANNEL; msg: "SCROLL_STARTED" }
  | { type: typeof CHANNEL; msg: "SCROLL_STOPPED" }
  | {
      type: typeof CHANNEL;
      msg: "TEXT_CHANGED";
      id: string;
      oldText: string;
      newText: string;
      filePath: string;
      line: number;
      column: number;
    }
  | {
      type: typeof CHANNEL;
      msg: "STYLE_CHANGED";
      id: string;
      styles: Record<string, string>;
      filePath: string;
      line: number;
      column: number;
    }
  | {
      type: typeof CHANNEL;
      msg: "STYLE_BLUR";
      id: string;
      styles: Record<string, string>;
      filePath: string;
      line: number;
      column: number;
      className: string;
    }
  | {
      type: typeof CHANNEL;
      msg: "IMAGE_BLUR";
      id: string;
      oldSrc: string;
      newSrc: string;
      filePath: string;
      line: number;
      column: number;
    }
  | {
      type: typeof CHANNEL;
      msg: "FOCUS_MOVED";
      id: string;
      rect: { top: number; left: number; width: number; height: number };
    }
  | { type: typeof CHANNEL; msg: "VISUAL_EDIT_MODE_ACK"; active: boolean }
  | { type: typeof CHANNEL; msg: "VISUAL_EDIT_MODE_RESTORED"; active: boolean };

type Box = null | { top: number; left: number; width: number; height: number };

const BOX_PADDING = 4; // Pixels to expand the box on each side

// Helper to check if element can be made contentEditable
const isTextEditable = (element: HTMLElement): boolean => {
  const tagName = element.tagName.toLowerCase();
  // Elements that typically contain text and can be made contentEditable
  const editableTags = [
    "p",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "span",
    "div",
    "li",
    "td",
    "th",
    "label",
    "a",
    "button",
  ];

  // Check if it's already contentEditable or an input/textarea
  if (
    element.contentEditable === "true" ||
    tagName === "input" ||
    tagName === "textarea"
  ) {
    return true;
  }

  // Allow editing if element contains text and is an editable tag
  // Only allow editing if element has at most 1 child OR has direct text content
  if (editableTags.includes(tagName) && element.textContent?.trim()) {
    // Check if element has direct text nodes (not just text from children)
    const hasDirectText = Array.from(element.childNodes).some(
      (node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim()
    );

    // Allow editing if:
    // 1. Element has no children (pure text element)
    // 2. Element has 1 or fewer children AND has direct text content
    if (
      element.childElementCount === 0 ||
      (element.childElementCount <= 1 && hasDirectText)
    ) {
      return true;
    }
  }

  return false;
};

// Helper to extract only text nodes from an element (excluding child element text)
const extractDirectTextContent = (element: HTMLElement): string => {
  let text = "";
  for (const node of element.childNodes) {
    if (node.nodeType === Node.TEXT_NODE) {
      text += node.textContent || "";
    }
  }
  return text;
};

// Helper to parse data-orchids-id to extract file path, line, and column
const parseOrchidsId = (
  orchidsId: string
): { filePath: string; line: number; column: number } | null => {
  // Format: "filepath:line:column"
  const parts = orchidsId.split(":");
  if (parts.length < 3) return null;

  // The file path might contain colons, so we need to handle that
  const column = parseInt(parts.pop() || "0");
  const line = parseInt(parts.pop() || "0");
  const filePath = parts.join(":"); // Rejoin the remaining parts as the file path

  if (isNaN(line) || isNaN(column)) return null;

  return { filePath, line, column };
};

// Helper to get current styles of an element (including inline styles)
const getCurrentStyles = (
  element: HTMLElement
): {
  fontSize?: string;
  color?: string;
  fontWeight?: string;
  fontStyle?: string;
  textDecoration?: string;
  textAlign?: string;
  lineHeight?: string;
  letterSpacing?: string;
  paddingLeft?: string;
  paddingRight?: string;
  paddingTop?: string;
  paddingBottom?: string;
  marginLeft?: string;
  marginRight?: string;
  marginTop?: string;
  marginBottom?: string;
  backgroundColor?: string;
  backgroundImage?: string;
  borderRadius?: string;
  fontFamily?: string;
  opacity?: string;
  display?: string;
  flexDirection?: string;
  alignItems?: string;
  justifyContent?: string;
  gap?: string;
} => {
  const computed = window.getComputedStyle(element);

  // Helper to normalize values and provide defaults
  const normalizeValue = (value: string, property: string): string => {
    // Handle background color - if it's transparent or rgba(0,0,0,0), return "transparent"
    if (property === "backgroundColor") {
      if (
        value === "rgba(0, 0, 0, 0)" ||
        value === "rgb(0, 0, 0, 0)" ||
        value === "transparent" ||
        value === ""
      ) {
        return "transparent";
      }
    }

    // Handle background image - if none, return "none"
    if (property === "backgroundImage" && (value === "none" || value === "")) {
      return "none";
    }

    // Handle text decoration - if none, return "none"
    if (property === "textDecoration") {
      // Some browsers return complex values like "none solid rgb(0, 0, 0)"
      if (value.includes("none") || value === "") {
        return "none";
      }
    }

    // Handle font style - if normal, return "normal"
    if (property === "fontStyle" && (value === "normal" || value === "")) {
      return "normal";
    }

    // Handle font weight - normalize to standard values
    if (property === "fontWeight") {
      const weight = parseInt(value);
      if (!isNaN(weight)) {
        return String(weight);
      }
      return value || "400";
    }

    // Handle opacity - if 1, return "1"
    if (property === "opacity" && (value === "1" || value === "")) {
      return "1";
    }

    // Handle spacing values (padding/margin) - if 0px, return "0"
    if (
      (property.includes("padding") || property.includes("margin")) &&
      (value === "0px" || value === "0")
    ) {
      return "0";
    }

    // Handle border radius - if 0px, return "0"
    if (property === "borderRadius" && (value === "0px" || value === "0")) {
      return "0";
    }

    // Handle letter spacing - if normal, return "normal"
    if (
      property === "letterSpacing" &&
      (value === "normal" || value === "0px")
    ) {
      return "normal";
    }

    // Handle gap - if normal, return "normal"
    if (property === "gap" && (value === "normal" || value === "0px")) {
      return "normal";
    }

    return value;
  };

  return {
    fontSize: normalizeValue(computed.fontSize, "fontSize"),
    color: normalizeValue(computed.color, "color"),
    fontWeight: normalizeValue(computed.fontWeight, "fontWeight"),
    fontStyle: normalizeValue(computed.fontStyle, "fontStyle"),
    textDecoration: normalizeValue(computed.textDecoration, "textDecoration"),
    textAlign: normalizeValue(computed.textAlign, "textAlign"),
    lineHeight: normalizeValue(computed.lineHeight, "lineHeight"),
    letterSpacing: normalizeValue(computed.letterSpacing, "letterSpacing"),
    paddingLeft: normalizeValue(computed.paddingLeft, "paddingLeft"),
    paddingRight: normalizeValue(computed.paddingRight, "paddingRight"),
    paddingTop: normalizeValue(computed.paddingTop, "paddingTop"),
    paddingBottom: normalizeValue(computed.paddingBottom, "paddingBottom"),
    marginLeft: normalizeValue(computed.marginLeft, "marginLeft"),
    marginRight: normalizeValue(computed.marginRight, "marginRight"),
    marginTop: normalizeValue(computed.marginTop, "marginTop"),
    marginBottom: normalizeValue(computed.marginBottom, "marginBottom"),
    backgroundColor: normalizeValue(
      computed.backgroundColor,
      "backgroundColor"
    ),
    backgroundImage: normalizeValue(
      computed.backgroundImage,
      "backgroundImage"
    ),
    borderRadius: normalizeValue(computed.borderRadius, "borderRadius"),
    fontFamily: normalizeValue(computed.fontFamily, "fontFamily"),
    opacity: normalizeValue(computed.opacity, "opacity"),
    display: normalizeValue(computed.display, "display"),
    flexDirection: normalizeValue(computed.flexDirection, "flexDirection"),
    alignItems: normalizeValue(computed.alignItems, "alignItems"),
    justifyContent: normalizeValue(computed.justifyContent, "justifyContent"),
    gap: normalizeValue(computed.gap, "gap"),
  };
};

// Normalize image src for comparison (handles Next.js optimization wrappers)
const normalizeImageSrc = (input: string): string => {
  if (!input) return "";
  try {
    const url = new URL(input, window.location.origin);
    // Handle Next.js <Image> optimization wrapper
    if (url.pathname === "/_next/image") {
      const real = url.searchParams.get("url");
      if (real) return decodeURIComponent(real);
    }
    return url.href; // absolute form
  } catch {
    return input;
  }
};

// Helper to wrap multiline text only when it contains line breaks
const wrapMultiline = (text: string): string => {
  if (text.includes("\n")) {
    const escaped = text.replace(/\n/g, "\\n");
    // Wrap in {` ... `} so JSX will interpret it as a template literal
    return `{\`${escaped}\`}`;
  }
  return text;
};

export default function HoverReceiver() {
  const [hoverBox, setHoverBox] = useState<Box>(null);
  const [hoverBoxes, setHoverBoxes] = useState<Box[]>([]);
  const [focusBox, setFocusBox] = useState<Box>(null);
  const [focusedElementId, setFocusedElementId] = useState<string | null>(null);
  const [isVisualEditMode, setIsVisualEditMode] = useState(() => {
    // Initialize from localStorage if available
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(VISUAL_EDIT_MODE_KEY);
      return stored === "true";
    }
    return false;
  });
  const [isResizing, setIsResizing] = useState(false);
  const [resizeHandle, setResizeHandle] = useState<string | null>(null);
  const [resizeStart, setResizeStart] = useState<{
    x: number;
    y: number;
    width: number;
    height: number;
  } | null>(null);
  const [isScrolling, setIsScrolling] = useState(false);

  // Tag labels for hover and focus overlays
  const [hoverTag, setHoverTag] = useState<string | null>(null);
  const [focusTag, setFocusTag] = useState<string | null>(null);
  const isResizingRef = useRef(false);
  const lastHitElementRef = useRef<HTMLElement | null>(null);
  const lastHitIdRef = useRef<string | null>(null);
  const focusedElementRef = useRef<HTMLElement | null>(null);
  const isVisualEditModeRef = useRef(false);
  const scrollTimeoutRef = useRef<number | null>(null);
  const originalContentRef = useRef<string>("");
  const originalSrcRef = useRef<string>(""); // track original img src
  const focusedImageElementRef = useRef<HTMLImageElement | null>(null); // track the actual img element
  const editingElementRef = useRef<HTMLElement | null>(null);
  const wasEditableRef = useRef<boolean>(false);
  const styleElementRef = useRef<HTMLStyleElement | null>(null);
  const originalStylesRef = useRef<Record<string, string>>({});
  const appliedStylesRef = useRef<Map<string, Record<string, string>>>(
    new Map()
  );
  const hasStyleChangesRef = useRef<boolean>(false);
  const lastClickTimeRef = useRef<number>(0);
  const pendingCleanupRef = useRef<NodeJS.Timeout | null>(null);

  // Cache of loaded fonts
  const loadedFontFamilies = useRef<Set<string>>(new Set());
  // Map of elementId that already has a persistent font set
  const persistentFontMap = useRef<Map<string, string>>(new Map());
  // Timeout refs for clearing persistent font map
  const persistentFontTimeouts = useRef<Map<string, number>>(new Map());

  // Keep ref in sync with state and persist to localStorage
  useEffect(() => {
    isVisualEditModeRef.current = isVisualEditMode;
    // Persist to localStorage
    if (typeof window !== "undefined") {
      localStorage.setItem(VISUAL_EDIT_MODE_KEY, String(isVisualEditMode));
    }
  }, [isVisualEditMode]);

  // On mount, notify parent if visual edit mode was restored from localStorage
  useEffect(() => {
    if (isVisualEditMode) {
      // Send acknowledgement to parent that visual edit mode is active
      // This will sync the parent's state with our restored state
      window.parent.postMessage(
        { type: CHANNEL, msg: "VISUAL_EDIT_MODE_ACK", active: true },
        "*"
      );

      // Also send a special message to indicate this was restored from localStorage
      window.parent.postMessage(
        { type: CHANNEL, msg: "VISUAL_EDIT_MODE_RESTORED", active: true },
        "*"
      );

      // Restore focused element after a short delay to ensure DOM is ready
      setTimeout(() => {
        if (typeof window !== "undefined") {
          // Restore focused element
          const focusedData = localStorage.getItem(FOCUSED_ELEMENT_KEY);
          if (focusedData) {
            try {
              const { id } = JSON.parse(focusedData);
              const element = document.querySelector(
                `[data-orchids-id="${id}"]`
              ) as HTMLElement;

              if (element) {
                // Simulate a click on the element to restore focus
                const rect = element.getBoundingClientRect();
                const clickEvent = new MouseEvent("click", {
                  clientX: rect.left + rect.width / 2,
                  clientY: rect.top + rect.height / 2,
                  bubbles: true,
                  cancelable: true,
                });
                element.dispatchEvent(clickEvent);
              }
            } catch {
              // Ignore parsing errors
            }
          }
        }
      }, 500); // Wait 500ms for DOM to be fully ready
    }
  }, []); // Run only on mount

  // Helper function to expand box dimensions
  const expandBox = (rect: DOMRect): Box => ({
    top: rect.top - BOX_PADDING,
    left: rect.left - BOX_PADDING,
    width: rect.width + BOX_PADDING * 2,
    height: rect.height + BOX_PADDING * 2,
  });

  // Helper to update focus box position
  const updateFocusBox = () => {
    if (focusedElementRef.current) {
      const r = focusedElementRef.current.getBoundingClientRect();
      setFocusBox(expandBox(r));
    }
  };

  // Add global styles for contentEditable elements
  useEffect(() => {
    if (isVisualEditMode && !styleElementRef.current) {
      const style = document.createElement("style");
      style.textContent = `
        [contenteditable="true"]:focus {
          outline: none !important;
          box-shadow: none !important;
          border-color: inherit !important;
        }
        [contenteditable="true"] {
          cursor: text !important;
        }
        /* Prevent the default blue highlight on contenteditable */
        [contenteditable="true"]::selection {
          background-color: rgba(59, 130, 246, 0.3);
        }
        [contenteditable="true"]::-moz-selection {
          background-color: rgba(59, 130, 246, 0.3);
        }
        /* Prevent child elements from being editable */
        [contenteditable="true"] [contenteditable="false"] {
          user-select: none !important;
          -webkit-user-select: none !important;
          -moz-user-select: none !important;
          -ms-user-select: none !important;
          opacity: 0.7 !important;
          cursor: default !important;
        }
        /* Ensure protected elements can't be selected */
        [data-orchids-protected="true"] {
          user-select: none !important;
          -webkit-user-select: none !important;
          -moz-user-select: none !important;
          -ms-user-select: none !important;
        }
      `;
      document.head.appendChild(style);
      styleElementRef.current = style;
    } else if (!isVisualEditMode && styleElementRef.current) {
      styleElementRef.current.remove();
      styleElementRef.current = null;
    }

    return () => {
      if (styleElementRef.current) {
        styleElementRef.current.remove();
        styleElementRef.current = null;
      }
    };
  }, [isVisualEditMode]);

  // Helper to make only text nodes editable and protect child elements
  const protectChildElements = (element: HTMLElement) => {
    // Make all child elements non-editable
    const childElements = element.querySelectorAll("*");
    childElements.forEach((child) => {
      const childEl = child as HTMLElement;
      childEl.contentEditable = "false";
      // Add a data attribute to mark protected elements
      childEl.setAttribute("data-orchids-protected", "true");
      // Only prevent text selection within the child elements when parent is being edited
      // But still allow pointer events for hovering and clicking
      childEl.style.userSelect = "none";
      childEl.style.webkitUserSelect = "none";
      // Don't set pointerEvents to none - we want to allow hover and click
    });
  };

  // Helper to restore child elements after editing
  const restoreChildElements = (element: HTMLElement) => {
    const protectedElements = element.querySelectorAll(
      '[data-orchids-protected="true"]'
    );
    protectedElements.forEach((child) => {
      const childEl = child as HTMLElement;
      childEl.removeAttribute("contenteditable");
      childEl.removeAttribute("data-orchids-protected");
      // Restore original styles
      childEl.style.userSelect = "";
      childEl.style.webkitUserSelect = "";
    });
  };

  // Handle text changes and send to parent
  const handleTextChange = (element: HTMLElement) => {
    // Double-check this is still the editing element to avoid stale closures
    if (element !== editingElementRef.current) {
      console.warn("Attempting to handle text change for non-editing element");
      return;
    }

    // Get the orchids ID from the element to ensure we're working with the right one
    const orchidsId = element.getAttribute("data-orchids-id");
    if (!orchidsId) return;

    // For elements with children, only extract direct text content
    let newText: string;
    let oldText: string;

    if (element.childElementCount > 0) {
      // Element has children - only track direct text nodes
      newText = extractDirectTextContent(element);
      // We need to compare against the original direct text content
      // Since originalContentRef stores the full text, we need to handle this differently
      oldText = originalContentRef.current;
    } else {
      // No children - use innerText to preserve line breaks
      newText = element.innerText || element.textContent || "";
      oldText = originalContentRef.current;
    }

    if (newText !== oldText) {
      const parsed = parseOrchidsId(orchidsId);
      if (!parsed) return;

      // Send text change message to parent
      const msg: ChildToParent = {
        type: CHANNEL,
        msg: "TEXT_CHANGED",
        id: orchidsId,
        oldText: wrapMultiline(oldText),
        newText: wrapMultiline(newText),
        filePath: parsed.filePath,
        line: parsed.line,
        column: parsed.column,
      };

      postMessageDedup(msg);

      // Update the original content reference
      originalContentRef.current = newText;
    }
  };

  // Handle style changes and send to parent
  const handleStyleChange = (
    element: HTMLElement,
    styles: Record<string, string>
  ) => {
    const orchidsId = element.getAttribute("data-orchids-id");
    if (!orchidsId) return;

    const parsed = parseOrchidsId(orchidsId);
    if (!parsed) return;

    // Find ALL elements with the same orchids ID
    const allMatchingElements = document.querySelectorAll(
      `[data-orchids-id="${orchidsId}"]`
    ) as NodeListOf<HTMLElement>;

    // Apply styles to ALL matching elements for visual feedback
    allMatchingElements.forEach((el) => {
      Object.entries(styles).forEach(([property, value]) => {
        // Convert camelCase to kebab-case for CSS property names
        const cssProp = property.replace(/([A-Z])/g, "-$1").toLowerCase();

        // Handle special cases for default values
        let finalValue = value;

        // If backgroundColor is being set to transparent, use transparent keyword
        if (
          property === "backgroundColor" &&
          (value === "transparent" ||
            value === "rgba(0, 0, 0, 0)" ||
            value === "rgb(0, 0, 0, 0)")
        ) {
          finalValue = "transparent";
        }

        // If removing styles (setting to default), remove the property
        if (
          (property === "backgroundColor" && finalValue === "transparent") ||
          (property === "backgroundImage" && value === "none") ||
          (property === "textDecoration" && value === "none") ||
          (property === "fontStyle" && value === "normal") ||
          (property === "opacity" && value === "1") ||
          ((property.includes("padding") || property.includes("margin")) &&
            value === "0") ||
          (property === "borderRadius" && value === "0") ||
          (property === "letterSpacing" && value === "normal") ||
          (property === "gap" && value === "normal")
        ) {
          // Remove the property to let the stylesheet value show through
          el.style.removeProperty(cssProp);
        } else {
          // Apply with !important so it overrides existing rules
          el.style.setProperty(cssProp, finalValue, "important");
        }
      });
    });

    // Store the applied styles
    const existingStyles = appliedStylesRef.current.get(orchidsId) || {};
    appliedStylesRef.current.set(orchidsId, { ...existingStyles, ...styles });
    hasStyleChangesRef.current = true;

    // Update the focus box after style change
    requestAnimationFrame(() => {
      updateFocusBox();
    });

    // Don't send to parent yet - wait for blur
  };

  // Send style changes on blur
  const handleStyleBlur = (element: HTMLElement) => {
    if (!hasStyleChangesRef.current) return;

    const orchidsId = element.getAttribute("data-orchids-id");
    if (!orchidsId) return;

    const parsed = parseOrchidsId(orchidsId);
    if (!parsed) return;

    const appliedStyles = appliedStylesRef.current.get(orchidsId);
    if (!appliedStyles || Object.keys(appliedStyles).length === 0) return;

    // Get className for breakpoint detection
    const className = element.getAttribute("class") || "";

    // Send style blur message to parent for Tailwind conversion
    const msg: ChildToParent = {
      type: CHANNEL,
      msg: "STYLE_BLUR",
      id: orchidsId,
      styles: appliedStyles,
      className,
      filePath: parsed.filePath,
      line: parsed.line,
      column: parsed.column,
    };

    postMessageDedup(msg);

    // Reset style changes flag
    hasStyleChangesRef.current = false;
  };

  // Flush image src updates on blur/focus change
  const flushImageSrcChange = () => {
    // Use the stored image element reference if available
    const imgElement = focusedImageElementRef.current;
    if (!imgElement) return;

    const orchidsId = imgElement.getAttribute("data-orchids-id");
    if (!orchidsId) return;

    const parsed = parseOrchidsId(orchidsId);
    if (!parsed) return;

    const newSrc = normalizeImageSrc(imgElement.src);
    const oldSrc = normalizeImageSrc(originalSrcRef.current);

    if (!newSrc || newSrc === oldSrc) return; // nothing changed

    const msg: ChildToParent = {
      type: CHANNEL,
      msg: "IMAGE_BLUR",
      id: orchidsId,
      oldSrc,
      newSrc,
      filePath: parsed.filePath,
      line: parsed.line,
      column: parsed.column,
    };

    postMessageDedup(msg);

    originalSrcRef.current = newSrc; // reset baseline
    focusedImageElementRef.current = null; // clear reference
  };

  // Listen for style and image updates from parent
  useEffect(() => {
    function handleMessage(e: MessageEvent) {
      if (e.data?.type === "ORCHIDS_STYLE_UPDATE") {
        const { elementId, styles } = e.data;

        // Find ALL elements with the same orchids ID
        const allMatchingElements = document.querySelectorAll(
          `[data-orchids-id="${elementId}"]`
        ) as NodeListOf<HTMLElement>;

        if (allMatchingElements.length > 0) {
          // If fontFamily is present ensure stylesheet loaded first
          const fam = styles.fontFamily || styles["fontFamily"];
          if (fam) {
            const familyKey = fam.replace(/['\s]+/g, "+");
            if (!loadedFontFamilies.current.has(familyKey)) {
              const link = document.createElement("link");
              link.rel = "stylesheet";
              link.href = `https://fonts.googleapis.com/css2?family=${familyKey}:wght@400&display=swap`;
              document.head.appendChild(link);
              loadedFontFamilies.current.add(familyKey);
            }
          }

          // If fontFamily made persistent via style update, remember so previews don't override
          if (fam) {
            persistentFontMap.current.set(elementId, fam);

            // Clear any existing timeout
            const existingTimeout =
              persistentFontTimeouts.current.get(elementId);
            if (existingTimeout) {
              clearTimeout(existingTimeout);
            }

            // Set timeout to clear persistent font after 2 seconds, allowing previews again
            const timeoutId = window.setTimeout(() => {
              persistentFontMap.current.delete(elementId);
              persistentFontTimeouts.current.delete(elementId);
            }, 2000);

            persistentFontTimeouts.current.set(elementId, timeoutId);
          }

          // Apply styles to ALL matching elements
          allMatchingElements.forEach((element) => {
            // Only update handleStyleChange for the focused element to track changes
            if (focusedElementRef.current === element) {
              handleStyleChange(element, styles);
            } else {
              // For other elements, apply styles directly
              Object.entries(styles).forEach(([property, value]) => {
                const cssProp = property
                  .replace(/([A-Z])/g, "-$1")
                  .toLowerCase();

                // Handle special cases for default values
                let finalValue = String(value);

                // If backgroundColor is being set to transparent, use transparent keyword
                if (
                  property === "backgroundColor" &&
                  (value === "transparent" ||
                    value === "rgba(0, 0, 0, 0)" ||
                    value === "rgb(0, 0, 0, 0)")
                ) {
                  finalValue = "transparent";
                }

                // If removing styles (setting to default), remove the property
                if (
                  (property === "backgroundColor" &&
                    finalValue === "transparent") ||
                  (property === "backgroundImage" && value === "none") ||
                  (property === "textDecoration" && value === "none") ||
                  (property === "fontStyle" && value === "normal") ||
                  (property === "opacity" && value === "1") ||
                  ((property.includes("padding") ||
                    property.includes("margin")) &&
                    value === "0") ||
                  (property === "borderRadius" && value === "0") ||
                  (property === "letterSpacing" && value === "normal") ||
                  (property === "gap" && value === "normal")
                ) {
                  // Remove the property to let the stylesheet value show through
                  element.style.removeProperty(cssProp);
                } else {
                  element.style.setProperty(cssProp, finalValue, "important");
                }
              });
            }
          });
        }
      } else if (e.data?.type === "ORCHIDS_IMAGE_UPDATE") {
        const { elementId, src, oldSrc } = e.data;
        let element: HTMLImageElement | null = null;
        const candidates = document.querySelectorAll(
          `[data-orchids-id="${elementId}"]`
        );
        candidates.forEach((el) => {
          if (el.tagName.toLowerCase() === "img") {
            const img = el as HTMLImageElement;
            const norm = normalizeImageSrc(img.src);
            if (!element) element = img; // first fallback
            if (oldSrc && normalizeImageSrc(oldSrc) === norm) {
              element = img;
            }
          }
        });

        if (!element) return;

        if ((element as HTMLElement).tagName.toLowerCase() === "img") {
          const imgEl = element as HTMLImageElement;

          {
            /*
             * Clear any existing responsive sources so the newly uploaded image
             * always displays.  Some frameworks (e.g. Next.js) add a `srcset`
             * attribute which can override `src` in certain viewport/device
             * scenarios, so we strip it out before setting the new source.
             */
            imgEl.removeAttribute("srcset");
            imgEl.srcset = "";

            imgEl.src = src;

            // Update baseline src so flush doesn't treat this as pending change
            originalSrcRef.current = normalizeImageSrc(src);
            focusedImageElementRef.current = imgEl;

            imgEl.onload = () => updateFocusBox();
          }
        }
      } else if (e.data?.type === "RESIZE_ELEMENT") {
        const { elementId, width, height } = e.data;
        const element = document.querySelector(
          `[data-orchids-id="${elementId}"]`
        ) as HTMLElement;

        if (element && focusedElementRef.current === element) {
          // Apply temporary resize styles
          element.style.setProperty("width", `${width}px`, "important");
          element.style.setProperty("height", `${height}px`, "important");

          // Update focus box
          updateFocusBox();
        }
      }
    }

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  // Handle resize
  const handleResizeStart = (e: React.MouseEvent, handle: string) => {
    if (!focusedElementRef.current) return;

    e.preventDefault();
    e.stopPropagation();

    const rect = focusedElementRef.current.getBoundingClientRect();

    // Clear any hover overlay when starting resize
    setHoverBox(null);
    lastHitElementRef.current = null;

    // Disable pointer events on body to prevent hover detection
    document.body.style.pointerEvents = "none";
    // Keep resize handles interactive
    const resizeHandles = document.querySelectorAll(".resize-handle");
    resizeHandles.forEach((handle) => {
      (handle as HTMLElement).style.pointerEvents = "auto";
    });

    setIsResizing(true);
    isResizingRef.current = true;
    setResizeHandle(handle);
    setResizeStart({
      x: e.clientX,
      y: e.clientY,
      width: rect.width,
      height: rect.height,
    });
  };

  // Handle resize move
  useEffect(() => {
    if (
      !isResizing ||
      !resizeStart ||
      !resizeHandle ||
      !focusedElementRef.current
    )
      return;

    const handleMouseMove = (e: MouseEvent) => {
      const dx = e.clientX - resizeStart.x;
      const dy = e.clientY - resizeStart.y;

      let newWidth = resizeStart.width;
      let newHeight = resizeStart.height;

      // Calculate new dimensions based on handle
      if (resizeHandle.includes("e")) newWidth = resizeStart.width + dx;
      if (resizeHandle.includes("w")) newWidth = resizeStart.width - dx;
      if (resizeHandle.includes("s")) newHeight = resizeStart.height + dy;
      if (resizeHandle.includes("n")) newHeight = resizeStart.height - dy;

      // Get parent container for constraints
      const parent = focusedElementRef.current?.parentElement;
      if (parent) {
        const parentRect = parent.getBoundingClientRect();
        const parentStyles = window.getComputedStyle(parent);
        const parentPaddingLeft = parseFloat(parentStyles.paddingLeft) || 0;
        const parentPaddingRight = parseFloat(parentStyles.paddingRight) || 0;
        const parentPaddingTop = parseFloat(parentStyles.paddingTop) || 0;
        const parentPaddingBottom = parseFloat(parentStyles.paddingBottom) || 0;

        const maxWidth =
          parentRect.width - parentPaddingLeft - parentPaddingRight;
        const maxHeight =
          parentRect.height - parentPaddingTop - parentPaddingBottom;

        /*
         * Soft-clamp strategy: we respect the parent’s max size until the
         * user’s cursor actually travels beyond that limit.  As soon as the
         * drag distance would produce a dimension larger than the container
         * can accommodate we stop clamping and let the element follow the
         * cursor, effectively allowing it to “spill” out of its parent.
         */
        const exceedsWidth = newWidth > maxWidth;
        const exceedsHeight = newHeight > maxHeight;

        newWidth = Math.max(
          20,
          exceedsWidth ? newWidth : Math.min(newWidth, maxWidth)
        );

        newHeight = Math.max(
          20,
          exceedsHeight ? newHeight : Math.min(newHeight, maxHeight)
        );
      } else {
        // Fallback to minimum dimensions if no parent
        newWidth = Math.max(20, newWidth);
        newHeight = Math.max(20, newHeight);
      }

      // Ensure hover box stays hidden during resize
      if (hoverBox) {
        setHoverBox(null);
      }

      // Send resize message to parent
      if (focusedElementId) {
        window.parent.postMessage(
          {
            type: CHANNEL,
            msg: "RESIZE_ELEMENT",
            elementId: focusedElementId,
            width: Math.round(newWidth),
            height: Math.round(newHeight),
          },
          "*"
        );
      }
    };

    const handleMouseUp = () => {
      if (focusedElementRef.current && focusedElementId) {
        const element = focusedElementRef.current;
        const computedStyle = window.getComputedStyle(element);
        const width = parseFloat(computedStyle.width) || element.offsetWidth;
        const height = parseFloat(computedStyle.height) || element.offsetHeight;

        // Check if element has max-width/max-height constraints
        const maxWidth = computedStyle.maxWidth;
        const maxHeight = computedStyle.maxHeight;
        const hasMaxWidth =
          maxWidth && maxWidth !== "none" && maxWidth !== "initial";
        const hasMaxHeight =
          maxHeight && maxHeight !== "none" && maxHeight !== "initial";

        // Try to use relative units when possible
        const parent = element.parentElement;
        let widthValue = `${Math.round(width)}px`;
        let heightValue = `${Math.round(height)}px`;

        if (parent) {
          const parentRect = parent.getBoundingClientRect();
          const parentStyles = window.getComputedStyle(parent);
          const parentPaddingLeft = parseFloat(parentStyles.paddingLeft) || 0;
          const parentPaddingRight = parseFloat(parentStyles.paddingRight) || 0;
          const parentPaddingTop = parseFloat(parentStyles.paddingTop) || 0;
          const parentPaddingBottom =
            parseFloat(parentStyles.paddingBottom) || 0;

          const parentInnerWidth =
            parentRect.width - parentPaddingLeft - parentPaddingRight;
          const parentInnerHeight =
            parentRect.height - parentPaddingTop - parentPaddingBottom;

          // If the element takes up a significant portion of parent, use percentage
          const widthPercent = (width / parentInnerWidth) * 100;
          const heightPercent = (height / parentInnerHeight) * 100;

          // Use percentage if it's a round number or close to common values
          if (
            Math.abs(widthPercent - Math.round(widthPercent)) < 0.1 ||
            [25, 33.333, 50, 66.667, 75, 100].some(
              (v) => Math.abs(widthPercent - v) < 0.5
            )
          ) {
            widthValue = `${Math.round(widthPercent * 10) / 10}%`;
          }

          // For height, be more conservative with percentages (often px is preferred)
          if (
            Math.abs(heightPercent - Math.round(heightPercent)) < 0.1 &&
            [25, 50, 75, 100].includes(Math.round(heightPercent))
          ) {
            heightValue = `${Math.round(heightPercent)}%`;
          }
        }

        // Build styles object
        const styles: Record<string, string> = {};

        // Always set a fixed width and height to break out of responsive classes.
        styles.width = widthValue;
        styles.height = heightValue;

        // If the element had a max-width constraint (e.g. from `max-w-full`),
        // we update it to the new width to ensure the resize is not capped.
        if (hasMaxWidth) {
          styles.maxWidth = widthValue;
        }

        // Same for height.
        if (hasMaxHeight) {
          styles.maxHeight = heightValue;
        }

        // Send final dimensions as style change
        const msg: ChildToParent = {
          type: CHANNEL,
          msg: "STYLE_BLUR",
          id: focusedElementId,
          styles,
          filePath: "",
          line: 0,
          column: 0,
          className: element.getAttribute("class") || "",
        };

        // Extract file info from data-orchids-id
        const orchidsId = element.getAttribute("data-orchids-id");
        if (orchidsId) {
          const parsed = parseOrchidsId(orchidsId);
          if (parsed) {
            msg.filePath = parsed.filePath;
            msg.line = parsed.line;
            msg.column = parsed.column;
          }
        }

        window.parent.postMessage(msg, "*");
      }

      setIsResizing(false);
      isResizingRef.current = false;
      setResizeHandle(null);
      setResizeStart(null);

      // Re-enable pointer events
      document.body.style.pointerEvents = "";

      // Clear the last hit element to force re-detection after resize
      lastHitElementRef.current = null;
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isResizing, resizeStart, resizeHandle, focusedElementId, hoverBox]); // Added focusedElementId and hoverBox as dependencies

  // Cleanup function to restore element state
  const cleanupEditingElement = () => {
    if (editingElementRef.current) {
      const element = editingElementRef.current;

      // Immediately clear the ref to prevent any further operations
      editingElementRef.current = null;

      // Flush pending style edits first for the same reason described above
      handleStyleBlur(element);

      // Now process text changes
      handleTextChange(element);

      // Restore child elements if they were protected
      if (element.childElementCount > 0) {
        restoreChildElements(element);
      }

      // Only set contentEditable to false if we made it true
      if (!wasEditableRef.current) {
        element.contentEditable = "false";
      }

      // Don't restore original styles - keep the applied styles
      // Remove the outline suppression styles only
      const currentStyle = element.getAttribute("style") || "";
      const cleanedStyle = currentStyle
        .replace(/outline:\s*none\s*!important;?/gi, "")
        .replace(/box-shadow:\s*none\s*!important;?/gi, "")
        .trim()
        .replace(/;\s*;/g, ";")
        .replace(/^;|;$/g, "");

      if (cleanedStyle) {
        element.setAttribute("style", cleanedStyle);
      } else {
        element.removeAttribute("style");
      }

      element.blur();

      // Remove event handlers
      const handlers = (element as any)._editHandlers;
      if (handlers) {
        element.removeEventListener("focus", handlers.focus);
        element.removeEventListener("blur", handlers.blur);
        element.removeEventListener("input", handlers.input);
        delete (element as any)._editHandlers;
      }

      wasEditableRef.current = false;
      // Clear the original content reference
      originalContentRef.current = "";
    }
  };

  // Prevent all navigation in visual edit mode
  useEffect(() => {
    if (!isVisualEditMode) return;

    // Prevent link clicks
    const preventLinkClick = (e: Event) => {
      const target = e.target as HTMLElement;
      const link = target.closest("a");
      if (link && !link.isContentEditable) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    // Prevent form submissions
    const preventFormSubmit = (e: Event) => {
      e.preventDefault();
      e.stopPropagation();
    };

    // Add listeners in capture phase to catch events early
    document.addEventListener("click", preventLinkClick, true);
    document.addEventListener("submit", preventFormSubmit, true);

    return () => {
      document.removeEventListener("click", preventLinkClick, true);
      document.removeEventListener("submit", preventFormSubmit, true);
    };
  }, [isVisualEditMode]);

  // Clean up when exiting visual edit mode
  useEffect(() => {
    if (!isVisualEditMode) {
      cleanupEditingElement();
      // Clear applied styles tracking
      appliedStylesRef.current.clear();
      hasStyleChangesRef.current = false;

      // Clear image element reference
      focusedImageElementRef.current = null;
    }
  }, [isVisualEditMode]);

  // Update focus box position when scrolling or resizing
  useEffect(() => {
    if (focusedElementRef.current) {
      const handleUpdate = () => {
        updateFocusBox();

        if (focusedElementRef.current && focusedElementId) {
          const fr = focusedElementRef.current.getBoundingClientRect();
          const fBox = expandBox(fr);
          if (fBox) {
            const focMsg: ChildToParent = {
              type: CHANNEL,
              msg: "FOCUS_MOVED",
              id: focusedElementId,
              rect: {
                top: fBox.top,
                left: fBox.left,
                width: fBox.width,
                height: fBox.height,
              },
            };
            postMessageDedup(focMsg);
          }
        }
      };

      window.addEventListener("scroll", handleUpdate, true);
      window.addEventListener("resize", handleUpdate);

      // Also observe the focused element for size changes
      const resizeObserver = new ResizeObserver(handleUpdate);
      resizeObserver.observe(focusedElementRef.current);

      return () => {
        window.removeEventListener("scroll", handleUpdate, true);
        window.removeEventListener("resize", handleUpdate);
        resizeObserver.disconnect();
      };
    }
  }, [focusedElementId]);

  useEffect(() => {
    // Handle pointer movement directly in the iframe
    function onPointerMove(e: PointerEvent) {
      if (isResizingRef.current) {
        return;
      }
      // Only track pointer when visual edit mode is active
      if (!isVisualEditModeRef.current) return;

      // Don't show hover boxes while scrolling
      if (isScrolling) return;

      // Hit-testing at pointer position
      const hit =
        document
          .elementFromPoint(e.clientX, e.clientY)
          ?.closest<HTMLElement>("[data-orchids-id]") ?? null;

      if (hit !== lastHitElementRef.current) {
        lastHitElementRef.current = hit;

        if (!hit) {
          setHoverBox(null);
          setHoverBoxes([]);
          setHoverTag(null);
          lastHitIdRef.current = null;
          // If we were previously focused on an image, ensure its src is flushed
          flushImageSrcChange();

          const msg: ChildToParent = {
            type: CHANNEL,
            msg: "HIT",
            id: null,
            tag: null,
            rect: null,
          };
          postMessageDedup(msg);
          return;
        }

        // Don't show hover box if this is the focused element
        const hitId = hit.getAttribute("data-orchids-id");

        // Check if we're already showing boxes for this ID
        if (hitId === lastHitIdRef.current) {
          return;
        }

        lastHitIdRef.current = hitId;

        const tagName =
          hit.getAttribute("data-orchids-name") || hit.tagName.toLowerCase();

        // Update hover boxes immediately for instant feedback
        // Find ALL elements with the same orchids ID
        const allMatchingElements = document.querySelectorAll(
          `[data-orchids-id="${hitId}"]`
        ) as NodeListOf<HTMLElement>;

        // Create hover boxes for all matching elements except the focused one
        const boxes: Box[] = [];
        allMatchingElements.forEach((element) => {
          // Skip if this element is the focused one
          const elementId = element.getAttribute("data-orchids-id");
          if (elementId === focusedElementId) {
            return;
          }

          const rect = element.getBoundingClientRect();
          boxes.push(expandBox(rect));
        });

        // Set multiple hover boxes
        setHoverBoxes(boxes);

        // Set single hover box for the primary element (for compatibility)
        // Only set if it's not the focused element
        if (hitId !== focusedElementId) {
          const r = hit.getBoundingClientRect();
          const expandedBox = expandBox(r);
          setHoverBox(expandedBox);
        } else {
          setHoverBox(null);
        }

        setHoverTag(tagName);

        const msg: ChildToParent = {
          type: CHANNEL,
          msg: "HIT",
          id: hitId,
          tag: tagName,
          rect:
            hitId !== focusedElementId
              ? expandBox(hit.getBoundingClientRect())
              : null,
        };
        postMessageDedup(msg);
      }
    }

    // Handle pointer leaving the document
    function onPointerLeave() {
      if (!isVisualEditModeRef.current) return;

      if (isResizingRef.current) return;

      setHoverBox(null);
      setHoverBoxes([]);
      setHoverTag(null);

      // Flush image src change when cursor leaves iframe altogether
      flushImageSrcChange();

      lastHitElementRef.current = null;
      lastHitIdRef.current = null;
      const msg: ChildToParent = {
        type: CHANNEL,
        msg: "HIT",
        id: null,
        tag: null,
        rect: null,
      };
      postMessageDedup(msg);
    }

    // Handle mousedown to prepare element for editing
    function onMouseDownCapture(e: MouseEvent) {
      if (isResizingRef.current) return;
      // Only handle if visual edit mode is active
      if (!isVisualEditModeRef.current) return;

      const hit = (e.target as HTMLElement)?.closest<HTMLElement>(
        "[data-orchids-id]"
      );

      if (hit && isTextEditable(hit)) {
        // Store whether it was already editable
        wasEditableRef.current = hit.contentEditable === "true";

        // Make element editable BEFORE the click goes through
        if (!wasEditableRef.current) {
          // Apply inline styles to remove focus ring
          const currentStyle = hit.getAttribute("style") || "";
          hit.setAttribute(
            "style",
            `${currentStyle}; outline: none !important; box-shadow: none !important;`
          );

          hit.contentEditable = "true";

          // If the element has children, protect them from being edited
          if (hit.childElementCount > 0) {
            protectChildElements(hit);
          }
        }
      }
    }

    // Handle clicks to focus elements
    function onClickCapture(e: MouseEvent) {
      if (isResizingRef.current) return;
      // Only handle if visual edit mode is active
      if (!isVisualEditModeRef.current) return;

      // Debounce rapid clicks
      const now = Date.now();
      if (now - lastClickTimeRef.current < 100) {
        return; // Ignore clicks within 100ms of each other
      }
      lastClickTimeRef.current = now;

      const target = e.target as HTMLElement;
      const hit = target.closest<HTMLElement>("[data-orchids-id]");

      if (hit) {
        const tagName =
          hit.getAttribute("data-orchids-name") || hit.tagName.toLowerCase();

        const hitId = hit.getAttribute("data-orchids-id");
        const isEditable = isTextEditable(hit);

        // Always prevent default for non-text interactions
        const isLink = hit.tagName.toLowerCase() === "a" || !!hit.closest("a");
        const isButton =
          hit.tagName.toLowerCase() === "button" ||
          hit.getAttribute("role") === "button";

        // Prevent navigation and button actions
        if (isLink || isButton || !isEditable) {
          e.preventDefault();
          e.stopPropagation();
        }

        // Capture previously focused element before updating
        const prevFocused = focusedElementRef.current;

        // Update focused element
        focusedElementRef.current = hit;
        setFocusedElementId(hitId);
        setFocusTag(tagName);

        // Save focused element info to localStorage
        if (hitId && typeof window !== "undefined") {
          const focusedElementData = {
            id: hitId,
            tag: tagName,
          };
          localStorage.setItem(
            FOCUSED_ELEMENT_KEY,
            JSON.stringify(focusedElementData)
          );
        }

        // Find ALL other elements with the same orchids ID and show hover boxes
        const allMatchingElements = document.querySelectorAll(
          `[data-orchids-id="${hitId}"]`
        ) as NodeListOf<HTMLElement>;

        // Create hover boxes for all matching elements except the focused one
        const boxes: Box[] = [];
        allMatchingElements.forEach((element) => {
          // Skip the focused element itself
          if (element === hit) {
            return;
          }

          const rect = element.getBoundingClientRect();
          boxes.push(expandBox(rect));
        });

        // Set hover boxes for other matching elements
        setHoverBoxes(boxes);
        // Set the hover tag to show on other elements
        if (boxes.length > 0) {
          setHoverTag(tagName);
        }

        // Track image element specifically
        if (hit.tagName.toLowerCase() === "img") {
          focusedImageElementRef.current = hit as HTMLImageElement;
        } else {
          focusedImageElementRef.current = null;
        }

        // Store original styles for the focused element
        originalStylesRef.current = getCurrentStyles(hit);

        // If this is an editable element, set it up
        if (isEditable) {
          // Cancel any pending cleanup
          if (pendingCleanupRef.current) {
            clearTimeout(pendingCleanupRef.current);
            pendingCleanupRef.current = null;
          }

          // Clean up any previous editing element first
          if (editingElementRef.current && editingElementRef.current !== hit) {
            // Force blur on the previous element to trigger handlers
            editingElementRef.current.blur();
            cleanupEditingElement();
          }

          // Only set up if this is a new element
          if (hit !== editingElementRef.current) {
            editingElementRef.current = hit;
            // Store original content - for elements with children, only store direct text
            if (hit.childElementCount > 0) {
              originalContentRef.current = extractDirectTextContent(hit);
            } else {
              originalContentRef.current =
                hit.innerText || hit.textContent || "";
            }

            // Create handlers with current element reference
            const createHandlers = (element: HTMLElement) => {
              const handleFocus = () => {
                // Double-check this is still the editing element
                if (element !== editingElementRef.current) return;

                // If the user applied inline style edits **before** entering text
                // editing mode, make sure we commit them right away so that the
                // subsequent text edits operate on the updated source.
                handleStyleBlur(element);

                // Update original content - for elements with children, only store direct text
                if (element.childElementCount > 0) {
                  originalContentRef.current =
                    extractDirectTextContent(element);
                } else {
                  originalContentRef.current =
                    element.innerText || element.textContent || "";
                }

                // Style blur above resets the flag – keep it in sync.
                hasStyleChangesRef.current = false;
              };

              const handleBlur = () => {
                // Double-check this is still the editing element
                if (element !== editingElementRef.current) return;

                // Flush style changes *before* text changes so that the style
                // update is committed with the original line/column offsets.
                // A subsequent text update may shift the source code which would
                // otherwise cause the later style edit to fail.
                handleStyleBlur(element);
                handleTextChange(element);
              };

              const handleInput = () => {
                // Double-check this is still the editing element
                if (element !== editingElementRef.current) return;
                // Optionally handle real-time updates
                // handleTextChange(element);
              };

              return { handleFocus, handleBlur, handleInput };
            };

            const handlers = createHandlers(hit);
            hit.addEventListener("focus", handlers.handleFocus);
            hit.addEventListener("blur", handlers.handleBlur);
            hit.addEventListener("input", handlers.handleInput);

            // Store handlers for cleanup
            (hit as any)._editHandlers = {
              focus: handlers.handleFocus,
              blur: handlers.handleBlur,
              input: handlers.handleInput,
            };
          }
        }

        // Update focus box with expanded dimensions
        const r = hit.getBoundingClientRect();
        const expandedBox = expandBox(r);
        setFocusBox(expandedBox);

        // Clear hover box since we're focusing
        setHoverBox(null);

        // Get className for Tailwind extraction
        const className = hit.getAttribute("class") || "";

        // Get src for images & track original
        const srcRaw =
          hit.tagName.toLowerCase() === "img"
            ? (hit as HTMLImageElement).src
            : undefined;

        if (srcRaw) {
          originalSrcRef.current = normalizeImageSrc(srcRaw);
        }

        // Get current styles immediately
        const computedStyles = getCurrentStyles(hit);

        // Send click event to parent with coordinates and current styles
        const msg: ChildToParent = {
          type: CHANNEL,
          msg: "ELEMENT_CLICKED",
          id: hitId,
          tag: tagName,
          rect: expandedBox
            ? {
                top: expandedBox.top,
                left: expandedBox.left,
                width: expandedBox.width,
                height: expandedBox.height,
              }
            : {
                top: 0,
                left: 0,
                width: 0,
                height: 0,
              },
          clickPosition: {
            x: e.clientX,
            y: e.clientY,
          },
          isEditable,
          currentStyles: computedStyles,
          className,
          src: srcRaw,
        };

        // Send message with all data at once
        postMessageDedup(msg);

        // Move cleanup operations to after message is sent
        setTimeout(() => {
          // Before changing focus, flush pending image src change
          flushImageSrcChange();

          // Flush style changes for the previously focused element (if any)
          if (prevFocused && prevFocused !== hit) {
            handleStyleBlur(prevFocused);
          }

          // Clean up any previous editing element (if it's different)
          if (editingElementRef.current && editingElementRef.current !== hit) {
            cleanupEditingElement();
          }
        }, 0);
      } else {
        // Clicked on empty space or element without data-orchids-id
        // Clear focus and hover boxes
        if (focusedElementRef.current) {
          // Flush any pending changes
          flushImageSrcChange();
          handleStyleBlur(focusedElementRef.current);
          cleanupEditingElement();

          // Clear all focus and hover states
          focusedElementRef.current = null;
          setFocusedElementId(null);
          setFocusTag(null);
          setFocusBox(null);
          setHoverBox(null);
          setHoverBoxes([]);
          setHoverTag(null);

          // Clear focused element from localStorage
          if (typeof window !== "undefined") {
            localStorage.removeItem(FOCUSED_ELEMENT_KEY);
          }

          // Notify parent that focus was cleared
          const msg: ChildToParent = {
            type: CHANNEL,
            msg: "ELEMENT_CLICKED",
            id: null,
            tag: null,
            rect: {
              top: 0,
              left: 0,
              width: 0,
              height: 0,
            },
            clickPosition: {
              x: e.clientX,
              y: e.clientY,
            },
            isEditable: false,
            currentStyles: {},
            className: "",
          };
          postMessageDedup(msg);
        }
      }
    }

    // Handle messages from parent
    function onMsg(e: MessageEvent<ParentToChild>) {
      if (e.data?.type !== CHANNEL) return;

      // Handle preview font request from parent
      if (e.data.msg === "PREVIEW_FONT" && "elementId" in e.data) {
        const { elementId, fontFamily } = e.data;

        // Skip if font already persisted for this element to avoid race condition
        if (persistentFontMap.current.has(elementId)) {
          return;
        }

        const element = document.querySelector(
          `[data-orchids-id="${elementId}"]`
        ) as HTMLElement | null;
        if (!element) return;

        // Ensure font stylesheet is loaded
        const familyKey = fontFamily.replace(/\s+/g, "+");
        if (!loadedFontFamilies.current.has(familyKey)) {
          const link = document.createElement("link");
          link.rel = "stylesheet";
          link.href = `https://fonts.googleapis.com/css2?family=${familyKey}:wght@400&display=swap`;
          document.head.appendChild(link);
          loadedFontFamilies.current.add(familyKey);
        }

        // Apply font family to element inline for preview
        element.style.fontFamily = `'${fontFamily}', sans-serif`;
        return;
      }

      // Handle scroll messages from parent
      if (e.data.msg === "SCROLL" && "dx" in e.data && "dy" in e.data) {
        window.scrollBy(e.data.dx, e.data.dy);
      }

      // Handle visual edit mode state changes
      if (e.data.msg === "VISUAL_EDIT_MODE" && "active" in e.data) {
        const newMode = e.data.active;
        setIsVisualEditMode(newMode);

        // Clear localStorage if visual edit mode is being turned off
        if (!newMode && typeof window !== "undefined") {
          localStorage.removeItem(VISUAL_EDIT_MODE_KEY);
          localStorage.removeItem(FOCUSED_ELEMENT_KEY);
        }

        // Send acknowledgement back to parent so it knows we received the mode change
        window.parent.postMessage(
          { type: CHANNEL, msg: "VISUAL_EDIT_MODE_ACK", active: newMode },
          "*"
        );

        if (!newMode) {
          // already handled, flush too
          // Flush image src change for current focus
          flushImageSrcChange();

          // Clean up any editing element
          cleanupEditingElement();

          // Clear image element reference
          focusedImageElementRef.current = null;

          // Clear everything when exiting visual edit mode
          setHoverBox(null);
          setHoverBoxes([]);
          setFocusBox(null);
          setFocusedElementId(null);
          lastHitElementRef.current = null;
          focusedElementRef.current = null;
          hasStyleChangesRef.current = false;

          setHoverTag(null);
          setFocusTag(null);

          // Notify parent that we've cleared the selection
          const msg: ChildToParent = {
            type: CHANNEL,
            msg: "HIT",
            id: null,
            tag: null,
            rect: null,
          };
          postMessageDedup(msg);
        }
      }

      // Handle clear inline styles message
      if (e.data.msg === "CLEAR_INLINE_STYLES" && "elementId" in e.data) {
        // Find ALL elements with the same orchids ID
        const allMatchingElements = document.querySelectorAll(
          `[data-orchids-id="${e.data.elementId}"]`
        ) as NodeListOf<HTMLElement>;

        allMatchingElements.forEach((element) => {
          // Clear only the inline styles we track (typography, spacing, and background)
          const stylesToClear = [
            "fontSize",
            "color",
            "fontWeight",
            "fontStyle",
            "textDecoration",
            "textAlign",
            "paddingLeft",
            "paddingRight",
            "paddingTop",
            "paddingBottom",
            "marginLeft",
            "marginRight",
            "marginTop",
            "marginBottom",
            "backgroundColor",
            "backgroundImage",
          ];

          stylesToClear.forEach((prop) => {
            (element.style as any)[prop] = "";
          });
        });

        // Clear from our tracking
        appliedStylesRef.current.delete(e.data.elementId);
      }

      // Handle show element hover message
      if (e.data.msg === "SHOW_ELEMENT_HOVER" && "elementId" in e.data) {
        const { elementId } = e.data;

        if (!elementId) {
          // Clear hover boxes if no element ID
          setHoverBoxes([]);
          setHoverTag(null);
          return;
        }

        // Find ALL elements with the same orchids ID
        const allMatchingElements = document.querySelectorAll(
          `[data-orchids-id="${elementId}"]`
        ) as NodeListOf<HTMLElement>;

        if (allMatchingElements.length > 0) {
          const boxes: Box[] = [];
          let tagName = "";

          allMatchingElements.forEach((element) => {
            // Skip if this element is the focused one
            if (element === focusedElementRef.current) {
              return;
            }

            const rect = element.getBoundingClientRect();
            boxes.push(expandBox(rect));

            if (!tagName) {
              tagName =
                element.getAttribute("data-orchids-name") ||
                element.tagName.toLowerCase();
            }
          });

          // Set hover boxes for all matching elements
          setHoverBoxes(boxes);
          setHoverTag(boxes.length > 0 ? tagName : null);
        }
      }
    }

    // Handle scroll events to update hover box position
    function onScroll() {
      if (isResizingRef.current) return;
      // Only update hover box if visual edit mode is active
      if (!isVisualEditModeRef.current) return;

      // Hide hover boxes while scrolling
      setIsScrolling(true);
      setHoverBox(null);
      setHoverBoxes([]);

      // Notify parent that scrolling has started
      const scrollMsg: ChildToParent = {
        type: CHANNEL,
        msg: "SCROLL_STARTED",
      };
      postMessageDedup(scrollMsg);

      // Reset the notification flag after scrolling stops
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
      scrollTimeoutRef.current = window.setTimeout(() => {
        setIsScrolling(false);
        const scrollStopMsg: ChildToParent = {
          type: CHANNEL,
          msg: "SCROLL_STOPPED",
        };
        postMessageDedup(scrollStopMsg);
      }, 16); // One frame (16ms) for instant restoration
    }

    // Add event listeners
    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("mousedown", onMouseDownCapture, {
      capture: true,
    });
    document.addEventListener("click", onClickCapture, { capture: true });
    window.addEventListener("message", onMsg);
    window.addEventListener("scroll", onScroll, true);

    return () => {
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("mousedown", onMouseDownCapture, true);
      document.removeEventListener("click", onClickCapture, true);
      window.removeEventListener("message", onMsg);
      window.removeEventListener("scroll", onScroll, true);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, [focusedElementId, isResizing]); // Added focusedElementId and isResizing as dependencies

  return (
    <>
      {/* Hover box - shows on hover with blue overlay */}
      {isVisualEditMode && !isResizing && (
        <>
          {/* Render all hover boxes for elements with same ID */}
          {hoverBoxes
            .filter((box): box is NonNullable<Box> => box !== null)
            .map((box, index) => (
              <div key={index}>
                <div
                  className="fixed pointer-events-none border-[0.5px] border-[#38bdf8] bg-blue-200/20 border-dashed rounded-sm"
                  style={{
                    zIndex: 100000,
                    left: box.left,
                    top: box.top,
                    width: box.width,
                    height: box.height,
                  }}
                />
                {/* Tag label on each hover box */}
                {hoverTag && (
                  <div
                    className="fixed pointer-events-none text-[10px] text-white bg-[#38bdf8] px-1 py-0.5 rounded-sm"
                    style={{
                      zIndex: 100001,
                      left: box.left,
                      top: box.top - 20,
                    }}
                  >
                    {hoverTag}
                  </div>
                )}
              </div>
            ))}
        </>
      )}

      {/* Focus box - shows on click with just border, no overlay */}
      {isVisualEditMode && focusBox && (
        <>
          {focusTag && (
            <div
              className="fixed text-[10px] font-semibold text-white bg-[#3b82f6] px-1 rounded-sm pointer-events-none select-none"
              style={{
                zIndex: 100003,
                left: focusBox.left - 4,
                top: focusBox.top - 16,
              }}
            >
              {focusTag}
            </div>
          )}

          <div
            className="fixed pointer-events-none border-[1.5px] border-[#38bdf8] rounded-sm"
            style={{
              zIndex: 100001,
              left: focusBox.left,
              top: focusBox.top,
              width: focusBox.width,
              height: focusBox.height,
            }}
          />

          {/* Resize handles */}
          {!isResizing && (
            <>
              {/* Corner handles */}
              <div
                className="fixed w-2 h-2 bg-[#38bdf8] rounded-full cursor-nw-resize pointer-events-auto resize-handle"
                style={{
                  zIndex: 100002,
                  left: focusBox.left - 4,
                  top: focusBox.top - 4,
                }}
                onMouseDown={(e) => handleResizeStart(e, "nw")}
              />
              <div
                className="fixed w-2 h-2 bg-[#38bdf8] rounded-full cursor-ne-resize pointer-events-auto resize-handle"
                style={{
                  zIndex: 100002,
                  left: focusBox.left + focusBox.width - 4,
                  top: focusBox.top - 4,
                }}
                onMouseDown={(e) => handleResizeStart(e, "ne")}
              />
              <div
                className="fixed w-2 h-2 bg-[#38bdf8] rounded-full cursor-sw-resize pointer-events-auto resize-handle"
                style={{
                  zIndex: 100002,
                  left: focusBox.left - 4,
                  top: focusBox.top + focusBox.height - 4,
                }}
                onMouseDown={(e) => handleResizeStart(e, "sw")}
              />
              <div
                className="fixed w-2 h-2 bg-[#38bdf8] rounded-full cursor-se-resize pointer-events-auto resize-handle"
                style={{
                  zIndex: 100002,
                  left: focusBox.left + focusBox.width - 4,
                  top: focusBox.top + focusBox.height - 4,
                }}
                onMouseDown={(e) => handleResizeStart(e, "se")}
              />

              {/* Edge handles */}
              <div
                className="fixed w-2 h-2 bg-[#38bdf8] rounded-full cursor-n-resize pointer-events-auto resize-handle"
                style={{
                  zIndex: 100002,
                  left: focusBox.left + focusBox.width / 2 - 4,
                  top: focusBox.top - 4,
                }}
                onMouseDown={(e) => handleResizeStart(e, "n")}
              />
              <div
                className="fixed w-2 h-2 bg-[#38bdf8] rounded-full cursor-s-resize pointer-events-auto resize-handle"
                style={{
                  zIndex: 100002,
                  left: focusBox.left + focusBox.width / 2 - 4,
                  top: focusBox.top + focusBox.height - 4,
                }}
                onMouseDown={(e) => handleResizeStart(e, "s")}
              />
              <div
                className="fixed w-2 h-2 bg-[#38bdf8] rounded-full cursor-w-resize pointer-events-auto resize-handle"
                style={{
                  zIndex: 100002,
                  left: focusBox.left - 4,
                  top: focusBox.top + focusBox.height / 2 - 4,
                }}
                onMouseDown={(e) => handleResizeStart(e, "w")}
              />
              <div
                className="fixed w-2 h-2 bg-[#38bdf8] rounded-full cursor-e-resize pointer-events-auto resize-handle"
                style={{
                  zIndex: 100002,
                  left: focusBox.left + focusBox.width - 4,
                  top: focusBox.top + focusBox.height / 2 - 4,
                }}
                onMouseDown={(e) => handleResizeStart(e, "e")}
              />
            </>
          )}
        </>
      )}
    </>
  );
}

```

---

## `supabase/migrations/20260202095543_create_business_and_technicians_tables.sql`

```sql
/*
  # Create business_profile and technicians tables

  ## New Tables
  
  ### 1. business_profile
  Stores company settings and branding information (one record per user)
  - Business contact details (name, email, phone, address)
  - Branding (logo URL, website)
  - Tax configuration (tax ID, default tax rate)
  - Document numbering (invoice/quote prefixes and counters)
  - Field visibility settings for invoices and quotes
  
  ### 2. technicians
  Team members who can be assigned to leads and jobs
  - Name and basic information
  - Links to authenticated users
  
  ## Security
  - RLS enabled on both tables
  - Policies restrict access to authenticated users' own data only
*/

CREATE TABLE IF NOT EXISTS business_profile (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  business_name text NOT NULL,
  email text,
  phone text,
  address text,
  logo_url text,
  website text,
  tax_id text,
  default_tax_rate numeric DEFAULT 0,
  invoice_prefix text DEFAULT 'INV-',
  next_invoice_number integer DEFAULT 1,
  quote_prefix text DEFAULT 'QT-',
  next_quote_number integer DEFAULT 1,
  invoice_field_visibility jsonb DEFAULT '{"logo": true, "business_name": true, "address": true, "phone": true, "email": true, "website": true, "tax_id": true}'::jsonb,
  quote_field_visibility jsonb DEFAULT '{"logo": true, "business_name": true, "address": true, "phone": true, "email": true, "website": true, "tax_id": true}'::jsonb,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL,
  UNIQUE(user_id)
);

ALTER TABLE business_profile ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own business profile"
  ON business_profile FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own business profile"
  ON business_profile FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own business profile"
  ON business_profile FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own business profile"
  ON business_profile FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS technicians (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  created_at timestamptz DEFAULT now() NOT NULL
);

ALTER TABLE technicians ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own technicians"
  ON technicians FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own technicians"
  ON technicians FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own technicians"
  ON technicians FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own technicians"
  ON technicians FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

```

---

## `supabase/migrations/20260202095605_create_leads_table.sql`

```sql
/*
  # Create leads table

  ## New Tables
  
  ### leads
  Central CRM table for managing customer leads and sales pipeline
  - Customer contact information (name, email, phone, company, job title)
  - Service details (service type, booking date/time, address, zip code)
  - Lead tracking (source, status, tags, notes)
  - Technician assignment (assigned_technician_id)
  - Financial data (deal amount, quoted price, loss amount)
  - Parts and materials (JSON array)
  - Follow-up tracking
  
  ## Indexes
  - user_id for filtering by owner
  - status for pipeline queries
  - assigned_technician_id for technician workload
  - created_at for chronological sorting
  
  ## Security
  - RLS enabled
  - Policies restrict access to authenticated users' own leads only
*/

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text NOT NULL,
  phone text,
  company text,
  job_title text,
  zip_code text,
  service_type text,
  address text,
  booking_date date,
  booking_time time,
  lead_source text,
  source text,
  status text DEFAULT 'New',
  tags jsonb DEFAULT '[]'::jsonb,
  notes jsonb DEFAULT '[]'::jsonb,
  assigned_technician_id uuid REFERENCES technicians(id) ON DELETE SET NULL,
  deal_amount numeric,
  quoted_price numeric,
  deal_loss_amount numeric,
  follow_up_required boolean DEFAULT false,
  parts_materials jsonb DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL
);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own leads"
  ON leads FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own leads"
  ON leads FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own leads"
  ON leads FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own leads"
  ON leads FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_leads_user_id ON leads(user_id);
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_assigned_technician ON leads(assigned_technician_id);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at DESC);

```

---

## `supabase/migrations/20260202095624_create_forms_tables.sql`

```sql
/*
  # Create form templates and submissions tables

  ## New Tables
  
  ### 1. form_templates
  Custom lead capture forms for website embedding
  - Form configuration (name, active status)
  - Field definitions (JSON array with type, label, validation)
  - Embed code for integration
  - Submission counter for analytics
  
  ### 2. form_submissions
  Tracks all form submissions for analytics
  - Links to form template and optionally to lead record
  - Stores submission data as JSON
  - Timestamp for tracking
  
  ## Security
  - RLS enabled on both tables
  - form_templates: Users can only access their own forms
  - form_submissions: Users can view submissions for their forms, anyone can submit
*/

CREATE TABLE IF NOT EXISTS form_templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  fields jsonb DEFAULT '[]'::jsonb,
  is_active boolean DEFAULT true,
  embed_code text,
  submission_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL
);

ALTER TABLE form_templates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own form templates"
  ON form_templates FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own form templates"
  ON form_templates FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own form templates"
  ON form_templates FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own form templates"
  ON form_templates FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS form_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  form_id uuid REFERENCES form_templates(id) ON DELETE CASCADE,
  lead_id uuid REFERENCES leads(id) ON DELETE SET NULL,
  submission_data jsonb DEFAULT '{}'::jsonb,
  submitted_at timestamptz DEFAULT now() NOT NULL
);

ALTER TABLE form_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view form submissions for their forms"
  ON form_submissions FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM form_templates
      WHERE form_templates.id = form_submissions.form_id
      AND form_templates.user_id = auth.uid()
    )
  );

CREATE POLICY "Anyone can insert form submissions"
  ON form_submissions FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

```

---

## `supabase/migrations/20260202095648_create_quotes_tables.sql`

```sql
/*
  # Create quotes and quote line items tables

  ## New Tables
  
  ### 1. quotes
  Customer quotes and proposals
  - Quote numbering (unique quote_number from business_profile settings)
  - Status tracking (draft, sent, accepted, declined, expired)
  - Links to leads and technicians (optional)
  - Financial calculations (subtotal, tax, discount, total)
  - Terms and notes
  - Date tracking (issue date, valid until)
  
  ### 2. quote_line_items
  Individual line items within quotes
  - Description of service/product
  - Quantity and unit pricing
  - Calculated total (quantity × unit_price)
  
  ## Indexes
  - user_id for filtering by owner
  - lead_id for customer quote history
  - status for quote pipeline queries
  
  ## Security
  - RLS enabled on both tables
  - quotes: Users can only access their own quotes
  - quote_line_items: Users can only access line items for their quotes
*/

CREATE TABLE IF NOT EXISTS quotes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  quote_number text NOT NULL UNIQUE,
  lead_id uuid REFERENCES leads(id) ON DELETE SET NULL,
  technician_id uuid REFERENCES technicians(id) ON DELETE SET NULL,
  status text DEFAULT 'draft',
  issue_date date NOT NULL,
  valid_until date NOT NULL,
  subtotal numeric NOT NULL DEFAULT 0,
  tax_rate numeric DEFAULT 0,
  tax_amount numeric DEFAULT 0,
  discount numeric DEFAULT 0,
  total numeric NOT NULL DEFAULT 0,
  notes text,
  terms text,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL
);

ALTER TABLE quotes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own quotes"
  ON quotes FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own quotes"
  ON quotes FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own quotes"
  ON quotes FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own quotes"
  ON quotes FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_quotes_user_id ON quotes(user_id);
CREATE INDEX IF NOT EXISTS idx_quotes_lead_id ON quotes(lead_id);
CREATE INDEX IF NOT EXISTS idx_quotes_status ON quotes(status);

CREATE TABLE IF NOT EXISTS quote_line_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  quote_id uuid REFERENCES quotes(id) ON DELETE CASCADE NOT NULL,
  description text NOT NULL,
  quantity numeric NOT NULL DEFAULT 1,
  unit_price numeric NOT NULL DEFAULT 0,
  total numeric NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now() NOT NULL
);

ALTER TABLE quote_line_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view quote line items for their quotes"
  ON quote_line_items FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM quotes
      WHERE quotes.id = quote_line_items.quote_id
      AND quotes.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert quote line items for their quotes"
  ON quote_line_items FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM quotes
      WHERE quotes.id = quote_line_items.quote_id
      AND quotes.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update quote line items for their quotes"
  ON quote_line_items FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM quotes
      WHERE quotes.id = quote_line_items.quote_id
      AND quotes.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM quotes
      WHERE quotes.id = quote_line_items.quote_id
      AND quotes.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete quote line items for their quotes"
  ON quote_line_items FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM quotes
      WHERE quotes.id = quote_line_items.quote_id
      AND quotes.user_id = auth.uid()
    )
  );

```

---

## `supabase/migrations/20260202095714_create_invoices_tables.sql`

```sql
/*
  # Create invoices and invoice line items tables

  ## New Tables
  
  ### 1. invoices
  Customer invoices for billing
  - Invoice numbering (unique invoice_number from business_profile settings)
  - Status tracking (draft, sent, paid, overdue)
  - Links to leads and technicians (optional)
  - Financial calculations (subtotal, tax, discount, total)
  - Payment tracking (paid date, payment method, payment terms)
  - Notes and terms
  - Date tracking (issue date, due date)
  
  ### 2. invoice_line_items
  Individual line items within invoices
  - Description of service/product
  - Quantity and unit pricing
  - Calculated total (quantity × unit_price)
  
  ## Indexes
  - user_id for filtering by owner
  - lead_id for customer invoice history
  - status for invoice status queries
  
  ## Security
  - RLS enabled on both tables
  - invoices: Users can only access their own invoices
  - invoice_line_items: Users can only access line items for their invoices
*/

CREATE TABLE IF NOT EXISTS invoices (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  invoice_number text NOT NULL UNIQUE,
  lead_id uuid REFERENCES leads(id) ON DELETE SET NULL,
  technician_id uuid REFERENCES technicians(id) ON DELETE SET NULL,
  status text DEFAULT 'draft',
  issue_date date NOT NULL,
  due_date date NOT NULL,
  subtotal numeric NOT NULL DEFAULT 0,
  tax_rate numeric DEFAULT 0,
  tax_amount numeric DEFAULT 0,
  discount numeric DEFAULT 0,
  total numeric NOT NULL DEFAULT 0,
  notes text,
  payment_terms text,
  paid_date date,
  payment_method text,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL
);

ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own invoices"
  ON invoices FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own invoices"
  ON invoices FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own invoices"
  ON invoices FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own invoices"
  ON invoices FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_invoices_user_id ON invoices(user_id);
CREATE INDEX IF NOT EXISTS idx_invoices_lead_id ON invoices(lead_id);
CREATE INDEX IF NOT EXISTS idx_invoices_status ON invoices(status);

CREATE TABLE IF NOT EXISTS invoice_line_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_id uuid REFERENCES invoices(id) ON DELETE CASCADE NOT NULL,
  description text NOT NULL,
  quantity numeric NOT NULL DEFAULT 1,
  unit_price numeric NOT NULL DEFAULT 0,
  total numeric NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now() NOT NULL
);

ALTER TABLE invoice_line_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view invoice line items for their invoices"
  ON invoice_line_items FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM invoices
      WHERE invoices.id = invoice_line_items.invoice_id
      AND invoices.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert invoice line items for their invoices"
  ON invoice_line_items FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM invoices
      WHERE invoices.id = invoice_line_items.invoice_id
      AND invoices.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update invoice line items for their invoices"
  ON invoice_line_items FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM invoices
      WHERE invoices.id = invoice_line_items.invoice_id
      AND invoices.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM invoices
      WHERE invoices.id = invoice_line_items.invoice_id
      AND invoices.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete invoice line items for their invoices"
  ON invoice_line_items FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM invoices
      WHERE invoices.id = invoice_line_items.invoice_id
      AND invoices.user_id = auth.uid()
    )
  );

```

---

## `supabase/migrations/20260203034948_fix_form_submissions_security.sql`

```sql
/*
  # Fix Form Submissions Security

  This migration addresses critical security vulnerabilities in the form submission system:

  ## Changes Made

  1. **Enhanced Form Templates Access**
     - Added SELECT policy for anonymous users to view only active forms
     - Allows public form embed pages to load form data securely
     - Restricts access to only forms with is_active = true

  2. **Secured Form Submissions**
     - Removed overly permissive INSERT policy (WITH CHECK true)
     - Added strict validation policy that:
       * Validates form_id is not null
       * Ensures form_id references an existing form
       * Verifies the form is active (is_active = true)
       * Prevents submissions to inactive or deleted forms

  3. **Performance Optimizations**
     - Added indexes on form_submissions.form_id for faster lookups
     - Added indexes on form_templates.is_active for query performance

  ## Security Impact

  Before: Anyone could insert submissions with any form_id (including non-existent ones)
  After: Submissions are validated against active forms only, with proper foreign key checks
*/

-- Add SELECT policy for anonymous users to view active forms (needed for embed pages)
CREATE POLICY "Anyone can view active forms"
  ON form_templates FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

-- Drop the insecure policy
DROP POLICY IF EXISTS "Anyone can insert form submissions" ON form_submissions;

-- Create a secure policy that validates form_id exists and form is active
CREATE POLICY "Allow submissions to active forms only"
  ON form_submissions FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    form_id IS NOT NULL
    AND EXISTS (
      SELECT 1 FROM form_templates
      WHERE form_templates.id = form_submissions.form_id
      AND form_templates.is_active = true
    )
  );

-- Add performance indexes
CREATE INDEX IF NOT EXISTS idx_form_submissions_form_id 
  ON form_submissions(form_id);

CREATE INDEX IF NOT EXISTS idx_form_templates_is_active 
  ON form_templates(is_active) 
  WHERE is_active = true;

CREATE INDEX IF NOT EXISTS idx_form_submissions_submitted_at 
  ON form_submissions(submitted_at DESC);

```

---

## `supabase/migrations/20260203035204_add_form_submission_tracking.sql`

```sql
/*
  # Add Form Submission Tracking and Rate Limiting Protection

  This migration adds additional security measures to prevent spam and abuse:

  ## Changes Made

  1. **Submission Metadata**
     - Added ip_address column to track submission sources
     - Added user_agent column for additional tracking
     - Helps identify and block spam sources

  2. **Indexes for Performance**
     - Added index on (form_id, submitted_at) for efficient rate limit checks
     - Enables fast queries to detect rapid submissions

  3. **Data Integrity**
     - Added NOT NULL constraint on form_id
     - Ensures all submissions are properly linked to forms

  ## Notes
  - IP addresses are stored for security purposes only
  - User agents help identify bot traffic
  - These fields can be used to implement rate limiting in the future
*/

-- Add columns for tracking submission sources (helps with spam prevention)
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'form_submissions' AND column_name = 'ip_address'
  ) THEN
    ALTER TABLE form_submissions ADD COLUMN ip_address text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'form_submissions' AND column_name = 'user_agent'
  ) THEN
    ALTER TABLE form_submissions ADD COLUMN user_agent text;
  END IF;
END $$;

-- Add composite index for efficient rate limiting queries
CREATE INDEX IF NOT EXISTS idx_form_submissions_rate_limit 
  ON form_submissions(form_id, submitted_at DESC);

-- Add index for IP-based rate limiting (if needed in the future)
CREATE INDEX IF NOT EXISTS idx_form_submissions_ip_time 
  ON form_submissions(ip_address, submitted_at DESC) 
  WHERE ip_address IS NOT NULL;

-- Ensure form_id is always set (additional safety measure)
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'form_submissions' 
    AND column_name = 'form_id' 
    AND is_nullable = 'YES'
  ) THEN
    -- First, delete any orphaned submissions without form_id (if any exist)
    DELETE FROM form_submissions WHERE form_id IS NULL;
    
    -- Then add the NOT NULL constraint
    ALTER TABLE form_submissions 
      ALTER COLUMN form_id SET NOT NULL;
  END IF;
END $$;

```

---

## `tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": [
      "dom",
      "dom.iterable",
      "esnext"
    ],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": [
        "./src/*"
      ]
    }
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/**/*.ts",
    ".next/dev/types/**/*.ts",
    "**/*.mts"
  ],
  "exclude": [
    "node_modules"
  ]
}

```
