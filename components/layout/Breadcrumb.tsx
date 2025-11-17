import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="flex items-center gap-2 text-sm text-charcoal-500 mb-6">
      <Link href="/" className="hover:text-teal-900 transition flex items-center gap-1">
        <Home className="w-4 h-4" />
        <span>Trang chủ</span>
      </Link>

      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          <ChevronRight className="w-4 h-4" />
          {item.href ? (
            <Link href={item.href} className="hover:text-teal-900 transition">
              {item.label}
            </Link>
          ) : (
            <span className="text-charcoal-900 font-medium">{item.label}</span>
          )}
        </div>
      ))}
    </nav>
  );
}
