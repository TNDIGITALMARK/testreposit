/**
 * Home Page
 *
 * Main landing page for Wanderlust Europa
 */

import Link from 'next/link';
import { HeroSection } from '@/components/hero-section';
import { DealCard } from '@/components/deal-card';
import { Button } from '@/components/ui/button';
import { getFeaturedDeals } from '@/data/mock-data';
import { ArrowRight } from 'lucide-react';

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
