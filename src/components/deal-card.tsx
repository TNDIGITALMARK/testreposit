/**
 * Deal Card Component
 *
 * Card component to display travel deal information
 */

import Link from 'next/link';
import Image from 'next/image';
import { Calendar, Hotel, Star } from 'lucide-react';
import { Deal } from '@/types/travel';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';

interface DealCardProps {
  deal: Deal;
}

const badgeStyles: Record<string, string> = {
  'best-value': 'bg-success text-success-foreground',
  'limited-time': 'bg-destructive text-destructive-foreground',
  'trending': 'bg-secondary text-secondary-foreground',
  'popular': 'bg-accent text-accent-foreground',
  'new': 'bg-primary text-primary-foreground',
};

const badgeLabels: Record<string, string> = {
  'best-value': 'Best Value',
  'limited-time': 'Limited Time',
  'trending': 'Trending',
  'popular': 'Popular',
  'new': 'New',
};

export function DealCard({ deal }: DealCardProps) {
  return (
    <Card className="card-hover group overflow-hidden border-0 shadow-md">
      {/* Image */}
      <div className="image-zoom-hover relative aspect-[4/3] overflow-hidden">
        <Image
          src={deal.image}
          alt={deal.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Badge */}
        {deal.badge && (
          <div
            className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold ${badgeStyles[deal.badge]}`}
          >
            {badgeLabels[deal.badge]}
          </div>
        )}
      </div>

      <CardContent className="p-6">
        {/* Title */}
        <h3 className="mb-2 text-xl font-semibold text-foreground">{deal.title}</h3>

        {/* Details */}
        <div className="mb-4 flex flex-wrap gap-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <span>{deal.duration} Days</span>
          </div>
          <div className="flex items-center gap-1">
            <Hotel className="h-4 w-4" />
            <span>{deal.hotel}</span>
          </div>
          <div className="flex items-center gap-1">
            {Array.from({ length: deal.hotelRating }).map((_, i) => (
              <Star key={i} className="h-3 w-3 fill-accent text-accent" />
            ))}
          </div>
        </div>

        {/* Inclusions */}
        <div className="mb-4 flex flex-wrap gap-2">
          {deal.inclusions.slice(0, 2).map((inclusion, index) => (
            <span key={index} className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground">
              {inclusion}
            </span>
          ))}
          {deal.inclusions.length > 2 && (
            <span className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground">
              +{deal.inclusions.length - 2} more
            </span>
          )}
        </div>

        {/* Price */}
        <div className="mb-2 flex items-baseline gap-2">
          {deal.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">€{deal.originalPrice}</span>
          )}
          <span className="text-3xl font-bold text-primary">€{deal.price}</span>
          <span className="text-sm text-muted-foreground">per person</span>
        </div>
      </CardContent>

      <CardFooter className="p-6 pt-0">
        <Button asChild className="w-full bg-secondary hover:bg-secondary/90">
          <Link href={`/deals/${deal.id}`}>View Deal</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
