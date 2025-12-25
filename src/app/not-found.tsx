/**
 * 404 Not Found Page
 *
 * Displayed when a page doesn't exist
 */

import Link from 'next/link';
import { Home, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const dynamic = 'force-dynamic';

export default function NotFound() {
  return (
    <div data-zylo-id="zylo-07c42e553708" data-zylo-kind="container" data-zylo-cap="247" className="flex min-h-screen flex-col items-center justify-center p-4">
      <div data-zylo-id="zylo-f965d9fe7595" data-zylo-kind="container" data-zylo-cap="247" className="text-center">
        {/* Large 404 */}
        <h1 data-zylo-id="zylo-77ddad7d6f13" data-zylo-kind="text" data-zylo-cap="282" className="text-9xl font-bold tracking-tighter text-primary">404</h1>

        {/* Title */}
        <h2 data-zylo-id="zylo-4a3216e61490" data-zylo-kind="text" data-zylo-cap="282" className="mt-4 text-3xl font-bold tracking-tight">Page not found</h2>

        {/* Description */}
        <p data-zylo-id="zylo-541af292531e" data-zylo-kind="text" data-zylo-cap="282" className="mt-4 text-lg text-muted-foreground">
          Sorry, we couldn't find the page you're looking for.
        </p>

        {/* Actions */}
        <div data-zylo-id="zylo-1b077d3f5132" data-zylo-kind="container" data-zylo-cap="247" className="mt-8 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <Button data-zylo-id="zylo-6cf1ecf7dd19" data-zylo-kind="container" data-zylo-cap="247" asChild size="lg">
            <Link data-zylo-id="zylo-97022ee08784" data-zylo-kind="link" data-zylo-cap="26" href="/">
              <Home data-zylo-id="zylo-a9b1eca3be75" data-zylo-kind="icon" data-zylo-cap="86" className="mr-2 h-4 w-4" />
              Go home
            </Link>
          </Button>

          <Button data-zylo-id="zylo-07cab117764a" data-zylo-kind="container" data-zylo-cap="247" asChild variant="outline" size="lg">
            <Link data-zylo-id="zylo-822023c229e6" data-zylo-kind="link" data-zylo-cap="26" href="javascript:history.back()">
              <ArrowLeft data-zylo-id="zylo-338e599ff334" data-zylo-kind="icon" data-zylo-cap="86" className="mr-2 h-4 w-4" />
              Go back
            </Link>
          </Button>
        </div>

        {/* Help text */}
        <p data-zylo-id="zylo-d3d8b38ecc38" data-zylo-kind="text" data-zylo-cap="282" className="mt-8 text-sm text-muted-foreground">
          If you think this is a mistake, please contact support
        </p>
      </div>
    </div>
  );
}