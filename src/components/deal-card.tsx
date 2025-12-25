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
    <Card data-zylo-id="zylo-eeafd9089264" data-zylo-kind="container" data-zylo-cap="247" className="card-hover group overflow-hidden border-0 shadow-md">
      {/* Image */}
      <div data-zylo-id="zylo-c1485e2992c3" data-zylo-kind="container" data-zylo-cap="247" className="image-zoom-hover relative aspect-[4/3] overflow-hidden">
        <Image data-zylo-id="zylo-98691e824a6d" data-zylo-kind="image" data-zylo-cap="230"
          src={deal.image}
          alt={deal.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Badge */}
        {deal.badge && (
          <div data-zylo-id="zylo-3f54f70df1b3" data-zylo-kind="container" data-zylo-cap="247"
            className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold ${badgeStyles[deal.badge]}`}
          >
            {badgeLabels[deal.badge]}
          </div>
        )}
      </div>

      <CardContent data-zylo-id="zylo-493fed1334b9" data-zylo-kind="container" data-zylo-cap="247" className="p-6">
        {/* Title */}
        <h3 data-zylo-id="zylo-dfdb7672f46d" data-zylo-kind="text" data-zylo-cap="282" className="mb-2 text-xl font-semibold text-foreground">{deal.title}</h3>

        {/* Details */}
        <div data-zylo-id="zylo-08b8992744ae" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex flex-wrap gap-3 text-sm text-muted-foreground">
          <div data-zylo-id="zylo-d7666a598c2e" data-zylo-kind="container" data-zylo-cap="247" className="flex items-center gap-1">
            <Calendar data-zylo-id="zylo-b5162c408cd9" data-zylo-kind="icon" data-zylo-cap="86" className="h-4 w-4" />
            <span data-zylo-id="zylo-133ab05d3ceb" data-zylo-kind="text" data-zylo-cap="282">{deal.duration} Days</span>
          </div>
          <div data-zylo-id="zylo-de1d2d75cda8" data-zylo-kind="container" data-zylo-cap="247" className="flex items-center gap-1">
            <Hotel data-zylo-id="zylo-75e9fae83788" data-zylo-kind="icon" data-zylo-cap="86" className="h-4 w-4" />
            <span data-zylo-id="zylo-a6cd17704e54" data-zylo-kind="text" data-zylo-cap="282">{deal.hotel}</span>
          </div>
          <div data-zylo-id="zylo-b88d479bc366" data-zylo-kind="container" data-zylo-cap="247" className="flex items-center gap-1">
            {Array.from({ length: deal.hotelRating }).map((_, i) => (
              <Star data-zylo-id="zylo-f1e05a7e40bc" data-zylo-kind="icon" data-zylo-cap="86" key={i} className="h-3 w-3 fill-accent text-accent" />
            ))}
          </div>
        </div>

        {/* Inclusions */}
        <div data-zylo-id="zylo-a70aa21921cc" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex flex-wrap gap-2">
          {deal.inclusions.slice(0, 2).map((inclusion, index) => (
            <span data-zylo-id="zylo-e90a0e150f89" data-zylo-kind="text" data-zylo-cap="282" key={index} className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground">
              {inclusion}
            </span>
          ))}
          {deal.inclusions.length > 2 && (
            <span data-zylo-id="zylo-6ee098fd806e" data-zylo-kind="text" data-zylo-cap="282" className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground">
              +{deal.inclusions.length - 2} more
            </span>
          )}
        </div>

        {/* Price */}
        <div data-zylo-id="zylo-ba54146a697a" data-zylo-kind="container" data-zylo-cap="247" className="mb-2 flex items-baseline gap-2">
          {deal.originalPrice && (
            <span data-zylo-id="zylo-860a0a917d4e" data-zylo-kind="text" data-zylo-cap="282" className="text-sm text-muted-foreground line-through">€{deal.originalPrice}</span>
          )}
          <span data-zylo-id="zylo-18b3e28ce0d2" data-zylo-kind="text" data-zylo-cap="282" className="text-3xl font-bold text-primary">€{deal.price}</span>
          <span data-zylo-id="zylo-af6f4ef6f928" data-zylo-kind="text" data-zylo-cap="282" className="text-sm text-muted-foreground">per person</span>
        </div>
      </CardContent>

      <CardFooter data-zylo-id="zylo-18251a92eecd" data-zylo-kind="container" data-zylo-cap="247" className="p-6 pt-0">
        <Button data-zylo-id="zylo-624140218c12" data-zylo-kind="container" data-zylo-cap="247" asChild className="w-full bg-secondary hover:bg-secondary/90">
          <Link data-zylo-id="zylo-bd9aad442b26" data-zylo-kind="link" data-zylo-cap="26" href={`/deals/${deal.id}`}>View Deal</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
