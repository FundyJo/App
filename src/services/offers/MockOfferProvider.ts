import { featuredOffers, leafletOffers } from '../mockData.ts'
import type { Offer as UiOffer } from '../../types/models.ts'
import type { Location, Offer, OfferProvider } from './OfferProvider.ts'

function normalizeMockOffer(offer: UiOffer): Offer {
  return {
    id: offer.id,
    product: {
      id: offer.id,
      name: offer.productName,
      imageLabel: offer.productImage,
      category: offer.category,
      quantityLabel: offer.unit,
    },
    store: {
      id: offer.storeName.toLowerCase(),
      name: offer.storeName,
      logo: offer.storeLogo,
      color: offer.storeColor,
      distanceKm: offer.distanceKm,
    },
    price: {
      current: offer.currentPrice,
      previous: offer.previousPrice,
      unit: offer.unit,
      currency: 'EUR',
      discountPercent: offer.discountPercent,
      history: offer.priceHistory,
    },
    validUntil: offer.validUntil,
    source: 'mock',
  }
}

function matchesQuery(offer: Offer, query: string) {
  const normalizedQuery = query.trim().toLowerCase()

  if (!normalizedQuery) {
    return true
  }

  return [offer.product.name, offer.product.category, offer.store.name].some((value) => value?.toLowerCase().includes(normalizedQuery))
}

function matchesStore(offer: Offer, store: string) {
  const normalizedStore = store.trim().toLowerCase()
  return offer.store.id === normalizedStore || offer.store.name.toLowerCase() === normalizedStore
}

export class MockOfferProvider implements OfferProvider {
  private readonly offers = leafletOffers.map(normalizeMockOffer)
  private readonly nearbyOffers = featuredOffers.map(normalizeMockOffer)

  async searchOffers(query: string, _location?: Location) {
    return this.offers.filter((offer) => matchesQuery(offer, query))
  }

  async getNearbyOffers(_location?: Location) {
    return this.nearbyOffers
  }

  async getOffersByStore(store: string, _location?: Location) {
    return this.offers.filter((offer) => matchesStore(offer, store))
  }

  async getOfferDetails(id: string, _location?: Location) {
    return this.offers.find((offer) => offer.id === id) ?? null
  }
}
