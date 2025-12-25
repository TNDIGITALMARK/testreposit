/**
 * Footer Component
 *
 * Site footer with agency information and links
 */

import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer data-zylo-id="zylo-fe3e503faf7d" data-zylo-kind="container" data-zylo-cap="247" className="border-t border-border bg-muted/30">
      <div data-zylo-id="zylo-72fec424f62d" data-zylo-kind="container" data-zylo-cap="247" className="container mx-auto px-4 py-12">
        <div data-zylo-id="zylo-1b8f926d8558" data-zylo-kind="container" data-zylo-cap="247" className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div data-zylo-id="zylo-dd1c0a03caee" data-zylo-kind="container" data-zylo-cap="247">
            <div data-zylo-id="zylo-0247a3e96ae5" data-zylo-kind="container" data-zylo-cap="247" className="mb-4 flex items-center gap-3">
              <Image data-zylo-id="zylo-216d95105727" data-zylo-kind="image" data-zylo-cap="230"
                src="/images/mockups/projectlogo.png"
                alt="Wanderlust Europa"
                width={40}
                height={40}
                className="h-10 w-10"
              />
              <span data-zylo-id="zylo-31e190c4b28f" data-zylo-kind="text" data-zylo-cap="282" className="text-lg font-semibold text-primary">Wanderlust Europa</span>
            </div>
            <p data-zylo-id="zylo-5f50c58bbf0e" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-sm text-muted-foreground">
              Your trusted partner for curated European travel experiences. Discover the magic of Europe with our
              exclusive luxury escapes.
            </p>
            {/* Social Media */}
            <div data-zylo-id="zylo-122f18365499" data-zylo-kind="container" data-zylo-cap="247" className="flex gap-3">
              <Link data-zylo-id="zylo-7a059f09be00" data-zylo-kind="link" data-zylo-cap="26"
                href="https://facebook.com"
                target="_blank"
                className="text-muted-foreground transition-colors hover:text-primary"
                aria-label="Facebook"
              >
                <Facebook data-zylo-id="zylo-6c13fd94ed84" data-zylo-kind="icon" data-zylo-cap="86" className="h-5 w-5" />
              </Link>
              <Link data-zylo-id="zylo-d9d954c4bf37" data-zylo-kind="link" data-zylo-cap="26"
                href="https://instagram.com"
                target="_blank"
                className="text-muted-foreground transition-colors hover:text-primary"
                aria-label="Instagram"
              >
                <Instagram data-zylo-id="zylo-029577deb4cf" data-zylo-kind="icon" data-zylo-cap="86" className="h-5 w-5" />
              </Link>
              <Link data-zylo-id="zylo-38c8dca113fe" data-zylo-kind="link" data-zylo-cap="26"
                href="https://twitter.com"
                target="_blank"
                className="text-muted-foreground transition-colors hover:text-primary"
                aria-label="Twitter"
              >
                <Twitter data-zylo-id="zylo-affebd7d93fa" data-zylo-kind="icon" data-zylo-cap="86" className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div data-zylo-id="zylo-5cab2c4ebc0f" data-zylo-kind="container" data-zylo-cap="247">
            <h3 data-zylo-id="zylo-51437d05a127" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">Quick Links</h3>
            <ul data-zylo-id="zylo-a284affc762f" data-zylo-kind="list" data-zylo-cap="59" className="space-y-2 text-sm">
              <li data-zylo-id="zylo-0fd408f2d952" data-zylo-kind="list" data-zylo-cap="59">
                <Link data-zylo-id="zylo-515e826dc6b4" data-zylo-kind="link" data-zylo-cap="26" href="/destinations" className="text-muted-foreground transition-colors hover:text-primary">
                  Destinations
                </Link>
              </li>
              <li data-zylo-id="zylo-e00604160e08" data-zylo-kind="list" data-zylo-cap="59">
                <Link data-zylo-id="zylo-d74d916e0b08" data-zylo-kind="link" data-zylo-cap="26" href="/deals" className="text-muted-foreground transition-colors hover:text-primary">
                  All Deals
                </Link>
              </li>
              <li data-zylo-id="zylo-dd3338fdcffd" data-zylo-kind="list" data-zylo-cap="59">
                <Link data-zylo-id="zylo-f8353c970988" data-zylo-kind="link" data-zylo-cap="26" href="/guides" className="text-muted-foreground transition-colors hover:text-primary">
                  Travel Guides
                </Link>
              </li>
              <li data-zylo-id="zylo-b1be689d0d80" data-zylo-kind="list" data-zylo-cap="59">
                <Link data-zylo-id="zylo-1d7ae85b3e3d" data-zylo-kind="link" data-zylo-cap="26" href="/about" className="text-muted-foreground transition-colors hover:text-primary">
                  About Us
                </Link>
              </li>
              <li data-zylo-id="zylo-8be94ec71544" data-zylo-kind="list" data-zylo-cap="59">
                <Link data-zylo-id="zylo-74a0035f8aa4" data-zylo-kind="link" data-zylo-cap="26" href="/contact" className="text-muted-foreground transition-colors hover:text-primary">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div data-zylo-id="zylo-2e2ac78a0a6e" data-zylo-kind="container" data-zylo-cap="247">
            <h3 data-zylo-id="zylo-0edb2d0766e2" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">Legal</h3>
            <ul data-zylo-id="zylo-70f81b1157da" data-zylo-kind="list" data-zylo-cap="59" className="space-y-2 text-sm">
              <li data-zylo-id="zylo-234858ee878c" data-zylo-kind="list" data-zylo-cap="59">
                <Link data-zylo-id="zylo-fc1ab59c2248" data-zylo-kind="link" data-zylo-cap="26" href="/terms" className="text-muted-foreground transition-colors hover:text-primary">
                  Terms & Conditions
                </Link>
              </li>
              <li data-zylo-id="zylo-a3888a19757f" data-zylo-kind="list" data-zylo-cap="59">
                <Link data-zylo-id="zylo-1170daaef040" data-zylo-kind="link" data-zylo-cap="26" href="/privacy" className="text-muted-foreground transition-colors hover:text-primary">
                  Privacy Policy
                </Link>
              </li>
              <li data-zylo-id="zylo-3eaf64451c7b" data-zylo-kind="list" data-zylo-cap="59">
                <Link data-zylo-id="zylo-95930b33a659" data-zylo-kind="link" data-zylo-cap="26" href="/faq" className="text-muted-foreground transition-colors hover:text-primary">
                  FAQ
                </Link>
              </li>
              <li data-zylo-id="zylo-fb9961a76033" data-zylo-kind="list" data-zylo-cap="59">
                <Link data-zylo-id="zylo-71fdcc5fece6" data-zylo-kind="link" data-zylo-cap="26" href="/booking-policy" className="text-muted-foreground transition-colors hover:text-primary">
                  Booking Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div data-zylo-id="zylo-7e97093a3597" data-zylo-kind="container" data-zylo-cap="247">
            <h3 data-zylo-id="zylo-299ca0294902" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">Contact Us</h3>
            <ul data-zylo-id="zylo-c3c1ed25e664" data-zylo-kind="list" data-zylo-cap="59" className="space-y-3 text-sm text-muted-foreground">
              <li data-zylo-id="zylo-195a192bc90c" data-zylo-kind="list" data-zylo-cap="59" className="flex items-start gap-2">
                <MapPin data-zylo-id="zylo-4201bdb9f064" data-zylo-kind="icon" data-zylo-cap="86" className="mt-0.5 h-4 w-4 flex-shrink-0" />
                <span data-zylo-id="zylo-52c11beebd92" data-zylo-kind="text" data-zylo-cap="282">123 Europa Street, Paris, France</span>
              </li>
              <li data-zylo-id="zylo-82278a97b201" data-zylo-kind="list" data-zylo-cap="59" className="flex items-center gap-2">
                <Phone data-zylo-id="zylo-0334f1bee9c8" data-zylo-kind="icon" data-zylo-cap="86" className="h-4 w-4 flex-shrink-0" />
                <span data-zylo-id="zylo-f2a9471aa3e1" data-zylo-kind="text" data-zylo-cap="282">+33 1 23 45 67 89</span>
              </li>
              <li data-zylo-id="zylo-1be409a6b8c6" data-zylo-kind="list" data-zylo-cap="59" className="flex items-center gap-2">
                <Mail data-zylo-id="zylo-a13563ac47a8" data-zylo-kind="icon" data-zylo-cap="86" className="h-4 w-4 flex-shrink-0" />
                <span data-zylo-id="zylo-48dcf85ec68e" data-zylo-kind="text" data-zylo-cap="282">info@wanderlusteuropa.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div data-zylo-id="zylo-f7b0f0aaced9" data-zylo-kind="container" data-zylo-cap="247" className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p data-zylo-id="zylo-0801a162ae2e" data-zylo-kind="text" data-zylo-cap="282">&copy; {new Date().getFullYear()} Wanderlust Europa. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
