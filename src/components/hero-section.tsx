/**
 * Hero Section Component
 *
 * Main hero section with background image and search form
 */

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { MapPin, Calendar, Users, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const HERO_IMAGES = [
  '/images/generated/stunning-aerial-view-santorini.png',
  '/images/generated/breathtaking-view-amalfi-coast.png',
  '/images/generated/majestic-view-paris-france.png',
  '/images/generated/cinematic-wide-angle-view.png',
];

export function HeroSection() {
  const router = useRouter();
  const [destination, setDestination] = useState('');
  const [dates, setDates] = useState('');
  const [travelers, setTravelers] = useState('2');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Auto-rotate images every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % HERO_IMAGES.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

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
    <section data-zylo-id="zylo-a8fd4230f4a2" data-zylo-kind="container" data-zylo-cap="247" className="relative h-[85vh] min-h-[600px] w-full overflow-hidden">
      {/* Background Image Slideshow with Crossfade */}
      {HERO_IMAGES.map((image, index) => (
        <div
          key={image}
          data-zylo-id="zylo-8878df982219"
          data-zylo-kind="container"
          data-zylo-cap="247"
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-[2000ms] ease-in-out"
          style={{
            backgroundImage: `url(${image})`,
            opacity: currentImageIndex === index ? 1 : 0,
          }}
        >
          {/* Overlay */}
          <div data-zylo-id="zylo-e66d3b76205f" data-zylo-kind="container" data-zylo-cap="247" className="hero-overlay absolute inset-0" />
        </div>
      ))}

      {/* Content */}
      <div data-zylo-id="zylo-98dd904c34c8" data-zylo-kind="container" data-zylo-cap="247" className="container relative mx-auto flex h-full items-center px-4">
        <div data-zylo-id="zylo-970378573924" data-zylo-kind="container" data-zylo-cap="247" className="w-full max-w-4xl text-white">
          <h1 data-zylo-id="zylo-3d1aa049142a" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl !text-white">
            Curated European Journeys
          </h1>
          <p data-zylo-id="zylo-8e0a7ce4a1bd" data-zylo-kind="text" data-zylo-cap="282" className="mb-10 text-lg sm:text-xl lg:text-2xl text-white">
            Curated luxury escapes across Europe&apos;s most enchanting destinations
          </p>

          {/* Search Form */}
          <form data-zylo-id="zylo-f8037ed1f116" data-zylo-kind="container" data-zylo-cap="247"
            onSubmit={handleSearch}
            className="flex flex-col gap-4 rounded-xl bg-white p-4 shadow-2xl sm:flex-row sm:items-end"
          >
            {/* Destination Input */}
            <div data-zylo-id="zylo-9158c511fe00" data-zylo-kind="container" data-zylo-cap="247" className="flex-1">
              <label data-zylo-id="zylo-50ff2df65e13" data-zylo-kind="text" data-zylo-cap="282" htmlFor="destination" className="mb-2 block text-sm font-medium text-foreground">
                <MapPin data-zylo-id="zylo-475698792b65" data-zylo-kind="icon" data-zylo-cap="86" className="mb-1 inline h-4 w-4" /> Destination
              </label>
              <Input data-zylo-id="zylo-4c191f1afd2f" data-zylo-kind="container" data-zylo-cap="247"
                id="destination"
                type="text"
                placeholder="Where to?"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="h-12"
              />
            </div>

            {/* Travel Dates Input */}
            <div data-zylo-id="zylo-1dc78a3c7a13" data-zylo-kind="container" data-zylo-cap="247" className="flex-1">
              <label data-zylo-id="zylo-d30b26c0e46b" data-zylo-kind="text" data-zylo-cap="282" htmlFor="dates" className="mb-2 block text-sm font-medium text-foreground">
                <Calendar data-zylo-id="zylo-873e9ba61970" data-zylo-kind="icon" data-zylo-cap="86" className="mb-1 inline h-4 w-4" /> Travel Dates
              </label>
              <Input data-zylo-id="zylo-52969346d08d" data-zylo-kind="container" data-zylo-cap="247"
                id="dates"
                type="text"
                placeholder="When?"
                value={dates}
                onChange={(e) => setDates(e.target.value)}
                className="h-12"
              />
            </div>

            {/* Travelers Input */}
            <div data-zylo-id="zylo-0bc23d37e40c" data-zylo-kind="container" data-zylo-cap="247" className="flex-1">
              <label data-zylo-id="zylo-701caa9d9b99" data-zylo-kind="text" data-zylo-cap="282" htmlFor="travelers" className="mb-2 block text-sm font-medium text-foreground">
                <Users data-zylo-id="zylo-b4589ec6c056" data-zylo-kind="icon" data-zylo-cap="86" className="mb-1 inline h-4 w-4" /> Travelers
              </label>
              <Input data-zylo-id="zylo-fbc8d99830b2" data-zylo-kind="container" data-zylo-cap="247"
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
            <Button data-zylo-id="zylo-5eb29e7ad1a5" data-zylo-kind="container" data-zylo-cap="247" type="submit" size="lg" className="h-12 bg-secondary hover:bg-secondary/90 sm:w-auto">
              <Search data-zylo-id="zylo-b40860c9b8ee" data-zylo-kind="icon" data-zylo-cap="86" className="mr-2 h-5 w-5" />
              Search Deals
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
