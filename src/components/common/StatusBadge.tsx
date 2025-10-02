import React from 'react';
import {
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  FileCheck,
  FileX,
  Send
} from 'lucide-react';
import { cn } from '../../utils/cn';
import { DPRStatus } from '../../types/dpr.types';
import { STATUS_LABELS } from '../../utils/constants';

interface StatusBadgeProps {
  status: DPRStatus | string;
  size?: 'small' | 'medium' | 'large';
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'medium' }) => {
  const getStatusConfig = (status: string) => {
    const configs: Record<string, { icon: React.ReactNode; className: string }> = {
      [DPRStatus.PENDING_AI_REVIEW]: {
        icon: <Clock className="w-3 h-3" />,
        className: 'bg-warning text-white'
      },
      [DPRStatus.AI_ACCEPTED]: {
        icon: <FileCheck className="w-3 h-3" />,
        className: 'bg-info text-white'
      },
      [DPRStatus.AI_REJECTED]: {
        icon: <FileX className="w-3 h-3" />,
        className: 'bg-error text-white'
      },
      [DPRStatus.UNDER_ENGINEER_REVIEW]: {
        icon: <AlertCircle className="w-3 h-3" />,
        className: 'bg-info text-white'
      },
      [DPRStatus.APPROVED]: {
        icon: <CheckCircle2 className="w-3 h-3" />,
        className: 'bg-success text-white'
      },
      [DPRStatus.REJECTED]: {
        icon: <XCircle className="w-3 h-3" />,
        className: 'bg-error text-white'
      },
      [DPRStatus.APPEAL_SUBMITTED]: {
        icon: <Send className="w-3 h-3" />,
        className: 'bg-appeal text-white'
      },
      [DPRStatus.RESUBMITTED]: {
        icon: <Clock className="w-3 h-3" />,
        className: 'bg-warning text-white'
      }
    };

    return configs[status] || {
      icon: <AlertCircle className="w-3 h-3" />,
      className: 'bg-secondary text-white'
    };
  };

  const sizeClasses = {
    small: 'px-2 py-0.5 text-xs',
    medium: 'px-3 py-1 text-sm',
    large: 'px-4 py-1.5 text-base'
  };

  const config = getStatusConfig(status);

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-medium',
        config.className,
        sizeClasses[size]
      )}
    >
      {config.icon}
      <span>{STATUS_LABELS[status] || status}</span>
    </span>
  );
};

export default StatusBadge;
