import type { Offer, ShoppingListItemModel } from '../../types/models.ts'

export type OptimizerStrategy = 'single-store' | 'absolute-cheapest' | 'practical'
type BaseUnit = 'kg' | 'l' | 'piece'

export interface OptimizerOptions {
  confidenceThreshold?: number
  costPerKm?: number
  maxCandidatesPerItem?: number
}

export interface StoreTripInfo {
  storeName: string
  storeLogo: string
  storeColor: string
  distanceKm: number
}

export interface MatchConfidence {
  score: number
  level: 'hoch' | 'mittel' | 'niedrig'
  safe: boolean
  reasons: string[]
}

export interface ShoppingAssignment {
  itemId: string
  itemLabel: string
  requestedQuantity: string
  storeName: string
  storeLogo: string
  storeColor: string
  distanceKm: number
  offerId: string
  offerName: string
  packageCount: number
  lineCost: number
  unitPrice?: number
  unitPriceLabel?: string
  confidence: MatchConfidence
}

export interface OptimizedShoppingResult {
  id: OptimizerStrategy
  title: string
  description: string
  productCost: number
  travelCost: number
  totalCost: number
  savings: number
  storeCount: number
  missingProducts: string[]
  assignments: ShoppingAssignment[]
}

export interface ShoppingOptimization {
  analyzedProducts: number
  confidenceThreshold: number
  results: OptimizedShoppingResult[]
}

interface ParsedQuantity {
  amount: number
  unit: BaseUnit
}

interface OfferCandidate {
  item: ShoppingListItemModel
  offer: Offer
  confidence: MatchConfidence
  packageCount: number
  lineCost: number
  unitPrice?: number
  unitPriceLabel?: string
}

const defaultOptions = {
  confidenceThreshold: 0.62,
  costPerKm: 0.35,
  maxCandidatesPerItem: 4,
} satisfies Required<OptimizerOptions>

const unitAliases: Record<string, BaseUnit> = {
  g: 'kg',
  gramm: 'kg',
  kg: 'kg',
  kilogramm: 'kg',
  l: 'l',
  liter: 'l',
  ml: 'l',
  milliliter: 'l',
  st: 'piece',
  stk: 'piece',
  stueck: 'piece',
  stuck: 'piece',
  stück: 'piece',
  packung: 'piece',
  pack: 'piece',
}

const knownBrands = new Set(['milbona', 'milka', 'weihenstephan', 'ja', 'rewe', 'gut', 'bio', 'goldähren', 'goldaehren'])
const stopWords = new Set(['frisch', 'frische', 'haltbar', 'haltbare', 'beste', 'wahl', 'klassik', 'classic', 'bio', 'aus', 'der', 'die', 'das'])
const quantityWords = new Set(['g', 'gramm', 'kg', 'kilogramm', 'l', 'liter', 'ml', 'milliliter', 'stueck', 'stuck', 'stück', 'stk', 'packung', 'pack'])
const categoryRules: Array<[RegExp, string]> = [
  [/(milch|vollmilch|h-milch|butter|käse|kaese|gouda|joghurt)/i, 'Milchprodukte'],
  [/(apfel|äpfel|banane|bananen|obst|gemüse|gemuese)/i, 'Obst & Gemüse'],
  [/(toast|brot|brötchen|broetchen)/i, 'Backwaren'],
  [/(schokolade|süß|suess)/i, 'Süßwaren'],
  [/(kaffee|müsli|muesli)/i, 'Frühstück'],
]

export function optimizeShoppingList(items: ShoppingListItemModel[], offers: Offer[], options: OptimizerOptions = {}): ShoppingOptimization {
  const resolvedOptions = { ...defaultOptions, ...options }
  const activeItems = items.filter((item) => !item.checked)
  const candidatesByItem = new Map<string, OfferCandidate[]>()

  for (const item of activeItems) {
    const candidates = offers
      .map((offer) => createCandidate(item, offer, resolvedOptions.confidenceThreshold))
      .filter((candidate): candidate is OfferCandidate => Boolean(candidate))
      .sort((left, right) => left.lineCost - right.lineCost || right.confidence.score - left.confidence.score)

    candidatesByItem.set(item.id, candidates)
  }

  const singleStore = buildSingleStoreResult(activeItems, candidatesByItem, resolvedOptions)
  const absoluteCheapest = buildCheapestResult(activeItems, candidatesByItem, singleStore.totalCost)
  const practical = buildPracticalResult(activeItems, candidatesByItem, singleStore.totalCost, resolvedOptions)

  return {
    analyzedProducts: activeItems.length,
    confidenceThreshold: resolvedOptions.confidenceThreshold,
    results: [singleStore, absoluteCheapest, practical],
  }
}

export function calculateMatchConfidence(item: ShoppingListItemModel, offer: Offer, threshold = defaultOptions.confidenceThreshold): MatchConfidence {
  const itemTokens = toCoreTokens(item.label)
  const offerTokens = toCoreTokens(offer.productName)
  const overlap = itemTokens.filter((token) => offerTokens.includes(token))
  const itemCoverage = itemTokens.length > 0 ? overlap.length / itemTokens.length : 0
  const uniqueTokens = new Set([...itemTokens, ...offerTokens])
  const jaccard = uniqueTokens.size > 0 ? overlap.length / uniqueTokens.size : 0
  const productScore = itemCoverage * 0.75 + jaccard * 0.25
  const itemCategory = inferCategory(item.label)
  const categoryScore = !itemCategory ? 0.7 : itemCategory === offer.category ? 1 : 0
  const requestedQuantity = parseQuantity(item.quantityLabel || item.label)
  const offerQuantity = parseQuantity(offer.unit || offer.productName)
  const quantityScore = requestedQuantity.unit === offerQuantity.unit ? 1 : 0
  const itemBrand = extractBrand(item.label)
  const offerBrand = extractBrand(offer.productName)
  const brandScore = !itemBrand ? 1 : itemBrand === offerBrand ? 1 : offerBrand ? 0.2 : 0.7
  const score = round(productScore * 0.55 + categoryScore * 0.2 + quantityScore * 0.15 + brandScore * 0.1)
  const safe = score >= threshold && productScore >= 0.45 && quantityScore > 0
  const reasons = [
    `${Math.round(productScore * 100)} % Namensähnlichkeit`,
    categoryScore === 1 ? 'Kategorie passt' : categoryScore === 0 ? 'Kategorie weicht ab' : 'Kategorie unbekannt',
    quantityScore === 1 ? 'Einheit kompatibel' : 'Einheit nicht kompatibel',
  ]

  if (itemBrand) {
    reasons.push(brandScore === 1 ? 'Marke passt' : 'Marke weicht ab')
  }

  return {
    score,
    level: score >= 0.82 ? 'hoch' : score >= threshold ? 'mittel' : 'niedrig',
    safe,
    reasons,
  }
}

export function parseQuantity(label: string): ParsedQuantity {
  const normalized = normalizeText(label)
  const multiplierMatch = normalized.match(/(\d+(?:\.\d+)?)\s*(?:x|×)\s*(\d+(?:\.\d+)?)?\s*([a-zäöü]+)/i)

  if (multiplierMatch) {
    const multiplier = Number(multiplierMatch[1])
    const packageSize = Number(multiplierMatch[2] ?? 1)
    const parsedUnit = normalizeUnit(multiplierMatch[3])

    if (parsedUnit) {
      return toBaseQuantity(multiplier * packageSize, multiplierMatch[3], parsedUnit)
    }
  }

  const quantityMatch = normalized.match(/(\d+(?:\.\d+)?)\s*([a-zäöü]+)/i)

  if (quantityMatch) {
    const parsedUnit = normalizeUnit(quantityMatch[2])

    if (parsedUnit) {
      return toBaseQuantity(Number(quantityMatch[1]), quantityMatch[2], parsedUnit)
    }
  }

  const unitOnlyMatch = normalized.match(/\b(kg|g|l|liter|ml|stück|stueck|stk|packung)\b/i)

  if (unitOnlyMatch) {
    const parsedUnit = normalizeUnit(unitOnlyMatch[1])

    if (parsedUnit) {
      return toBaseQuantity(1, unitOnlyMatch[1], parsedUnit)
    }
  }

  return { amount: 1, unit: 'piece' }
}

function createCandidate(item: ShoppingListItemModel, offer: Offer, threshold: number): OfferCandidate | null {
  const confidence = calculateMatchConfidence(item, offer, threshold)

  if (!confidence.safe) {
    return null
  }

  const requestedQuantity = parseQuantity(item.quantityLabel || item.label)
  const offerQuantity = parseQuantity(offer.unit || offer.productName)

  if (requestedQuantity.unit !== offerQuantity.unit || offerQuantity.amount <= 0) {
    return null
  }

  const packageCount = Math.max(1, Math.ceil(requestedQuantity.amount / offerQuantity.amount))
  const lineCost = roundMoney(packageCount * offer.currentPrice)
  const unitPrice = roundMoney(offer.currentPrice / offerQuantity.amount)

  return {
    item,
    offer,
    confidence,
    packageCount,
    lineCost,
    unitPrice,
    unitPriceLabel: `€/${unitLabel(offerQuantity.unit)}`,
  }
}

function buildSingleStoreResult(items: ShoppingListItemModel[], candidatesByItem: Map<string, OfferCandidate[]>, options: Required<OptimizerOptions>): OptimizedShoppingResult {
  const stores = new Map<string, OfferCandidate[]>()

  for (const candidates of candidatesByItem.values()) {
    for (const candidate of candidates) {
      const existing = stores.get(candidate.offer.storeName) ?? []
      existing.push(candidate)
      stores.set(candidate.offer.storeName, existing)
    }
  }

  const storeResults = [...stores.keys()].map((storeName) => {
    const assignments = items.flatMap((item) => {
      const candidate = candidatesByItem.get(item.id)?.filter((entry) => entry.offer.storeName === storeName).sort((left, right) => left.lineCost - right.lineCost)[0]
      return candidate ? [toAssignment(candidate)] : []
    })
    const missingProducts = missingProductsFor(items, assignments)
    const productCost = sum(assignments.map((assignment) => assignment.lineCost))
    const travelCost = calculateTravelCost(assignments, options.costPerKm)

    return createResult('single-store', 'Günstigster Einkauf bei einem Händler', 'Ein Stopp, fehlende Produkte werden separat ausgewiesen.', productCost, travelCost, 0, missingProducts, assignments)
  })

  return storeResults.sort((left, right) => left.missingProducts.length - right.missingProducts.length || left.totalCost - right.totalCost)[0]
    ?? createResult('single-store', 'Günstigster Einkauf bei einem Händler', 'Keine sicheren Treffer gefunden.', 0, 0, 0, items.map((item) => item.label), [])
}

function buildCheapestResult(items: ShoppingListItemModel[], candidatesByItem: Map<string, OfferCandidate[]>, referenceCost: number): OptimizedShoppingResult {
  const assignments = items.flatMap((item) => {
    const candidate = candidatesByItem.get(item.id)?.[0]
    return candidate ? [toAssignment(candidate)] : []
  })
  const productCost = sum(assignments.map((assignment) => assignment.lineCost))

  return createResult('absolute-cheapest', 'Absolut günstigste Verteilung', 'Ignoriert Zusatzfahrten und wählt pro Artikel den niedrigsten sicheren Treffer.', productCost, 0, referenceCost, missingProductsFor(items, assignments), assignments)
}

function buildPracticalResult(items: ShoppingListItemModel[], candidatesByItem: Map<string, OfferCandidate[]>, referenceCost: number, options: Required<OptimizerOptions>): OptimizedShoppingResult {
  const choices = items.map((item) => (candidatesByItem.get(item.id) ?? []).slice(0, options.maxCandidatesPerItem))
  const combinations: OfferCandidate[][] = []

  collectCombinations(choices, 0, [], combinations, 5000)

  const bestCombination = combinations
    .map((combination) => {
      const assignments = combination.map(toAssignment)
      const productCost = sum(assignments.map((assignment) => assignment.lineCost))
      const travelCost = calculateTravelCost(assignments, options.costPerKm)
      return createResult('practical', 'Praktische Empfehlung', 'Berücksichtigt geschätzte Zusatzfahrten mit 0,35 €/km.', productCost, travelCost, referenceCost, missingProductsFor(items, assignments), assignments)
    })
    .sort((left, right) => left.missingProducts.length - right.missingProducts.length || left.totalCost - right.totalCost)[0]

  return bestCombination ?? createEmptyResult('practical', 'Praktische Empfehlung')
}

function collectCombinations(choices: OfferCandidate[][], index: number, current: OfferCandidate[], combinations: OfferCandidate[][], limit: number) {
  if (combinations.length >= limit) {
    return
  }

  if (index >= choices.length) {
    combinations.push([...current])
    return
  }

  if (choices[index].length === 0) {
    collectCombinations(choices, index + 1, current, combinations, limit)
    return
  }

  for (const candidate of choices[index]) {
    current.push(candidate)
    collectCombinations(choices, index + 1, current, combinations, limit)
    current.pop()
  }
}

function toAssignment(candidate: OfferCandidate): ShoppingAssignment {
  return {
    itemId: candidate.item.id,
    itemLabel: candidate.item.label,
    requestedQuantity: candidate.item.quantityLabel,
    storeName: candidate.offer.storeName,
    storeLogo: candidate.offer.storeLogo,
    storeColor: candidate.offer.storeColor,
    distanceKm: candidate.offer.distanceKm,
    offerId: candidate.offer.id,
    offerName: candidate.offer.productName,
    packageCount: candidate.packageCount,
    lineCost: candidate.lineCost,
    unitPrice: candidate.unitPrice,
    unitPriceLabel: candidate.unitPriceLabel,
    confidence: candidate.confidence,
  }
}

function createResult(id: OptimizerStrategy, title: string, description: string, productCost: number, travelCost: number, referenceCost: number, missingProducts: string[], assignments: ShoppingAssignment[]): OptimizedShoppingResult {
  const totalCost = roundMoney(productCost + travelCost)

  return {
    id,
    title,
    description,
    productCost: roundMoney(productCost),
    travelCost: roundMoney(travelCost),
    totalCost,
    savings: roundMoney(Math.max(0, referenceCost - totalCost)),
    storeCount: new Set(assignments.map((assignment) => assignment.storeName)).size,
    missingProducts,
    assignments,
  }
}

function createEmptyResult(id: OptimizerStrategy, title: string): OptimizedShoppingResult {
  return createResult(id, title, 'Keine sicheren Treffer gefunden.', 0, 0, 0, [], [])
}

function calculateTravelCost(assignments: ShoppingAssignment[], costPerKm: number) {
  const storeDistances = new Map<string, number>()

  for (const assignment of assignments) {
    const existingDistance = storeDistances.get(assignment.storeName) ?? 0
    storeDistances.set(assignment.storeName, Math.max(existingDistance, assignment.distanceKm))
  }

  const distanceCost = [...storeDistances.values()].reduce((total, distanceKm) => total + distanceKm * 2 * costPerKm, 0)

  return roundMoney(distanceCost)
}

function missingProductsFor(items: ShoppingListItemModel[], assignments: ShoppingAssignment[]) {
  const assignedIds = new Set(assignments.map((assignment) => assignment.itemId))
  return items.filter((item) => !assignedIds.has(item.id)).map((item) => item.label)
}

function inferCategory(label: string) {
  return categoryRules.find(([matcher]) => matcher.test(label))?.[1]
}

function extractBrand(label: string) {
  return tokenize(label).find((token) => knownBrands.has(token))
}

function toCoreTokens(label: string) {
  return [...new Set(tokenize(label).map(canonicalToken).filter((token) => token && !knownBrands.has(token) && !stopWords.has(token) && !quantityWords.has(token) && !/^\d/.test(token)))]
}

function tokenize(label: string) {
  return normalizeText(label).match(/[a-z0-9äöüß]+(?:\.[0-9]+)?/g)?.map(stemToken) ?? []
}

function canonicalToken(token: string) {
  if (['vollmilch', 'hmilch'].includes(token)) {
    return 'milch'
  }

  if (token === 'kaese') {
    return 'käse'
  }

  return token
}

function stemToken(token: string) {
  if (token === 'äpfel' || token === 'aepfel') {
    return 'apfel'
  }

  if (token.length > 5 && token.endsWith('en')) {
    return token.slice(0, -2)
  }

  if (token.length > 4 && (token.endsWith('e') || token.endsWith('s'))) {
    return token.slice(0, -1)
  }

  return token
}

function normalizeText(value: string) {
  return value.toLowerCase().replace(/,/g, '.').replace(/-/g, '').replace(/ä/g, 'ä').replace(/ö/g, 'ö').replace(/ü/g, 'ü').replace(/ß/g, 'ss')
}

function normalizeUnit(unit: string) {
  return unitAliases[unit.toLowerCase()]
}

function toBaseQuantity(amount: number, originalUnit: string, unit: BaseUnit): ParsedQuantity {
  const normalizedUnit = originalUnit.toLowerCase()

  if (normalizedUnit === 'g' || normalizedUnit === 'gramm') {
    return { amount: amount / 1000, unit }
  }

  if (normalizedUnit === 'ml' || normalizedUnit === 'milliliter') {
    return { amount: amount / 1000, unit }
  }

  return { amount, unit }
}

function unitLabel(unit: BaseUnit) {
  return unit === 'piece' ? 'Stück' : unit
}

function sum(values: number[]) {
  return roundMoney(values.reduce((total, value) => total + value, 0))
}

function round(value: number) {
  return Math.round(value * 100) / 100
}

function roundMoney(value: number) {
  return Math.round((value + Number.EPSILON) * 100) / 100
}
