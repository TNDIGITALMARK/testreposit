/**
 * Empty State Component
 *
 * Displays a friendly message when there's no data to show
 */

import { ReactNode } from 'react';
import { FileQuestion } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div data-zylo-id="zylo-4118779d4e89" data-zylo-kind="container" data-zylo-cap="247"
      className={cn(
        'flex min-h-[400px] flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center',
        className
      )}
    >
      <div data-zylo-id="zylo-a6e41f7f1a51" data-zylo-kind="container" data-zylo-cap="247" className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-muted">
        {icon || <FileQuestion data-zylo-id="zylo-9b660481e37e" data-zylo-kind="icon" data-zylo-cap="86" className="h-10 w-10 text-muted-foreground" />}
      </div>

      <h3 data-zylo-id="zylo-485405af143e" data-zylo-kind="text" data-zylo-cap="282" className="mt-6 text-lg font-semibold">{title}</h3>

      {description && (
        <p data-zylo-id="zylo-8e035ad1175f" data-zylo-kind="text" data-zylo-cap="282" className="mt-2 max-w-sm text-sm text-muted-foreground">{description}</p>
      )}

      {action && (
        <Button data-zylo-id="zylo-dd34472328ee" data-zylo-kind="container" data-zylo-cap="247" onClick={action.onClick} className="mt-6">
          {action.label}
        </Button>
      )}
    </div>
  );
}
