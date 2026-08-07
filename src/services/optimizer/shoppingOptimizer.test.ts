import { describe, expect, it } from 'vitest'
import type { Offer, ShoppingListItemModel } from '../../types/models.ts'
import { calculateMatchConfidence, optimizeShoppingList, parseQuantity } from './shoppingOptimizer.ts'

const baseOffer = {
  storeLogo: 'S',
  storeColor: '#123456',
  previousPrice: 1.99,
  validUntil: '2026-08-31',
  productImage: '🛒',
  discountPercent: 0,
  priceHistory: [],
} satisfies Partial<Offer>

function item(id: string, label: string, quantityLabel: string): ShoppingListItemModel {
  return { id, label, quantityLabel, checked: false }
}

function offer(input: Pick<Offer, 'id' | 'productName' | 'storeName' | 'currentPrice' | 'unit' | 'distanceKm' | 'category'>): Offer {
  return {
    ...baseOffer,
    ...input,
    storeLogo: input.storeName.slice(0, 1),
  } as Offer
}

describe('parseQuantity', () => {
  it('normalizes multipliers and metric package sizes', () => {
    expect(parseQuantity('2 × 1L')).toEqual({ amount: 2, unit: 'l' })
    expect(parseQuantity('250g')).toEqual({ amount: 0.25, unit: 'kg' })
    expect(parseQuantity('1 Stück')).toEqual({ amount: 1, unit: 'piece' })
  })
})

describe('calculateMatchConfidence', () => {
  it('marks equivalent milk labels as a safe high confidence match', () => {
    const confidence = calculateMatchConfidence(
      item('milk', 'Milch 3,5%', '1L'),
      offer({ id: 'milk-rewe', productName: 'Frische Vollmilch 3,5 %, 1 Liter', storeName: 'REWE', currentPrice: 1.19, unit: '1 Liter', distanceKm: 1, category: 'Milchprodukte' }),
    )

    expect(confidence.safe).toBe(true)
    expect(confidence.score).toBeGreaterThanOrEqual(0.82)
  })

  it('does not merge milk and oat drink automatically', () => {
    const confidence = calculateMatchConfidence(
      item('milk', 'Milch', '1L'),
      offer({ id: 'oat-lidl', productName: 'Haferdrink Barista', storeName: 'LIDL', currentPrice: 0.99, unit: '1 Liter', distanceKm: 1, category: 'Getränke' }),
    )

    expect(confidence.safe).toBe(false)
  })
})

describe('optimizeShoppingList', () => {
  const shoppingList = [
    item('milk', 'Milch 3,5%', '2 × 1L'),
    item('apples', 'Äpfel', '1 kg'),
    item('toast', 'Toastbrot', '1 Stück'),
    { ...item('butter', 'Butter', '250g'), checked: true },
  ]

  const offers = [
    offer({ id: 'milk-aldi', productName: 'Frische Vollmilch 3,5 %, 1 Liter', storeName: 'ALDI', currentPrice: 1, unit: '1 Liter', distanceKm: 1, category: 'Milchprodukte' }),
    offer({ id: 'milk-lidl', productName: 'Frische Vollmilch 3,5 %, 1 Liter', storeName: 'LIDL', currentPrice: 0.8, unit: '1 Liter', distanceKm: 5, category: 'Milchprodukte' }),
    offer({ id: 'apples-aldi', productName: 'Elstar Äpfel lose', storeName: 'ALDI', currentPrice: 1.5, unit: '1 kg', distanceKm: 1, category: 'Obst & Gemüse' }),
    offer({ id: 'toast-aldi', productName: 'Toastbrot Weizen', storeName: 'ALDI', currentPrice: 0.9, unit: '1 Stück', distanceKm: 1, category: 'Backwaren' }),
    offer({ id: 'toast-lidl', productName: 'Toastbrot Weizen', storeName: 'LIDL', currentPrice: 0.8, unit: '1 Stück', distanceKm: 5, category: 'Backwaren' }),
  ]

  it('calculates single-store, absolute cheapest and practical results', () => {
    const optimization = optimizeShoppingList(shoppingList, offers, { costPerKm: 0.35 })
    const singleStore = optimization.results.find((result) => result.id === 'single-store')
    const absoluteCheapest = optimization.results.find((result) => result.id === 'absolute-cheapest')
    const practical = optimization.results.find((result) => result.id === 'practical')

    expect(optimization.analyzedProducts).toBe(3)
    expect(singleStore?.totalCost).toBe(5.1)
    expect(singleStore?.storeCount).toBe(1)
    expect(absoluteCheapest?.productCost).toBe(3.9)
    expect(absoluteCheapest?.storeCount).toBe(2)
    expect(practical?.totalCost).toBe(5.1)
    expect(practical?.storeCount).toBe(1)
  })

  it('multiplies quantities and exposes base unit prices', () => {
    const optimization = optimizeShoppingList(shoppingList, offers)
    const milkAssignment = optimization.results
      .find((result) => result.id === 'absolute-cheapest')
      ?.assignments.find((assignment) => assignment.itemId === 'milk')

    expect(milkAssignment?.storeName).toBe('LIDL')
    expect(milkAssignment?.packageCount).toBe(2)
    expect(milkAssignment?.lineCost).toBe(1.6)
    expect(milkAssignment?.unitPriceLabel).toBe('€/l')
  })

  it('reports products without a safe match as missing', () => {
    const optimization = optimizeShoppingList(
      [item('milk', 'Milch', '1L')],
      [offer({ id: 'oat-lidl', productName: 'Haferdrink Barista', storeName: 'LIDL', currentPrice: 0.99, unit: '1 Liter', distanceKm: 1, category: 'Getränke' })],
    )

    expect(optimization.results.every((result) => result.missingProducts.includes('Milch'))).toBe(true)
  })
})
