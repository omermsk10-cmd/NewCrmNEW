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
