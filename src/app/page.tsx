/**
 * Home Page
 *
 * Main landing page for Wanderlust Europa
 */

import Link from 'next/link';
import Image from 'next/image';
import { HeroSection } from '@/components/hero-section';
import { DealCard } from '@/components/deal-card';
import { Button } from '@/components/ui/button';
import { getFeaturedDeals, destinations } from '@/data/mock-data';
import { ArrowRight, MapPin, Star, Users, Globe, CheckCircle } from 'lucide-react';

export default function Home() {
  const featuredDeals = getFeaturedDeals();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Featured Deals Section */}
      <section className="container mx-auto px-4 py-20">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-4xl font-bold text-foreground">Featured Deals</h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Hand-picked exclusive offers to Europe&apos;s most stunning destinations. Limited-time packages with
            incredible value.
          </p>
        </div>

        {/* Deals Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featuredDeals.map((deal) => (
            <DealCard key={deal.id} deal={deal} />
          ))}
        </div>

        {/* View All Deals Button */}
        <div className="mt-12 text-center">
          <Button asChild size="lg" variant="outline">
            <Link href="/deals">
              View All Deals
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold text-foreground">Why Choose Wanderlust Europa</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Your trusted partner for unforgettable European adventures
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Curated Experiences */}
            <div className="rounded-lg bg-card p-8 text-center shadow-sm">
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <svg
                    className="h-8 w-8 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                    />
                  </svg>
                </div>
              </div>
              <h3 className="mb-3 text-xl font-semibold text-foreground">Curated Experiences</h3>
              <p className="text-muted-foreground">
                Every destination and package is carefully selected to ensure the highest quality and authentic European
                experiences.
              </p>
            </div>

            {/* Best Price Guarantee */}
            <div className="rounded-lg bg-card p-8 text-center shadow-sm">
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary/10">
                  <svg
                    className="h-8 w-8 text-secondary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
              </div>
              <h3 className="mb-3 text-xl font-semibold text-foreground">Best Price Guarantee</h3>
              <p className="text-muted-foreground">
                We guarantee competitive pricing on all our packages. Find a better deal elsewhere? We&apos;ll match it.
              </p>
            </div>

            {/* 24/7 Support */}
            <div className="rounded-lg bg-card p-8 text-center shadow-sm">
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/20">
                  <svg
                    className="h-8 w-8 text-accent"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                </div>
              </div>
              <h3 className="mb-3 text-xl font-semibold text-foreground">24/7 Support</h3>
              <p className="text-muted-foreground">
                Our travel experts are available around the clock to help you plan, book, and enjoy your perfect European
                getaway.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Destinations Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold text-foreground">Popular European Destinations</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Explore our most sought-after destinations across Europe
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.slice(0, 6).map((destination) => (
              <Link
                key={destination.id}
                href="/destinations"
                className="group relative overflow-hidden rounded-lg shadow-md transition-all duration-300 hover:shadow-xl"
              >
                <div className="aspect-[4/3] relative">
                  <Image
                    src={destination.image}
                    alt={destination.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="h-4 w-4" />
                      <span className="text-sm font-medium">{destination.country}</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{destination.name}</h3>
                    <p className="text-sm text-white/90 mb-3">{destination.description}</p>
                    <div className="flex items-center gap-2 text-sm">
                      <Globe className="h-4 w-4" />
                      <span>{destination.dealCount} available deals</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button asChild size="lg" variant="outline">
              <Link href="/destinations">
                Explore All Destinations
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="bg-primary py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div className="text-center text-primary-foreground">
              <div className="mb-2 text-4xl font-bold md:text-5xl">15K+</div>
              <div className="text-sm font-medium opacity-90 md:text-base">Happy Travelers</div>
            </div>
            <div className="text-center text-primary-foreground">
              <div className="mb-2 text-4xl font-bold md:text-5xl">50+</div>
              <div className="text-sm font-medium opacity-90 md:text-base">Destinations</div>
            </div>
            <div className="text-center text-primary-foreground">
              <div className="mb-2 text-4xl font-bold md:text-5xl">98%</div>
              <div className="text-sm font-medium opacity-90 md:text-base">Satisfaction Rate</div>
            </div>
            <div className="text-center text-primary-foreground">
              <div className="mb-2 text-4xl font-bold md:text-5xl">24/7</div>
              <div className="text-sm font-medium opacity-90 md:text-base">Customer Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold text-foreground">What Our Travelers Say</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Real experiences from real travelers who explored Europe with us
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Testimonial 1 */}
            <div className="rounded-lg bg-card p-8 shadow-sm">
              <div className="mb-4 flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-secondary text-secondary" />
                ))}
              </div>
              <p className="mb-6 text-muted-foreground italic">
                &quot;Our Paris trip was absolutely magical! Wanderlust Europa took care of every detail, from the
                perfect hotel location to the Seine cruise. The experience exceeded all our expectations.&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-foreground">Sarah & Michael</div>
                  <div className="text-sm text-muted-foreground">Paris, France</div>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="rounded-lg bg-card p-8 shadow-sm">
              <div className="mb-4 flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-secondary text-secondary" />
                ))}
              </div>
              <p className="mb-6 text-muted-foreground italic">
                &quot;Santorini was a dream come true! The resort had stunning caldera views, and the sunset cruise was
                unforgettable. Great value for such a luxurious experience.&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-foreground">Emma Thompson</div>
                  <div className="text-sm text-muted-foreground">Santorini, Greece</div>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="rounded-lg bg-card p-8 shadow-sm">
              <div className="mb-4 flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-secondary text-secondary" />
                ))}
              </div>
              <p className="mb-6 text-muted-foreground italic">
                &quot;Barcelona was incredible! The guided tours of Sagrada Familia and Park Güell were expertly
                organized. The tapas experience alone was worth the trip. Highly recommend!&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-foreground">David Chen</div>
                  <div className="text-sm text-muted-foreground">Barcelona, Spain</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-4xl font-bold text-foreground">Get Exclusive Travel Deals</h2>
            <p className="mb-8 text-lg text-muted-foreground">
              Subscribe to our newsletter and receive special offers, travel tips, and destination inspiration directly
              to your inbox.
            </p>

            <form className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 rounded-lg border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
              <Button type="submit" size="lg" className="whitespace-nowrap">
                Subscribe
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </form>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-primary" />
                <span>Exclusive deals</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-primary" />
                <span>Travel tips</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-primary" />
                <span>No spam, unsubscribe anytime</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-4xl font-bold text-foreground">Ready to Start Your European Adventure?</h2>
          <p className="mb-8 text-lg text-muted-foreground">
            Browse our exclusive deals or get in touch with our travel experts to plan your perfect escape.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
              <Link href="/deals">Browse All Deals</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
