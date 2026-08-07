import { defaultOfferLocation, OfferProviderError, withRetry, withTimeout, type Location, type Offer, type OfferProvider, type RemoteOfferProviderOptions } from './OfferProvider.ts'

interface MarktguruConfig {
  config?: {
    apiKey?: string
    clientKey?: string
  }
}

interface MarktguruAdvertiser {
  uniqueName: string
  id: string
  name: string
}

interface MarktguruCategory {
  name: string
}

interface MarktguruOffer {
  id: number
  description: string
  price: number
  oldPrice: number | null
  referencePrice: number
  advertisers: MarktguruAdvertiser[]
  categories: MarktguruCategory[]
  product: {
    id: number
    name: string
    description: string | null
  }
  brand?: {
    name: string
  }
  unit: {
    shortName: string
    name: string
  }
  validityDates: Array<{ from: string; to: string }>
  externalUrl: string | null
}

interface MarktguruSearchResponse {
  results?: MarktguruOffer[]
}

interface MarktguruKeys {
  apiKey: string
  clientKey: string
}

const imageBaseUrl = 'https://mg2de.b-cdn.net/api/v1/offers'

function getZipCode(location?: Location) {
  return Number(location?.zipCode ?? defaultOfferLocation.zipCode)
}

function normalizeStoreColor(uniqueName: string) {
  if (uniqueName.includes('lidl')) return '#0050AA'
  if (uniqueName.includes('rewe')) return '#D72D2D'
  if (uniqueName.includes('aldi')) return '#00A6D6'
  if (uniqueName.includes('penny')) return '#F2C400'
  if (uniqueName.includes('kaufland')) return '#D0001B'
  return '#74B83E'
}

function normalizeMarktguruOffer(offer: MarktguruOffer): Offer {
  const advertiser = offer.advertisers[0]
  const validFrom = offer.validityDates[0]?.from
  const validUntil = offer.validityDates[0]?.to
  const previous = offer.oldPrice ?? undefined
  const discountPercent = previous && previous > offer.price ? Math.round(((previous - offer.price) / previous) * 100) : 0
  const storeName = advertiser?.name ?? 'Marktguru'
  const storeId = advertiser?.uniqueName ?? storeName.toLowerCase()

  return {
    id: String(offer.id),
    product: {
      id: String(offer.product.id),
      name: offer.product.name || offer.description,
      description: offer.product.description ?? offer.description,
      brand: offer.brand?.name,
      imageUrl: `${imageBaseUrl}/${offer.id}/images/default/0/medium.jpg`,
      category: offer.categories[0]?.name,
      quantityLabel: offer.unit.shortName || offer.unit.name,
    },
    store: {
      id: storeId,
      name: storeName,
      logo: storeName.slice(0, 1).toUpperCase(),
      color: normalizeStoreColor(storeId),
    },
    price: {
      current: offer.price,
      previous,
      reference: offer.referencePrice,
      unit: offer.unit.shortName || offer.unit.name,
      currency: 'EUR',
      discountPercent,
      history: [{ date: validUntil ?? new Date().toISOString().slice(0, 10), price: offer.price }],
    },
    validFrom,
    validUntil,
    externalUrl: offer.externalUrl ?? undefined,
    source: 'marktguru',
  }
}

export class MarktguruProvider implements OfferProvider {
  private readonly timeoutMs: number
  private readonly retryCount: number
  private keys?: MarktguruKeys

  constructor(options: RemoteOfferProviderOptions = {}) {
    this.timeoutMs = options.timeoutMs ?? 7000
    this.retryCount = options.retryCount ?? 1
  }

  async searchOffers(query: string, location?: Location) {
    return this.search(query, location)
  }

  async getNearbyOffers(location?: Location) {
    return this.search('', location)
  }

  async getOffersByStore(store: string, location?: Location) {
    return this.search('', location, [store])
  }

  async getOfferDetails(id: string, location?: Location) {
    const offers = await this.search('', location)
    return offers.find((offer) => offer.id === id) ?? null
  }

  private async search(query: string, location?: Location, allowedRetailers: string[] = []) {
    try {
      return await withRetry(async () => {
        const keys = await this.getKeys()
        const params = new URLSearchParams({
          as: 'web',
          q: query,
          limit: '1000',
          offset: '0',
          zipCode: String(getZipCode(location)),
        })

        const response = await withTimeout(
          (signal) =>
            fetch(`https://api.marktguru.de/api/v1/offers/search?${params.toString()}`, {
              signal,
              headers: {
                'x-apikey': keys.apiKey,
                'x-clientkey': keys.clientKey,
              },
            }),
          this.timeoutMs,
        )

        if (!response.ok) {
          throw new OfferProviderError(`Marktguru search failed with status ${response.status}`)
        }

        const data = (await response.json()) as MarktguruSearchResponse
        const offers = (data.results ?? []).map(normalizeMarktguruOffer)

        if (allowedRetailers.length === 0) {
          return offers
        }

        const allowed = new Set(allowedRetailers.map((retailer) => retailer.toLowerCase()))
        return offers.filter((offer) => allowed.has(offer.store.id.toLowerCase()))
      }, this.retryCount)
    } catch (error) {
      throw new OfferProviderError('Marktguru search is unavailable', error)
    }
  }

  private async getKeys() {
    if (this.keys) {
      return this.keys
    }

    try {
      this.keys = await withRetry(async () => {
        const response = await withTimeout((signal) => fetch('https://marktguru.de', { signal }), this.timeoutMs)

        if (!response.ok) {
          throw new OfferProviderError(`Marktguru config failed with status ${response.status}`)
        }

        const html = await response.text()
        const matches = html.matchAll(/<script\s+type="application\/json">(.*?)<\/script>/gms)
        let config: MarktguruConfig | undefined

        for (const match of matches) {
          config = JSON.parse(match[1]) as MarktguruConfig
        }

        const apiKey = config?.config?.apiKey
        const clientKey = config?.config?.clientKey

        if (!apiKey || !clientKey) {
          throw new OfferProviderError('Marktguru config did not include API keys')
        }

        return { apiKey, clientKey }
      }, this.retryCount)

      return this.keys
    } catch (error) {
      throw new OfferProviderError('Marktguru config is unavailable', error)
    }
  }
}
