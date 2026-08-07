export interface PricePoint {
  date: string
  price: number
}

export interface Category {
  id: string
  label: string
  icon: string
}

export interface Offer {
  id: string
  productName: string
  storeName: string
  storeLogo: string
  storeColor: string
  currentPrice: number
  previousPrice?: number
  unit: string
  validUntil: string
  distanceKm: number
  category: string
  productImage: string
  discountPercent: number
  priceHistory: PricePoint[]
}

export interface NearbyStore {
  id: string
  name: string
  logo: string
  color: string
  distanceKm: number
  address: string
  openUntil: string
  minutes: number
}

export interface ShoppingListItemModel {
  id: string
  label: string
  quantityLabel: string
  checked: boolean
}

export interface ProductSearchResult {
  id: string
  productName: string
  quantityLabel: string
  storeName: string
  storeLogo: string
  storeColor: string
  price: number
  distanceKm: number
  image: string
}

export interface StorePrice {
  id: string
  storeName: string
  storeLogo: string
  storeColor: string
  distanceKm: number
  price: number
  unit: string
  best?: boolean
}

export interface OptimizationOption {
  id: string
  storeName: string
  storeLogo: string
  storeColor: string
  price: number
  coveragePercent: number
}

export interface OptimizationSummary {
  estimatedTotal: number
  estimatedSavings: number
  recommendedStops: number
  itemCoveragePercent: number
  analyzedProducts: number
  options: OptimizationOption[]
}

export interface TipCard {
  id: string
  title: string
  description: string
}

export interface AppStatus {
  appName: string
  databaseReady: boolean
  marketDataSource: string
  offlineCacheReady: boolean
}
