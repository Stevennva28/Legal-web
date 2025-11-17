import Link from 'next/link';
import { Badge } from '@/components/ui/Badge';
import { CATEGORIES } from '@/lib/constants';
import { Category } from '@/lib/types';

interface CategoryTagProps {
  category: Category;
  clickable?: boolean;
}

export function CategoryTag({ category, clickable = true }: CategoryTagProps) {
  const categoryInfo = CATEGORIES.find((c) => c.value === category);
  const label = categoryInfo?.label || category;

  if (clickable) {
    return (
      <Link href={`/blog/category/${category}`}>
        <Badge variant="primary" className="hover:opacity-80 transition">
          {label}
        </Badge>
      </Link>
    );
  }

  return <Badge variant="primary">{label}</Badge>;
}
