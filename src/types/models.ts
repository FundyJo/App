export interface PricePoint {
  date: string
  price: number
}

export interface Offer {
  id: string
  productName: string
  storeName: string
  currentPrice: number
  previousPrice?: number
  unit: string
  validUntil: string
  distanceKm: number
  category: string
  priceHistory: PricePoint[]
}

export interface NearbyStore {
  id: string
  name: string
  distanceKm: number
  address: string
  openUntil: string
}

export interface ShoppingListItem {
  id: string
  label: string
  quantity: number
  checked: boolean
}

export interface OptimizationSummary {
  estimatedSavings: number
  recommendedStops: number
  itemCoveragePercent: number
}

export interface AppStatus {
  appName: string
  databaseReady: boolean
  marketDataSource: string
  offlineCacheReady: boolean
}
