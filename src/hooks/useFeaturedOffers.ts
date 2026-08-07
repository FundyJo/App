import { useQuery } from '@tanstack/react-query'
import { marketDataClient } from '../services/marktguruClient.ts'

export function useFeaturedOffers() {
  return useQuery({
    queryKey: ['featured-offers'],
    queryFn: () => marketDataClient.getFeaturedOffers(),
  })
}

export function useOfferSearch(query: string) {
  return useQuery({
    queryKey: ['offer-search', query],
    queryFn: () => marketDataClient.searchOffers(query),
  })
}

export function useStoreOffers(store?: string) {
  return useQuery({
    queryKey: ['store-offers', store ?? 'nearby'],
    queryFn: () => marketDataClient.getOffersByStore(store),
  })
}

export function useOfferDetails(id?: string) {
  return useQuery({
    queryKey: ['offer-details', id],
    queryFn: () => (id ? marketDataClient.getOfferDetails(id) : null),
    enabled: Boolean(id),
  })
}
