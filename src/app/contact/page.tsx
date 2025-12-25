/**
 * Contact Page
 *
 * Contact form and information
 */

'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission (placeholder)
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div data-zylo-id="zylo-1fc268c0461b" data-zylo-kind="container" data-zylo-cap="247" className="min-h-screen pt-24">
      {/* Page Header */}
      <section data-zylo-id="zylo-6b04ec73605f" data-zylo-kind="container" data-zylo-cap="247" className="border-b border-border bg-muted/30 py-12">
        <div data-zylo-id="zylo-985ca087c142" data-zylo-kind="container" data-zylo-cap="247" className="container mx-auto px-4">
          <h1 data-zylo-id="zylo-751ac83fd039" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-5xl font-bold text-foreground">Contact Us</h1>
          <p data-zylo-id="zylo-3cf7322e1433" data-zylo-kind="text" data-zylo-cap="282" className="text-lg text-muted-foreground">
            Get in touch with our travel experts to plan your perfect European adventure
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section data-zylo-id="zylo-406a907cad27" data-zylo-kind="container" data-zylo-cap="247" className="container mx-auto px-4 py-12">
        <div data-zylo-id="zylo-d6f9982b4a3f" data-zylo-kind="container" data-zylo-cap="247" className="grid gap-12 lg:grid-cols-3">
          {/* Contact Form */}
          <div data-zylo-id="zylo-7d9ab4674afc" data-zylo-kind="container" data-zylo-cap="247" className="lg:col-span-2">
            <Card data-zylo-id="zylo-bfd457aa0f18" data-zylo-kind="container" data-zylo-cap="247">
              <CardContent data-zylo-id="zylo-84ba4959eb4d" data-zylo-kind="container" data-zylo-cap="247" className="p-8">
                <h2 data-zylo-id="zylo-094593b70218" data-zylo-kind="text" data-zylo-cap="282" className="mb-6 text-2xl font-bold text-foreground">Send us a Message</h2>
                <form data-zylo-id="zylo-4168009a63ac" data-zylo-kind="container" data-zylo-cap="247" onSubmit={handleSubmit} className="space-y-6">
                  <div data-zylo-id="zylo-6d8c44e279e2" data-zylo-kind="container" data-zylo-cap="247">
                    <label data-zylo-id="zylo-db9781bc1fa8" data-zylo-kind="text" data-zylo-cap="282" htmlFor="name" className="mb-2 block text-sm font-medium text-foreground">
                      Name
                    </label>
                    <Input data-zylo-id="zylo-63eb5b0d8bb2" data-zylo-kind="container" data-zylo-cap="247"
                      id="name"
                      type="text"
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div data-zylo-id="zylo-d7340e5d5c7d" data-zylo-kind="container" data-zylo-cap="247">
                    <label data-zylo-id="zylo-b04baaa58a99" data-zylo-kind="text" data-zylo-cap="282" htmlFor="email" className="mb-2 block text-sm font-medium text-foreground">
                      Email
                    </label>
                    <Input data-zylo-id="zylo-9233c30f8ab0" data-zylo-kind="container" data-zylo-cap="247"
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                  <div data-zylo-id="zylo-f0d49d91a23b" data-zylo-kind="container" data-zylo-cap="247">
                    <label data-zylo-id="zylo-9269a536423c" data-zylo-kind="text" data-zylo-cap="282" htmlFor="phone" className="mb-2 block text-sm font-medium text-foreground">
                      Phone (optional)
                    </label>
                    <Input data-zylo-id="zylo-c58e1db670f8" data-zylo-kind="container" data-zylo-cap="247"
                      id="phone"
                      type="tel"
                      placeholder="+33 1 23 45 67 89"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                  <div data-zylo-id="zylo-4fdd54570475" data-zylo-kind="container" data-zylo-cap="247">
                    <label data-zylo-id="zylo-4f0b0a83409c" data-zylo-kind="text" data-zylo-cap="282" htmlFor="message" className="mb-2 block text-sm font-medium text-foreground">
                      Message
                    </label>
                    <Textarea data-zylo-id="zylo-b934ef2f804c" data-zylo-kind="container" data-zylo-cap="247"
                      id="message"
                      placeholder="Tell us about your travel plans and any questions you have..."
                      rows={6}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                    />
                  </div>
                  <Button data-zylo-id="zylo-d6562d6a1d90" data-zylo-kind="container" data-zylo-cap="247" type="submit" size="lg" className="w-full bg-secondary hover:bg-secondary/90">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <div data-zylo-id="zylo-8fd9fefc6363" data-zylo-kind="container" data-zylo-cap="247" className="space-y-6">
            <Card data-zylo-id="zylo-ab1be9add8a3" data-zylo-kind="container" data-zylo-cap="247">
              <CardContent data-zylo-id="zylo-45dae1a7c020" data-zylo-kind="container" data-zylo-cap="247" className="p-6">
                <h3 data-zylo-id="zylo-67c67dc3bc95" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-lg font-semibold text-foreground">Contact Information</h3>
                <div data-zylo-id="zylo-b62a2f91624c" data-zylo-kind="container" data-zylo-cap="247" className="space-y-4">
                  <div data-zylo-id="zylo-25f5c1d6cc26" data-zylo-kind="container" data-zylo-cap="247" className="flex items-start gap-3">
                    <MapPin data-zylo-id="zylo-51de40dd419a" data-zylo-kind="icon" data-zylo-cap="86" className="mt-1 h-5 w-5 text-primary" />
                    <div data-zylo-id="zylo-9900824a371c" data-zylo-kind="container" data-zylo-cap="247">
                      <p data-zylo-id="zylo-9067ef6242eb" data-zylo-kind="text" data-zylo-cap="282" className="font-medium text-foreground">Office Address</p>
                      <p data-zylo-id="zylo-9e9c8fc46ce5" data-zylo-kind="text" data-zylo-cap="282" className="text-sm text-muted-foreground">
                        123 Europa Street<br data-zylo-id="zylo-1e84643bc799" data-zylo-kind="container" data-zylo-cap="247" />
                        Paris, France
                      </p>
                    </div>
                  </div>
                  <div data-zylo-id="zylo-9fdc0adda1a6" data-zylo-kind="container" data-zylo-cap="247" className="flex items-start gap-3">
                    <Phone data-zylo-id="zylo-2707ece2bd6c" data-zylo-kind="icon" data-zylo-cap="86" className="mt-1 h-5 w-5 text-primary" />
                    <div data-zylo-id="zylo-4a8c433e4a5e" data-zylo-kind="container" data-zylo-cap="247">
                      <p data-zylo-id="zylo-45c0fef4687f" data-zylo-kind="text" data-zylo-cap="282" className="font-medium text-foreground">Phone</p>
                      <p data-zylo-id="zylo-f1b390a3b421" data-zylo-kind="text" data-zylo-cap="282" className="text-sm text-muted-foreground">+33 1 23 45 67 89</p>
                    </div>
                  </div>
                  <div data-zylo-id="zylo-d88d7ee6ff9c" data-zylo-kind="container" data-zylo-cap="247" className="flex items-start gap-3">
                    <Mail data-zylo-id="zylo-8a2621bea15f" data-zylo-kind="icon" data-zylo-cap="86" className="mt-1 h-5 w-5 text-primary" />
                    <div data-zylo-id="zylo-7240de91266c" data-zylo-kind="container" data-zylo-cap="247">
                      <p data-zylo-id="zylo-1a6350fce0c9" data-zylo-kind="text" data-zylo-cap="282" className="font-medium text-foreground">Email</p>
                      <p data-zylo-id="zylo-3284c0db43ed" data-zylo-kind="text" data-zylo-cap="282" className="text-sm text-muted-foreground">info@wanderlusteuropa.com</p>
                    </div>
                  </div>
                  <div data-zylo-id="zylo-36904c3e4a29" data-zylo-kind="container" data-zylo-cap="247" className="flex items-start gap-3">
                    <Clock data-zylo-id="zylo-89b13f706e58" data-zylo-kind="icon" data-zylo-cap="86" className="mt-1 h-5 w-5 text-primary" />
                    <div data-zylo-id="zylo-e5d4893b4c87" data-zylo-kind="container" data-zylo-cap="247">
                      <p data-zylo-id="zylo-bc0195172856" data-zylo-kind="text" data-zylo-cap="282" className="font-medium text-foreground">Hours</p>
                      <p data-zylo-id="zylo-4dc1417f66ac" data-zylo-kind="text" data-zylo-cap="282" className="text-sm text-muted-foreground">
                        Mon-Fri: 9:00 AM - 8:00 PM<br data-zylo-id="zylo-65fe3a18e325" data-zylo-kind="container" data-zylo-cap="247" />
                        Sat-Sun: 10:00 AM - 6:00 PM
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card data-zylo-id="zylo-54d08a155ebd" data-zylo-kind="container" data-zylo-cap="247" className="bg-primary text-primary-foreground">
              <CardContent data-zylo-id="zylo-078d41234532" data-zylo-kind="container" data-zylo-cap="247" className="p-6">
                <h3 data-zylo-id="zylo-8e02a2d95f1d" data-zylo-kind="text" data-zylo-cap="282" className="mb-2 text-lg font-semibold">Need Immediate Assistance?</h3>
                <p data-zylo-id="zylo-77be32dabddd" data-zylo-kind="text" data-zylo-cap="282" className="mb-4 text-sm text-primary-foreground/90">
                  Our 24/7 emergency support line is always available for urgent travel matters.
                </p>
                <Button data-zylo-id="zylo-c41cab90facf" data-zylo-kind="container" data-zylo-cap="247" variant="secondary" className="w-full">
                  Call Emergency Line
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
