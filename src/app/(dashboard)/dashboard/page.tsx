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
