/**
 * Type definitions for Wanderlust Europa travel website
 */

export type BadgeType = 'best-value' | 'limited-time' | 'trending' | 'popular' | 'new';

export interface Deal {
  id: string;
  title: string;
  destination: string;
  country: string;
  description: string;
  image: string;
  duration: number; // days
  hotel: string;
  hotelRating: number; // 1-5 stars
  price: number; // per person in EUR
  originalPrice?: number; // for showing discounts
  inclusions: string[];
  badge?: BadgeType;
  highlights: string[];
  availableFrom: string; // ISO date
  availableTo: string; // ISO date
  categoryId: string;
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  description: string;
  image: string;
  dealCount: number;
  topAttractions: string[];
}

export interface DealCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
}

export interface SearchParams {
  destination?: string;
  travelers?: number;
  dateFrom?: string;
  dateTo?: string;
  minPrice?: number;
  maxPrice?: number;
  category?: string;
}
