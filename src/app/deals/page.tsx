/**
 * Deals Listing Page
 *
 * Browse all available travel deals with filtering
 */

'use client';

import { useState } from 'react';
import { DealCard } from '@/components/deal-card';
import { deals, categories } from '@/data/mock-data';
import { Button } from '@/components/ui/button';
import { Filter } from 'lucide-react';

export default function DealsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const filteredDeals = selectedCategory
    ? deals.filter((deal) => deal.categoryId === selectedCategory)
    : deals;

  return (
    <div data-zylo-id="zylo-9e65cec1928c" data-zylo-kind="container" data-zylo-cap="247" className="min-h-screen pt-24">
      {/* Page Header */}
      <section data-zylo-id="zylo-700b5bfe225a" data-zylo-kind="container" data-zylo-cap="247" className="border-b border-border bg-muted/30 py-12">
        <div data-zylo-id="zylo-978bd94459ce" data-zylo-kind="container" data-zylo-cap="247" className="container mx-auto px-4">
          <h1 data-zylo-id="zylo-4a9936423ac0" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-5xl font-bold text-foreground">All Deals</h1>
          <p data-zylo-id="zylo-7c59b56348ed" data-zylo-kind="text" data-zylo-cap="282" className="text-lg text-muted-foreground">
            Explore our complete collection of curated European travel packages
          </p>
        </div>
      </section>

      {/* Deals Content */}
      <section data-zylo-id="zylo-aac9b4d5af0a" data-zylo-kind="container" data-zylo-cap="247" className="container mx-auto px-4 py-12">
        <div data-zylo-id="zylo-298bca08b68f" data-zylo-kind="container" data-zylo-cap="247" className="flex flex-col gap-8 lg:flex-row">
          {/* Sidebar Filters - Desktop */}
          <aside data-zylo-id="zylo-025416a89917" data-zylo-kind="container" data-zylo-cap="247" className="hidden w-64 flex-shrink-0 lg:block">
            <div data-zylo-id="zylo-9df8804ee8b5" data-zylo-kind="container" data-zylo-cap="247" className="sticky top-28">
              <h3 data-zylo-id="zylo-3f49f2f99e01" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-lg font-semibold text-foreground">Filter by Category</h3>
              <div data-zylo-id="zylo-19d5e58433e1" data-zylo-kind="container" data-zylo-cap="247" className="space-y-2">
                <Button data-zylo-id="zylo-cbd29668892c" data-zylo-kind="container" data-zylo-cap="247"
                  variant={selectedCategory === null ? 'default' : 'ghost'}
                  className="w-full justify-start"
                  onClick={() => setSelectedCategory(null)}
                >
                  All Deals ({deals.length})
                </Button>
                {categories.map((category) => {
                  const count = deals.filter((d) => d.categoryId === category.id).length;
                  return (
                    <Button data-zylo-id="zylo-34f5ede709ea" data-zylo-kind="container" data-zylo-cap="247"
                      key={category.id}
                      variant={selectedCategory === category.id ? 'default' : 'ghost'}
                      className="w-full justify-start"
                      onClick={() => setSelectedCategory(category.id)}
                    >
                      {category.name} ({count})
                    </Button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Mobile Filter Toggle */}
          <div data-zylo-id="zylo-28fb2b9c4be7" data-zylo-kind="container" data-zylo-cap="247" className="lg:hidden">
            <Button data-zylo-id="zylo-7a2394ddb55b" data-zylo-kind="container" data-zylo-cap="247"
              variant="outline"
              className="w-full"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter data-zylo-id="zylo-984f68f0d1f1" data-zylo-kind="icon" data-zylo-cap="86" className="mr-2 h-4 w-4" />
              Filter by Category
            </Button>

            {showFilters && (
              <div data-zylo-id="zylo-75f2b391fcf8" data-zylo-kind="container" data-zylo-cap="247" className="mt-4 space-y-2 rounded-lg border border-border bg-card p-4">
                <Button data-zylo-id="zylo-9b8b4ec52b9f" data-zylo-kind="container" data-zylo-cap="247"
                  variant={selectedCategory === null ? 'default' : 'ghost'}
                  className="w-full justify-start"
                  onClick={() => {
                    setSelectedCategory(null);
                    setShowFilters(false);
                  }}
                >
                  All Deals ({deals.length})
                </Button>
                {categories.map((category) => {
                  const count = deals.filter((d) => d.categoryId === category.id).length;
                  return (
                    <Button data-zylo-id="zylo-13b4e03cf194" data-zylo-kind="container" data-zylo-cap="247"
                      key={category.id}
                      variant={selectedCategory === category.id ? 'default' : 'ghost'}
                      className="w-full justify-start"
                      onClick={() => {
                        setSelectedCategory(category.id);
                        setShowFilters(false);
                      }}
                    >
                      {category.name} ({count})
                    </Button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Deals Grid */}
          <div data-zylo-id="zylo-b3ce5fd818c6" data-zylo-kind="container" data-zylo-cap="247" className="flex-1">
            <div data-zylo-id="zylo-b76c5e65ef30" data-zylo-kind="container" data-zylo-cap="247" className="mb-6">
              <p data-zylo-id="zylo-a8b2ad6bffd3" data-zylo-kind="text" data-zylo-cap="282" className="text-muted-foreground">
                Showing <span data-zylo-id="zylo-baced4114da4" data-zylo-kind="text" data-zylo-cap="282" className="font-semibold text-foreground">{filteredDeals.length}</span> deals
                {selectedCategory && (
                  <>
                    {' '}
                    in{' '}
                    <span data-zylo-id="zylo-7d083462760d" data-zylo-kind="text" data-zylo-cap="282" className="font-semibold text-foreground">
                      {categories.find((c) => c.id === selectedCategory)?.name}
                    </span>
                  </>
                )}
              </p>
            </div>

            <div data-zylo-id="zylo-594f61d3880a" data-zylo-kind="container" data-zylo-cap="247" className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
              {filteredDeals.map((deal) => (
                <DealCard data-zylo-id="zylo-372076444fe8" data-zylo-kind="container" data-zylo-cap="247" key={deal.id} deal={deal} />
              ))}
            </div>

            {filteredDeals.length === 0 && (
              <div data-zylo-id="zylo-dd4ae0f0836f" data-zylo-kind="container" data-zylo-cap="247" className="py-12 text-center">
                <p data-zylo-id="zylo-ec4681ad6b51" data-zylo-kind="text" data-zylo-cap="282" className="text-lg text-muted-foreground">No deals found in this category.</p>
                <Button data-zylo-id="zylo-400dec338967" data-zylo-kind="container" data-zylo-cap="247"
                  variant="outline"
                  className="mt-4"
                  onClick={() => setSelectedCategory(null)}
                >
                  View All Deals
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
