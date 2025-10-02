import { format } from 'date-fns';
import { DATE_FORMAT, DATE_TIME_FORMAT } from './constants';

export const formatDate = (date: Date | string, withTime = false): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return format(dateObj, withTime ? DATE_TIME_FORMAT : DATE_FORMAT);
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
};

export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('en-IN').format(num);
};

export const getInitials = (name: string): string => {
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
};

export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

export const getStatusBadgeColor = (status: string): string => {
  const colors: Record<string, string> = {
    pending_ai_review: 'bg-warning',
    ai_accepted: 'bg-info',
    ai_rejected: 'bg-error',
    under_engineer_review: 'bg-info',
    approved: 'bg-success',
    rejected: 'bg-error',
    appeal_submitted: 'bg-appeal',
    resubmitted: 'bg-warning'
  };
  return colors[status] || 'bg-secondary';
};

export const downloadFile = (url: string, filename: string): void => {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const validateFileSize = (file: File, maxSizeInMB: number): boolean => {
  const maxSizeInBytes = maxSizeInMB * 1024 * 1024;
  return file.size <= maxSizeInBytes;
};

export const validateFileType = (file: File, allowedTypes: string[]): boolean => {
  return allowedTypes.includes(file.type);
};

export const generateUniqueId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};
