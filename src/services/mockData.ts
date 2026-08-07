import type { NearbyStore, Offer, OptimizationSummary, ShoppingListItem } from '../types/models.ts'

export const featuredOffers: Offer[] = [
  {
    id: 'offer-rapeseed-oil',
    productName: 'Rapsöl 1 l',
    storeName: 'marktguru Partner Markt',
    currentPrice: 1.79,
    previousPrice: 2.49,
    unit: '1 l',
    validUntil: '2026-08-10',
    distanceKm: 0.8,
    category: 'Vorrat',
    priceHistory: [
      { date: '2026-07-10', price: 2.49 },
      { date: '2026-07-24', price: 2.29 },
      { date: '2026-08-07', price: 1.79 },
    ],
  },
  {
    id: 'offer-coffee',
    productName: 'Kaffee Crema 1 kg',
    storeName: 'City Supermarkt',
    currentPrice: 8.99,
    previousPrice: 11.99,
    unit: '1 kg',
    validUntil: '2026-08-12',
    distanceKm: 1.4,
    category: 'Frühstück',
    priceHistory: [
      { date: '2026-07-03', price: 10.99 },
      { date: '2026-07-20', price: 11.99 },
      { date: '2026-08-07', price: 8.99 },
    ],
  },
  {
    id: 'offer-tomatoes',
    productName: 'Bio Tomaten',
    storeName: 'Nah & Frisch',
    currentPrice: 2.29,
    previousPrice: 2.99,
    unit: '500 g',
    validUntil: '2026-08-09',
    distanceKm: 0.5,
    category: 'Obst & Gemüse',
    priceHistory: [
      { date: '2026-07-11', price: 2.79 },
      { date: '2026-07-25', price: 2.99 },
      { date: '2026-08-07', price: 2.29 },
    ],
  },
]

export const nearbyStores: NearbyStore[] = [
  {
    id: 'store-nearby-fresh',
    name: 'Nah & Frisch',
    distanceKm: 0.5,
    address: 'Marktplatz 4',
    openUntil: '20:00',
  },
  {
    id: 'store-city-market',
    name: 'City Supermarkt',
    distanceKm: 1.4,
    address: 'Hauptstraße 18',
    openUntil: '21:00',
  },
]

export const starterShoppingList: ShoppingListItem[] = [
  { id: 'list-milk', label: 'Milch', quantity: 2, checked: false },
  { id: 'list-oil', label: 'Rapsöl', quantity: 1, checked: false },
  { id: 'list-tomatoes', label: 'Tomaten', quantity: 1, checked: true },
]

export const optimizationSummary: OptimizationSummary = {
  estimatedSavings: 8.7,
  recommendedStops: 2,
  itemCoveragePercent: 83,
}
