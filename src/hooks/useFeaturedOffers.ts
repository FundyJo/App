import { useQuery } from '@tanstack/react-query'
import { mockMarketDataClient } from '../services/marktguruClient.ts'

export function useFeaturedOffers() {
  return useQuery({
    queryKey: ['featured-offers'],
    queryFn: mockMarketDataClient.getFeaturedOffers,
  })
}
