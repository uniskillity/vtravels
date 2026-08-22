import React from 'react';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items }) => {
  return (
    <nav className="flex items-center space-x-2 text-xs font-medium text-slate-500 py-3 overflow-x-auto whitespace-nowrap">
      <a href="/" className="flex items-center hover:text-emerald-700 transition-colors">
        <Home className="w-3.5 h-3.5 mr-1" />
        Home
      </a>
      {items.map((item, idx) => (
        <React.Fragment key={idx}>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          {item.href && idx < items.length - 1 ? (
            <a href={item.href} className="hover:text-emerald-700 transition-colors">
              {item.label}
            </a>
          ) : (
            <span className="text-slate-900 font-semibold">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};
