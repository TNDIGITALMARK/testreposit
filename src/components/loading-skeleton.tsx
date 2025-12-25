/**
 * Loading Skeleton Component
 *
 * Displays animated loading placeholders
 */

import { cn } from '@/lib/utils';

interface LoadingSkeletonProps {
  className?: string;
  count?: number;
}

export function LoadingSkeleton({ className, count = 1 }: LoadingSkeletonProps) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div data-zylo-id="zylo-1c402510a1e4" data-zylo-kind="container" data-zylo-cap="247"
          key={i}
          className={cn('animate-pulse rounded-md bg-muted', className)}
          aria-label="Loading..."
        />
      ))}
    </>
  );
}

// Common skeleton patterns
export function CardSkeleton({ className }: { className?: string }) {
  return (
    <div data-zylo-id="zylo-dedf6715217f" data-zylo-kind="container" data-zylo-cap="247" className={cn('rounded-lg border p-6', className)}>
      <LoadingSkeleton data-zylo-id="zylo-cf3c6d030550" data-zylo-kind="container" data-zylo-cap="247" className="h-4 w-3/4" />
      <LoadingSkeleton data-zylo-id="zylo-bd9151e4cbc2" data-zylo-kind="container" data-zylo-cap="247" className="mt-2 h-4 w-1/2" />
      <LoadingSkeleton data-zylo-id="zylo-e3f863dd7594" data-zylo-kind="container" data-zylo-cap="247" className="mt-4 h-20 w-full" />
    </div>
  );
}

export function ListSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div data-zylo-id="zylo-72ef573425c3" data-zylo-kind="container" data-zylo-cap="247" className="space-y-3">
      {Array.from({ length: count }).map((_, i) => (
        <div data-zylo-id="zylo-8b9e75ab0ccc" data-zylo-kind="container" data-zylo-cap="247" key={i} className="flex items-center space-x-4">
          <LoadingSkeleton data-zylo-id="zylo-3d856d0c66c1" data-zylo-kind="list" data-zylo-cap="59" className="h-12 w-12 rounded-full" />
          <div data-zylo-id="zylo-5ce032989b62" data-zylo-kind="container" data-zylo-cap="247" className="flex-1 space-y-2">
            <LoadingSkeleton data-zylo-id="zylo-683e84f0226d" data-zylo-kind="list" data-zylo-cap="59" className="h-4 w-3/4" />
            <LoadingSkeleton data-zylo-id="zylo-021a3f9ebcfc" data-zylo-kind="list" data-zylo-cap="59" className="h-3 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function TableSkeleton({ rows = 5, columns = 4 }: { rows?: number; columns?: number }) {
  return (
    <div data-zylo-id="zylo-ad3a7da0cf1c" data-zylo-kind="container" data-zylo-cap="247" className="space-y-3">
      {Array.from({ length: rows }).map((_, i) => (
        <div data-zylo-id="zylo-2b780fe58039" data-zylo-kind="container" data-zylo-cap="247" key={i} className="flex gap-4">
          {Array.from({ length: columns }).map((_, j) => (
            <LoadingSkeleton data-zylo-id="zylo-7475d6d8278d" data-zylo-kind="container" data-zylo-cap="247" key={j} className="h-10 flex-1" />
          ))}
        </div>
      ))}
    </div>
  );
}
