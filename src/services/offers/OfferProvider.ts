import type { Offer as UiOffer } from '../../types/models.ts'

export interface Location {
  zipCode?: string
  latitude?: number
  longitude?: number
  city?: string
}

export interface Product {
  id: string
  name: string
  description?: string
  brand?: string
  imageUrl?: string
  imageLabel?: string
  category?: string
  quantityLabel?: string
}

export interface Store {
  id: string
  name: string
  logo?: string
  color?: string
  distanceKm?: number
  address?: string
  openUntil?: string
}

export interface Price {
  current: number
  previous?: number
  reference?: number
  unit?: string
  currency: 'EUR'
  discountPercent?: number
  history?: Array<{ date: string; price: number }>
}

export interface ShoppingListItem {
  id: string
  product: Product
  quantityLabel: string
  checked: boolean
}

export interface ShoppingList {
  id: string
  name: string
  items: ShoppingListItem[]
  updatedAt: string
}

export interface Offer {
  id: string
  product: Product
  store: Store
  price: Price
  validFrom?: string
  validUntil?: string
  externalUrl?: string
  source: 'marktguru' | 'mock'
}

export interface OfferProvider {
  searchOffers(query: string, location?: Location): Promise<Offer[]>
  getNearbyOffers(location?: Location): Promise<Offer[]>
  getOffersByStore(store: string, location?: Location): Promise<Offer[]>
  getOfferDetails(id: string, location?: Location): Promise<Offer | null>
}

export interface RemoteOfferProviderOptions {
  timeoutMs?: number
  retryCount?: number
}

export const defaultOfferLocation: Location = { zipCode: '60487' }

export class OfferProviderError extends Error {
  override readonly cause?: unknown

  constructor(message: string, cause?: unknown) {
    super(message)
    this.cause = cause
    this.name = 'OfferProviderError'
  }
}

export async function withTimeout<T>(operation: (signal: AbortSignal) => Promise<T>, timeoutMs = 7000): Promise<T> {
  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), timeoutMs)

  try {
    return await operation(controller.signal)
  } finally {
    window.clearTimeout(timeout)
  }
}

export async function withRetry<T>(operation: () => Promise<T>, retryCount = 1): Promise<T> {
  let lastError: unknown

  for (let attempt = 0; attempt <= retryCount; attempt += 1) {
    try {
      return await operation()
    } catch (error) {
      lastError = error
      if (attempt < retryCount) {
        await new Promise((resolve) => window.setTimeout(resolve, 250 * (attempt + 1)))
      }
    }
  }

  throw lastError
}

export function createFallbackOfferProvider(primary: OfferProvider, fallback: OfferProvider): OfferProvider {
  const run = async <T>(remoteOperation: () => Promise<T>, fallbackOperation: () => Promise<T>) => {
    if (navigator.onLine === false) {
      return fallbackOperation()
    }

    try {
      return await remoteOperation()
    } catch {
      return fallbackOperation()
    }
  }

  return {
    searchOffers: (query, location) => run(() => primary.searchOffers(query, location), () => fallback.searchOffers(query, location)),
    getNearbyOffers: (location) => run(() => primary.getNearbyOffers(location), () => fallback.getNearbyOffers(location)),
    getOffersByStore: (store, location) => run(() => primary.getOffersByStore(store, location), () => fallback.getOffersByStore(store, location)),
    getOfferDetails: (id, location) => run(() => primary.getOfferDetails(id, location), () => fallback.getOfferDetails(id, location)),
  }
}

export function toUiOffer(offer: Offer): UiOffer {
  const currentPrice = offer.price.current
  const previousPrice = offer.price.previous
  const discountPercent = offer.price.discountPercent ?? (previousPrice && previousPrice > currentPrice ? Math.round(((previousPrice - currentPrice) / previousPrice) * 100) : 0)
  const image = offer.product.imageLabel ?? offer.product.imageUrl ?? '🛒'

  return {
    id: offer.id,
    productName: offer.product.name,
    storeName: offer.store.name,
    storeLogo: offer.store.logo ?? offer.store.name.slice(0, 1).toUpperCase(),
    storeColor: offer.store.color ?? '#74B83E',
    currentPrice,
    previousPrice,
    unit: offer.price.unit ?? offer.product.quantityLabel ?? 'Stück',
    validUntil: offer.validUntil ?? '',
    distanceKm: offer.store.distanceKm ?? 0,
    category: offer.product.category ?? 'Angebote',
    productImage: image,
    discountPercent,
    priceHistory: offer.price.history ?? [{ date: offer.validUntil ?? new Date().toISOString().slice(0, 10), price: currentPrice }],
  }
}
