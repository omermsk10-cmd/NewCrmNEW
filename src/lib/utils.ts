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
