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
    <div data-zylo-id="zylo-bff939187767" data-zylo-kind="container" data-zylo-cap="247" className="min-h-screen">
      {/* Hero Section */}
      <HeroSection data-zylo-id="zylo-3cdf6aeea9ac" data-zylo-kind="container" data-zylo-cap="247" />

      {/* Featured Deals Section */}
      <section data-zylo-id="zylo-f736b2b162c6" data-zylo-kind="container" data-zylo-cap="247" className="container mx-auto px-4 py-20">
        {/* Section Header */}
        <div data-zylo-id="zylo-651e394e2718" data-zylo-kind="container" data-zylo-cap="247" className="mb-12 text-center">
          <h2 data-zylo-id="zylo-7dcef777f949" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-4xl font-bold text-foreground">Featured Deals</h2>
          <p data-zylo-id="zylo-d0ec5a96e71d" data-zylo-kind="text" data-zylo-cap="282" className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Hand-picked exclusive offers to Europe&apos;s most stunning destinations. Limited-time packages with
            incredible value.
          </p>
        </div>

        {/* Deals Grid */}
        <div data-zylo-id="zylo-2772ce567598" data-zylo-kind="container" data-zylo-cap="247" className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featuredDeals.map((deal) => (
            <DealCard data-zylo-id="zylo-54c4aada825a" data-zylo-kind="container" data-zylo-cap="247" key={deal.id} deal={deal} />
          ))}
        </div>

        {/* View All Deals Button */}
        <div data-zylo-id="zylo-83bd40916d9b" data-zylo-kind="container" data-zylo-cap="247" className="mt-12 text-center">
          <Button data-zylo-id="zylo-e7c35dfe17cd" data-zylo-kind="container" data-zylo-cap="247" asChild size="lg" variant="outline">
            <Link data-zylo-id="zylo-1d65abeccda0" data-zylo-kind="link" data-zylo-cap="26" href="/deals">
              View All Deals
              <ArrowRight data-zylo-id="zylo-2d4fc5d92c10" data-zylo-kind="icon" data-zylo-cap="86" className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section data-zylo-id="zylo-0d74ed0ef897" data-zylo-kind="container" data-zylo-cap="247" className="bg-muted/30 py-20">
        <div data-zylo-id="zylo-c16842e7a5f6" data-zylo-kind="container" data-zylo-cap="247" className="container mx-auto px-4">
          <div data-zylo-id="zylo-9bb4dd50b114" data-zylo-kind="container" data-zylo-cap="247" className="mb-12 text-center">
            <h2 data-zylo-id="zylo-1a6e6dbb8d7e" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-4xl font-bold text-foreground">Why Choose Wanderlust Europa</h2>
            <p data-zylo-id="zylo-6ee3f32830a8" data-zylo-kind="text" data-zylo-cap="282" className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Your trusted partner for unforgettable European adventures
            </p>
          </div>

          <div data-zylo-id="zylo-66c2ab134286" data-zylo-kind="container" data-zylo-cap="247" className="grid gap-8 md:grid-cols-3">
            {/* Curated Experiences */}
            <div data-zylo-id="zylo-56c82edcd29f" data-zylo-kind="container" data-zylo-cap="247" className="rounded-lg bg-card p-8 text-center shadow-sm">
              <div data-zylo-id="zylo-424515800d5f" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex justify-center">
                <div data-zylo-id="zylo-5166e4ce08c2" data-zylo-kind="container" data-zylo-cap="247" className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <svg data-zylo-id="zylo-bc63a1dc8c84" data-zylo-kind="icon" data-zylo-cap="86"
                    className="h-8 w-8 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path data-zylo-id="zylo-11e1da28af6b" data-zylo-kind="container" data-zylo-cap="247"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                    />
                  </svg>
                </div>
              </div>
              <h3 data-zylo-id="zylo-d6493ac1a2b5" data-zylo-kind="text" data-zylo-cap="282" className="mb-3 text-xl font-semibold text-foreground">Curated Experiences</h3>
              <p data-zylo-id="zylo-657d7303f41c" data-zylo-kind="text" data-zylo-cap="282" className="text-muted-foreground">
                Every destination and package is carefully selected to ensure the highest quality and authentic European
                experiences.
              </p>
            </div>

            {/* Best Price Guarantee */}
            <div data-zylo-id="zylo-f863b56c2969" data-zylo-kind="container" data-zylo-cap="247" className="rounded-lg bg-card p-8 text-center shadow-sm">
              <div data-zylo-id="zylo-7a982f68c261" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex justify-center">
                <div data-zylo-id="zylo-2d3d9353856d" data-zylo-kind="container" data-zylo-cap="247" className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary/10">
                  <svg data-zylo-id="zylo-f25af280b8d5" data-zylo-kind="icon" data-zylo-cap="86"
                    className="h-8 w-8 text-secondary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path data-zylo-id="zylo-8e46987709a5" data-zylo-kind="container" data-zylo-cap="247"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
              </div>
              <h3 data-zylo-id="zylo-db24e53a62b6" data-zylo-kind="text" data-zylo-cap="282" className="mb-3 text-xl font-semibold text-foreground">Best Price Guarantee</h3>
              <p data-zylo-id="zylo-e36c9acb3b07" data-zylo-kind="text" data-zylo-cap="282" className="text-muted-foreground">
                We guarantee competitive pricing on all our packages. Find a better deal elsewhere? We&apos;ll match it.
              </p>
            </div>

            {/* 24/7 Support */}
            <div data-zylo-id="zylo-41e461cb2a4a" data-zylo-kind="container" data-zylo-cap="247" className="rounded-lg bg-card p-8 text-center shadow-sm">
              <div data-zylo-id="zylo-485e743b13c2" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex justify-center">
                <div data-zylo-id="zylo-8d6b4ceef81c" data-zylo-kind="container" data-zylo-cap="247" className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/20">
                  <svg data-zylo-id="zylo-54abdc2d7270" data-zylo-kind="icon" data-zylo-cap="86"
                    className="h-8 w-8 text-accent"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path data-zylo-id="zylo-dae055b15427" data-zylo-kind="container" data-zylo-cap="247"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                </div>
              </div>
              <h3 data-zylo-id="zylo-72faad8b6b00" data-zylo-kind="text" data-zylo-cap="282" className="mb-3 text-xl font-semibold text-foreground">24/7 Support</h3>
              <p data-zylo-id="zylo-1a5a1da00213" data-zylo-kind="text" data-zylo-cap="282" className="text-muted-foreground">
                Our travel experts are available around the clock to help you plan, book, and enjoy your perfect European
                getaway.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section data-zylo-id="zylo-70487a75b00f" data-zylo-kind="container" data-zylo-cap="247" className="py-20">
        <div data-zylo-id="zylo-53c2e64ebae4" data-zylo-kind="container" data-zylo-cap="247" className="container mx-auto px-4">
          <div data-zylo-id="zylo-6065558a7bcf" data-zylo-kind="container" data-zylo-cap="247" className="mb-12 text-center">
            <h2 data-zylo-id="zylo-ffaff76e9dff" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-4xl font-bold text-foreground">How It Works</h2>
            <p data-zylo-id="zylo-6c1c71a9c436" data-zylo-kind="text" data-zylo-cap="282" className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Planning your European getaway is easier than ever
            </p>
          </div>

          <div data-zylo-id="zylo-00b6878c42f4" data-zylo-kind="container" data-zylo-cap="247" className="grid gap-8 md:grid-cols-3">
            {/* Step 1 */}
            <div data-zylo-id="zylo-f7c61e80d379" data-zylo-kind="container" data-zylo-cap="247" className="relative">
              <div data-zylo-id="zylo-5d3363c23afd" data-zylo-kind="container" data-zylo-cap="247" className="mb-6 flex justify-center">
                <div data-zylo-id="zylo-a47e784cb079" data-zylo-kind="container" data-zylo-cap="247" className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Search data-zylo-id="zylo-6474334501c9" data-zylo-kind="icon" data-zylo-cap="86" className="h-10 w-10" />
                </div>
              </div>
              <div data-zylo-id="zylo-038464165100" data-zylo-kind="container" data-zylo-cap="247" className="text-center">
                <h3 data-zylo-id="zylo-ebce5a97f7f4" data-zylo-kind="text" data-zylo-cap="282" className="mb-3 text-2xl font-bold text-foreground">1. Browse & Discover</h3>
                <p data-zylo-id="zylo-89cda94158db" data-zylo-kind="text" data-zylo-cap="282" className="text-muted-foreground">
                  Explore our curated collection of European destinations and exclusive travel packages tailored to your
                  preferences.
                </p>
              </div>
              {/* Connector Line */}
              <div data-zylo-id="zylo-69fd6eb7d30d" data-zylo-kind="container" data-zylo-cap="247" className="absolute top-10 left-1/2 hidden h-0.5 w-full bg-gradient-to-r from-primary to-secondary md:block" />
            </div>

            {/* Step 2 */}
            <div data-zylo-id="zylo-a3d7dd056a5b" data-zylo-kind="container" data-zylo-cap="247" className="relative">
              <div data-zylo-id="zylo-6a936263746c" data-zylo-kind="container" data-zylo-cap="247" className="mb-6 flex justify-center">
                <div data-zylo-id="zylo-2294e3a3a31c" data-zylo-kind="container" data-zylo-cap="247" className="flex h-20 w-20 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                  <Calendar data-zylo-id="zylo-2b4943375189" data-zylo-kind="icon" data-zylo-cap="86" className="h-10 w-10" />
                </div>
              </div>
              <div data-zylo-id="zylo-fa10d2fb0cbe" data-zylo-kind="container" data-zylo-cap="247" className="text-center">
                <h3 data-zylo-id="zylo-e9b9c0adb4a4" data-zylo-kind="text" data-zylo-cap="282" className="mb-3 text-2xl font-bold text-foreground">2. Customize & Book</h3>
                <p data-zylo-id="zylo-bc03bc29195e" data-zylo-kind="text" data-zylo-cap="282" className="text-muted-foreground">
                  Choose your dates, select add-ons, and book online or speak with our travel experts for personalized
                  recommendations.
                </p>
              </div>
              {/* Connector Line */}
              <div data-zylo-id="zylo-5a8de19df9d4" data-zylo-kind="container" data-zylo-cap="247" className="absolute top-10 left-1/2 hidden h-0.5 w-full bg-gradient-to-r from-secondary to-accent md:block" />
            </div>

            {/* Step 3 */}
            <div data-zylo-id="zylo-79d72c380518" data-zylo-kind="container" data-zylo-cap="247" className="relative">
              <div data-zylo-id="zylo-4fe30a448639" data-zylo-kind="container" data-zylo-cap="247" className="mb-6 flex justify-center">
                <div data-zylo-id="zylo-dba8aa929ae3" data-zylo-kind="container" data-zylo-cap="247" className="flex h-20 w-20 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <Plane data-zylo-id="zylo-ef3dab5798a4" data-zylo-kind="icon" data-zylo-cap="86" className="h-10 w-10" />
                </div>
              </div>
              <div data-zylo-id="zylo-c9a9ba2d8592" data-zylo-kind="container" data-zylo-cap="247" className="text-center">
                <h3 data-zylo-id="zylo-df5eac06048d" data-zylo-kind="text" data-zylo-cap="282" className="mb-3 text-2xl font-bold text-foreground">3. Travel & Enjoy</h3>
                <p data-zylo-id="zylo-fa5b817b4995" data-zylo-kind="text" data-zylo-cap="282" className="text-muted-foreground">
                  Pack your bags and embark on your European adventure with 24/7 support throughout your journey.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Destinations Section */}
      <section data-zylo-id="zylo-791332836b9b" data-zylo-kind="container" data-zylo-cap="247" className="py-20 bg-muted/30">
        <div data-zylo-id="zylo-692949ec0002" data-zylo-kind="container" data-zylo-cap="247" className="container mx-auto px-4">
          <div data-zylo-id="zylo-f2a896dc6f57" data-zylo-kind="container" data-zylo-cap="247" className="mb-12 text-center">
            <h2 data-zylo-id="zylo-9264188fb599" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-4xl font-bold text-foreground">Popular European Destinations</h2>
            <p data-zylo-id="zylo-9ad3b49b769d" data-zylo-kind="text" data-zylo-cap="282" className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Explore our most sought-after destinations across Europe
            </p>
          </div>

          <div data-zylo-id="zylo-f1e512cbbce3" data-zylo-kind="container" data-zylo-cap="247" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.slice(0, 6).map((destination) => (
              <Link data-zylo-id="zylo-4905238b7e74" data-zylo-kind="link" data-zylo-cap="26"
                key={destination.id}
                href="/destinations"
                className="group relative overflow-hidden rounded-lg shadow-md transition-all duration-300 hover:shadow-xl"
              >
                <div data-zylo-id="zylo-cb2e2e4d0efa" data-zylo-kind="container" data-zylo-cap="247" className="aspect-[4/3] relative">
                  <Image data-zylo-id="zylo-b18a1ec78980" data-zylo-kind="image" data-zylo-cap="230"
                    src={destination.image}
                    alt={destination.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div data-zylo-id="zylo-0293b1e7cdb4" data-zylo-kind="container" data-zylo-cap="247" className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div data-zylo-id="zylo-f29958db51b1" data-zylo-kind="container" data-zylo-cap="247" className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div data-zylo-id="zylo-563ca12a152d" data-zylo-kind="container" data-zylo-cap="247" className="flex items-center gap-2 mb-2">
                      <MapPin data-zylo-id="zylo-d173ef8076ea" data-zylo-kind="icon" data-zylo-cap="86" className="h-4 w-4" />
                      <span data-zylo-id="zylo-ff937bd92190" data-zylo-kind="text" data-zylo-cap="282" className="text-sm font-medium">{destination.country}</span>
                    </div>
                    <h3 data-zylo-id="zylo-1202a4357aa1" data-zylo-kind="text" data-zylo-cap="282" className="text-2xl font-bold mb-2">{destination.name}</h3>
                    <p data-zylo-id="zylo-8e8fc5691189" data-zylo-kind="text" data-zylo-cap="282" className="text-sm text-white/90 mb-3">{destination.description}</p>
                    <div data-zylo-id="zylo-12e72f136bb9" data-zylo-kind="container" data-zylo-cap="247" className="flex items-center gap-2 text-sm">
                      <Globe data-zylo-id="zylo-bd09def849b4" data-zylo-kind="icon" data-zylo-cap="86" className="h-4 w-4" />
                      <span data-zylo-id="zylo-8b2e6dcd3da1" data-zylo-kind="text" data-zylo-cap="282">{destination.dealCount} available deals</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div data-zylo-id="zylo-3c144df8694e" data-zylo-kind="container" data-zylo-cap="247" className="mt-12 text-center">
            <Button data-zylo-id="zylo-a239d9e58dde" data-zylo-kind="container" data-zylo-cap="247" asChild size="lg" variant="outline">
              <Link data-zylo-id="zylo-03ab3b6a23ab" data-zylo-kind="link" data-zylo-cap="26" href="/destinations">
                Explore All Destinations
                <ArrowRight data-zylo-id="zylo-9422e461674d" data-zylo-kind="icon" data-zylo-cap="86" className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section data-zylo-id="zylo-775611610552" data-zylo-kind="container" data-zylo-cap="247" className="bg-primary py-16">
        <div data-zylo-id="zylo-5a0c6e6ff42a" data-zylo-kind="container" data-zylo-cap="247" className="container mx-auto px-4">
          <div data-zylo-id="zylo-437477f9c215" data-zylo-kind="container" data-zylo-cap="247" className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div data-zylo-id="zylo-83fc387fa199" data-zylo-kind="container" data-zylo-cap="247" className="text-center text-primary-foreground">
              <div data-zylo-id="zylo-38a9f3dce108" data-zylo-kind="container" data-zylo-cap="247" className="mb-2 text-4xl font-bold md:text-5xl">15K+</div>
              <div data-zylo-id="zylo-553c765cff91" data-zylo-kind="container" data-zylo-cap="247" className="text-sm font-medium opacity-90 md:text-base">Happy Travelers</div>
            </div>
            <div data-zylo-id="zylo-ec031cbda05d" data-zylo-kind="container" data-zylo-cap="247" className="text-center text-primary-foreground">
              <div data-zylo-id="zylo-29710f1342c9" data-zylo-kind="container" data-zylo-cap="247" className="mb-2 text-4xl font-bold md:text-5xl">50+</div>
              <div data-zylo-id="zylo-5eae55fc2380" data-zylo-kind="container" data-zylo-cap="247" className="text-sm font-medium opacity-90 md:text-base">Destinations</div>
            </div>
            <div data-zylo-id="zylo-ef79f413a79b" data-zylo-kind="container" data-zylo-cap="247" className="text-center text-primary-foreground">
              <div data-zylo-id="zylo-1f39619066dd" data-zylo-kind="container" data-zylo-cap="247" className="mb-2 text-4xl font-bold md:text-5xl">98%</div>
              <div data-zylo-id="zylo-c9efd0281042" data-zylo-kind="container" data-zylo-cap="247" className="text-sm font-medium opacity-90 md:text-base">Satisfaction Rate</div>
            </div>
            <div data-zylo-id="zylo-0581e48f2aa2" data-zylo-kind="container" data-zylo-cap="247" className="text-center text-primary-foreground">
              <div data-zylo-id="zylo-da85981e5fac" data-zylo-kind="container" data-zylo-cap="247" className="mb-2 text-4xl font-bold md:text-5xl">24/7</div>
              <div data-zylo-id="zylo-65a33fc1f069" data-zylo-kind="container" data-zylo-cap="247" className="text-sm font-medium opacity-90 md:text-base">Customer Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section data-zylo-id="zylo-1f86b43989e0" data-zylo-kind="container" data-zylo-cap="247" className="py-20">
        <div data-zylo-id="zylo-f90b0e5673d6" data-zylo-kind="container" data-zylo-cap="247" className="container mx-auto px-4">
          <div data-zylo-id="zylo-ac6403806c8c" data-zylo-kind="container" data-zylo-cap="247" className="mb-12 text-center">
            <h2 data-zylo-id="zylo-1f0f967228af" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-4xl font-bold text-foreground">What Our Travelers Say</h2>
            <p data-zylo-id="zylo-7ab82e71fa19" data-zylo-kind="text" data-zylo-cap="282" className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Real experiences from real travelers who explored Europe with us
            </p>
          </div>

          <div data-zylo-id="zylo-d97c7530045c" data-zylo-kind="container" data-zylo-cap="247" className="grid gap-8 md:grid-cols-3">
            {/* Testimonial 1 */}
            <div data-zylo-id="zylo-5bec44536245" data-zylo-kind="container" data-zylo-cap="247" className="rounded-lg bg-card p-8 shadow-sm">
              <div data-zylo-id="zylo-130fdf1514bc" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex">
                {[...Array(5)].map((_, i) => (
                  <Star data-zylo-id="zylo-27bd01572222" data-zylo-kind="icon" data-zylo-cap="86" key={i} className="h-5 w-5 fill-secondary text-secondary" />
                ))}
              </div>
              <p data-zylo-id="zylo-0bbda5c904c3" data-zylo-kind="text" data-zylo-cap="282" className="mb-6 text-muted-foreground italic">
                &quot;Our Paris trip was absolutely magical! Wanderlust Europa took care of every detail, from the
                perfect hotel location to the Seine cruise. The experience exceeded all our expectations.&quot;
              </p>
              <div data-zylo-id="zylo-f1f9fbba13c0" data-zylo-kind="container" data-zylo-cap="247" className="flex items-center gap-3">
                <div data-zylo-id="zylo-b96a2f714950" data-zylo-kind="container" data-zylo-cap="247" className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Users data-zylo-id="zylo-3bbd2b8c7860" data-zylo-kind="icon" data-zylo-cap="86" className="h-6 w-6 text-primary" />
                </div>
                <div data-zylo-id="zylo-0a5e7b2a6347" data-zylo-kind="container" data-zylo-cap="247">
                  <div data-zylo-id="zylo-3e3d1d651c46" data-zylo-kind="container" data-zylo-cap="247" className="font-semibold text-foreground">Sarah & Michael</div>
                  <div data-zylo-id="zylo-fb9302045950" data-zylo-kind="container" data-zylo-cap="247" className="text-sm text-muted-foreground">Paris, France</div>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div data-zylo-id="zylo-1d486a425ce2" data-zylo-kind="container" data-zylo-cap="247" className="rounded-lg bg-card p-8 shadow-sm">
              <div data-zylo-id="zylo-f956ad3b9459" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex">
                {[...Array(5)].map((_, i) => (
                  <Star data-zylo-id="zylo-bf295f24090f" data-zylo-kind="icon" data-zylo-cap="86" key={i} className="h-5 w-5 fill-secondary text-secondary" />
                ))}
              </div>
              <p data-zylo-id="zylo-b0cc96c23337" data-zylo-kind="text" data-zylo-cap="282" className="mb-6 text-muted-foreground italic">
                &quot;Santorini was a dream come true! The resort had stunning caldera views, and the sunset cruise was
                unforgettable. Great value for such a luxurious experience.&quot;
              </p>
              <div data-zylo-id="zylo-cf45891d872a" data-zylo-kind="container" data-zylo-cap="247" className="flex items-center gap-3">
                <div data-zylo-id="zylo-ba5a218b9b8f" data-zylo-kind="container" data-zylo-cap="247" className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Users data-zylo-id="zylo-a3c0e232d9dc" data-zylo-kind="icon" data-zylo-cap="86" className="h-6 w-6 text-primary" />
                </div>
                <div data-zylo-id="zylo-739b1c2c0bb9" data-zylo-kind="container" data-zylo-cap="247">
                  <div data-zylo-id="zylo-b8417c348aa3" data-zylo-kind="container" data-zylo-cap="247" className="font-semibold text-foreground">Emma Thompson</div>
                  <div data-zylo-id="zylo-99fc565ecb4e" data-zylo-kind="container" data-zylo-cap="247" className="text-sm text-muted-foreground">Santorini, Greece</div>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div data-zylo-id="zylo-e66fa213dbb4" data-zylo-kind="container" data-zylo-cap="247" className="rounded-lg bg-card p-8 shadow-sm">
              <div data-zylo-id="zylo-5468e5297c5d" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex">
                {[...Array(5)].map((_, i) => (
                  <Star data-zylo-id="zylo-95f136ef817b" data-zylo-kind="icon" data-zylo-cap="86" key={i} className="h-5 w-5 fill-secondary text-secondary" />
                ))}
              </div>
              <p data-zylo-id="zylo-5b1eb7e716a4" data-zylo-kind="text" data-zylo-cap="282" className="mb-6 text-muted-foreground italic">
                &quot;Barcelona was incredible! The guided tours of Sagrada Familia and Park Güell were expertly
                organized. The tapas experience alone was worth the trip. Highly recommend!&quot;
              </p>
              <div data-zylo-id="zylo-3bd55cb56078" data-zylo-kind="container" data-zylo-cap="247" className="flex items-center gap-3">
                <div data-zylo-id="zylo-8c88e886c700" data-zylo-kind="container" data-zylo-cap="247" className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Users data-zylo-id="zylo-92db44302cb1" data-zylo-kind="icon" data-zylo-cap="86" className="h-6 w-6 text-primary" />
                </div>
                <div data-zylo-id="zylo-1c3f0d9a0d84" data-zylo-kind="container" data-zylo-cap="247">
                  <div data-zylo-id="zylo-74337b4663b3" data-zylo-kind="container" data-zylo-cap="247" className="font-semibold text-foreground">David Chen</div>
                  <div data-zylo-id="zylo-fb6d11b632a1" data-zylo-kind="container" data-zylo-cap="247" className="text-sm text-muted-foreground">Barcelona, Spain</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Travel Styles Section */}
      <section data-zylo-id="zylo-108cb28cb160" data-zylo-kind="container" data-zylo-cap="247" className="bg-muted/30 py-20">
        <div data-zylo-id="zylo-d444ab4e1207" data-zylo-kind="container" data-zylo-cap="247" className="container mx-auto px-4">
          <div data-zylo-id="zylo-51b0f9ce3e1c" data-zylo-kind="container" data-zylo-cap="247" className="mb-12 text-center">
            <h2 data-zylo-id="zylo-4bb7fd462390" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-4xl font-bold text-foreground">Your Travel, Your Style</h2>
            <p data-zylo-id="zylo-8b4f2e9f5124" data-zylo-kind="text" data-zylo-cap="282" className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Whether you seek romance, adventure, culture, or relaxation, we have the perfect European experience for you
            </p>
          </div>

          <div data-zylo-id="zylo-b6d4266374c8" data-zylo-kind="container" data-zylo-cap="247" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* Romantic Getaways */}
            <div data-zylo-id="zylo-963a14531e9c" data-zylo-kind="container" data-zylo-cap="247" className="group cursor-pointer rounded-lg bg-card p-6 text-center shadow-sm transition-all hover:shadow-lg">
              <div data-zylo-id="zylo-2364d2b6105b" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex justify-center">
                <div data-zylo-id="zylo-8929119d9a79" data-zylo-kind="container" data-zylo-cap="247" className="flex h-16 w-16 items-center justify-center rounded-full bg-pink-100 transition-colors group-hover:bg-pink-200">
                  <Heart data-zylo-id="zylo-e75a90629950" data-zylo-kind="icon" data-zylo-cap="86" className="h-8 w-8 text-pink-600" />
                </div>
              </div>
              <h3 data-zylo-id="zylo-37426500f22b" data-zylo-kind="text" data-zylo-cap="282" className="mb-2 text-xl font-semibold text-foreground">Romantic Getaways</h3>
              <p data-zylo-id="zylo-c0e0e1b920c9" data-zylo-kind="text" data-zylo-cap="282" className="text-sm text-muted-foreground">
                Candlelit dinners, sunset views, and intimate experiences perfect for couples
              </p>
            </div>

            {/* Culinary Tours */}
            <div data-zylo-id="zylo-4fc7430976d9" data-zylo-kind="container" data-zylo-cap="247" className="group cursor-pointer rounded-lg bg-card p-6 text-center shadow-sm transition-all hover:shadow-lg">
              <div data-zylo-id="zylo-071612ebbbda" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex justify-center">
                <div data-zylo-id="zylo-8bc02a4de761" data-zylo-kind="container" data-zylo-cap="247" className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 transition-colors group-hover:bg-amber-200">
                  <Wine data-zylo-id="zylo-9e300c9a1821" data-zylo-kind="icon" data-zylo-cap="86" className="h-8 w-8 text-amber-600" />
                </div>
              </div>
              <h3 data-zylo-id="zylo-1ecef2430aa5" data-zylo-kind="text" data-zylo-cap="282" className="mb-2 text-xl font-semibold text-foreground">Culinary Tours</h3>
              <p data-zylo-id="zylo-b5c7feff946b" data-zylo-kind="text" data-zylo-cap="282" className="text-sm text-muted-foreground">
                Wine tastings, cooking classes, and gastronomic adventures across Europe
              </p>
            </div>

            {/* Adventure & Nature */}
            <div data-zylo-id="zylo-bab95fd0b7fe" data-zylo-kind="container" data-zylo-cap="247" className="group cursor-pointer rounded-lg bg-card p-6 text-center shadow-sm transition-all hover:shadow-lg">
              <div data-zylo-id="zylo-1d461758182d" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex justify-center">
                <div data-zylo-id="zylo-c76210daa833" data-zylo-kind="container" data-zylo-cap="247" className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 transition-colors group-hover:bg-green-200">
                  <Mountain data-zylo-id="zylo-d456811d5b1b" data-zylo-kind="icon" data-zylo-cap="86" className="h-8 w-8 text-green-600" />
                </div>
              </div>
              <h3 data-zylo-id="zylo-f9bdf1aab925" data-zylo-kind="text" data-zylo-cap="282" className="mb-2 text-xl font-semibold text-foreground">Adventure & Nature</h3>
              <p data-zylo-id="zylo-28b0d50e8ea0" data-zylo-kind="text" data-zylo-cap="282" className="text-sm text-muted-foreground">
                Hiking, skiing, and outdoor activities in Europe's stunning landscapes
              </p>
            </div>

            {/* Beach & Relaxation */}
            <div data-zylo-id="zylo-7c1d3599411d" data-zylo-kind="container" data-zylo-cap="247" className="group cursor-pointer rounded-lg bg-card p-6 text-center shadow-sm transition-all hover:shadow-lg">
              <div data-zylo-id="zylo-4aa4fddbfb75" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex justify-center">
                <div data-zylo-id="zylo-9f6d03a8688a" data-zylo-kind="container" data-zylo-cap="247" className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 transition-colors group-hover:bg-blue-200">
                  <Umbrella data-zylo-id="zylo-2e2bd5c9625a" data-zylo-kind="icon" data-zylo-cap="86" className="h-8 w-8 text-blue-600" />
                </div>
              </div>
              <h3 data-zylo-id="zylo-545976a65e4b" data-zylo-kind="text" data-zylo-cap="282" className="mb-2 text-xl font-semibold text-foreground">Beach & Relaxation</h3>
              <p data-zylo-id="zylo-9aa4c553d4ca" data-zylo-kind="text" data-zylo-cap="282" className="text-sm text-muted-foreground">
                Mediterranean beaches, coastal resorts, and sun-soaked getaways
              </p>
            </div>

            {/* Cultural Heritage */}
            <div data-zylo-id="zylo-81d69c57071b" data-zylo-kind="container" data-zylo-cap="247" className="group cursor-pointer rounded-lg bg-card p-6 text-center shadow-sm transition-all hover:shadow-lg">
              <div data-zylo-id="zylo-38240558ad59" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex justify-center">
                <div data-zylo-id="zylo-ea05176b823d" data-zylo-kind="container" data-zylo-cap="247" className="flex h-16 w-16 items-center justify-center rounded-full bg-purple-100 transition-colors group-hover:bg-purple-200">
                  <Castle data-zylo-id="zylo-af6ec5a0db93" data-zylo-kind="icon" data-zylo-cap="86" className="h-8 w-8 text-purple-600" />
                </div>
              </div>
              <h3 data-zylo-id="zylo-65b53d727578" data-zylo-kind="text" data-zylo-cap="282" className="mb-2 text-xl font-semibold text-foreground">Cultural Heritage</h3>
              <p data-zylo-id="zylo-5e47d288cb71" data-zylo-kind="text" data-zylo-cap="282" className="text-sm text-muted-foreground">
                Historic sites, museums, and UNESCO World Heritage landmarks
              </p>
            </div>

            {/* Photography Tours */}
            <div data-zylo-id="zylo-1f2aec9714ec" data-zylo-kind="container" data-zylo-cap="247" className="group cursor-pointer rounded-lg bg-card p-6 text-center shadow-sm transition-all hover:shadow-lg">
              <div data-zylo-id="zylo-51ee50f21c4e" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex justify-center">
                <div data-zylo-id="zylo-e71aa21b219b" data-zylo-kind="container" data-zylo-cap="247" className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 transition-colors group-hover:bg-slate-200">
                  <Camera data-zylo-id="zylo-d1bb879fd9fd" data-zylo-kind="icon" data-zylo-cap="86" className="h-8 w-8 text-slate-600" />
                </div>
              </div>
              <h3 data-zylo-id="zylo-d05c54e72b81" data-zylo-kind="text" data-zylo-cap="282" className="mb-2 text-xl font-semibold text-foreground">Photography Tours</h3>
              <p data-zylo-id="zylo-cdb3539fc98b" data-zylo-kind="text" data-zylo-cap="282" className="text-sm text-muted-foreground">
                Capture stunning landscapes and architecture with expert photography guides
              </p>
            </div>

            {/* Island Hopping */}
            <div data-zylo-id="zylo-07145abf3a24" data-zylo-kind="container" data-zylo-cap="247" className="group cursor-pointer rounded-lg bg-card p-6 text-center shadow-sm transition-all hover:shadow-lg">
              <div data-zylo-id="zylo-c3bc28b4ba6f" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex justify-center">
                <div data-zylo-id="zylo-1e521d79d188" data-zylo-kind="container" data-zylo-cap="247" className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-100 transition-colors group-hover:bg-teal-200">
                  <Palmtree data-zylo-id="zylo-6f35b957664e" data-zylo-kind="icon" data-zylo-cap="86" className="h-8 w-8 text-teal-600" />
                </div>
              </div>
              <h3 data-zylo-id="zylo-651f2f6109c2" data-zylo-kind="text" data-zylo-cap="282" className="mb-2 text-xl font-semibold text-foreground">Island Hopping</h3>
              <p data-zylo-id="zylo-f794f5740d53" data-zylo-kind="text" data-zylo-cap="282" className="text-sm text-muted-foreground">
                Explore Greek islands, Mediterranean paradises, and coastal wonders
              </p>
            </div>

            {/* River Cruises */}
            <div data-zylo-id="zylo-367b336d5d54" data-zylo-kind="container" data-zylo-cap="247" className="group cursor-pointer rounded-lg bg-card p-6 text-center shadow-sm transition-all hover:shadow-lg">
              <div data-zylo-id="zylo-e54e3be72962" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex justify-center">
                <div data-zylo-id="zylo-62b77c65f51d" data-zylo-kind="container" data-zylo-cap="247" className="flex h-16 w-16 items-center justify-center rounded-full bg-cyan-100 transition-colors group-hover:bg-cyan-200">
                  <Ship data-zylo-id="zylo-d32e9a5b8c86" data-zylo-kind="icon" data-zylo-cap="86" className="h-8 w-8 text-cyan-600" />
                </div>
              </div>
              <h3 data-zylo-id="zylo-07ad0be5170e" data-zylo-kind="text" data-zylo-cap="282" className="mb-2 text-xl font-semibold text-foreground">River Cruises</h3>
              <p data-zylo-id="zylo-df1cbfcd4005" data-zylo-kind="text" data-zylo-cap="282" className="text-sm text-muted-foreground">
                Scenic cruises along the Danube, Rhine, and other iconic European rivers
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section data-zylo-id="zylo-c589416f6e09" data-zylo-kind="container" data-zylo-cap="247" className="py-20">
        <div data-zylo-id="zylo-66ec3da5fc05" data-zylo-kind="container" data-zylo-cap="247" className="container mx-auto px-4">
          <div data-zylo-id="zylo-d1712167f17c" data-zylo-kind="container" data-zylo-cap="247" className="mx-auto max-w-3xl text-center">
            <h2 data-zylo-id="zylo-f74cd5593cea" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-4xl font-bold text-foreground">Get Exclusive Travel Deals</h2>
            <p data-zylo-id="zylo-1bb06af2315b" data-zylo-kind="text" data-zylo-cap="282" className="mb-8 text-lg text-muted-foreground">
              Subscribe to our newsletter and receive special offers, travel tips, and destination inspiration directly
              to your inbox.
            </p>

            <form data-zylo-id="zylo-3d73c5c48f8f" data-zylo-kind="container" data-zylo-cap="247" className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row">
              <input data-zylo-id="zylo-696090d4df71" data-zylo-kind="input" data-zylo-cap="63"
                type="email"
                placeholder="Enter your email"
                className="flex-1 rounded-lg border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
              <Button data-zylo-id="zylo-d2ecf6a4c779" data-zylo-kind="container" data-zylo-cap="247" type="submit" size="lg" className="whitespace-nowrap">
                Subscribe
                <ArrowRight data-zylo-id="zylo-0ccce3149cff" data-zylo-kind="icon" data-zylo-cap="86" className="ml-2 h-5 w-5" />
              </Button>
            </form>

            <div data-zylo-id="zylo-0016b02209d8" data-zylo-kind="container" data-zylo-cap="247" className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
              <div data-zylo-id="zylo-7ff555f1bf5a" data-zylo-kind="container" data-zylo-cap="247" className="flex items-center gap-2">
                <CheckCircle data-zylo-id="zylo-baf8a7f04d64" data-zylo-kind="icon" data-zylo-cap="86" className="h-4 w-4 text-primary" />
                <span data-zylo-id="zylo-99bb23979e91" data-zylo-kind="text" data-zylo-cap="282">Exclusive deals</span>
              </div>
              <div data-zylo-id="zylo-cadd0040c18d" data-zylo-kind="container" data-zylo-cap="247" className="flex items-center gap-2">
                <CheckCircle data-zylo-id="zylo-d28badb7122b" data-zylo-kind="icon" data-zylo-cap="86" className="h-4 w-4 text-primary" />
                <span data-zylo-id="zylo-16d4f5275110" data-zylo-kind="text" data-zylo-cap="282">Travel tips</span>
              </div>
              <div data-zylo-id="zylo-e713519e8181" data-zylo-kind="container" data-zylo-cap="247" className="flex items-center gap-2">
                <CheckCircle data-zylo-id="zylo-1e459b36429c" data-zylo-kind="icon" data-zylo-cap="86" className="h-4 w-4 text-primary" />
                <span data-zylo-id="zylo-e734a5db92ea" data-zylo-kind="text" data-zylo-cap="282">No spam, unsubscribe anytime</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Travel Tips Section */}
      <section data-zylo-id="zylo-0cb5b9019fd4" data-zylo-kind="container" data-zylo-cap="247" className="bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 py-20">
        <div data-zylo-id="zylo-5e44c37f1ad7" data-zylo-kind="container" data-zylo-cap="247" className="container mx-auto px-4">
          <div data-zylo-id="zylo-897a53a989c1" data-zylo-kind="container" data-zylo-cap="247" className="mb-12 text-center">
            <h2 data-zylo-id="zylo-1dfdf820bb7b" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-4xl font-bold text-foreground">Essential Travel Tips</h2>
            <p data-zylo-id="zylo-7ef09d0d3e67" data-zylo-kind="text" data-zylo-cap="282" className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Expert advice to make your European journey smooth and memorable
            </p>
          </div>

          <div data-zylo-id="zylo-20b7e984ef6e" data-zylo-kind="container" data-zylo-cap="247" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Tip 1 */}
            <div data-zylo-id="zylo-b27cc300c53f" data-zylo-kind="container" data-zylo-cap="247" className="rounded-lg border border-border bg-card p-6 shadow-sm">
              <div data-zylo-id="zylo-6f06fbe1eba5" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex items-start gap-3">
                <div data-zylo-id="zylo-0a65b65b281e" data-zylo-kind="container" data-zylo-cap="247" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Clock data-zylo-id="zylo-fbcf29034d71" data-zylo-kind="icon" data-zylo-cap="86" className="h-5 w-5 text-primary" />
                </div>
                <div data-zylo-id="zylo-73a2a045b4a7" data-zylo-kind="container" data-zylo-cap="247">
                  <h3 data-zylo-id="zylo-c957d2c94b00" data-zylo-kind="text" data-zylo-cap="282" className="mb-2 text-lg font-semibold text-foreground">Best Time to Visit</h3>
                  <p data-zylo-id="zylo-f416eb61898d" data-zylo-kind="text" data-zylo-cap="282" className="text-sm text-muted-foreground">
                    Spring (April-June) and fall (September-October) offer perfect weather and fewer crowds. Summer is
                    peak season with higher prices.
                  </p>
                </div>
              </div>
            </div>

            {/* Tip 2 */}
            <div data-zylo-id="zylo-f833423543cd" data-zylo-kind="container" data-zylo-cap="247" className="rounded-lg border border-border bg-card p-6 shadow-sm">
              <div data-zylo-id="zylo-67e669a6867a" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex items-start gap-3">
                <div data-zylo-id="zylo-acd67183ce79" data-zylo-kind="container" data-zylo-cap="247" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary/10">
                  <Lightbulb data-zylo-id="zylo-4d6b91a75597" data-zylo-kind="icon" data-zylo-cap="86" className="h-5 w-5 text-secondary" />
                </div>
                <div data-zylo-id="zylo-ae218390a6c3" data-zylo-kind="container" data-zylo-cap="247">
                  <h3 data-zylo-id="zylo-59af02b3359a" data-zylo-kind="text" data-zylo-cap="282" className="mb-2 text-lg font-semibold text-foreground">Visa Requirements</h3>
                  <p data-zylo-id="zylo-ca6ca413f631" data-zylo-kind="text" data-zylo-cap="282" className="text-sm text-muted-foreground">
                    Most European countries are part of the Schengen Area. Check if you need a visa at least 3 months
                    before your trip.
                  </p>
                </div>
              </div>
            </div>

            {/* Tip 3 */}
            <div data-zylo-id="zylo-97fc5fbd1283" data-zylo-kind="container" data-zylo-cap="247" className="rounded-lg border border-border bg-card p-6 shadow-sm">
              <div data-zylo-id="zylo-fa83dc165d7a" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex items-start gap-3">
                <div data-zylo-id="zylo-da8cb069d44e" data-zylo-kind="container" data-zylo-cap="247" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10">
                  <Shield data-zylo-id="zylo-5f49ecb309e0" data-zylo-kind="icon" data-zylo-cap="86" className="h-5 w-5 text-accent" />
                </div>
                <div data-zylo-id="zylo-4d23b7009dd3" data-zylo-kind="container" data-zylo-cap="247">
                  <h3 data-zylo-id="zylo-3fe6eb6295ca" data-zylo-kind="text" data-zylo-cap="282" className="mb-2 text-lg font-semibold text-foreground">Travel Insurance</h3>
                  <p data-zylo-id="zylo-8b4598964d39" data-zylo-kind="text" data-zylo-cap="282" className="text-sm text-muted-foreground">
                    Always get comprehensive travel insurance covering medical emergencies, trip cancellations, and lost
                    luggage.
                  </p>
                </div>
              </div>
            </div>

            {/* Tip 4 */}
            <div data-zylo-id="zylo-48dabb136fe8" data-zylo-kind="container" data-zylo-cap="247" className="rounded-lg border border-border bg-card p-6 shadow-sm">
              <div data-zylo-id="zylo-27089bcaad6e" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex items-start gap-3">
                <div data-zylo-id="zylo-fd3aef15627b" data-zylo-kind="container" data-zylo-cap="247" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100">
                  <Globe data-zylo-id="zylo-133e7fa09094" data-zylo-kind="icon" data-zylo-cap="86" className="h-5 w-5 text-green-600" />
                </div>
                <div data-zylo-id="zylo-c661148e6283" data-zylo-kind="container" data-zylo-cap="247">
                  <h3 data-zylo-id="zylo-0aaf6697f5c0" data-zylo-kind="text" data-zylo-cap="282" className="mb-2 text-lg font-semibold text-foreground">Currency & Payments</h3>
                  <p data-zylo-id="zylo-6e28f03c6039" data-zylo-kind="text" data-zylo-cap="282" className="text-sm text-muted-foreground">
                    Most of Europe uses the Euro. Notify your bank before traveling and carry some local currency for
                    small purchases.
                  </p>
                </div>
              </div>
            </div>

            {/* Tip 5 */}
            <div data-zylo-id="zylo-e5f53d2af295" data-zylo-kind="container" data-zylo-cap="247" className="rounded-lg border border-border bg-card p-6 shadow-sm">
              <div data-zylo-id="zylo-f3824b1eb9e4" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex items-start gap-3">
                <div data-zylo-id="zylo-bd213c1324ae" data-zylo-kind="container" data-zylo-cap="247" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100">
                  <MapPin data-zylo-id="zylo-4f9d9e5dfe5a" data-zylo-kind="icon" data-zylo-cap="86" className="h-5 w-5 text-blue-600" />
                </div>
                <div data-zylo-id="zylo-0d9d21a46e04" data-zylo-kind="container" data-zylo-cap="247">
                  <h3 data-zylo-id="zylo-5251989bd8d3" data-zylo-kind="text" data-zylo-cap="282" className="mb-2 text-lg font-semibold text-foreground">Transportation</h3>
                  <p data-zylo-id="zylo-4c9547eaa5a6" data-zylo-kind="text" data-zylo-cap="282" className="text-sm text-muted-foreground">
                    Europe has excellent public transport. Consider a Eurail pass for multi-country trips or rent a car
                    for rural areas.
                  </p>
                </div>
              </div>
            </div>

            {/* Tip 6 */}
            <div data-zylo-id="zylo-492269363933" data-zylo-kind="container" data-zylo-cap="247" className="rounded-lg border border-border bg-card p-6 shadow-sm">
              <div data-zylo-id="zylo-badae6a40e49" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex items-start gap-3">
                <div data-zylo-id="zylo-728d95fdfd42" data-zylo-kind="container" data-zylo-cap="247" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-purple-100">
                  <Users data-zylo-id="zylo-9c9d65f42114" data-zylo-kind="icon" data-zylo-cap="86" className="h-5 w-5 text-purple-600" />
                </div>
                <div data-zylo-id="zylo-292c8412cd27" data-zylo-kind="container" data-zylo-cap="247">
                  <h3 data-zylo-id="zylo-8ed9e1c2fac6" data-zylo-kind="text" data-zylo-cap="282" className="mb-2 text-lg font-semibold text-foreground">Local Customs</h3>
                  <p data-zylo-id="zylo-ad396fed9594" data-zylo-kind="text" data-zylo-cap="282" className="text-sm text-muted-foreground">
                    Learn basic phrases in the local language, respect dress codes at religious sites, and tip
                    appropriately (usually 5-10%).
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div data-zylo-id="zylo-01a9b85f5744" data-zylo-kind="container" data-zylo-cap="247" className="mt-10 text-center">
            <Button data-zylo-id="zylo-6b54726a5d92" data-zylo-kind="container" data-zylo-cap="247" asChild size="lg" variant="outline">
              <Link data-zylo-id="zylo-3889ecb51125" data-zylo-kind="link" data-zylo-cap="26" href="/contact">
                Have Questions? Contact Our Travel Experts
                <ArrowRight data-zylo-id="zylo-f54527626abc" data-zylo-kind="icon" data-zylo-cap="86" className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Trust Badges & Awards Section */}
      <section data-zylo-id="zylo-1686dfe7479d" data-zylo-kind="container" data-zylo-cap="247" className="py-16 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10">
        <div data-zylo-id="zylo-056ba4ec5e79" data-zylo-kind="container" data-zylo-cap="247" className="container mx-auto px-4">
          <div data-zylo-id="zylo-47940889e745" data-zylo-kind="container" data-zylo-cap="247" className="mb-12 text-center">
            <h2 data-zylo-id="zylo-6fabed3a846e" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-3xl font-bold text-foreground">Trusted by Travelers Worldwide</h2>
            <p data-zylo-id="zylo-0927537a8a5b" data-zylo-kind="text" data-zylo-cap="282" className="mx-auto max-w-2xl text-muted-foreground">
              Award-winning service and industry recognition
            </p>
          </div>

          <div data-zylo-id="zylo-edf648c97771" data-zylo-kind="container" data-zylo-cap="247" className="grid gap-8 md:grid-cols-4">
            {/* Award 1 */}
            <div data-zylo-id="zylo-a0c1d538737c" data-zylo-kind="container" data-zylo-cap="247" className="flex flex-col items-center text-center">
              <div data-zylo-id="zylo-73745e0f0256" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-amber-100">
                <Award data-zylo-id="zylo-ef14028284a9" data-zylo-kind="icon" data-zylo-cap="86" className="h-8 w-8 text-amber-600" />
              </div>
              <h3 data-zylo-id="zylo-4ca08ee4f870" data-zylo-kind="text" data-zylo-cap="282" className="mb-1 font-semibold text-foreground">Best Travel Agency</h3>
              <p data-zylo-id="zylo-c93ac55363c2" data-zylo-kind="text" data-zylo-cap="282" className="text-sm text-muted-foreground">Travel Awards 2024</p>
            </div>

            {/* Award 2 */}
            <div data-zylo-id="zylo-be686f966ac2" data-zylo-kind="container" data-zylo-cap="247" className="flex flex-col items-center text-center">
              <div data-zylo-id="zylo-cc2dc101cfd8" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                <Star data-zylo-id="zylo-617617d0ba4d" data-zylo-kind="icon" data-zylo-cap="86" className="h-8 w-8 text-blue-600" />
              </div>
              <h3 data-zylo-id="zylo-e8dfceb6265f" data-zylo-kind="text" data-zylo-cap="282" className="mb-1 font-semibold text-foreground">5-Star Rating</h3>
              <p data-zylo-id="zylo-a92724b1d1b7" data-zylo-kind="text" data-zylo-cap="282" className="text-sm text-muted-foreground">TrustPilot Excellence</p>
            </div>

            {/* Award 3 */}
            <div data-zylo-id="zylo-439ee8781571" data-zylo-kind="container" data-zylo-cap="247" className="flex flex-col items-center text-center">
              <div data-zylo-id="zylo-c19afbd6e06d" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <Shield data-zylo-id="zylo-71291c1f71b9" data-zylo-kind="icon" data-zylo-cap="86" className="h-8 w-8 text-green-600" />
              </div>
              <h3 data-zylo-id="zylo-1c618d202122" data-zylo-kind="text" data-zylo-cap="282" className="mb-1 font-semibold text-foreground">Secure Booking</h3>
              <p data-zylo-id="zylo-5d03327dec7c" data-zylo-kind="text" data-zylo-cap="282" className="text-sm text-muted-foreground">SSL Certified & Protected</p>
            </div>

            {/* Award 4 */}
            <div data-zylo-id="zylo-75d601e5086d" data-zylo-kind="container" data-zylo-cap="247" className="flex flex-col items-center text-center">
              <div data-zylo-id="zylo-15a4666f32ea" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-purple-100">
                <TrendingUp data-zylo-id="zylo-171b3783b717" data-zylo-kind="icon" data-zylo-cap="86" className="h-8 w-8 text-purple-600" />
              </div>
              <h3 data-zylo-id="zylo-9676f45eb632" data-zylo-kind="text" data-zylo-cap="282" className="mb-1 font-semibold text-foreground">Industry Leader</h3>
              <p data-zylo-id="zylo-21ad64200ba1" data-zylo-kind="text" data-zylo-cap="282" className="text-sm text-muted-foreground">European Travel Experts</p>
            </div>
          </div>
        </div>
      </section>

      {/* Travel Inspiration Blog Preview */}
      <section data-zylo-id="zylo-e250be19baf6" data-zylo-kind="container" data-zylo-cap="247" className="py-20">
        <div data-zylo-id="zylo-cea829410fc7" data-zylo-kind="container" data-zylo-cap="247" className="container mx-auto px-4">
          <div data-zylo-id="zylo-1ed4d1af9819" data-zylo-kind="container" data-zylo-cap="247" className="mb-12 text-center">
            <h2 data-zylo-id="zylo-7d0436690f11" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-4xl font-bold text-foreground">Travel Inspiration & Guides</h2>
            <p data-zylo-id="zylo-4502ac865fb0" data-zylo-kind="text" data-zylo-cap="282" className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Expert tips, destination guides, and insider recommendations for your next European adventure
            </p>
          </div>

          <div data-zylo-id="zylo-56afce991308" data-zylo-kind="container" data-zylo-cap="247" className="grid gap-8 md:grid-cols-3">
            {/* Blog Post 1 */}
            <div data-zylo-id="zylo-ad5d324afada" data-zylo-kind="container" data-zylo-cap="247" className="group overflow-hidden rounded-lg border border-border bg-card shadow-sm transition-all hover:shadow-lg">
              <div data-zylo-id="zylo-3a7179c6b794" data-zylo-kind="container" data-zylo-cap="247" className="aspect-[16/10] relative overflow-hidden bg-muted">
                <div data-zylo-id="zylo-fabe52a47aea" data-zylo-kind="container" data-zylo-cap="247" className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20" />
                <div data-zylo-id="zylo-fcb042043472" data-zylo-kind="container" data-zylo-cap="247" className="absolute inset-0 flex items-center justify-center">
                  <BookOpen data-zylo-id="zylo-81041a488548" data-zylo-kind="icon" data-zylo-cap="86" className="h-16 w-16 text-primary/40" />
                </div>
              </div>
              <div data-zylo-id="zylo-ed4812cf930e" data-zylo-kind="container" data-zylo-cap="247" className="p-6">
                <div data-zylo-id="zylo-9e2697a2883e" data-zylo-kind="container" data-zylo-cap="247" className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar data-zylo-id="zylo-19af4a8be5bf" data-zylo-kind="icon" data-zylo-cap="86" className="h-3 w-3" />
                  <span data-zylo-id="zylo-2ec2c3d6a616" data-zylo-kind="text" data-zylo-cap="282">5 days ago</span>
                  <span data-zylo-id="zylo-6f76c4943a7c" data-zylo-kind="text" data-zylo-cap="282">•</span>
                  <span data-zylo-id="zylo-769264d011e7" data-zylo-kind="text" data-zylo-cap="282">8 min read</span>
                </div>
                <h3 data-zylo-id="zylo-dbababe93777" data-zylo-kind="text" data-zylo-cap="282" className="mb-3 text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  10 Hidden Gems in Paris You Must Visit
                </h3>
                <p data-zylo-id="zylo-c325ae22520f" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-sm text-muted-foreground">
                  Discover the secret spots and lesser-known attractions that make Paris truly magical beyond the Eiffel Tower.
                </p>
                <Link data-zylo-id="zylo-b238a2707379" data-zylo-kind="link" data-zylo-cap="26" href="#" className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1">
                  Read More
                  <ArrowRight data-zylo-id="zylo-5f6c67b508e7" data-zylo-kind="icon" data-zylo-cap="86" className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Blog Post 2 */}
            <div data-zylo-id="zylo-94a72e50c475" data-zylo-kind="container" data-zylo-cap="247" className="group overflow-hidden rounded-lg border border-border bg-card shadow-sm transition-all hover:shadow-lg">
              <div data-zylo-id="zylo-070c10686cbe" data-zylo-kind="container" data-zylo-cap="247" className="aspect-[16/10] relative overflow-hidden bg-muted">
                <div data-zylo-id="zylo-44bbd9b351cb" data-zylo-kind="container" data-zylo-cap="247" className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-accent/20" />
                <div data-zylo-id="zylo-d04d71a20c84" data-zylo-kind="container" data-zylo-cap="247" className="absolute inset-0 flex items-center justify-center">
                  <Wine data-zylo-id="zylo-d98cd128a409" data-zylo-kind="icon" data-zylo-cap="86" className="h-16 w-16 text-secondary/40" />
                </div>
              </div>
              <div data-zylo-id="zylo-b304503fc972" data-zylo-kind="container" data-zylo-cap="247" className="p-6">
                <div data-zylo-id="zylo-46afd8741812" data-zylo-kind="container" data-zylo-cap="247" className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar data-zylo-id="zylo-9233c62f4fc9" data-zylo-kind="icon" data-zylo-cap="86" className="h-3 w-3" />
                  <span data-zylo-id="zylo-7ec932d62731" data-zylo-kind="text" data-zylo-cap="282">1 week ago</span>
                  <span data-zylo-id="zylo-a500ae41840b" data-zylo-kind="text" data-zylo-cap="282">•</span>
                  <span data-zylo-id="zylo-ac64a0725d5d" data-zylo-kind="text" data-zylo-cap="282">12 min read</span>
                </div>
                <h3 data-zylo-id="zylo-f7075fe2b45d" data-zylo-kind="text" data-zylo-cap="282" className="mb-3 text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  A Food Lover's Guide to Tuscany
                </h3>
                <p data-zylo-id="zylo-f66be9aaa80a" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-sm text-muted-foreground">
                  From vineyard tours to cooking classes, explore the culinary delights of Italy's most beloved region.
                </p>
                <Link data-zylo-id="zylo-f7a9e2b4595a" data-zylo-kind="link" data-zylo-cap="26" href="#" className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1">
                  Read More
                  <ArrowRight data-zylo-id="zylo-62db7c9f4126" data-zylo-kind="icon" data-zylo-cap="86" className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Blog Post 3 */}
            <div data-zylo-id="zylo-a1f0d5d9100e" data-zylo-kind="container" data-zylo-cap="247" className="group overflow-hidden rounded-lg border border-border bg-card shadow-sm transition-all hover:shadow-lg">
              <div data-zylo-id="zylo-edfe53a869a0" data-zylo-kind="container" data-zylo-cap="247" className="aspect-[16/10] relative overflow-hidden bg-muted">
                <div data-zylo-id="zylo-e03a893123dc" data-zylo-kind="container" data-zylo-cap="247" className="absolute inset-0 bg-gradient-to-br from-accent/20 to-primary/20" />
                <div data-zylo-id="zylo-cf9be09d9975" data-zylo-kind="container" data-zylo-cap="247" className="absolute inset-0 flex items-center justify-center">
                  <Palmtree data-zylo-id="zylo-7bb8325c413d" data-zylo-kind="icon" data-zylo-cap="86" className="h-16 w-16 text-accent/40" />
                </div>
              </div>
              <div data-zylo-id="zylo-47c5dabe8c37" data-zylo-kind="container" data-zylo-cap="247" className="p-6">
                <div data-zylo-id="zylo-899b10c2b50b" data-zylo-kind="container" data-zylo-cap="247" className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar data-zylo-id="zylo-af72071edc69" data-zylo-kind="icon" data-zylo-cap="86" className="h-3 w-3" />
                  <span data-zylo-id="zylo-287ec9a7cfe0" data-zylo-kind="text" data-zylo-cap="282">2 weeks ago</span>
                  <span data-zylo-id="zylo-c3ea81388319" data-zylo-kind="text" data-zylo-cap="282">•</span>
                  <span data-zylo-id="zylo-7b90b5dee1fe" data-zylo-kind="text" data-zylo-cap="282">10 min read</span>
                </div>
                <h3 data-zylo-id="zylo-5d63ec116c4e" data-zylo-kind="text" data-zylo-cap="282" className="mb-3 text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  Greek Island Hopping: Complete Itinerary
                </h3>
                <p data-zylo-id="zylo-6bd68ddc49f8" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-sm text-muted-foreground">
                  Plan your perfect Greek island adventure with our comprehensive 14-day itinerary covering the best islands.
                </p>
                <Link data-zylo-id="zylo-eb3835bb6f8f" data-zylo-kind="link" data-zylo-cap="26" href="#" className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1">
                  Read More
                  <ArrowRight data-zylo-id="zylo-f36e258da169" data-zylo-kind="icon" data-zylo-cap="86" className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <div data-zylo-id="zylo-518b8a2939ac" data-zylo-kind="container" data-zylo-cap="247" className="mt-10 text-center">
            <Button data-zylo-id="zylo-9bc8711093c9" data-zylo-kind="container" data-zylo-cap="247" asChild size="lg" variant="outline">
              <Link data-zylo-id="zylo-45a4e6e32649" data-zylo-kind="link" data-zylo-cap="26" href="#">
                View All Travel Guides
                <ArrowRight data-zylo-id="zylo-c4a68cd6a138" data-zylo-kind="icon" data-zylo-cap="86" className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Special Offers Banner */}
      <section data-zylo-id="zylo-9427cdeeec3a" data-zylo-kind="container" data-zylo-cap="247" className="bg-gradient-to-r from-primary via-secondary to-accent py-16">
        <div data-zylo-id="zylo-5c13c576906d" data-zylo-kind="container" data-zylo-cap="247" className="container mx-auto px-4">
          <div data-zylo-id="zylo-ecb8085d7f8c" data-zylo-kind="container" data-zylo-cap="247" className="text-center text-primary-foreground">
            <div data-zylo-id="zylo-25df3dddba9e" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex justify-center">
              <Sparkles data-zylo-id="zylo-8651f6ab60e8" data-zylo-kind="icon" data-zylo-cap="86" className="h-12 w-12 animate-pulse" />
            </div>
            <h2 data-zylo-id="zylo-c6eca3a92312" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-3xl font-bold md:text-4xl">Limited Time Offer: Spring Break Special</h2>
            <p data-zylo-id="zylo-8bd06f2ba77f" data-zylo-kind="text" data-zylo-cap="282" className="mb-6 text-lg opacity-90 md:text-xl">
              Save up to 30% on selected Mediterranean destinations. Book by March 31st!
            </p>
            <div data-zylo-id="zylo-76e2d174be7b" data-zylo-kind="container" data-zylo-cap="247" className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button data-zylo-id="zylo-be05a4bb0d65" data-zylo-kind="container" data-zylo-cap="247" asChild size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
                <Link data-zylo-id="zylo-2ceda6e6da8a" data-zylo-kind="link" data-zylo-cap="26" href="/deals">
                  View Spring Deals
                  <ArrowRight data-zylo-id="zylo-e4e4739c1216" data-zylo-kind="icon" data-zylo-cap="86" className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <div data-zylo-id="zylo-b0bec7c3f7bd" data-zylo-kind="container" data-zylo-cap="247" className="flex items-center gap-2 text-sm opacity-90">
                <Clock data-zylo-id="zylo-7a0b04327a3e" data-zylo-kind="icon" data-zylo-cap="86" className="h-4 w-4" />
                <span data-zylo-id="zylo-43dfc16ebe63" data-zylo-kind="text" data-zylo-cap="282">Offer ends in 14 days</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seasonal Travel Guide */}
      <section data-zylo-id="zylo-dd74b1dff4fa" data-zylo-kind="container" data-zylo-cap="247" className="py-20">
        <div data-zylo-id="zylo-60143abff09c" data-zylo-kind="container" data-zylo-cap="247" className="container mx-auto px-4">
          <div data-zylo-id="zylo-546a7a25ce9b" data-zylo-kind="container" data-zylo-cap="247" className="mb-12 text-center">
            <h2 data-zylo-id="zylo-d9aebdd26ed5" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-4xl font-bold text-foreground">Best Time to Visit Europe</h2>
            <p data-zylo-id="zylo-e8e6dc35c42b" data-zylo-kind="text" data-zylo-cap="282" className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Discover the perfect European destination for every season
            </p>
          </div>

          <div data-zylo-id="zylo-e105f0792168" data-zylo-kind="container" data-zylo-cap="247" className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {/* Spring */}
            <div data-zylo-id="zylo-dce82745ddd2" data-zylo-kind="container" data-zylo-cap="247" className="rounded-lg border border-border bg-card p-6 shadow-sm transition-all hover:shadow-lg">
              <div data-zylo-id="zylo-431f7ee1504d" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex items-center justify-between">
                <div data-zylo-id="zylo-91b6f6b6ac1b" data-zylo-kind="container" data-zylo-cap="247" className="flex h-12 w-12 items-center justify-center rounded-full bg-pink-100">
                  <Flower2 data-zylo-id="zylo-e83644560a94" data-zylo-kind="icon" data-zylo-cap="86" className="h-6 w-6 text-pink-600" />
                </div>
                <span data-zylo-id="zylo-74aebd6a5720" data-zylo-kind="text" data-zylo-cap="282" className="text-sm font-semibold text-muted-foreground">MAR - MAY</span>
              </div>
              <h3 data-zylo-id="zylo-ce7e1dfd67f2" data-zylo-kind="text" data-zylo-cap="282" className="mb-3 text-2xl font-bold text-foreground">Spring</h3>
              <p data-zylo-id="zylo-28e0aa024b99" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-sm text-muted-foreground">
                Perfect weather, blooming flowers, and fewer crowds. Ideal for city breaks and cultural exploration.
              </p>
              <ul data-zylo-id="zylo-fd821e82c6e5" data-zylo-kind="list" data-zylo-cap="59" className="space-y-2 text-sm text-muted-foreground">
                <li data-zylo-id="zylo-35ecd413cecf" data-zylo-kind="list" data-zylo-cap="59" className="flex items-start gap-2">
                  <CheckCircle data-zylo-id="zylo-d82b73ad45b3" data-zylo-kind="icon" data-zylo-cap="86" className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                  <span data-zylo-id="zylo-a1208d22ac43" data-zylo-kind="text" data-zylo-cap="282">Amsterdam tulip season</span>
                </li>
                <li data-zylo-id="zylo-8e614a351ef0" data-zylo-kind="list" data-zylo-cap="59" className="flex items-start gap-2">
                  <CheckCircle data-zylo-id="zylo-d6102371baab" data-zylo-kind="icon" data-zylo-cap="86" className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                  <span data-zylo-id="zylo-8740f71b245c" data-zylo-kind="text" data-zylo-cap="282">Paris gardens in bloom</span>
                </li>
                <li data-zylo-id="zylo-1f9a7a0e7f0d" data-zylo-kind="list" data-zylo-cap="59" className="flex items-start gap-2">
                  <CheckCircle data-zylo-id="zylo-b6e50919ac5a" data-zylo-kind="icon" data-zylo-cap="86" className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                  <span data-zylo-id="zylo-8c8e9efbd6e3" data-zylo-kind="text" data-zylo-cap="282">Rome without summer heat</span>
                </li>
              </ul>
            </div>

            {/* Summer */}
            <div data-zylo-id="zylo-7746298ff4dd" data-zylo-kind="container" data-zylo-cap="247" className="rounded-lg border border-border bg-card p-6 shadow-sm transition-all hover:shadow-lg">
              <div data-zylo-id="zylo-47de06d406e5" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex items-center justify-between">
                <div data-zylo-id="zylo-0b917b30ef16" data-zylo-kind="container" data-zylo-cap="247" className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-100">
                  <Sun data-zylo-id="zylo-3555d87e94cb" data-zylo-kind="icon" data-zylo-cap="86" className="h-6 w-6 text-yellow-600" />
                </div>
                <span data-zylo-id="zylo-86ca399aaed7" data-zylo-kind="text" data-zylo-cap="282" className="text-sm font-semibold text-muted-foreground">JUN - AUG</span>
              </div>
              <h3 data-zylo-id="zylo-518886a93185" data-zylo-kind="text" data-zylo-cap="282" className="mb-3 text-2xl font-bold text-foreground">Summer</h3>
              <p data-zylo-id="zylo-4223764b4749" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-sm text-muted-foreground">
                Beach season, festivals, and long sunny days. Best for coastal destinations and outdoor adventures.
              </p>
              <ul data-zylo-id="zylo-abfed05f006d" data-zylo-kind="list" data-zylo-cap="59" className="space-y-2 text-sm text-muted-foreground">
                <li data-zylo-id="zylo-fcf9a7bd30d9" data-zylo-kind="list" data-zylo-cap="59" className="flex items-start gap-2">
                  <CheckCircle data-zylo-id="zylo-242888664725" data-zylo-kind="icon" data-zylo-cap="86" className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                  <span data-zylo-id="zylo-05109b5cbe58" data-zylo-kind="text" data-zylo-cap="282">Greek island hopping</span>
                </li>
                <li data-zylo-id="zylo-88632b18e589" data-zylo-kind="list" data-zylo-cap="59" className="flex items-start gap-2">
                  <CheckCircle data-zylo-id="zylo-cfeeb77488cc" data-zylo-kind="icon" data-zylo-cap="86" className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                  <span data-zylo-id="zylo-4b4f98309c0e" data-zylo-kind="text" data-zylo-cap="282">Mediterranean beaches</span>
                </li>
                <li data-zylo-id="zylo-fbfa085b0c9f" data-zylo-kind="list" data-zylo-cap="59" className="flex items-start gap-2">
                  <CheckCircle data-zylo-id="zylo-db17bab0a6e2" data-zylo-kind="icon" data-zylo-cap="86" className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                  <span data-zylo-id="zylo-7a1627126b45" data-zylo-kind="text" data-zylo-cap="282">Outdoor music festivals</span>
                </li>
              </ul>
            </div>

            {/* Fall */}
            <div data-zylo-id="zylo-9870a264d23c" data-zylo-kind="container" data-zylo-cap="247" className="rounded-lg border border-border bg-card p-6 shadow-sm transition-all hover:shadow-lg">
              <div data-zylo-id="zylo-b4db5ca1c5e0" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex items-center justify-between">
                <div data-zylo-id="zylo-53e6e0c934a2" data-zylo-kind="container" data-zylo-cap="247" className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100">
                  <Leaf data-zylo-id="zylo-409aeb9b5c6f" data-zylo-kind="icon" data-zylo-cap="86" className="h-6 w-6 text-orange-600" />
                </div>
                <span data-zylo-id="zylo-e6ff0635c4f6" data-zylo-kind="text" data-zylo-cap="282" className="text-sm font-semibold text-muted-foreground">SEP - NOV</span>
              </div>
              <h3 data-zylo-id="zylo-f733473e377f" data-zylo-kind="text" data-zylo-cap="282" className="mb-3 text-2xl font-bold text-foreground">Fall</h3>
              <p data-zylo-id="zylo-4a6e4b73c9bd" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-sm text-muted-foreground">
                Harvest season, wine tours, and autumn colors. Great for food and wine experiences.
              </p>
              <ul data-zylo-id="zylo-605ba2908a58" data-zylo-kind="list" data-zylo-cap="59" className="space-y-2 text-sm text-muted-foreground">
                <li data-zylo-id="zylo-da605265c57c" data-zylo-kind="list" data-zylo-cap="59" className="flex items-start gap-2">
                  <CheckCircle data-zylo-id="zylo-883b5f923ce9" data-zylo-kind="icon" data-zylo-cap="86" className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                  <span data-zylo-id="zylo-49c2cff528ca" data-zylo-kind="text" data-zylo-cap="282">Tuscany wine harvest</span>
                </li>
                <li data-zylo-id="zylo-8b8f261d7a74" data-zylo-kind="list" data-zylo-cap="59" className="flex items-start gap-2">
                  <CheckCircle data-zylo-id="zylo-f7d98d0e5ac8" data-zylo-kind="icon" data-zylo-cap="86" className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                  <span data-zylo-id="zylo-7cebdbf51c1d" data-zylo-kind="text" data-zylo-cap="282">Oktoberfest in Munich</span>
                </li>
                <li data-zylo-id="zylo-35b9d70b3014" data-zylo-kind="list" data-zylo-cap="59" className="flex items-start gap-2">
                  <CheckCircle data-zylo-id="zylo-bae1a3a7a6bb" data-zylo-kind="icon" data-zylo-cap="86" className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                  <span data-zylo-id="zylo-fdc4b2b67efb" data-zylo-kind="text" data-zylo-cap="282">Lower prices, fewer crowds</span>
                </li>
              </ul>
            </div>

            {/* Winter */}
            <div data-zylo-id="zylo-b23edd12da96" data-zylo-kind="container" data-zylo-cap="247" className="rounded-lg border border-border bg-card p-6 shadow-sm transition-all hover:shadow-lg">
              <div data-zylo-id="zylo-2e35707bd3ad" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex items-center justify-between">
                <div data-zylo-id="zylo-1714aa95f9c6" data-zylo-kind="container" data-zylo-cap="247" className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                  <Snowflake data-zylo-id="zylo-5f80846eeddf" data-zylo-kind="icon" data-zylo-cap="86" className="h-6 w-6 text-blue-600" />
                </div>
                <span data-zylo-id="zylo-5a45c3d56c63" data-zylo-kind="text" data-zylo-cap="282" className="text-sm font-semibold text-muted-foreground">DEC - FEB</span>
              </div>
              <h3 data-zylo-id="zylo-bc27327cb245" data-zylo-kind="text" data-zylo-cap="282" className="mb-3 text-2xl font-bold text-foreground">Winter</h3>
              <p data-zylo-id="zylo-45c77a60c202" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-sm text-muted-foreground">
                Christmas markets, skiing, and cozy city breaks. Perfect for winter sports and festive atmosphere.
              </p>
              <ul data-zylo-id="zylo-c0abaf5c7c7a" data-zylo-kind="list" data-zylo-cap="59" className="space-y-2 text-sm text-muted-foreground">
                <li data-zylo-id="zylo-7e7ef09f1bfe" data-zylo-kind="list" data-zylo-cap="59" className="flex items-start gap-2">
                  <CheckCircle data-zylo-id="zylo-6a1d351dfbc9" data-zylo-kind="icon" data-zylo-cap="86" className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                  <span data-zylo-id="zylo-2fcce853afde" data-zylo-kind="text" data-zylo-cap="282">Alpine skiing in Switzerland</span>
                </li>
                <li data-zylo-id="zylo-e294c6429eda" data-zylo-kind="list" data-zylo-cap="59" className="flex items-start gap-2">
                  <CheckCircle data-zylo-id="zylo-26956c0662a9" data-zylo-kind="icon" data-zylo-cap="86" className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                  <span data-zylo-id="zylo-3ab55a058904" data-zylo-kind="text" data-zylo-cap="282">Christmas markets in Germany</span>
                </li>
                <li data-zylo-id="zylo-152cd46a74b6" data-zylo-kind="list" data-zylo-cap="59" className="flex items-start gap-2">
                  <CheckCircle data-zylo-id="zylo-570c2db0614f" data-zylo-kind="icon" data-zylo-cap="86" className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                  <span data-zylo-id="zylo-2edf8fd0b6eb" data-zylo-kind="text" data-zylo-cap="282">Northern Lights in Iceland</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Brands Section */}
      <section data-zylo-id="zylo-e03861fc3f95" data-zylo-kind="container" data-zylo-cap="247" className="bg-muted/30 py-16">
        <div data-zylo-id="zylo-175d51170b3b" data-zylo-kind="container" data-zylo-cap="247" className="container mx-auto px-4">
          <div data-zylo-id="zylo-02575717d9ed" data-zylo-kind="container" data-zylo-cap="247" className="mb-10 text-center">
            <h2 data-zylo-id="zylo-b2e2d7caed4f" data-zylo-kind="text" data-zylo-cap="282" className="mb-3 text-2xl font-bold text-foreground">Our Trusted Partners</h2>
            <p data-zylo-id="zylo-33251701e84c" data-zylo-kind="text" data-zylo-cap="282" className="text-muted-foreground">
              Working with the world's leading airlines, hotels, and travel brands
            </p>
          </div>

          <div data-zylo-id="zylo-48a12bd53d5d" data-zylo-kind="container" data-zylo-cap="247" className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-6">
            {/* Partner Logos - Using placeholder boxes with brand names */}
            {[
              'Lufthansa',
              'Air France',
              'Marriott',
              'Hilton',
              'Booking.com',
              'Expedia'
            ].map((partner) => (
              <div data-zylo-id="zylo-75b81d7a6adb" data-zylo-kind="container" data-zylo-cap="247"
                key={partner}
                className="flex items-center justify-center rounded-lg border border-border bg-card p-6 transition-all hover:shadow-md"
              >
                <span data-zylo-id="zylo-7193737cc013" data-zylo-kind="text" data-zylo-cap="282" className="text-sm font-semibold text-muted-foreground">{partner}</span>
              </div>
            ))}
          </div>

          <div data-zylo-id="zylo-cb756c710899" data-zylo-kind="container" data-zylo-cap="247" className="mt-10 text-center">
            <p data-zylo-id="zylo-f13ec714097f" data-zylo-kind="text" data-zylo-cap="282" className="text-sm text-muted-foreground">
              + 50 more trusted travel partners worldwide
            </p>
          </div>
        </div>
      </section>

      {/* Live Booking Activity */}
      <section data-zylo-id="zylo-fe0e0ae81fb1" data-zylo-kind="container" data-zylo-cap="247" className="py-16">
        <div data-zylo-id="zylo-8592f23cfdfd" data-zylo-kind="container" data-zylo-cap="247" className="container mx-auto px-4">
          <div data-zylo-id="zylo-0c8479e966f3" data-zylo-kind="container" data-zylo-cap="247" className="mx-auto max-w-4xl rounded-lg border border-primary/20 bg-gradient-to-r from-primary/5 to-secondary/5 p-8">
            <div data-zylo-id="zylo-4e64b78f8854" data-zylo-kind="container" data-zylo-cap="247" className="mb-6 flex items-center gap-3">
              <div data-zylo-id="zylo-332e4642e392" data-zylo-kind="container" data-zylo-cap="247" className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Activity data-zylo-id="zylo-96740002fde6" data-zylo-kind="icon" data-zylo-cap="86" className="h-5 w-5 text-primary" />
              </div>
              <h3 data-zylo-id="zylo-90b48ff2b7e1" data-zylo-kind="text" data-zylo-cap="282" className="text-xl font-bold text-foreground">Recent Bookings</h3>
            </div>

            <div data-zylo-id="zylo-e69a945d470f" data-zylo-kind="container" data-zylo-cap="247" className="space-y-4">
              {/* Booking 1 */}
              <div data-zylo-id="zylo-4c1145b4f43a" data-zylo-kind="container" data-zylo-cap="247" className="flex items-center gap-4 rounded-lg bg-card p-4 shadow-sm">
                <div data-zylo-id="zylo-1ad4755e01df" data-zylo-kind="container" data-zylo-cap="247" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-100">
                  <CheckCircle data-zylo-id="zylo-ff0c90af35de" data-zylo-kind="icon" data-zylo-cap="86" className="h-6 w-6 text-green-600" />
                </div>
                <div data-zylo-id="zylo-ce67b6ded046" data-zylo-kind="container" data-zylo-cap="247" className="flex-1">
                  <p data-zylo-id="zylo-b4d95fe2f5c7" data-zylo-kind="text" data-zylo-cap="282" className="text-sm font-medium text-foreground">
                    <span data-zylo-id="zylo-4bdc44adb8f5" data-zylo-kind="text" data-zylo-cap="282" className="font-semibold">Sarah M.</span> from New York just booked{' '}
                    <span data-zylo-id="zylo-6619ca03f4a5" data-zylo-kind="text" data-zylo-cap="282" className="font-semibold">Paris Romance Package</span>
                  </p>
                  <p data-zylo-id="zylo-ad3830ec53ea" data-zylo-kind="text" data-zylo-cap="282" className="text-xs text-muted-foreground">2 minutes ago</p>
                </div>
              </div>

              {/* Booking 2 */}
              <div data-zylo-id="zylo-647f170b8422" data-zylo-kind="container" data-zylo-cap="247" className="flex items-center gap-4 rounded-lg bg-card p-4 shadow-sm">
                <div data-zylo-id="zylo-69fd14d5b03a" data-zylo-kind="container" data-zylo-cap="247" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-100">
                  <CheckCircle data-zylo-id="zylo-04afdf47a637" data-zylo-kind="icon" data-zylo-cap="86" className="h-6 w-6 text-green-600" />
                </div>
                <div data-zylo-id="zylo-a5f3fd3f6f9f" data-zylo-kind="container" data-zylo-cap="247" className="flex-1">
                  <p data-zylo-id="zylo-d104dcabadb5" data-zylo-kind="text" data-zylo-cap="282" className="text-sm font-medium text-foreground">
                    <span data-zylo-id="zylo-9ccf17809a1f" data-zylo-kind="text" data-zylo-cap="282" className="font-semibold">Michael T.</span> from London just booked{' '}
                    <span data-zylo-id="zylo-230ffca520c1" data-zylo-kind="text" data-zylo-cap="282" className="font-semibold">Santorini Sunset Escape</span>
                  </p>
                  <p data-zylo-id="zylo-9e2659c5094e" data-zylo-kind="text" data-zylo-cap="282" className="text-xs text-muted-foreground">18 minutes ago</p>
                </div>
              </div>

              {/* Booking 3 */}
              <div data-zylo-id="zylo-ea8e7c6aa89e" data-zylo-kind="container" data-zylo-cap="247" className="flex items-center gap-4 rounded-lg bg-card p-4 shadow-sm">
                <div data-zylo-id="zylo-4ff5c7171835" data-zylo-kind="container" data-zylo-cap="247" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-100">
                  <CheckCircle data-zylo-id="zylo-b7ddfd8f4ba4" data-zylo-kind="icon" data-zylo-cap="86" className="h-6 w-6 text-green-600" />
                </div>
                <div data-zylo-id="zylo-2f8a291f59fa" data-zylo-kind="container" data-zylo-cap="247" className="flex-1">
                  <p data-zylo-id="zylo-ee61a952982d" data-zylo-kind="text" data-zylo-cap="282" className="text-sm font-medium text-foreground">
                    <span data-zylo-id="zylo-b2d8eaaa430c" data-zylo-kind="text" data-zylo-cap="282" className="font-semibold">Emma K.</span> from Toronto just booked{' '}
                    <span data-zylo-id="zylo-542474674e91" data-zylo-kind="text" data-zylo-cap="282" className="font-semibold">Barcelona Culture Tour</span>
                  </p>
                  <p data-zylo-id="zylo-c9a34c84fc6d" data-zylo-kind="text" data-zylo-cap="282" className="text-xs text-muted-foreground">35 minutes ago</p>
                </div>
              </div>

              {/* Booking 4 */}
              <div data-zylo-id="zylo-a0ae03a5efb7" data-zylo-kind="container" data-zylo-cap="247" className="flex items-center gap-4 rounded-lg bg-card p-4 shadow-sm">
                <div data-zylo-id="zylo-c3b7414679c9" data-zylo-kind="container" data-zylo-cap="247" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-100">
                  <CheckCircle data-zylo-id="zylo-ef8210a9aa0f" data-zylo-kind="icon" data-zylo-cap="86" className="h-6 w-6 text-green-600" />
                </div>
                <div data-zylo-id="zylo-4f2f4a2ab14f" data-zylo-kind="container" data-zylo-cap="247" className="flex-1">
                  <p data-zylo-id="zylo-0dc4de8b88ec" data-zylo-kind="text" data-zylo-cap="282" className="text-sm font-medium text-foreground">
                    <span data-zylo-id="zylo-25de68fff8e8" data-zylo-kind="text" data-zylo-cap="282" className="font-semibold">David L.</span> from Sydney just booked{' '}
                    <span data-zylo-id="zylo-5b0dcadf204b" data-zylo-kind="text" data-zylo-cap="282" className="font-semibold">Alpine Adventure Package</span>
                  </p>
                  <p data-zylo-id="zylo-e2b1a96c02b6" data-zylo-kind="text" data-zylo-cap="282" className="text-xs text-muted-foreground">1 hour ago</p>
                </div>
              </div>
            </div>

            <div data-zylo-id="zylo-a1d76cac2f31" data-zylo-kind="container" data-zylo-cap="247" className="mt-6 text-center">
              <p data-zylo-id="zylo-55e81f9749d0" data-zylo-kind="text" data-zylo-cap="282" className="text-sm font-medium text-primary">
                Join 15,000+ happy travelers who booked with us this year
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Travel Resources */}
      <section data-zylo-id="zylo-3a5c20278e94" data-zylo-kind="container" data-zylo-cap="247" className="bg-muted/30 py-20">
        <div data-zylo-id="zylo-c6d5d57787e8" data-zylo-kind="container" data-zylo-cap="247" className="container mx-auto px-4">
          <div data-zylo-id="zylo-04175211a33e" data-zylo-kind="container" data-zylo-cap="247" className="mb-12 text-center">
            <h2 data-zylo-id="zylo-ff2623b57d5b" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-4xl font-bold text-foreground">Free Travel Resources</h2>
            <p data-zylo-id="zylo-72fcc00186a6" data-zylo-kind="text" data-zylo-cap="282" className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Download our comprehensive guides to help you plan the perfect European trip
            </p>
          </div>

          <div data-zylo-id="zylo-02b8b5f0f4b3" data-zylo-kind="container" data-zylo-cap="247" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Resource 1 */}
            <div data-zylo-id="zylo-8bb0389487f5" data-zylo-kind="container" data-zylo-cap="247" className="rounded-lg border border-border bg-card p-6 shadow-sm transition-all hover:shadow-lg">
              <div data-zylo-id="zylo-427e0358670c" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <FileText data-zylo-id="zylo-28e17381a1ef" data-zylo-kind="icon" data-zylo-cap="86" className="h-6 w-6 text-primary" />
              </div>
              <h3 data-zylo-id="zylo-c04d0e9070b3" data-zylo-kind="text" data-zylo-cap="282" className="mb-2 text-xl font-semibold text-foreground">Ultimate Packing List</h3>
              <p data-zylo-id="zylo-7dd7e97108cd" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-sm text-muted-foreground">
                Complete checklist for European travel including seasonal variations and climate-specific items.
              </p>
              <Button data-zylo-id="zylo-e2d0efd582c1" data-zylo-kind="container" data-zylo-cap="247" variant="outline" size="sm" className="w-full">
                <Download data-zylo-id="zylo-1d0f886d3383" data-zylo-kind="icon" data-zylo-cap="86" className="mr-2 h-4 w-4" />
                Download PDF
              </Button>
            </div>

            {/* Resource 2 */}
            <div data-zylo-id="zylo-e8dacb7565c4" data-zylo-kind="container" data-zylo-cap="247" className="rounded-lg border border-border bg-card p-6 shadow-sm transition-all hover:shadow-lg">
              <div data-zylo-id="zylo-6df6fbd2145e" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-secondary/10">
                <FileText data-zylo-id="zylo-bf0f6d808eaa" data-zylo-kind="icon" data-zylo-cap="86" className="h-6 w-6 text-secondary" />
              </div>
              <h3 data-zylo-id="zylo-90ec9cdd7ad1" data-zylo-kind="text" data-zylo-cap="282" className="mb-2 text-xl font-semibold text-foreground">Pre-Trip Checklist</h3>
              <p data-zylo-id="zylo-a9f425e463c2" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-sm text-muted-foreground">
                Essential tasks to complete before your trip: visas, insurance, banking, and more.
              </p>
              <Button data-zylo-id="zylo-4273ec7fc949" data-zylo-kind="container" data-zylo-cap="247" variant="outline" size="sm" className="w-full">
                <Download data-zylo-id="zylo-992d6bbf34f7" data-zylo-kind="icon" data-zylo-cap="86" className="mr-2 h-4 w-4" />
                Download PDF
              </Button>
            </div>

            {/* Resource 3 */}
            <div data-zylo-id="zylo-bdba052254a1" data-zylo-kind="container" data-zylo-cap="247" className="rounded-lg border border-border bg-card p-6 shadow-sm transition-all hover:shadow-lg">
              <div data-zylo-id="zylo-f34350065f2d" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
                <FileText data-zylo-id="zylo-b6393edcd4f7" data-zylo-kind="icon" data-zylo-cap="86" className="h-6 w-6 text-accent" />
              </div>
              <h3 data-zylo-id="zylo-51a72ebc188f" data-zylo-kind="text" data-zylo-cap="282" className="mb-2 text-xl font-semibold text-foreground">Phrase Book Guide</h3>
              <p data-zylo-id="zylo-72f43d505492" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-sm text-muted-foreground">
                Essential phrases in French, Italian, Spanish, and German for basic communication.
              </p>
              <Button data-zylo-id="zylo-fc7f42d4b173" data-zylo-kind="container" data-zylo-cap="247" variant="outline" size="sm" className="w-full">
                <Download data-zylo-id="zylo-2fb040281b2a" data-zylo-kind="icon" data-zylo-cap="86" className="mr-2 h-4 w-4" />
                Download PDF
              </Button>
            </div>

            {/* Resource 4 */}
            <div data-zylo-id="zylo-7d1301fb0534" data-zylo-kind="container" data-zylo-cap="247" className="rounded-lg border border-border bg-card p-6 shadow-sm transition-all hover:shadow-lg">
              <div data-zylo-id="zylo-5d1dbfeba5fc" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                <FileText data-zylo-id="zylo-ff85d11b296f" data-zylo-kind="icon" data-zylo-cap="86" className="h-6 w-6 text-green-600" />
              </div>
              <h3 data-zylo-id="zylo-1c3d4fbd8b5f" data-zylo-kind="text" data-zylo-cap="282" className="mb-2 text-xl font-semibold text-foreground">Budget Planning Guide</h3>
              <p data-zylo-id="zylo-724451cb8398" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-sm text-muted-foreground">
                How to budget for your European trip with tips on saving money without sacrificing experiences.
              </p>
              <Button data-zylo-id="zylo-113a3f1ae5d8" data-zylo-kind="container" data-zylo-cap="247" variant="outline" size="sm" className="w-full">
                <Download data-zylo-id="zylo-8623555ab7ef" data-zylo-kind="icon" data-zylo-cap="86" className="mr-2 h-4 w-4" />
                Download PDF
              </Button>
            </div>

            {/* Resource 5 */}
            <div data-zylo-id="zylo-e613b76148bc" data-zylo-kind="container" data-zylo-cap="247" className="rounded-lg border border-border bg-card p-6 shadow-sm transition-all hover:shadow-lg">
              <div data-zylo-id="zylo-7342c6e0bc1a" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-purple-100">
                <FileText data-zylo-id="zylo-7e3fe1bd5b35" data-zylo-kind="icon" data-zylo-cap="86" className="h-6 w-6 text-purple-600" />
              </div>
              <h3 data-zylo-id="zylo-a37473bc16c5" data-zylo-kind="text" data-zylo-cap="282" className="mb-2 text-xl font-semibold text-foreground">Photography Tips</h3>
              <p data-zylo-id="zylo-026096822376" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-sm text-muted-foreground">
                Capture stunning travel photos with our expert tips for shooting European landmarks and landscapes.
              </p>
              <Button data-zylo-id="zylo-5ad80c781345" data-zylo-kind="container" data-zylo-cap="247" variant="outline" size="sm" className="w-full">
                <Download data-zylo-id="zylo-0718161343c8" data-zylo-kind="icon" data-zylo-cap="86" className="mr-2 h-4 w-4" />
                Download PDF
              </Button>
            </div>

            {/* Resource 6 */}
            <div data-zylo-id="zylo-870ffea8e08e" data-zylo-kind="container" data-zylo-cap="247" className="rounded-lg border border-border bg-card p-6 shadow-sm transition-all hover:shadow-lg">
              <div data-zylo-id="zylo-12c509931772" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                <FileText data-zylo-id="zylo-a84378b533e9" data-zylo-kind="icon" data-zylo-cap="86" className="h-6 w-6 text-blue-600" />
              </div>
              <h3 data-zylo-id="zylo-8b1b71b6827a" data-zylo-kind="text" data-zylo-cap="282" className="mb-2 text-xl font-semibold text-foreground">Safety & Security Guide</h3>
              <p data-zylo-id="zylo-e4fc31bad5b7" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-sm text-muted-foreground">
                Stay safe while traveling with tips on avoiding scams, securing valuables, and emergency contacts.
              </p>
              <Button data-zylo-id="zylo-b2a191287d11" data-zylo-kind="container" data-zylo-cap="247" variant="outline" size="sm" className="w-full">
                <Download data-zylo-id="zylo-eafbd61a720e" data-zylo-kind="icon" data-zylo-cap="86" className="mr-2 h-4 w-4" />
                Download PDF
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Feed / Social Proof */}
      <section data-zylo-id="zylo-138fc8ae6423" data-zylo-kind="container" data-zylo-cap="247" className="py-20">
        <div data-zylo-id="zylo-35edf9cc3d8a" data-zylo-kind="container" data-zylo-cap="247" className="container mx-auto px-4">
          <div data-zylo-id="zylo-35c5bb3b7567" data-zylo-kind="container" data-zylo-cap="247" className="mb-12 text-center">
            <div data-zylo-id="zylo-2d19a62ea363" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex justify-center">
              <Instagram data-zylo-id="zylo-6c0ec29de6a2" data-zylo-kind="icon" data-zylo-cap="86" className="h-10 w-10 text-primary" />
            </div>
            <h2 data-zylo-id="zylo-c2527982cac9" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-4xl font-bold text-foreground">Share Your Journey</h2>
            <p data-zylo-id="zylo-e6423d490550" data-zylo-kind="text" data-zylo-cap="282" className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Follow us <a data-zylo-id="zylo-84c7e7b18dd1" data-zylo-kind="link" data-zylo-cap="26" href="#" className="font-semibold text-primary hover:underline">@wanderlusteuropa</a> and tag your photos with{' '}
              <span data-zylo-id="zylo-382a1218adc5" data-zylo-kind="text" data-zylo-cap="282" className="font-semibold text-primary">#WanderlustEuropa</span> to be featured
            </p>
          </div>

          <div data-zylo-id="zylo-9e946ecd12f0" data-zylo-kind="container" data-zylo-cap="247" className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {/* Instagram Grid Items - Using gradient placeholders */}
            {[
              { from: 'from-primary', to: 'to-secondary', icon: Camera },
              { from: 'from-secondary', to: 'to-accent', icon: Heart },
              { from: 'from-accent', to: 'to-primary', icon: MapPin },
              { from: 'from-pink-500', to: 'to-purple-500', icon: Palmtree },
              { from: 'from-blue-500', to: 'to-cyan-500', icon: Mountain },
              { from: 'from-green-500', to: 'to-emerald-500', icon: Castle }
            ].map((item, index) => (
              <div data-zylo-id="zylo-0d9eeba5678e" data-zylo-kind="container" data-zylo-cap="247"
                key={index}
                className="group relative aspect-square cursor-pointer overflow-hidden rounded-lg"
              >
                <div data-zylo-id="zylo-e2a3898ad244" data-zylo-kind="container" data-zylo-cap="247" className={`absolute inset-0 bg-gradient-to-br ${item.from} ${item.to} opacity-80 transition-opacity group-hover:opacity-100`} />
                <div data-zylo-id="zylo-203d424c4fc6" data-zylo-kind="container" data-zylo-cap="247" className="absolute inset-0 flex items-center justify-center">
                  <item.icon data-zylo-id="zylo-d8b5ab63fc65" data-zylo-kind="container" data-zylo-cap="247" className="h-12 w-12 text-white/70" />
                </div>
                <div data-zylo-id="zylo-40795f7124df" data-zylo-kind="container" data-zylo-cap="247" className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all group-hover:bg-black/20 group-hover:opacity-100">
                  <div data-zylo-id="zylo-db0f9f54e54a" data-zylo-kind="container" data-zylo-cap="247" className="flex items-center gap-4 text-white">
                    <div data-zylo-id="zylo-7febf1d1311d" data-zylo-kind="container" data-zylo-cap="247" className="flex items-center gap-1">
                      <Heart data-zylo-id="zylo-0fc091310af8" data-zylo-kind="icon" data-zylo-cap="86" className="h-5 w-5" />
                      <span data-zylo-id="zylo-41efc0479c2d" data-zylo-kind="text" data-zylo-cap="282" className="text-sm font-semibold">{Math.floor(Math.random() * 500) + 100}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div data-zylo-id="zylo-10e1e417734e" data-zylo-kind="container" data-zylo-cap="247" className="mt-10 text-center">
            <Button data-zylo-id="zylo-a41365719057" data-zylo-kind="container" data-zylo-cap="247" asChild size="lg" variant="outline">
              <a data-zylo-id="zylo-9f77caaa82a6" data-zylo-kind="link" data-zylo-cap="26" href="#" target="_blank" rel="noopener noreferrer">
                <Instagram data-zylo-id="zylo-06dd4e4483c7" data-zylo-kind="icon" data-zylo-cap="86" className="mr-2 h-5 w-5" />
                Follow @wanderlusteuropa
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section data-zylo-id="zylo-05799d021ab8" data-zylo-kind="container" data-zylo-cap="247" className="py-20 bg-muted/30">
        <div data-zylo-id="zylo-2243247a842f" data-zylo-kind="container" data-zylo-cap="247" className="container mx-auto px-4">
          <div data-zylo-id="zylo-624f0e21d694" data-zylo-kind="container" data-zylo-cap="247" className="mb-12 text-center">
            <h2 data-zylo-id="zylo-3ee948e06950" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-4xl font-bold text-foreground">Frequently Asked Questions</h2>
            <p data-zylo-id="zylo-bad27271db9d" data-zylo-kind="text" data-zylo-cap="282" className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Everything you need to know about booking your European adventure
            </p>
          </div>

          <div data-zylo-id="zylo-f4b6185a7ed0" data-zylo-kind="container" data-zylo-cap="247" className="mx-auto max-w-3xl space-y-4">
            {/* FAQ 1 */}
            <details data-zylo-id="zylo-4e489c555136" data-zylo-kind="container" data-zylo-cap="247" className="group rounded-lg border border-border bg-card p-6 shadow-sm">
              <summary data-zylo-id="zylo-7bbf4532b812" data-zylo-kind="container" data-zylo-cap="247" className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-foreground">
                <div data-zylo-id="zylo-cf064baf77e7" data-zylo-kind="container" data-zylo-cap="247" className="flex items-start gap-3">
                  <HelpCircle data-zylo-id="zylo-4167c57786e8" data-zylo-kind="icon" data-zylo-cap="86" className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                  <span data-zylo-id="zylo-aab6744a9a91" data-zylo-kind="text" data-zylo-cap="282">What's included in your travel packages?</span>
                </div>
                <ChevronDown data-zylo-id="zylo-b7457903eda0" data-zylo-kind="icon" data-zylo-cap="86" className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
              </summary>
              <div data-zylo-id="zylo-ba45833d5bb5" data-zylo-kind="container" data-zylo-cap="247" className="mt-4 pl-8 text-sm text-muted-foreground">
                Our packages typically include flights, accommodation, airport transfers, and selected activities or tours. Some packages also include meals and travel insurance. Each package page has a detailed "What's Included" section so you know exactly what to expect.
              </div>
            </details>

            {/* FAQ 2 */}
            <details data-zylo-id="zylo-6f7236dc1373" data-zylo-kind="container" data-zylo-cap="247" className="group rounded-lg border border-border bg-card p-6 shadow-sm">
              <summary data-zylo-id="zylo-457446fada17" data-zylo-kind="container" data-zylo-cap="247" className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-foreground">
                <div data-zylo-id="zylo-9218f552b2e6" data-zylo-kind="container" data-zylo-cap="247" className="flex items-start gap-3">
                  <HelpCircle data-zylo-id="zylo-4ae3308ec44b" data-zylo-kind="icon" data-zylo-cap="86" className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                  <span data-zylo-id="zylo-ec4b650c2a7c" data-zylo-kind="text" data-zylo-cap="282">Can I customize my travel package?</span>
                </div>
                <ChevronDown data-zylo-id="zylo-3190f0438dd5" data-zylo-kind="icon" data-zylo-cap="86" className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
              </summary>
              <div data-zylo-id="zylo-bf897b4cc749" data-zylo-kind="container" data-zylo-cap="247" className="mt-4 pl-8 text-sm text-muted-foreground">
                Absolutely! While our packages are curated for the best experience, we understand that every traveler is unique. Contact our travel experts to discuss customization options including extending your stay, upgrading accommodations, adding extra activities, or combining multiple destinations.
              </div>
            </details>

            {/* FAQ 3 */}
            <details data-zylo-id="zylo-c8fad18ef289" data-zylo-kind="container" data-zylo-cap="247" className="group rounded-lg border border-border bg-card p-6 shadow-sm">
              <summary data-zylo-id="zylo-ea0d7347d19b" data-zylo-kind="container" data-zylo-cap="247" className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-foreground">
                <div data-zylo-id="zylo-345e0a854a06" data-zylo-kind="container" data-zylo-cap="247" className="flex items-start gap-3">
                  <HelpCircle data-zylo-id="zylo-963da8e8ea93" data-zylo-kind="icon" data-zylo-cap="86" className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                  <span data-zylo-id="zylo-a4356f1a7d08" data-zylo-kind="text" data-zylo-cap="282">What is your cancellation policy?</span>
                </div>
                <ChevronDown data-zylo-id="zylo-4c9bc1464234" data-zylo-kind="icon" data-zylo-cap="86" className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
              </summary>
              <div data-zylo-id="zylo-9cba1d0ac94f" data-zylo-kind="container" data-zylo-cap="247" className="mt-4 pl-8 text-sm text-muted-foreground">
                Cancellation policies vary by package. Generally, cancellations made 30+ days before departure receive a full refund minus a small processing fee. Cancellations within 30 days may incur higher fees. We strongly recommend purchasing travel insurance for maximum flexibility.
              </div>
            </details>

            {/* FAQ 4 */}
            <details data-zylo-id="zylo-2cd6c90d46cb" data-zylo-kind="container" data-zylo-cap="247" className="group rounded-lg border border-border bg-card p-6 shadow-sm">
              <summary data-zylo-id="zylo-4eeb33ed71fe" data-zylo-kind="container" data-zylo-cap="247" className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-foreground">
                <div data-zylo-id="zylo-6d2f89302b87" data-zylo-kind="container" data-zylo-cap="247" className="flex items-start gap-3">
                  <HelpCircle data-zylo-id="zylo-7b6d219c76ab" data-zylo-kind="icon" data-zylo-cap="86" className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                  <span data-zylo-id="zylo-72a1de217b49" data-zylo-kind="text" data-zylo-cap="282">Do you offer payment plans?</span>
                </div>
                <ChevronDown data-zylo-id="zylo-260d617de672" data-zylo-kind="icon" data-zylo-cap="86" className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
              </summary>
              <div data-zylo-id="zylo-758bbfdeb9b0" data-zylo-kind="container" data-zylo-cap="247" className="mt-4 pl-8 text-sm text-muted-foreground">
                Yes! We offer flexible payment plans for bookings made at least 90 days in advance. Pay a deposit to secure your spot and spread the remaining balance over monthly installments. Contact our team to discuss payment plan options for your trip.
              </div>
            </details>

            {/* FAQ 5 */}
            <details data-zylo-id="zylo-df7f4a212e7e" data-zylo-kind="container" data-zylo-cap="247" className="group rounded-lg border border-border bg-card p-6 shadow-sm">
              <summary data-zylo-id="zylo-fb1bebe51717" data-zylo-kind="container" data-zylo-cap="247" className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-foreground">
                <div data-zylo-id="zylo-668cf96b496a" data-zylo-kind="container" data-zylo-cap="247" className="flex items-start gap-3">
                  <HelpCircle data-zylo-id="zylo-06f0e3e44a90" data-zylo-kind="icon" data-zylo-cap="86" className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                  <span data-zylo-id="zylo-5d9dafb630d0" data-zylo-kind="text" data-zylo-cap="282">Are group discounts available?</span>
                </div>
                <ChevronDown data-zylo-id="zylo-6c1e2163dfc8" data-zylo-kind="icon" data-zylo-cap="86" className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
              </summary>
              <div data-zylo-id="zylo-33d1b1203230" data-zylo-kind="container" data-zylo-cap="247" className="mt-4 pl-8 text-sm text-muted-foreground">
                Yes! We offer special rates for groups of 8 or more travelers. Whether it's a family reunion, friends' trip, or corporate retreat, our group travel specialists can create a custom package with discounted rates and special perks.
              </div>
            </details>

            {/* FAQ 6 */}
            <details data-zylo-id="zylo-a66e2a3d61f6" data-zylo-kind="container" data-zylo-cap="247" className="group rounded-lg border border-border bg-card p-6 shadow-sm">
              <summary data-zylo-id="zylo-bdb57c78cc81" data-zylo-kind="container" data-zylo-cap="247" className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-foreground">
                <div data-zylo-id="zylo-234d8c6b8bb4" data-zylo-kind="container" data-zylo-cap="247" className="flex items-start gap-3">
                  <HelpCircle data-zylo-id="zylo-535d29c874f1" data-zylo-kind="icon" data-zylo-cap="86" className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                  <span data-zylo-id="zylo-b1bbc2123720" data-zylo-kind="text" data-zylo-cap="282">What happens if there's an emergency during my trip?</span>
                </div>
                <ChevronDown data-zylo-id="zylo-c8f300d39ab7" data-zylo-kind="icon" data-zylo-cap="86" className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
              </summary>
              <div data-zylo-id="zylo-f44b27461f0b" data-zylo-kind="container" data-zylo-cap="247" className="mt-4 pl-8 text-sm text-muted-foreground">
                Our 24/7 emergency support team is always available to assist you. We have local partners across Europe ready to help with any situation. You'll receive emergency contact numbers and a dedicated travel concierge app with your travel documents.
              </div>
            </details>
          </div>

          <div data-zylo-id="zylo-4419f123b70e" data-zylo-kind="container" data-zylo-cap="247" className="mt-10 text-center">
            <p data-zylo-id="zylo-0c604e5a145e" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-muted-foreground">Still have questions?</p>
            <Button data-zylo-id="zylo-c778c3986e19" data-zylo-kind="container" data-zylo-cap="247" asChild size="lg" variant="outline">
              <Link data-zylo-id="zylo-40641e1723c0" data-zylo-kind="link" data-zylo-cap="26" href="/contact">
                Contact Our Support Team
                <ArrowRight data-zylo-id="zylo-623698a15865" data-zylo-kind="icon" data-zylo-cap="86" className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section data-zylo-id="zylo-60ed6b693575" data-zylo-kind="container" data-zylo-cap="247" className="py-20">
        <div data-zylo-id="zylo-2f9c7dbd6839" data-zylo-kind="container" data-zylo-cap="247" className="container mx-auto px-4 text-center">
          <h2 data-zylo-id="zylo-3e9909cd2fd9" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-4xl font-bold text-foreground">Ready to Start Your European Adventure?</h2>
          <p data-zylo-id="zylo-4cfb32910470" data-zylo-kind="text" data-zylo-cap="282" className="mb-8 text-lg text-muted-foreground">
            Browse our exclusive deals or get in touch with our travel experts to plan your perfect escape.
          </p>
          <div data-zylo-id="zylo-4ef2ef3c85f0" data-zylo-kind="container" data-zylo-cap="247" className="flex flex-col justify-center gap-4 sm:flex-row">
            <Button data-zylo-id="zylo-f7df2a3d8be8" data-zylo-kind="container" data-zylo-cap="247" asChild size="lg" className="bg-primary hover:bg-primary/90">
              <Link data-zylo-id="zylo-ecdc1c656ac4" data-zylo-kind="link" data-zylo-cap="26" href="/deals">Browse All Deals</Link>
            </Button>
            <Button data-zylo-id="zylo-0f963d2f3aba" data-zylo-kind="container" data-zylo-cap="247" asChild size="lg" variant="outline">
              <Link data-zylo-id="zylo-f59719e4896c" data-zylo-kind="link" data-zylo-cap="26" href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
