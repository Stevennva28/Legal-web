import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath: string;
}

export function Pagination({ currentPage, totalPages, basePath }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  // Show max 7 pages
  let pagesToShow = pages;
  if (totalPages > 7) {
    if (currentPage <= 4) {
      pagesToShow = [...pages.slice(0, 5), -1, totalPages];
    } else if (currentPage >= totalPages - 3) {
      pagesToShow = [1, -1, ...pages.slice(totalPages - 5)];
    } else {
      pagesToShow = [1, -1, currentPage - 1, currentPage, currentPage + 1, -1, totalPages];
    }
  }

  return (
    <nav className="flex items-center justify-center gap-2 my-8">
      {currentPage > 1 && (
        <Link
          href={`${basePath}?page=${currentPage - 1}`}
          className="flex items-center gap-1 px-3 py-2 rounded-lg border border-gray-300 hover:bg-whisper transition"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Trước</span>
        </Link>
      )}

      <div className="flex items-center gap-1">
        {pagesToShow.map((page, index) => {
          if (page === -1) {
            return (
              <span key={`ellipsis-${index}`} className="px-3 py-2">
                ...
              </span>
            );
          }

          return (
            <Link
              key={page}
              href={`${basePath}?page=${page}`}
              className={cn(
                'px-4 py-2 rounded-lg border transition',
                currentPage === page
                  ? 'bg-teal-900 text-white border-teal-900'
                  : 'border-gray-300 hover:bg-whisper'
              )}
            >
              {page}
            </Link>
          );
        })}
      </div>

      {currentPage < totalPages && (
        <Link
          href={`${basePath}?page=${currentPage + 1}`}
          className="flex items-center gap-1 px-3 py-2 rounded-lg border border-gray-300 hover:bg-whisper transition"
        >
          <span>Sau</span>
          <ChevronRight className="w-4 h-4" />
        </Link>
      )}
    </nav>
  );
}
