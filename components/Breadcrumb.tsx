import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '@/utils';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <nav className={cn('flex items-center gap-1', className)} aria-label="Breadcrumb">
      <Link href="/" className="text-gray-600 hover:text-orange-600 transition-colors">
        <Home size={18} />
      </Link>

      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-1">
          <ChevronRight size={18} className="text-gray-400" />
          {item.href ? (
            <Link
              href={item.href}
              className="text-gray-600 hover:text-orange-600 transition-colors text-sm"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-gray-900 font-medium text-sm">{item.label}</span>
          )}
        </div>
      ))}
    </nav>
  );
}
