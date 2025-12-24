/**
 * Hero Section Component
 *
 * Main hero section with background image and search form
 */

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MapPin, Calendar, Users, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function HeroSection() {
  const router = useRouter();
  const [destination, setDestination] = useState('');
  const [dates, setDates] = useState('');
  const [travelers, setTravelers] = useState('2');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Navigate to deals page with search parameters
    const params = new URLSearchParams();
    if (destination) params.set('destination', destination);
    if (dates) params.set('dates', dates);
    if (travelers) params.set('travelers', travelers);
    router.push(`/deals?${params.toString()}`);
  };

  return (
    <section className="relative h-[85vh] min-h-[600px] w-full overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(/images/generated/hero-positano-sunset.png)' }}
      >
        {/* Overlay */}
        <div className="hero-overlay absolute inset-0" />
      </div>

      {/* Content */}
      <div className="container relative mx-auto flex h-full items-center px-4">
        <div className="w-full max-w-4xl text-white">
          <h1 className="mb-4 text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Discover Your Next European Adventure
          </h1>
          <p className="mb-10 text-lg sm:text-xl lg:text-2xl text-white/90">
            Curated luxury escapes across Europe&apos;s most enchanting destinations
          </p>

          {/* Search Form */}
          <form
            onSubmit={handleSearch}
            className="flex flex-col gap-4 rounded-xl bg-white p-4 shadow-2xl sm:flex-row sm:items-end"
          >
            {/* Destination Input */}
            <div className="flex-1">
              <label htmlFor="destination" className="mb-2 block text-sm font-medium text-foreground">
                <MapPin className="mb-1 inline h-4 w-4" /> Destination
              </label>
              <Input
                id="destination"
                type="text"
                placeholder="Where to?"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="h-12"
              />
            </div>

            {/* Travel Dates Input */}
            <div className="flex-1">
              <label htmlFor="dates" className="mb-2 block text-sm font-medium text-foreground">
                <Calendar className="mb-1 inline h-4 w-4" /> Travel Dates
              </label>
              <Input
                id="dates"
                type="text"
                placeholder="When?"
                value={dates}
                onChange={(e) => setDates(e.target.value)}
                className="h-12"
              />
            </div>

            {/* Travelers Input */}
            <div className="flex-1">
              <label htmlFor="travelers" className="mb-2 block text-sm font-medium text-foreground">
                <Users className="mb-1 inline h-4 w-4" /> Travelers
              </label>
              <Input
                id="travelers"
                type="number"
                min="1"
                max="10"
                placeholder="How many?"
                value={travelers}
                onChange={(e) => setTravelers(e.target.value)}
                className="h-12"
              />
            </div>

            {/* Search Button */}
            <Button type="submit" size="lg" className="h-12 bg-secondary hover:bg-secondary/90 sm:w-auto">
              <Search className="mr-2 h-5 w-5" />
              Search Deals
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
