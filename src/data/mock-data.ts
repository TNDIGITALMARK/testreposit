/**
 * Mock data for Wanderlust Europa travel deals and destinations
 */

import { Deal, Destination, DealCategory } from '@/types/travel';

export const categories: DealCategory[] = [
  { id: '1', name: 'Romantic Getaways', slug: 'romantic', description: 'Perfect escapes for couples' },
  { id: '2', name: 'Cultural Tours', slug: 'cultural', description: 'Explore art, history, and architecture' },
  { id: '3', name: 'Island Escapes', slug: 'islands', description: 'Beautiful Mediterranean islands' },
  { id: '4', name: 'City Breaks', slug: 'city', description: 'Urban adventures in iconic cities' },
  { id: '5', name: 'Luxury Resorts', slug: 'luxury', description: 'Premium accommodations and experiences' },
];

export const deals: Deal[] = [
  {
    id: 'paris-romantic-getaway',
    title: 'Paris Romantic Getaway',
    destination: 'Paris',
    country: 'France',
    description: 'Experience the magic of Paris with a romantic 5-day escape including a 4-star hotel and all-inclusive package.',
    image: '/images/generated/deal-paris-eiffel-tower.png',
    duration: 5,
    hotel: 'Hotel Le Marais',
    hotelRating: 4,
    price: 539,
    originalPrice: 699,
    inclusions: ['4-Star Hotel', 'Breakfast Included', 'Seine River Cruise', 'Eiffel Tower Access'],
    badge: 'best-value',
    highlights: [
      'Stay in the heart of Paris near the Louvre',
      'Romantic Seine River dinner cruise',
      'Skip-the-line Eiffel Tower tickets',
      'Champagne welcome package',
      'Free Paris Museum Pass (2 days)',
    ],
    availableFrom: '2025-03-01',
    availableTo: '2025-06-30',
    categoryId: '1',
  },
  {
    id: 'greek-islands-escape',
    title: 'Greek Islands Escape',
    destination: 'Santorini',
    country: 'Greece',
    description: 'Discover the stunning beauty of Santorini with this 7-day luxury resort package with all-inclusive amenities.',
    image: '/images/generated/deal-santorini-greece.png',
    duration: 7,
    hotel: 'Santorini Blue Domes Resort',
    hotelRating: 5,
    price: 1249,
    originalPrice: 1599,
    inclusions: ['5-Star Luxury Resort', 'All-Inclusive', 'Private Pool', 'Spa Access'],
    badge: 'limited-time',
    highlights: [
      'Iconic white-washed villas with caldera views',
      'Private infinity pool and terrace',
      'All meals and premium drinks included',
      'Sunset catamaran cruise',
      'Wine tasting tour of local vineyards',
    ],
    availableFrom: '2025-04-15',
    availableTo: '2025-05-31',
    categoryId: '3',
  },
  {
    id: 'barcelona-culture-tour',
    title: 'Barcelona Culture Tour',
    destination: 'Barcelona',
    country: 'Spain',
    description: 'Immerse yourself in Gaudí\'s architecture and Catalan culture with this 4-day boutique hotel and city pass package.',
    image: '/images/generated/deal-barcelona-architecture.png',
    duration: 4,
    hotel: 'Casa Batlló Boutique',
    hotelRating: 4,
    price: 449,
    inclusions: ['Boutique Hotel', 'City Pass Included', 'Guided Tours', 'Tapas Experience'],
    badge: 'trending',
    highlights: [
      'Skip-the-line access to Sagrada Familia',
      'Guided tour of Park Güell',
      'Traditional tapas and flamenco evening',
      'Barcelona Card for free public transport',
      'Gothic Quarter walking tour',
    ],
    availableFrom: '2025-03-15',
    availableTo: '2025-11-30',
    categoryId: '2',
  },
  {
    id: 'rome-ancient-wonders',
    title: 'Rome Ancient Wonders',
    destination: 'Rome',
    country: 'Italy',
    description: 'Step back in time with a 5-day journey through Rome\'s iconic landmarks, staying at a historic hotel.',
    image: '/images/generated/deal-rome-colosseum.png',
    duration: 5,
    hotel: 'Imperial Palace Hotel',
    hotelRating: 4,
    price: 649,
    inclusions: ['Historic Hotel', 'Skip-the-Line Passes', 'Breakfast', 'Guided Tours'],
    badge: 'popular',
    highlights: [
      'Fast-track Colosseum and Roman Forum tickets',
      'Vatican Museums and Sistine Chapel tour',
      'Trevi Fountain and Spanish Steps exploration',
      'Traditional Roman cooking class',
      'Day trip to Pompeii (optional)',
    ],
    availableFrom: '2025-02-01',
    availableTo: '2025-12-31',
    categoryId: '2',
  },
  {
    id: 'amalfi-coast-luxury',
    title: 'Amalfi Coast Luxury Stay',
    destination: 'Positano',
    country: 'Italy',
    description: 'Indulge in the breathtaking Amalfi Coast with a 6-day luxury stay at a cliffside resort.',
    image: '/images/generated/hero-positano-sunset.png',
    duration: 6,
    hotel: 'Le Sirenuse Positano',
    hotelRating: 5,
    price: 1899,
    inclusions: ['5-Star Luxury Resort', 'Sea View Suite', 'Breakfast & Dinner', 'Private Beach'],
    badge: 'trending',
    highlights: [
      'Stunning cliffside suite with panoramic views',
      'Private beach club access',
      'Michelin-starred dining experience',
      'Boat tour to Capri island',
      'Limoncello tasting and cooking class',
    ],
    availableFrom: '2025-05-01',
    availableTo: '2025-09-30',
    categoryId: '5',
  },
  {
    id: 'prague-fairy-tale',
    title: 'Prague Fairy Tale Stay',
    destination: 'Prague',
    country: 'Czech Republic',
    description: 'Explore the enchanting streets of Prague with this 4-day stay at a charming 4-star hotel with breakfast included.',
    image: '/images/mockups/uimockconfig.png',
    duration: 4,
    hotel: 'Golden Prague Hotel',
    hotelRating: 4,
    price: 399,
    inclusions: ['4-Star Hotel', 'Breakfast Included', 'Castle Tour', 'River Cruise'],
    badge: 'best-value',
    highlights: [
      'Old Town Square and Astronomical Clock visit',
      'Prague Castle and St. Vitus Cathedral tour',
      'Vltava River evening cruise with dinner',
      'Traditional Czech beer tasting',
      'Charles Bridge sunset walk',
    ],
    availableFrom: '2025-03-01',
    availableTo: '2025-10-31',
    categoryId: '4',
  },
];

export const destinations: Destination[] = [
  {
    id: 'paris',
    name: 'Paris',
    country: 'France',
    description: 'The City of Light, where romance meets art and culture at every corner.',
    image: '/images/generated/deal-paris-eiffel-tower.png',
    dealCount: 12,
    topAttractions: ['Eiffel Tower', 'Louvre Museum', 'Notre-Dame Cathedral', 'Arc de Triomphe'],
  },
  {
    id: 'santorini',
    name: 'Santorini',
    country: 'Greece',
    description: 'Iconic white-washed buildings and stunning sunsets over the Aegean Sea.',
    image: '/images/generated/deal-santorini-greece.png',
    dealCount: 8,
    topAttractions: ['Oia Sunset', 'Red Beach', 'Ancient Akrotiri', 'Volcanic Hot Springs'],
  },
  {
    id: 'barcelona',
    name: 'Barcelona',
    country: 'Spain',
    description: 'Gaudí\'s architectural masterpieces meet vibrant Catalan culture.',
    image: '/images/generated/deal-barcelona-architecture.png',
    dealCount: 15,
    topAttractions: ['Sagrada Familia', 'Park Güell', 'Las Ramblas', 'Gothic Quarter'],
  },
  {
    id: 'rome',
    name: 'Rome',
    country: 'Italy',
    description: 'The Eternal City, where ancient history comes alive around every corner.',
    image: '/images/generated/deal-rome-colosseum.png',
    dealCount: 18,
    topAttractions: ['Colosseum', 'Vatican City', 'Trevi Fountain', 'Pantheon'],
  },
  {
    id: 'positano',
    name: 'Positano',
    country: 'Italy',
    description: 'Stunning cliffside village on the breathtaking Amalfi Coast.',
    image: '/images/generated/hero-positano-sunset.png',
    dealCount: 6,
    topAttractions: ['Spiaggia Grande', 'Church of Santa Maria Assunta', 'Path of the Gods', 'Fornillo Beach'],
  },
];

// Helper function to get featured deals (for homepage)
export function getFeaturedDeals(): Deal[] {
  return deals.filter(deal => deal.badge).slice(0, 6);
}

// Helper function to get deals by category
export function getDealsByCategory(categoryId: string): Deal[] {
  return deals.filter(deal => deal.categoryId === categoryId);
}

// Helper function to get deal by id
export function getDealById(id: string): Deal | undefined {
  return deals.find(deal => deal.id === id);
}

// Helper function to get destination by id
export function getDestinationById(id: string): Destination | undefined {
  return destinations.find(dest => dest.id === id);
}
