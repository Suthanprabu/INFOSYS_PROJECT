import React from 'react';

interface DashboardPlaceholderProps {
  title: string;
  description?: string;
  className?: string;
  action?: {
    label: string;
    onClick?: () => void;
  };
}

export const DashboardPlaceholder: React.FC<DashboardPlaceholderProps> = ({
  title,
  description,
  className = '',
  action,
}) => {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-8 text-center ${className}`}
    >
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">
        <svg
          className="h-6 w-6 text-slate-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 6v6m0 0v6m0-6h6m-6 0H6"
          />
        </svg>
      </div>
      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      {description && <p className="mt-1 text-xs text-slate-500">{description}</p>}
      {action && (
        <button
          onClick={action.onClick}
          className="mt-4 rounded-full bg-white px-4 py-2 text-xs font-semibold text-brand-600 shadow-sm ring-1 ring-inset ring-slate-300 hover:bg-slate-50"
        >
          {action.label}
        </button>
      )}
    </div>
  );
};
