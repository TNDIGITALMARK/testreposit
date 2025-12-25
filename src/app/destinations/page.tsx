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
    <div data-zylo-id="zylo-b3f08cb28b3f" data-zylo-kind="container" data-zylo-cap="247" className="min-h-screen pt-24">
      {/* Page Header */}
      <section data-zylo-id="zylo-c79abf419ffc" data-zylo-kind="container" data-zylo-cap="247" className="border-b border-border bg-muted/30 py-12">
        <div data-zylo-id="zylo-81113e611964" data-zylo-kind="container" data-zylo-cap="247" className="container mx-auto px-4">
          <h1 data-zylo-id="zylo-ae9d50395809" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-5xl font-bold text-foreground">Destinations</h1>
          <p data-zylo-id="zylo-5f34e07a73ff" data-zylo-kind="text" data-zylo-cap="282" className="text-lg text-muted-foreground">
            Explore Europe&apos;s most enchanting destinations
          </p>
        </div>
      </section>

      {/* Destinations Grid */}
      <section data-zylo-id="zylo-dc55242cc1a8" data-zylo-kind="container" data-zylo-cap="247" className="container mx-auto px-4 py-12">
        <div data-zylo-id="zylo-4f9954f9d0e6" data-zylo-kind="container" data-zylo-cap="247" className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((destination) => (
            <Card data-zylo-id="zylo-1c27dc92377f" data-zylo-kind="container" data-zylo-cap="247" key={destination.id} className="card-hover group overflow-hidden border-0 shadow-md">
              <div data-zylo-id="zylo-2ea698880991" data-zylo-kind="container" data-zylo-cap="247" className="image-zoom-hover relative aspect-[4/3] overflow-hidden">
                <Image data-zylo-id="zylo-dc268448053e" data-zylo-kind="image" data-zylo-cap="230"
                  src={destination.image}
                  alt={destination.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <CardContent data-zylo-id="zylo-3dd7917df44b" data-zylo-kind="container" data-zylo-cap="247" className="p-6">
                <div data-zylo-id="zylo-5959c0789bf8" data-zylo-kind="container" data-zylo-cap="247" className="mb-2 flex items-center gap-2 text-primary">
                  <MapPin data-zylo-id="zylo-ebcdf71c289d" data-zylo-kind="icon" data-zylo-cap="86" className="h-4 w-4" />
                  <span data-zylo-id="zylo-ec971bc9d9d6" data-zylo-kind="text" data-zylo-cap="282" className="text-sm">{destination.country}</span>
                </div>
                <h3 data-zylo-id="zylo-219720f02cc3" data-zylo-kind="text" data-zylo-cap="282" className="mb-2 text-2xl font-semibold text-foreground">{destination.name}</h3>
                <p data-zylo-id="zylo-11bf7ef87838" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-muted-foreground">{destination.description}</p>
                <p data-zylo-id="zylo-3184086fd178" data-zylo-kind="text" data-zylo-cap="282" className="text-sm text-muted-foreground">
                  <span data-zylo-id="zylo-a678ded2f99a" data-zylo-kind="text" data-zylo-cap="282" className="font-semibold text-foreground">{destination.dealCount}</span> available deals
                </p>
              </CardContent>
              <CardFooter data-zylo-id="zylo-b0bc40525b20" data-zylo-kind="container" data-zylo-cap="247" className="p-6 pt-0">
                <Button data-zylo-id="zylo-87f2e6552837" data-zylo-kind="container" data-zylo-cap="247" asChild className="w-full">
                  <Link data-zylo-id="zylo-cd723d73362c" data-zylo-kind="link" data-zylo-cap="26" href={`/deals?destination=${destination.name}`}>View Deals</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
