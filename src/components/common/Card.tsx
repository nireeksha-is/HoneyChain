import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
  icon?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  title,
  subtitle,
  action,
  icon,
}) => {
  return (
    <div
      className={`bg-white rounded-xl border border-slate-200/80 shadow-xs p-6 transition-all ${className}`}
    >
      {(title || subtitle || action || icon) && (
        <div className="flex items-start justify-between gap-4 mb-4 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-3">
            {icon && (
              <div className="p-2 rounded-lg bg-amber-50 text-amber-700 border border-amber-200/60">
                {icon}
              </div>
            )}
            <div>
              {title && (
                <h3 className="font-semibold text-slate-900 text-base leading-tight">
                  {title}
                </h3>
              )}
              {subtitle && (
                <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
              )}
            </div>
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      {children}
    </div>
  );
};
