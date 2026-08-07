import type {
  Category,
  NearbyStore,
  Offer,
  OptimizationSummary,
  ProductSearchResult,
  ShoppingListItemModel,
  StorePrice,
  TipCard,
} from '../types/models.ts'

export const categories: Category[] = [
  { id: 'produce', label: 'Obst & Gemüse', icon: '🥦' },
  { id: 'dairy', label: 'Milchprodukte', icon: '🥛' },
  { id: 'meat', label: 'Fleisch & Wurst', icon: '🥩' },
  { id: 'drinks', label: 'Getränke', icon: '🧃' },
  { id: 'bakery', label: 'Backwaren', icon: '🥐' },
  { id: 'drugstore', label: 'Drogerie', icon: '🧴' },
  { id: 'frozen', label: 'Tiefkühl', icon: '❄️' },
  { id: 'all', label: 'Alle Kategorien', icon: '✨' },
]

export const featuredOffers: Offer[] = [
  {
    id: 'offer-apples',
    productName: 'Äpfel Elstar',
    storeName: 'REWE',
    storeLogo: 'R',
    storeColor: '#D72D2D',
    currentPrice: 1.79,
    previousPrice: 2.49,
    unit: 'kg',
    validUntil: '2026-08-10',
    distanceKm: 0.4,
    category: 'Obst & Gemüse',
    productImage: '🍎',
    discountPercent: 28,
    priceHistory: [
      { date: '2026-05-10', price: 2.29 },
      { date: '2026-06-10', price: 2.49 },
      { date: '2026-07-10', price: 2.19 },
      { date: '2026-08-07', price: 1.79 },
    ],
  },
  {
    id: 'offer-milka',
    productName: 'Milka Schokolade',
    storeName: 'LIDL',
    storeLogo: 'L',
    storeColor: '#0050AA',
    currentPrice: 0.88,
    previousPrice: 1.29,
    unit: '100 g',
    validUntil: '2026-08-12',
    distanceKm: 0.3,
    category: 'Süßwaren',
    productImage: '🍫',
    discountPercent: 32,
    priceHistory: [
      { date: '2026-05-10', price: 1.29 },
      { date: '2026-06-10', price: 1.19 },
      { date: '2026-07-10', price: 1.09 },
      { date: '2026-08-07', price: 0.88 },
    ],
  },
  {
    id: 'offer-butter',
    productName: 'Milbona Butter',
    storeName: 'LIDL',
    storeLogo: 'L',
    storeColor: '#0050AA',
    currentPrice: 1.19,
    previousPrice: 1.79,
    unit: '250 g',
    validUntil: '2026-08-11',
    distanceKm: 0.3,
    category: 'Milchprodukte',
    productImage: '🧈',
    discountPercent: 34,
    priceHistory: [
      { date: '2026-05-10', price: 1.19 },
      { date: '2026-06-10', price: 1.49 },
      { date: '2026-07-10', price: 1.79 },
      { date: '2026-08-07', price: 1.19 },
    ],
  },
]

export const leafletOffers: Offer[] = [
  ...featuredOffers,
  {
    id: 'offer-coffee',
    productName: 'Kaffee Crema',
    storeName: 'REWE',
    storeLogo: 'R',
    storeColor: '#D72D2D',
    currentPrice: 8.99,
    previousPrice: 11.99,
    unit: '1 kg',
    validUntil: '2026-08-13',
    distanceKm: 0.4,
    category: 'Frühstück',
    productImage: '☕',
    discountPercent: 25,
    priceHistory: [
      { date: '2026-05-10', price: 10.49 },
      { date: '2026-06-10', price: 11.99 },
      { date: '2026-07-10', price: 10.99 },
      { date: '2026-08-07', price: 8.99 },
    ],
  },
]

export const nearbyStores: NearbyStore[] = [
  { id: 'aldi', name: 'ALDI', logo: 'A', color: '#00A6D6', distanceKm: 0.3, address: 'Marktplatz 4', openUntil: '20:00', minutes: 5 },
  { id: 'rewe', name: 'REWE', logo: 'R', color: '#D72D2D', distanceKm: 2.1, address: 'Hauptstraße 18', openUntil: '22:00', minutes: 7 },
  { id: 'lidl', name: 'LIDL', logo: 'L', color: '#0050AA', distanceKm: 3.4, address: 'Am Park 8', openUntil: '21:00', minutes: 9 },
]

export const starterShoppingList: ShoppingListItemModel[] = [
  { id: 'list-apples', label: 'Äpfel', quantityLabel: '1 kg', checked: false },
  { id: 'list-milk', label: 'Milch 3,5%', quantityLabel: '2 × 1L', checked: false },
  { id: 'list-butter', label: 'Butter', quantityLabel: '250g', checked: true },
  { id: 'list-cheese', label: 'Käse Gouda', quantityLabel: '200g', checked: false },
  { id: 'list-bananas', label: 'Bananen', quantityLabel: '1kg', checked: false },
  { id: 'list-toast', label: 'Toastbrot', quantityLabel: '1 Stück', checked: false },
]

export const shoppingTips: TipCard[] = [
  { id: 'tip-butter', title: 'Butter im Angebot 🧈', description: 'Lidl: Milbona Butter 250g nur 1,19 €' },
  { id: 'tip-route', title: '2 Stopps sparen mehr', description: 'REWE + LIDL senken deinen Einkauf um 3,26 €' },
  { id: 'tip-apples', title: 'Äpfel heute günstig', description: 'Elstar kostet in deiner Nähe 28 % weniger' },
]

export const productResults: ProductSearchResult[] = [
  { id: 'milk-lidl', productName: 'Milbona Haltbare Milch 3,5 %', quantityLabel: '1,5L', storeName: 'LIDL', storeLogo: 'L', storeColor: '#0050AA', price: 0.89, distanceKm: 0.3, image: '🥛' },
  { id: 'milk-rewe', productName: 'Frische Vollmilch 3,5 %', quantityLabel: '1L', storeName: 'REWE', storeLogo: 'R', storeColor: '#D72D2D', price: 1.19, distanceKm: 0.4, image: '🥛' },
  { id: 'milk-edeka', productName: 'Weihenstephan H-Milch 3,5 %', quantityLabel: '1L', storeName: 'EDEKA', storeLogo: 'E', storeColor: '#1D5EA8', price: 1.09, distanceKm: 1.1, image: '🥛' },
]

export const priceComparisonStores: StorePrice[] = [
  { id: 'lidl', storeName: 'LIDL', storeLogo: 'L', storeColor: '#0050AA', distanceKm: 0.3, price: 1.79, unit: 'kg', best: true },
  { id: 'aldi', storeName: 'ALDI', storeLogo: 'A', storeColor: '#00A6D6', distanceKm: 0.7, price: 1.89, unit: 'kg' },
  { id: 'penny', storeName: 'PENNY', storeLogo: 'P', storeColor: '#F2C400', distanceKm: 1.0, price: 1.99, unit: 'kg' },
  { id: 'rewe', storeName: 'REWE', storeLogo: 'R', storeColor: '#D72D2D', distanceKm: 2.1, price: 2.19, unit: 'kg' },
  { id: 'edeka', storeName: 'EDEKA', storeLogo: 'E', storeColor: '#1D5EA8', distanceKm: 2.8, price: 2.29, unit: 'kg' },
  { id: 'kaufland', storeName: 'KAUFLAND', storeLogo: 'K', storeColor: '#D0001B', distanceKm: 4.2, price: 2.39, unit: 'kg' },
]

export const optimizationSummary: OptimizationSummary = {
  estimatedTotal: 18.17,
  estimatedSavings: 3.26,
  recommendedStops: 2,
  itemCoveragePercent: 83,
  analyzedProducts: 6,
  options: [
    { id: 'rewe', storeName: 'REWE', storeLogo: 'R', storeColor: '#D72D2D', price: 21.43, coveragePercent: 63 },
    { id: 'lidl', storeName: 'LIDL', storeLogo: 'L', storeColor: '#0050AA', price: 23.21, coveragePercent: 31 },
    { id: 'aldi', storeName: 'ALDI', storeLogo: 'A', storeColor: '#00A6D6', price: 24.88, coveragePercent: 6 },
  ],
}

export const butterPriceHistory = [
  { date: '10.05.2026', price: 1.19 },
  { date: '24.05.2026', price: 1.39 },
  { date: '07.06.2026', price: 1.59 },
  { date: '21.06.2026', price: 1.49 },
  { date: '05.07.2026', price: 1.79 },
  { date: '19.07.2026', price: 1.69 },
  { date: '02.08.2026', price: 1.19 },
]
