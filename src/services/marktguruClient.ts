import { featuredOffers } from './mockData.ts'
import type { Offer } from '../types/models.ts'

export interface MarketDataClient {
  getFeaturedOffers: () => Promise<Offer[]>
}

export const mockMarketDataClient: MarketDataClient = {
  async getFeaturedOffers() {
    return featuredOffers
  },
}
