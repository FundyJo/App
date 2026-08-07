import { createFallbackOfferProvider, defaultOfferLocation, toUiOffer, type Location } from './offers/OfferProvider.ts'
import { MarktguruProvider } from './offers/MarktguruProvider.ts'
import { MockOfferProvider } from './offers/MockOfferProvider.ts'
import type { Offer } from '../types/models.ts'

export interface MarketDataClient {
  getFeaturedOffers: (location?: Location) => Promise<Offer[]>
  searchOffers: (query: string, location?: Location) => Promise<Offer[]>
  getOffersByStore: (store?: string, location?: Location) => Promise<Offer[]>
  getOfferDetails: (id: string, location?: Location) => Promise<Offer | null>
}

const offerProvider = createFallbackOfferProvider(new MarktguruProvider({ timeoutMs: 5000, retryCount: 1 }), new MockOfferProvider())

function toUiOffers(offers: Awaited<ReturnType<typeof offerProvider.searchOffers>>) {
  return offers.map(toUiOffer)
}

export const marketDataClient: MarketDataClient = {
  async getFeaturedOffers(location = defaultOfferLocation) {
    return toUiOffers(await offerProvider.getNearbyOffers(location))
  },

  async searchOffers(query, location = defaultOfferLocation) {
    return toUiOffers(await offerProvider.searchOffers(query, location))
  },

  async getOffersByStore(store, location = defaultOfferLocation) {
    if (!store) {
      return toUiOffers(await offerProvider.getNearbyOffers(location))
    }

    return toUiOffers(await offerProvider.getOffersByStore(store, location))
  },

  async getOfferDetails(id, location = defaultOfferLocation) {
    const offer = await offerProvider.getOfferDetails(id, location)
    return offer ? toUiOffer(offer) : null
  },
}

export const mockMarketDataClient = marketDataClient
