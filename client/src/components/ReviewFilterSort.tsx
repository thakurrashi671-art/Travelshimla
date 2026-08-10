import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { ChevronDown, Filter, Star } from 'lucide-react';

export type SortOption = 'newest' | 'oldest' | 'highest-rating' | 'lowest-rating' | 'most-helpful';
export type FilterOption = 'all' | '5-star' | '4-star' | '3-star' | '2-star' | '1-star' | 'verified-only';

interface ReviewFilterSortProps {
  sortBy: SortOption;
  filterBy: FilterOption;
  onSortChange: (sort: SortOption) => void;
  onFilterChange: (filter: FilterOption) => void;
  totalReviews: number;
}

export const ReviewFilterSort: React.FC<ReviewFilterSortProps> = ({
  sortBy,
  filterBy,
  onSortChange,
  onFilterChange,
  totalReviews,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const getSortLabel = (sort: SortOption): string => {
    switch (sort) {
      case 'newest':
        return 'Newest First';
      case 'oldest':
        return 'Oldest First';
      case 'highest-rating':
        return 'Highest Rating';
      case 'lowest-rating':
        return 'Lowest Rating';
      case 'most-helpful':
        return 'Most Helpful';
      default:
        return 'Sort By';
    }
  };

  const getFilterLabel = (filter: FilterOption): string => {
    switch (filter) {
      case 'all':
        return 'All Reviews';
      case '5-star':
        return '5 Stars';
      case '4-star':
        return '4 Stars';
      case '3-star':
        return '3 Stars';
      case '2-star':
        return '2 Stars';
      case '1-star':
        return '1 Star';
      case 'verified-only':
        return 'Verified Only';
      default:
        return 'Filter By';
    }
  };

  const getRatingStars = (rating: number): string => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between p-4 bg-card rounded-lg border border-border mb-6 animate-fadeIn">
      <div className="flex-1">
        <p className="text-sm text-muted-foreground">
          Showing {totalReviews} {totalReviews === 1 ? 'review' : 'reviews'}
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
        {/* Filter Dropdown */}
        <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="w-full sm:w-auto gap-2 hover:bg-accent transition-colors"
            >
              <Filter className="w-4 h-4" />
              <span className="hidden sm:inline">{getFilterLabel(filterBy)}</span>
              <span className="sm:hidden">Filter</span>
              <ChevronDown className="w-4 h-4 ml-auto sm:ml-2" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <div className="px-2 py-1.5 text-sm font-semibold text-foreground">
              Filter by Rating
            </div>
            <DropdownMenuItem
              onClick={() => {
                onFilterChange('all');
                setIsOpen(false);
              }}
              className={filterBy === 'all' ? 'bg-accent' : ''}
            >
              All Reviews
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => {
                onFilterChange('verified-only');
                setIsOpen(false);
              }}
              className={filterBy === 'verified-only' ? 'bg-accent' : ''}
            >
              ✓ Verified Only
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            {[5, 4, 3, 2, 1].map((rating) => (
              <DropdownMenuItem
                key={rating}
                onClick={() => {
                  onFilterChange(`${rating}-star` as FilterOption);
                  setIsOpen(false);
                }}
                className={filterBy === `${rating}-star` ? 'bg-accent' : ''}
              >
                <span className="text-yellow-500 mr-2">{getRatingStars(rating)}</span>
                <span>{rating} Star{rating > 1 ? 's' : ''}</span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Sort Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="w-full sm:w-auto gap-2 hover:bg-accent transition-colors"
            >
              <span className="hidden sm:inline">{getSortLabel(sortBy)}</span>
              <span className="sm:hidden">Sort</span>
              <ChevronDown className="w-4 h-4 ml-auto sm:ml-2" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <div className="px-2 py-1.5 text-sm font-semibold text-foreground">
              Sort by
            </div>
            <DropdownMenuItem
              onClick={() => onSortChange('newest')}
              className={sortBy === 'newest' ? 'bg-accent' : ''}
            >
              Newest First
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onSortChange('oldest')}
              className={sortBy === 'oldest' ? 'bg-accent' : ''}
            >
              Oldest First
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => onSortChange('highest-rating')}
              className={sortBy === 'highest-rating' ? 'bg-accent' : ''}
            >
              <Star className="w-4 h-4 mr-2 text-yellow-500 fill-yellow-500" />
              Highest Rating
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onSortChange('lowest-rating')}
              className={sortBy === 'lowest-rating' ? 'bg-accent' : ''}
            >
              <Star className="w-4 h-4 mr-2 text-gray-300" />
              Lowest Rating
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => onSortChange('most-helpful')}
              className={sortBy === 'most-helpful' ? 'bg-accent' : ''}
            >
              Most Helpful
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};

export default ReviewFilterSort;
