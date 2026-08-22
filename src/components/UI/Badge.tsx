import React from 'react';
import { RequestStatus } from '../../types';

interface StatusBadgeProps {
  status: RequestStatus | 'published' | 'draft' | string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  let styleClass = 'bg-slate-100 text-slate-700 border-slate-200';

  if (status === 'Confirmed' || status === 'published') {
    styleClass = 'bg-emerald-50 text-emerald-700 border-emerald-200';
  } else if (status === 'Pending') {
    styleClass = 'bg-amber-50 text-amber-700 border-amber-200';
  } else if (status === 'Cancelled' || status === 'draft') {
    styleClass = 'bg-rose-50 text-rose-700 border-rose-200';
  } else if (status === 'Completed') {
    styleClass = 'bg-sky-50 text-sky-700 border-sky-200';
  }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${styleClass}`}
    >
      {status}
    </span>
  );
};
