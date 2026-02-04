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
