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
    <div data-zylo-id="zylo-701987c2d1a9" data-zylo-kind="container" data-zylo-cap="247" className="min-h-screen pt-24">
      {/* Back Button */}
      <div data-zylo-id="zylo-21786016938f" data-zylo-kind="container" data-zylo-cap="247" className="border-b border-border bg-muted/30 py-4">
        <div data-zylo-id="zylo-4c65549b6cc9" data-zylo-kind="container" data-zylo-cap="247" className="container mx-auto px-4">
          <Button data-zylo-id="zylo-e4b491f1b225" data-zylo-kind="container" data-zylo-cap="247" variant="ghost" asChild>
            <Link data-zylo-id="zylo-83be4c107dab" data-zylo-kind="link" data-zylo-cap="26" href="/deals">
              <ArrowLeft data-zylo-id="zylo-bdb1e316a8be" data-zylo-kind="icon" data-zylo-cap="86" className="mr-2 h-4 w-4" />
              Back to Deals
            </Link>
          </Button>
        </div>
      </div>

      {/* Deal Content */}
      <div data-zylo-id="zylo-9768a8b4d0db" data-zylo-kind="container" data-zylo-cap="247" className="container mx-auto px-4 py-12">
        <div data-zylo-id="zylo-765ceaf3883d" data-zylo-kind="container" data-zylo-cap="247" className="grid gap-12 lg:grid-cols-3">
          {/* Main Content */}
          <div data-zylo-id="zylo-2a227ebf11f1" data-zylo-kind="container" data-zylo-cap="247" className="lg:col-span-2">
            {/* Hero Image */}
            <div data-zylo-id="zylo-16e24a822794" data-zylo-kind="container" data-zylo-cap="247" className="relative mb-8 aspect-[16/9] overflow-hidden rounded-xl">
              <Image data-zylo-id="zylo-9236084ee1f7" data-zylo-kind="image" data-zylo-cap="230"
                src={deal.image}
                alt={deal.title}
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Title and Location */}
            <div data-zylo-id="zylo-f1cec439282c" data-zylo-kind="container" data-zylo-cap="247" className="mb-6">
              <div data-zylo-id="zylo-fd8096ede126" data-zylo-kind="container" data-zylo-cap="247" className="mb-2 flex items-center gap-2 text-primary">
                <MapPin data-zylo-id="zylo-d216f0d9c5d2" data-zylo-kind="icon" data-zylo-cap="86" className="h-5 w-5" />
                <span data-zylo-id="zylo-d661f1df4ee1" data-zylo-kind="text" data-zylo-cap="282" className="text-lg font-medium">
                  {deal.destination}, {deal.country}
                </span>
              </div>
              <h1 data-zylo-id="zylo-493a70323d05" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-4xl font-bold text-foreground">{deal.title}</h1>
              <p data-zylo-id="zylo-682fdba7d903" data-zylo-kind="text" data-zylo-cap="282" className="text-lg text-muted-foreground">{deal.description}</p>
            </div>

            {/* Quick Info */}
            <div data-zylo-id="zylo-e7f6f1448e2d" data-zylo-kind="container" data-zylo-cap="247" className="mb-8 flex flex-wrap gap-6 rounded-lg bg-muted/30 p-6">
              <div data-zylo-id="zylo-bf72eeb08eea" data-zylo-kind="container" data-zylo-cap="247" className="flex items-center gap-2">
                <Calendar data-zylo-id="zylo-59a493fe717d" data-zylo-kind="icon" data-zylo-cap="86" className="h-5 w-5 text-primary" />
                <div data-zylo-id="zylo-5f81465c1169" data-zylo-kind="container" data-zylo-cap="247">
                  <p data-zylo-id="zylo-a98afed20fc5" data-zylo-kind="text" data-zylo-cap="282" className="text-sm text-muted-foreground">Duration</p>
                  <p data-zylo-id="zylo-533434607c4f" data-zylo-kind="text" data-zylo-cap="282" className="font-semibold">{deal.duration} Days</p>
                </div>
              </div>
              <div data-zylo-id="zylo-a45e311620b9" data-zylo-kind="container" data-zylo-cap="247" className="flex items-center gap-2">
                <Hotel data-zylo-id="zylo-c8602875ee49" data-zylo-kind="icon" data-zylo-cap="86" className="h-5 w-5 text-primary" />
                <div data-zylo-id="zylo-2d18a56cc629" data-zylo-kind="container" data-zylo-cap="247">
                  <p data-zylo-id="zylo-fa7f8a375278" data-zylo-kind="text" data-zylo-cap="282" className="text-sm text-muted-foreground">Accommodation</p>
                  <p data-zylo-id="zylo-29ee53aecf28" data-zylo-kind="text" data-zylo-cap="282" className="font-semibold">{deal.hotel}</p>
                </div>
              </div>
              <div data-zylo-id="zylo-b8222de4300f" data-zylo-kind="container" data-zylo-cap="247" className="flex items-center gap-2">
                <div data-zylo-id="zylo-88751d6724c0" data-zylo-kind="container" data-zylo-cap="247" className="flex">
                  {Array.from({ length: deal.hotelRating }).map((_, i) => (
                    <Star data-zylo-id="zylo-388984c56741" data-zylo-kind="icon" data-zylo-cap="86" key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <div data-zylo-id="zylo-63bbee2a5318" data-zylo-kind="container" data-zylo-cap="247">
                  <p data-zylo-id="zylo-39af68587930" data-zylo-kind="text" data-zylo-cap="282" className="text-sm text-muted-foreground">Rating</p>
                  <p data-zylo-id="zylo-98507771b925" data-zylo-kind="text" data-zylo-cap="282" className="font-semibold">{deal.hotelRating} Star</p>
                </div>
              </div>
              <div data-zylo-id="zylo-a586cb5596c1" data-zylo-kind="container" data-zylo-cap="247" className="flex items-center gap-2">
                <Clock data-zylo-id="zylo-edd4435240e8" data-zylo-kind="icon" data-zylo-cap="86" className="h-5 w-5 text-primary" />
                <div data-zylo-id="zylo-5e7ca4c44db2" data-zylo-kind="container" data-zylo-cap="247">
                  <p data-zylo-id="zylo-1ffdb96df846" data-zylo-kind="text" data-zylo-cap="282" className="text-sm text-muted-foreground">Available</p>
                  <p data-zylo-id="zylo-b457c893edc2" data-zylo-kind="text" data-zylo-cap="282" className="font-semibold">
                    {new Date(deal.availableFrom).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} -{' '}
                    {new Date(deal.availableTo).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                  </p>
                </div>
              </div>
            </div>

            {/* Highlights */}
            <div data-zylo-id="zylo-5d7d6335cc4e" data-zylo-kind="container" data-zylo-cap="247" className="mb-8">
              <h2 data-zylo-id="zylo-88e695cdcb75" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-2xl font-bold text-foreground">Highlights</h2>
              <ul data-zylo-id="zylo-c84c4a47976b" data-zylo-kind="list" data-zylo-cap="59" className="grid gap-3 sm:grid-cols-2">
                {deal.highlights.map((highlight, index) => (
                  <li data-zylo-id="zylo-3231dac661d8" data-zylo-kind="list" data-zylo-cap="59" key={index} className="flex items-start gap-3">
                    <Check data-zylo-id="zylo-11ef0f92ea3f" data-zylo-kind="icon" data-zylo-cap="86" className="mt-1 h-5 w-5 flex-shrink-0 text-success" />
                    <span data-zylo-id="zylo-509a443ef905" data-zylo-kind="text" data-zylo-cap="282" className="text-muted-foreground">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Inclusions */}
            <div data-zylo-id="zylo-0d1720ca4fc2" data-zylo-kind="container" data-zylo-cap="247" className="mb-8">
              <h2 data-zylo-id="zylo-0866faa2eb68" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-2xl font-bold text-foreground">What&apos;s Included</h2>
              <div data-zylo-id="zylo-e7cbf37d4175" data-zylo-kind="container" data-zylo-cap="247" className="flex flex-wrap gap-3">
                {deal.inclusions.map((inclusion, index) => (
                  <div data-zylo-id="zylo-82ca52bd9da4" data-zylo-kind="container" data-zylo-cap="247"
                    key={index}
                    className="flex items-center gap-2 rounded-lg bg-success/10 px-4 py-2 text-success"
                  >
                    <Check data-zylo-id="zylo-a475c2c9f33a" data-zylo-kind="icon" data-zylo-cap="86" className="h-4 w-4" />
                    <span data-zylo-id="zylo-08fa339a9e39" data-zylo-kind="text" data-zylo-cap="282" className="font-medium">{inclusion}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sample Itinerary */}
            <div data-zylo-id="zylo-9cb512be2582" data-zylo-kind="container" data-zylo-cap="247">
              <h2 data-zylo-id="zylo-737ea5c4f868" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-2xl font-bold text-foreground">Sample Itinerary</h2>
              <div data-zylo-id="zylo-0633ff57ec78" data-zylo-kind="container" data-zylo-cap="247" className="space-y-4">
                {Array.from({ length: deal.duration }).map((_, index) => (
                  <Card data-zylo-id="zylo-1a9e3a6c3637" data-zylo-kind="container" data-zylo-cap="247" key={index}>
                    <CardContent data-zylo-id="zylo-abf1fd3becdc" data-zylo-kind="container" data-zylo-cap="247" className="p-6">
                      <h3 data-zylo-id="zylo-66e07f3631d5" data-zylo-kind="text" data-zylo-cap="282" className="mb-2 font-semibold text-foreground">
                        Day {index + 1}:{' '}
                        {index === 0
                          ? 'Arrival & Orientation'
                          : index === deal.duration - 1
                            ? 'Departure'
                            : 'Exploration & Activities'}
                      </h3>
                      <p data-zylo-id="zylo-01e19f0d51bf" data-zylo-kind="text" data-zylo-cap="282" className="text-muted-foreground">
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
          <div data-zylo-id="zylo-34cf1f40341d" data-zylo-kind="container" data-zylo-cap="247" className="lg:col-span-1">
            <div data-zylo-id="zylo-88b15bb4855b" data-zylo-kind="container" data-zylo-cap="247" className="sticky top-28">
              <Card data-zylo-id="zylo-7c354b881016" data-zylo-kind="container" data-zylo-cap="247" className="shadow-lg">
                <CardContent data-zylo-id="zylo-b9e4dc912960" data-zylo-kind="container" data-zylo-cap="247" className="p-6">
                  {/* Price */}
                  <div data-zylo-id="zylo-0fbbf7c567d1" data-zylo-kind="container" data-zylo-cap="247" className="mb-6">
                    {deal.originalPrice && (
                      <div data-zylo-id="zylo-d02fed849dd6" data-zylo-kind="container" data-zylo-cap="247" className="mb-2">
                        <span data-zylo-id="zylo-25d9390c25ff" data-zylo-kind="text" data-zylo-cap="282" className="text-lg text-muted-foreground line-through">
                          €{deal.originalPrice}
                        </span>
                        <span data-zylo-id="zylo-623db97cd056" data-zylo-kind="text" data-zylo-cap="282" className="ml-2 rounded-full bg-destructive/10 px-3 py-1 text-sm font-semibold text-destructive">
                          Save €{deal.originalPrice - deal.price}
                        </span>
                      </div>
                    )}
                    <div data-zylo-id="zylo-d2926a47c0d5" data-zylo-kind="container" data-zylo-cap="247" className="flex items-baseline gap-2">
                      <span data-zylo-id="zylo-f2e79e08fb6a" data-zylo-kind="text" data-zylo-cap="282" className="text-4xl font-bold text-primary">€{deal.price}</span>
                      <span data-zylo-id="zylo-16ae91533011" data-zylo-kind="text" data-zylo-cap="282" className="text-muted-foreground">per person</span>
                    </div>
                  </div>

                  {/* Book Now Button */}
                  <Button data-zylo-id="zylo-e60be50255d2" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 w-full bg-secondary hover:bg-secondary/90" size="lg">
                    Book Now
                  </Button>

                  {/* Contact Button */}
                  <Button data-zylo-id="zylo-caa77311578d" data-zylo-kind="container" data-zylo-cap="247" variant="outline" className="w-full" asChild>
                    <Link data-zylo-id="zylo-5bc1e00de511" data-zylo-kind="link" data-zylo-cap="26" href="/contact">Contact Us</Link>
                  </Button>

                  {/* Trust Signals */}
                  <div data-zylo-id="zylo-8b3ab4fd92d7" data-zylo-kind="container" data-zylo-cap="247" className="mt-6 space-y-3 border-t border-border pt-6">
                    <div data-zylo-id="zylo-eead5fd737be" data-zylo-kind="container" data-zylo-cap="247" className="flex items-start gap-3">
                      <Check data-zylo-id="zylo-f4c435ff1c78" data-zylo-kind="icon" data-zylo-cap="86" className="mt-1 h-5 w-5 text-success" />
                      <div data-zylo-id="zylo-9af7082f40ee" data-zylo-kind="container" data-zylo-cap="247">
                        <p data-zylo-id="zylo-8c785bee5633" data-zylo-kind="text" data-zylo-cap="282" className="font-medium text-foreground">Best Price Guarantee</p>
                        <p data-zylo-id="zylo-02a8906f20dc" data-zylo-kind="text" data-zylo-cap="282" className="text-sm text-muted-foreground">We&apos;ll match any lower price</p>
                      </div>
                    </div>
                    <div data-zylo-id="zylo-edf4ae77c836" data-zylo-kind="container" data-zylo-cap="247" className="flex items-start gap-3">
                      <Check data-zylo-id="zylo-69ac7bcee85d" data-zylo-kind="icon" data-zylo-cap="86" className="mt-1 h-5 w-5 text-success" />
                      <div data-zylo-id="zylo-ea0142b5d16f" data-zylo-kind="container" data-zylo-cap="247">
                        <p data-zylo-id="zylo-bb3bb2bd64bc" data-zylo-kind="text" data-zylo-cap="282" className="font-medium text-foreground">Flexible Booking</p>
                        <p data-zylo-id="zylo-a2b390a0de36" data-zylo-kind="text" data-zylo-cap="282" className="text-sm text-muted-foreground">Free cancellation up to 14 days</p>
                      </div>
                    </div>
                    <div data-zylo-id="zylo-eeead24a73b2" data-zylo-kind="container" data-zylo-cap="247" className="flex items-start gap-3">
                      <Check data-zylo-id="zylo-37c09fd934c3" data-zylo-kind="icon" data-zylo-cap="86" className="mt-1 h-5 w-5 text-success" />
                      <div data-zylo-id="zylo-240def1d33f0" data-zylo-kind="container" data-zylo-cap="247">
                        <p data-zylo-id="zylo-9a7bb2312eeb" data-zylo-kind="text" data-zylo-cap="282" className="font-medium text-foreground">24/7 Support</p>
                        <p data-zylo-id="zylo-748f62cbafab" data-zylo-kind="text" data-zylo-cap="282" className="text-sm text-muted-foreground">Travel experts available anytime</p>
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
