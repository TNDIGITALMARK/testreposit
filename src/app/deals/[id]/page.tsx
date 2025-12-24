/**
 * Deal Detail Page
 *
 * Individual deal page with full information
 */

import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getDealById } from '@/data/mock-data';
import { Button } from '@/components/ui/button';
import { Calendar, Hotel, Star, Check, MapPin, Clock, ArrowLeft } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface DealPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function DealPage({ params }: DealPageProps) {
  const { id } = await params;
  const deal = getDealById(id);

  if (!deal) {
    notFound();
  }

  return (
    <div className="min-h-screen pt-24">
      {/* Back Button */}
      <div className="border-b border-border bg-muted/30 py-4">
        <div className="container mx-auto px-4">
          <Button variant="ghost" asChild>
            <Link href="/deals">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Deals
            </Link>
          </Button>
        </div>
      </div>

      {/* Deal Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-12 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Hero Image */}
            <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-xl">
              <Image
                src={deal.image}
                alt={deal.title}
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Title and Location */}
            <div className="mb-6">
              <div className="mb-2 flex items-center gap-2 text-primary">
                <MapPin className="h-5 w-5" />
                <span className="text-lg font-medium">
                  {deal.destination}, {deal.country}
                </span>
              </div>
              <h1 className="mb-4 text-4xl font-bold text-foreground">{deal.title}</h1>
              <p className="text-lg text-muted-foreground">{deal.description}</p>
            </div>

            {/* Quick Info */}
            <div className="mb-8 flex flex-wrap gap-6 rounded-lg bg-muted/30 p-6">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Duration</p>
                  <p className="font-semibold">{deal.duration} Days</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Hotel className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Accommodation</p>
                  <p className="font-semibold">{deal.hotel}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex">
                  {Array.from({ length: deal.hotelRating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Rating</p>
                  <p className="font-semibold">{deal.hotelRating} Star</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Available</p>
                  <p className="font-semibold">
                    {new Date(deal.availableFrom).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} -{' '}
                    {new Date(deal.availableTo).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                  </p>
                </div>
              </div>
            </div>

            {/* Highlights */}
            <div className="mb-8">
              <h2 className="mb-4 text-2xl font-bold text-foreground">Highlights</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {deal.highlights.map((highlight, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="mt-1 h-5 w-5 flex-shrink-0 text-success" />
                    <span className="text-muted-foreground">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Inclusions */}
            <div className="mb-8">
              <h2 className="mb-4 text-2xl font-bold text-foreground">What&apos;s Included</h2>
              <div className="flex flex-wrap gap-3">
                {deal.inclusions.map((inclusion, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 rounded-lg bg-success/10 px-4 py-2 text-success"
                  >
                    <Check className="h-4 w-4" />
                    <span className="font-medium">{inclusion}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sample Itinerary */}
            <div>
              <h2 className="mb-4 text-2xl font-bold text-foreground">Sample Itinerary</h2>
              <div className="space-y-4">
                {Array.from({ length: deal.duration }).map((_, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <h3 className="mb-2 font-semibold text-foreground">
                        Day {index + 1}:{' '}
                        {index === 0
                          ? 'Arrival & Orientation'
                          : index === deal.duration - 1
                            ? 'Departure'
                            : 'Exploration & Activities'}
                      </h3>
                      <p className="text-muted-foreground">
                        {index === 0
                          ? `Arrive in ${deal.destination} and check into your ${deal.hotel}. Evening orientation and welcome dinner.`
                          : index === deal.duration - 1
                            ? 'Final breakfast and checkout. Transfer to airport for departure.'
                            : `Full day of guided tours and activities exploring the best of ${deal.destination}.`}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar - Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-28">
              <Card className="shadow-lg">
                <CardContent className="p-6">
                  {/* Price */}
                  <div className="mb-6">
                    {deal.originalPrice && (
                      <div className="mb-2">
                        <span className="text-lg text-muted-foreground line-through">
                          €{deal.originalPrice}
                        </span>
                        <span className="ml-2 rounded-full bg-destructive/10 px-3 py-1 text-sm font-semibold text-destructive">
                          Save €{deal.originalPrice - deal.price}
                        </span>
                      </div>
                    )}
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold text-primary">€{deal.price}</span>
                      <span className="text-muted-foreground">per person</span>
                    </div>
                  </div>

                  {/* Book Now Button */}
                  <Button className="mb-4 w-full bg-secondary hover:bg-secondary/90" size="lg">
                    Book Now
                  </Button>

                  {/* Contact Button */}
                  <Button variant="outline" className="w-full" asChild>
                    <Link href="/contact">Contact Us</Link>
                  </Button>

                  {/* Trust Signals */}
                  <div className="mt-6 space-y-3 border-t border-border pt-6">
                    <div className="flex items-start gap-3">
                      <Check className="mt-1 h-5 w-5 text-success" />
                      <div>
                        <p className="font-medium text-foreground">Best Price Guarantee</p>
                        <p className="text-sm text-muted-foreground">We&apos;ll match any lower price</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Check className="mt-1 h-5 w-5 text-success" />
                      <div>
                        <p className="font-medium text-foreground">Flexible Booking</p>
                        <p className="text-sm text-muted-foreground">Free cancellation up to 14 days</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Check className="mt-1 h-5 w-5 text-success" />
                      <div>
                        <p className="font-medium text-foreground">24/7 Support</p>
                        <p className="text-sm text-muted-foreground">Travel experts available anytime</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
