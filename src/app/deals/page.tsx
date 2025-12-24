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
    <div className="min-h-screen pt-24">
      {/* Page Header */}
      <section className="border-b border-border bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <h1 className="mb-4 text-5xl font-bold text-foreground">All Deals</h1>
          <p className="text-lg text-muted-foreground">
            Explore our complete collection of curated European travel packages
          </p>
        </div>
      </section>

      {/* Deals Content */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Sidebar Filters - Desktop */}
          <aside className="hidden w-64 flex-shrink-0 lg:block">
            <div className="sticky top-28">
              <h3 className="mb-4 text-lg font-semibold text-foreground">Filter by Category</h3>
              <div className="space-y-2">
                <Button
                  variant={selectedCategory === null ? 'default' : 'ghost'}
                  className="w-full justify-start"
                  onClick={() => setSelectedCategory(null)}
                >
                  All Deals ({deals.length})
                </Button>
                {categories.map((category) => {
                  const count = deals.filter((d) => d.categoryId === category.id).length;
                  return (
                    <Button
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
          <div className="lg:hidden">
            <Button
              variant="outline"
              className="w-full"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter className="mr-2 h-4 w-4" />
              Filter by Category
            </Button>

            {showFilters && (
              <div className="mt-4 space-y-2 rounded-lg border border-border bg-card p-4">
                <Button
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
                    <Button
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
          <div className="flex-1">
            <div className="mb-6">
              <p className="text-muted-foreground">
                Showing <span className="font-semibold text-foreground">{filteredDeals.length}</span> deals
                {selectedCategory && (
                  <>
                    {' '}
                    in{' '}
                    <span className="font-semibold text-foreground">
                      {categories.find((c) => c.id === selectedCategory)?.name}
                    </span>
                  </>
                )}
              </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
              {filteredDeals.map((deal) => (
                <DealCard key={deal.id} deal={deal} />
              ))}
            </div>

            {filteredDeals.length === 0 && (
              <div className="py-12 text-center">
                <p className="text-lg text-muted-foreground">No deals found in this category.</p>
                <Button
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
