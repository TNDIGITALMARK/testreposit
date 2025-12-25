/**
 * Navigation Component
 *
 * Main navigation bar with logo and menu items
 */

'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navItems = [
  { label: 'Destinations', href: '/destinations' },
  { label: 'Deals', href: '/deals' },
  { label: 'Travel Guides', href: '/guides' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav data-zylo-id="zylo-3d94da809459" data-zylo-kind="container" data-zylo-cap="247" className="fixed top-0 z-50 w-full bg-white/95 backdrop-blur-sm shadow-sm">
      <div data-zylo-id="zylo-db7b6327e76d" data-zylo-kind="container" data-zylo-cap="247" className="container mx-auto px-4">
        <div data-zylo-id="zylo-a435f97b0004" data-zylo-kind="container" data-zylo-cap="247" className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link data-zylo-id="zylo-a85eadd44192" data-zylo-kind="link" data-zylo-cap="26" href="/" className="flex items-center gap-3">
            <Image data-zylo-id="zylo-270253a33e34" data-zylo-kind="image" data-zylo-cap="230"
              src="/images/mockups/projectlogo.png"
              alt="Wanderlust Europa"
              width={48}
              height={48}
              className="h-12 w-12"
            />
            <span data-zylo-id="zylo-15e4439dfb90" data-zylo-kind="text" data-zylo-cap="282" className="text-xl font-semibold text-primary">Wanderlust Europa</span>
          </Link>

          {/* Desktop Navigation */}
          <div data-zylo-id="zylo-7933a647967e" data-zylo-kind="container" data-zylo-cap="247" className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <Link data-zylo-id="zylo-8ce9f6a4827b" data-zylo-kind="link" data-zylo-cap="26"
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-foreground transition-colors hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <Button data-zylo-id="zylo-1d637eee2686" data-zylo-kind="container" data-zylo-cap="247"
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X data-zylo-id="zylo-d916c3064434" data-zylo-kind="icon" data-zylo-cap="86" className="h-6 w-6" /> : <Menu data-zylo-id="zylo-7c347d333c7c" data-zylo-kind="icon" data-zylo-cap="86" className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div data-zylo-id="zylo-c788b4ac69f9" data-zylo-kind="container" data-zylo-cap="247" className="border-t border-border py-4 md:hidden">
            <div data-zylo-id="zylo-1caaa6c2f735" data-zylo-kind="container" data-zylo-cap="247" className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link data-zylo-id="zylo-f89afb494012" data-zylo-kind="link" data-zylo-cap="26"
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-foreground transition-colors hover:text-primary"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
