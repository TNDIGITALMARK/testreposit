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
import {
  ArrowRight,
  MapPin,
  Star,
  Users,
  Globe,
  CheckCircle,
  Search,
  Calendar,
  Plane,
  Heart,
  Wine,
  Mountain,
  Umbrella,
  Camera,
  Palmtree,
  Castle,
  Ship,
  Lightbulb,
  Clock,
  Shield,
  Award,
  TrendingUp,
  BookOpen,
  HelpCircle,
  ChevronDown,
  Sparkles,
  Sun,
  Snowflake,
  Leaf,
  Flower2,
  Download,
  FileText,
  Instagram,
  TrendingUp as Activity
} from 'lucide-react';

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

      {/* How It Works Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold text-foreground">How It Works</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Planning your European getaway is easier than ever
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Step 1 */}
            <div className="relative">
              <div className="mb-6 flex justify-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Search className="h-10 w-10" />
                </div>
              </div>
              <div className="text-center">
                <h3 className="mb-3 text-2xl font-bold text-foreground">1. Browse & Discover</h3>
                <p className="text-muted-foreground">
                  Explore our curated collection of European destinations and exclusive travel packages tailored to your
                  preferences.
                </p>
              </div>
              {/* Connector Line */}
              <div className="absolute top-10 left-1/2 hidden h-0.5 w-full bg-gradient-to-r from-primary to-secondary md:block" />
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="mb-6 flex justify-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                  <Calendar className="h-10 w-10" />
                </div>
              </div>
              <div className="text-center">
                <h3 className="mb-3 text-2xl font-bold text-foreground">2. Customize & Book</h3>
                <p className="text-muted-foreground">
                  Choose your dates, select add-ons, and book online or speak with our travel experts for personalized
                  recommendations.
                </p>
              </div>
              {/* Connector Line */}
              <div className="absolute top-10 left-1/2 hidden h-0.5 w-full bg-gradient-to-r from-secondary to-accent md:block" />
            </div>

            {/* Step 3 */}
            <div className="relative">
              <div className="mb-6 flex justify-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <Plane className="h-10 w-10" />
                </div>
              </div>
              <div className="text-center">
                <h3 className="mb-3 text-2xl font-bold text-foreground">3. Travel & Enjoy</h3>
                <p className="text-muted-foreground">
                  Pack your bags and embark on your European adventure with 24/7 support throughout your journey.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Destinations Section */}
      <section className="py-20 bg-muted/30">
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

      {/* Travel Styles Section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold text-foreground">Your Travel, Your Style</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Whether you seek romance, adventure, culture, or relaxation, we have the perfect European experience for you
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* Romantic Getaways */}
            <div className="group cursor-pointer rounded-lg bg-card p-6 text-center shadow-sm transition-all hover:shadow-lg">
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-pink-100 transition-colors group-hover:bg-pink-200">
                  <Heart className="h-8 w-8 text-pink-600" />
                </div>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">Romantic Getaways</h3>
              <p className="text-sm text-muted-foreground">
                Candlelit dinners, sunset views, and intimate experiences perfect for couples
              </p>
            </div>

            {/* Culinary Tours */}
            <div className="group cursor-pointer rounded-lg bg-card p-6 text-center shadow-sm transition-all hover:shadow-lg">
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 transition-colors group-hover:bg-amber-200">
                  <Wine className="h-8 w-8 text-amber-600" />
                </div>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">Culinary Tours</h3>
              <p className="text-sm text-muted-foreground">
                Wine tastings, cooking classes, and gastronomic adventures across Europe
              </p>
            </div>

            {/* Adventure & Nature */}
            <div className="group cursor-pointer rounded-lg bg-card p-6 text-center shadow-sm transition-all hover:shadow-lg">
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 transition-colors group-hover:bg-green-200">
                  <Mountain className="h-8 w-8 text-green-600" />
                </div>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">Adventure & Nature</h3>
              <p className="text-sm text-muted-foreground">
                Hiking, skiing, and outdoor activities in Europe's stunning landscapes
              </p>
            </div>

            {/* Beach & Relaxation */}
            <div className="group cursor-pointer rounded-lg bg-card p-6 text-center shadow-sm transition-all hover:shadow-lg">
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 transition-colors group-hover:bg-blue-200">
                  <Umbrella className="h-8 w-8 text-blue-600" />
                </div>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">Beach & Relaxation</h3>
              <p className="text-sm text-muted-foreground">
                Mediterranean beaches, coastal resorts, and sun-soaked getaways
              </p>
            </div>

            {/* Cultural Heritage */}
            <div className="group cursor-pointer rounded-lg bg-card p-6 text-center shadow-sm transition-all hover:shadow-lg">
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-purple-100 transition-colors group-hover:bg-purple-200">
                  <Castle className="h-8 w-8 text-purple-600" />
                </div>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">Cultural Heritage</h3>
              <p className="text-sm text-muted-foreground">
                Historic sites, museums, and UNESCO World Heritage landmarks
              </p>
            </div>

            {/* Photography Tours */}
            <div className="group cursor-pointer rounded-lg bg-card p-6 text-center shadow-sm transition-all hover:shadow-lg">
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 transition-colors group-hover:bg-slate-200">
                  <Camera className="h-8 w-8 text-slate-600" />
                </div>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">Photography Tours</h3>
              <p className="text-sm text-muted-foreground">
                Capture stunning landscapes and architecture with expert photography guides
              </p>
            </div>

            {/* Island Hopping */}
            <div className="group cursor-pointer rounded-lg bg-card p-6 text-center shadow-sm transition-all hover:shadow-lg">
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-100 transition-colors group-hover:bg-teal-200">
                  <Palmtree className="h-8 w-8 text-teal-600" />
                </div>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">Island Hopping</h3>
              <p className="text-sm text-muted-foreground">
                Explore Greek islands, Mediterranean paradises, and coastal wonders
              </p>
            </div>

            {/* River Cruises */}
            <div className="group cursor-pointer rounded-lg bg-card p-6 text-center shadow-sm transition-all hover:shadow-lg">
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cyan-100 transition-colors group-hover:bg-cyan-200">
                  <Ship className="h-8 w-8 text-cyan-600" />
                </div>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">River Cruises</h3>
              <p className="text-sm text-muted-foreground">
                Scenic cruises along the Danube, Rhine, and other iconic European rivers
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20">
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

      {/* Travel Tips Section */}
      <section className="bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold text-foreground">Essential Travel Tips</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Expert advice to make your European journey smooth and memorable
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Tip 1 */}
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
              <div className="mb-4 flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="mb-2 text-lg font-semibold text-foreground">Best Time to Visit</h3>
                  <p className="text-sm text-muted-foreground">
                    Spring (April-June) and fall (September-October) offer perfect weather and fewer crowds. Summer is
                    peak season with higher prices.
                  </p>
                </div>
              </div>
            </div>

            {/* Tip 2 */}
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
              <div className="mb-4 flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary/10">
                  <Lightbulb className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <h3 className="mb-2 text-lg font-semibold text-foreground">Visa Requirements</h3>
                  <p className="text-sm text-muted-foreground">
                    Most European countries are part of the Schengen Area. Check if you need a visa at least 3 months
                    before your trip.
                  </p>
                </div>
              </div>
            </div>

            {/* Tip 3 */}
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
              <div className="mb-4 flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10">
                  <Shield className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h3 className="mb-2 text-lg font-semibold text-foreground">Travel Insurance</h3>
                  <p className="text-sm text-muted-foreground">
                    Always get comprehensive travel insurance covering medical emergencies, trip cancellations, and lost
                    luggage.
                  </p>
                </div>
              </div>
            </div>

            {/* Tip 4 */}
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
              <div className="mb-4 flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100">
                  <Globe className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <h3 className="mb-2 text-lg font-semibold text-foreground">Currency & Payments</h3>
                  <p className="text-sm text-muted-foreground">
                    Most of Europe uses the Euro. Notify your bank before traveling and carry some local currency for
                    small purchases.
                  </p>
                </div>
              </div>
            </div>

            {/* Tip 5 */}
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
              <div className="mb-4 flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100">
                  <MapPin className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="mb-2 text-lg font-semibold text-foreground">Transportation</h3>
                  <p className="text-sm text-muted-foreground">
                    Europe has excellent public transport. Consider a Eurail pass for multi-country trips or rent a car
                    for rural areas.
                  </p>
                </div>
              </div>
            </div>

            {/* Tip 6 */}
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
              <div className="mb-4 flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-purple-100">
                  <Users className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <h3 className="mb-2 text-lg font-semibold text-foreground">Local Customs</h3>
                  <p className="text-sm text-muted-foreground">
                    Learn basic phrases in the local language, respect dress codes at religious sites, and tip
                    appropriately (usually 5-10%).
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 text-center">
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">
                Have Questions? Contact Our Travel Experts
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Trust Badges & Awards Section */}
      <section className="py-16 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground">Trusted by Travelers Worldwide</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Award-winning service and industry recognition
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-4">
            {/* Award 1 */}
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-amber-100">
                <Award className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="mb-1 font-semibold text-foreground">Best Travel Agency</h3>
              <p className="text-sm text-muted-foreground">Travel Awards 2024</p>
            </div>

            {/* Award 2 */}
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                <Star className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="mb-1 font-semibold text-foreground">5-Star Rating</h3>
              <p className="text-sm text-muted-foreground">TrustPilot Excellence</p>
            </div>

            {/* Award 3 */}
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="mb-1 font-semibold text-foreground">Secure Booking</h3>
              <p className="text-sm text-muted-foreground">SSL Certified & Protected</p>
            </div>

            {/* Award 4 */}
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-purple-100">
                <TrendingUp className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="mb-1 font-semibold text-foreground">Industry Leader</h3>
              <p className="text-sm text-muted-foreground">European Travel Experts</p>
            </div>
          </div>
        </div>
      </section>

      {/* Travel Inspiration Blog Preview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold text-foreground">Travel Inspiration & Guides</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Expert tips, destination guides, and insider recommendations for your next European adventure
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Blog Post 1 */}
            <div className="group overflow-hidden rounded-lg border border-border bg-card shadow-sm transition-all hover:shadow-lg">
              <div className="aspect-[16/10] relative overflow-hidden bg-muted">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <BookOpen className="h-16 w-16 text-primary/40" />
                </div>
              </div>
              <div className="p-6">
                <div className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  <span>5 days ago</span>
                  <span>•</span>
                  <span>8 min read</span>
                </div>
                <h3 className="mb-3 text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  10 Hidden Gems in Paris You Must Visit
                </h3>
                <p className="mb-4 text-sm text-muted-foreground">
                  Discover the secret spots and lesser-known attractions that make Paris truly magical beyond the Eiffel Tower.
                </p>
                <Link href="#" className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1">
                  Read More
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Blog Post 2 */}
            <div className="group overflow-hidden rounded-lg border border-border bg-card shadow-sm transition-all hover:shadow-lg">
              <div className="aspect-[16/10] relative overflow-hidden bg-muted">
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-accent/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Wine className="h-16 w-16 text-secondary/40" />
                </div>
              </div>
              <div className="p-6">
                <div className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  <span>1 week ago</span>
                  <span>•</span>
                  <span>12 min read</span>
                </div>
                <h3 className="mb-3 text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  A Food Lover's Guide to Tuscany
                </h3>
                <p className="mb-4 text-sm text-muted-foreground">
                  From vineyard tours to cooking classes, explore the culinary delights of Italy's most beloved region.
                </p>
                <Link href="#" className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1">
                  Read More
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Blog Post 3 */}
            <div className="group overflow-hidden rounded-lg border border-border bg-card shadow-sm transition-all hover:shadow-lg">
              <div className="aspect-[16/10] relative overflow-hidden bg-muted">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-primary/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Palmtree className="h-16 w-16 text-accent/40" />
                </div>
              </div>
              <div className="p-6">
                <div className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  <span>2 weeks ago</span>
                  <span>•</span>
                  <span>10 min read</span>
                </div>
                <h3 className="mb-3 text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  Greek Island Hopping: Complete Itinerary
                </h3>
                <p className="mb-4 text-sm text-muted-foreground">
                  Plan your perfect Greek island adventure with our comprehensive 14-day itinerary covering the best islands.
                </p>
                <Link href="#" className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1">
                  Read More
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-10 text-center">
            <Button asChild size="lg" variant="outline">
              <Link href="#">
                View All Travel Guides
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Special Offers Banner */}
      <section className="bg-gradient-to-r from-primary via-secondary to-accent py-16">
        <div className="container mx-auto px-4">
          <div className="text-center text-primary-foreground">
            <div className="mb-4 flex justify-center">
              <Sparkles className="h-12 w-12 animate-pulse" />
            </div>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Limited Time Offer: Spring Break Special</h2>
            <p className="mb-6 text-lg opacity-90 md:text-xl">
              Save up to 30% on selected Mediterranean destinations. Book by March 31st!
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
                <Link href="/deals">
                  View Spring Deals
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <div className="flex items-center gap-2 text-sm opacity-90">
                <Clock className="h-4 w-4" />
                <span>Offer ends in 14 days</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seasonal Travel Guide */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold text-foreground">Best Time to Visit Europe</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Discover the perfect European destination for every season
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {/* Spring */}
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm transition-all hover:shadow-lg">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-pink-100">
                  <Flower2 className="h-6 w-6 text-pink-600" />
                </div>
                <span className="text-sm font-semibold text-muted-foreground">MAR - MAY</span>
              </div>
              <h3 className="mb-3 text-2xl font-bold text-foreground">Spring</h3>
              <p className="mb-4 text-sm text-muted-foreground">
                Perfect weather, blooming flowers, and fewer crowds. Ideal for city breaks and cultural exploration.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                  <span>Amsterdam tulip season</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                  <span>Paris gardens in bloom</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                  <span>Rome without summer heat</span>
                </li>
              </ul>
            </div>

            {/* Summer */}
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm transition-all hover:shadow-lg">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-100">
                  <Sun className="h-6 w-6 text-yellow-600" />
                </div>
                <span className="text-sm font-semibold text-muted-foreground">JUN - AUG</span>
              </div>
              <h3 className="mb-3 text-2xl font-bold text-foreground">Summer</h3>
              <p className="mb-4 text-sm text-muted-foreground">
                Beach season, festivals, and long sunny days. Best for coastal destinations and outdoor adventures.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                  <span>Greek island hopping</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                  <span>Mediterranean beaches</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                  <span>Outdoor music festivals</span>
                </li>
              </ul>
            </div>

            {/* Fall */}
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm transition-all hover:shadow-lg">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100">
                  <Leaf className="h-6 w-6 text-orange-600" />
                </div>
                <span className="text-sm font-semibold text-muted-foreground">SEP - NOV</span>
              </div>
              <h3 className="mb-3 text-2xl font-bold text-foreground">Fall</h3>
              <p className="mb-4 text-sm text-muted-foreground">
                Harvest season, wine tours, and autumn colors. Great for food and wine experiences.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                  <span>Tuscany wine harvest</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                  <span>Oktoberfest in Munich</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                  <span>Lower prices, fewer crowds</span>
                </li>
              </ul>
            </div>

            {/* Winter */}
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm transition-all hover:shadow-lg">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                  <Snowflake className="h-6 w-6 text-blue-600" />
                </div>
                <span className="text-sm font-semibold text-muted-foreground">DEC - FEB</span>
              </div>
              <h3 className="mb-3 text-2xl font-bold text-foreground">Winter</h3>
              <p className="mb-4 text-sm text-muted-foreground">
                Christmas markets, skiing, and cozy city breaks. Perfect for winter sports and festive atmosphere.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                  <span>Alpine skiing in Switzerland</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                  <span>Christmas markets in Germany</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                  <span>Northern Lights in Iceland</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Brands Section */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="mb-10 text-center">
            <h2 className="mb-3 text-2xl font-bold text-foreground">Our Trusted Partners</h2>
            <p className="text-muted-foreground">
              Working with the world's leading airlines, hotels, and travel brands
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-6">
            {/* Partner Logos - Using placeholder boxes with brand names */}
            {[
              'Lufthansa',
              'Air France',
              'Marriott',
              'Hilton',
              'Booking.com',
              'Expedia'
            ].map((partner) => (
              <div
                key={partner}
                className="flex items-center justify-center rounded-lg border border-border bg-card p-6 transition-all hover:shadow-md"
              >
                <span className="text-sm font-semibold text-muted-foreground">{partner}</span>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <p className="text-sm text-muted-foreground">
              + 50 more trusted travel partners worldwide
            </p>
          </div>
        </div>
      </section>

      {/* Live Booking Activity */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl rounded-lg border border-primary/20 bg-gradient-to-r from-primary/5 to-secondary/5 p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Activity className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Recent Bookings</h3>
            </div>

            <div className="space-y-4">
              {/* Booking 1 */}
              <div className="flex items-center gap-4 rounded-lg bg-card p-4 shadow-sm">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-100">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">
                    <span className="font-semibold">Sarah M.</span> from New York just booked{' '}
                    <span className="font-semibold">Paris Romance Package</span>
                  </p>
                  <p className="text-xs text-muted-foreground">2 minutes ago</p>
                </div>
              </div>

              {/* Booking 2 */}
              <div className="flex items-center gap-4 rounded-lg bg-card p-4 shadow-sm">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-100">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">
                    <span className="font-semibold">Michael T.</span> from London just booked{' '}
                    <span className="font-semibold">Santorini Sunset Escape</span>
                  </p>
                  <p className="text-xs text-muted-foreground">18 minutes ago</p>
                </div>
              </div>

              {/* Booking 3 */}
              <div className="flex items-center gap-4 rounded-lg bg-card p-4 shadow-sm">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-100">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">
                    <span className="font-semibold">Emma K.</span> from Toronto just booked{' '}
                    <span className="font-semibold">Barcelona Culture Tour</span>
                  </p>
                  <p className="text-xs text-muted-foreground">35 minutes ago</p>
                </div>
              </div>

              {/* Booking 4 */}
              <div className="flex items-center gap-4 rounded-lg bg-card p-4 shadow-sm">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-100">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">
                    <span className="font-semibold">David L.</span> from Sydney just booked{' '}
                    <span className="font-semibold">Alpine Adventure Package</span>
                  </p>
                  <p className="text-xs text-muted-foreground">1 hour ago</p>
                </div>
              </div>
            </div>

            <div className="mt-6 text-center">
              <p className="text-sm font-medium text-primary">
                Join 15,000+ happy travelers who booked with us this year
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Travel Resources */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold text-foreground">Free Travel Resources</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Download our comprehensive guides to help you plan the perfect European trip
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Resource 1 */}
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm transition-all hover:shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">Ultimate Packing List</h3>
              <p className="mb-4 text-sm text-muted-foreground">
                Complete checklist for European travel including seasonal variations and climate-specific items.
              </p>
              <Button variant="outline" size="sm" className="w-full">
                <Download className="mr-2 h-4 w-4" />
                Download PDF
              </Button>
            </div>

            {/* Resource 2 */}
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm transition-all hover:shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-secondary/10">
                <FileText className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">Pre-Trip Checklist</h3>
              <p className="mb-4 text-sm text-muted-foreground">
                Essential tasks to complete before your trip: visas, insurance, banking, and more.
              </p>
              <Button variant="outline" size="sm" className="w-full">
                <Download className="mr-2 h-4 w-4" />
                Download PDF
              </Button>
            </div>

            {/* Resource 3 */}
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm transition-all hover:shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
                <FileText className="h-6 w-6 text-accent" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">Phrase Book Guide</h3>
              <p className="mb-4 text-sm text-muted-foreground">
                Essential phrases in French, Italian, Spanish, and German for basic communication.
              </p>
              <Button variant="outline" size="sm" className="w-full">
                <Download className="mr-2 h-4 w-4" />
                Download PDF
              </Button>
            </div>

            {/* Resource 4 */}
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm transition-all hover:shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                <FileText className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">Budget Planning Guide</h3>
              <p className="mb-4 text-sm text-muted-foreground">
                How to budget for your European trip with tips on saving money without sacrificing experiences.
              </p>
              <Button variant="outline" size="sm" className="w-full">
                <Download className="mr-2 h-4 w-4" />
                Download PDF
              </Button>
            </div>

            {/* Resource 5 */}
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm transition-all hover:shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-purple-100">
                <FileText className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">Photography Tips</h3>
              <p className="mb-4 text-sm text-muted-foreground">
                Capture stunning travel photos with our expert tips for shooting European landmarks and landscapes.
              </p>
              <Button variant="outline" size="sm" className="w-full">
                <Download className="mr-2 h-4 w-4" />
                Download PDF
              </Button>
            </div>

            {/* Resource 6 */}
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm transition-all hover:shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">Safety & Security Guide</h3>
              <p className="mb-4 text-sm text-muted-foreground">
                Stay safe while traveling with tips on avoiding scams, securing valuables, and emergency contacts.
              </p>
              <Button variant="outline" size="sm" className="w-full">
                <Download className="mr-2 h-4 w-4" />
                Download PDF
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Feed / Social Proof */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <div className="mb-4 flex justify-center">
              <Instagram className="h-10 w-10 text-primary" />
            </div>
            <h2 className="mb-4 text-4xl font-bold text-foreground">Share Your Journey</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Follow us <a href="#" className="font-semibold text-primary hover:underline">@wanderlusteuropa</a> and tag your photos with{' '}
              <span className="font-semibold text-primary">#WanderlustEuropa</span> to be featured
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {/* Instagram Grid Items - Using gradient placeholders */}
            {[
              { from: 'from-primary', to: 'to-secondary', icon: Camera },
              { from: 'from-secondary', to: 'to-accent', icon: Heart },
              { from: 'from-accent', to: 'to-primary', icon: MapPin },
              { from: 'from-pink-500', to: 'to-purple-500', icon: Palmtree },
              { from: 'from-blue-500', to: 'to-cyan-500', icon: Mountain },
              { from: 'from-green-500', to: 'to-emerald-500', icon: Castle }
            ].map((item, index) => (
              <div
                key={index}
                className="group relative aspect-square cursor-pointer overflow-hidden rounded-lg"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${item.from} ${item.to} opacity-80 transition-opacity group-hover:opacity-100`} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <item.icon className="h-12 w-12 text-white/70" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all group-hover:bg-black/20 group-hover:opacity-100">
                  <div className="flex items-center gap-4 text-white">
                    <div className="flex items-center gap-1">
                      <Heart className="h-5 w-5" />
                      <span className="text-sm font-semibold">{Math.floor(Math.random() * 500) + 100}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button asChild size="lg" variant="outline">
              <a href="#" target="_blank" rel="noopener noreferrer">
                <Instagram className="mr-2 h-5 w-5" />
                Follow @wanderlusteuropa
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold text-foreground">Frequently Asked Questions</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Everything you need to know about booking your European adventure
            </p>
          </div>

          <div className="mx-auto max-w-3xl space-y-4">
            {/* FAQ 1 */}
            <details className="group rounded-lg border border-border bg-card p-6 shadow-sm">
              <summary className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-foreground">
                <div className="flex items-start gap-3">
                  <HelpCircle className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                  <span>What's included in your travel packages?</span>
                </div>
                <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
              </summary>
              <div className="mt-4 pl-8 text-sm text-muted-foreground">
                Our packages typically include flights, accommodation, airport transfers, and selected activities or tours. Some packages also include meals and travel insurance. Each package page has a detailed "What's Included" section so you know exactly what to expect.
              </div>
            </details>

            {/* FAQ 2 */}
            <details className="group rounded-lg border border-border bg-card p-6 shadow-sm">
              <summary className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-foreground">
                <div className="flex items-start gap-3">
                  <HelpCircle className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                  <span>Can I customize my travel package?</span>
                </div>
                <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
              </summary>
              <div className="mt-4 pl-8 text-sm text-muted-foreground">
                Absolutely! While our packages are curated for the best experience, we understand that every traveler is unique. Contact our travel experts to discuss customization options including extending your stay, upgrading accommodations, adding extra activities, or combining multiple destinations.
              </div>
            </details>

            {/* FAQ 3 */}
            <details className="group rounded-lg border border-border bg-card p-6 shadow-sm">
              <summary className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-foreground">
                <div className="flex items-start gap-3">
                  <HelpCircle className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                  <span>What is your cancellation policy?</span>
                </div>
                <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
              </summary>
              <div className="mt-4 pl-8 text-sm text-muted-foreground">
                Cancellation policies vary by package. Generally, cancellations made 30+ days before departure receive a full refund minus a small processing fee. Cancellations within 30 days may incur higher fees. We strongly recommend purchasing travel insurance for maximum flexibility.
              </div>
            </details>

            {/* FAQ 4 */}
            <details className="group rounded-lg border border-border bg-card p-6 shadow-sm">
              <summary className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-foreground">
                <div className="flex items-start gap-3">
                  <HelpCircle className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                  <span>Do you offer payment plans?</span>
                </div>
                <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
              </summary>
              <div className="mt-4 pl-8 text-sm text-muted-foreground">
                Yes! We offer flexible payment plans for bookings made at least 90 days in advance. Pay a deposit to secure your spot and spread the remaining balance over monthly installments. Contact our team to discuss payment plan options for your trip.
              </div>
            </details>

            {/* FAQ 5 */}
            <details className="group rounded-lg border border-border bg-card p-6 shadow-sm">
              <summary className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-foreground">
                <div className="flex items-start gap-3">
                  <HelpCircle className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                  <span>Are group discounts available?</span>
                </div>
                <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
              </summary>
              <div className="mt-4 pl-8 text-sm text-muted-foreground">
                Yes! We offer special rates for groups of 8 or more travelers. Whether it's a family reunion, friends' trip, or corporate retreat, our group travel specialists can create a custom package with discounted rates and special perks.
              </div>
            </details>

            {/* FAQ 6 */}
            <details className="group rounded-lg border border-border bg-card p-6 shadow-sm">
              <summary className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-foreground">
                <div className="flex items-start gap-3">
                  <HelpCircle className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                  <span>What happens if there's an emergency during my trip?</span>
                </div>
                <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
              </summary>
              <div className="mt-4 pl-8 text-sm text-muted-foreground">
                Our 24/7 emergency support team is always available to assist you. We have local partners across Europe ready to help with any situation. You'll receive emergency contact numbers and a dedicated travel concierge app with your travel documents.
              </div>
            </details>
          </div>

          <div className="mt-10 text-center">
            <p className="mb-4 text-muted-foreground">Still have questions?</p>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">
                Contact Our Support Team
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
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
