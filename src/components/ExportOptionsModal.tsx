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
