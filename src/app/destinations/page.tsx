/**
 * Destinations Page
 *
 * Browse European destinations
 */

import Image from 'next/image';
import Link from 'next/link';
import { destinations } from '@/data/mock-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { MapPin } from 'lucide-react';

export default function DestinationsPage() {
  return (
    <div className="min-h-screen pt-24">
      {/* Page Header */}
      <section className="border-b border-border bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <h1 className="mb-4 text-5xl font-bold text-foreground">Destinations</h1>
          <p className="text-lg text-muted-foreground">
            Explore Europe&apos;s most enchanting destinations
          </p>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((destination) => (
            <Card key={destination.id} className="card-hover group overflow-hidden border-0 shadow-md">
              <div className="image-zoom-hover relative aspect-[4/3] overflow-hidden">
                <Image
                  src={destination.image}
                  alt={destination.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <CardContent className="p-6">
                <div className="mb-2 flex items-center gap-2 text-primary">
                  <MapPin className="h-4 w-4" />
                  <span className="text-sm">{destination.country}</span>
                </div>
                <h3 className="mb-2 text-2xl font-semibold text-foreground">{destination.name}</h3>
                <p className="mb-4 text-muted-foreground">{destination.description}</p>
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">{destination.dealCount}</span> available deals
                </p>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button asChild className="w-full">
                  <Link href={`/deals?destination=${destination.name}`}>View Deals</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
