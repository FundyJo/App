import { invoke } from '@tauri-apps/api/core'

export interface ShoppingListRecord {
  id: string
  name: string
  createdAt: string
  updatedAt: string
}

export interface ShoppingListInput {
  id: string
  name: string
}

export interface ShoppingListItemRecord {
  id: string
  listId: string
  productId?: string | null
  label: string
  quantityLabel: string
  checked: boolean
  sortOrder: number
  createdAt: string
  updatedAt: string
}

export interface ShoppingListItemInput {
  id: string
  listId: string
  productId?: string | null
  label: string
  quantityLabel: string
  checked: boolean
  sortOrder: number
}

export interface ProductInput {
  id: string
  name: string
  description?: string | null
  brand?: string | null
  category?: string | null
  imageUrl?: string | null
  quantityLabel?: string | null
}

export interface StoreInput {
  id: string
  name: string
  logo?: string | null
  color?: string | null
  address?: string | null
  distanceKm?: number | null
  openUntil?: string | null
}

export interface FavoriteInput {
  id: string
  targetType: string
  targetId: string
}

export interface OfferCacheInput {
  id: string
  queryKey: string
  payload: string
  expiresAt?: string | null
}

export interface PriceHistoryInput {
  id: string
  productId: string
  storeId?: string | null
  price: number
  currency: string
  observedAt: string
}

export interface SettingInput {
  key: string
  value: string
}

function createStableId(prefix: string) {
  const randomId = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`
  return `${prefix}-${randomId}`
}

async function runCommand<T>(command: string, args?: Record<string, unknown>) {
  try {
    return await invoke<T>(command, args)
  } catch (error) {
    throw new Error(typeof error === 'string' ? error : `Tauri command failed: ${command}`)
  }
}

export const databaseService = {
  createStableId,

  listShoppingLists() {
    return runCommand<ShoppingListRecord[]>('list_shopping_lists')
  },

  createShoppingList(list: ShoppingListInput) {
    return runCommand<ShoppingListRecord>('create_shopping_list', { list })
  },

  updateShoppingList(list: ShoppingListInput) {
    return runCommand<ShoppingListRecord>('update_shopping_list', { list })
  },

  deleteShoppingList(id: string) {
    return runCommand<void>('delete_shopping_list', { id })
  },

  listShoppingListItems(listId: string) {
    return runCommand<ShoppingListItemRecord[]>('list_shopping_list_items', { listId })
  },

  addShoppingListItem(item: ShoppingListItemInput) {
    return runCommand<ShoppingListItemRecord>('add_shopping_list_item', { item })
  },

  updateShoppingListItem(item: ShoppingListItemInput) {
    return runCommand<ShoppingListItemRecord>('update_shopping_list_item', { item })
  },

  setShoppingListItemChecked(id: string, checked: boolean) {
    return runCommand<ShoppingListItemRecord>('set_shopping_list_item_checked', { id, checked })
  },

  deleteShoppingListItem(id: string) {
    return runCommand<void>('delete_shopping_list_item', { id })
  },

  upsertProduct(product: ProductInput) {
    return runCommand('upsert_product', { product })
  },

  listProducts() {
    return runCommand('list_products')
  },

  deleteProduct(id: string) {
    return runCommand<void>('delete_product', { id })
  },

  upsertStore(store: StoreInput) {
    return runCommand('upsert_store', { store })
  },

  listStores() {
    return runCommand('list_stores')
  },

  deleteStore(id: string) {
    return runCommand<void>('delete_store', { id })
  },

  addFavorite(favorite: FavoriteInput) {
    return runCommand('add_favorite', { favorite })
  },

  listFavorites() {
    return runCommand('list_favorites')
  },

  deleteFavorite(id: string) {
    return runCommand<void>('delete_favorite', { id })
  },

  upsertOfferCache(offer: OfferCacheInput) {
    return runCommand('upsert_offer_cache', { offer })
  },

  listOfferCache() {
    return runCommand('list_offer_cache')
  },

  deleteOfferCache(id: string) {
    return runCommand<void>('delete_offer_cache', { id })
  },

  addPriceHistory(point: PriceHistoryInput) {
    return runCommand('add_price_history', { point })
  },

  listPriceHistory(productId: string) {
    return runCommand('list_price_history', { productId })
  },

  deletePriceHistory(id: string) {
    return runCommand<void>('delete_price_history', { id })
  },

  upsertSetting(setting: SettingInput) {
    return runCommand('upsert_setting', { setting })
  },

  listSettings() {
    return runCommand('list_settings')
  },

  deleteSetting(key: string) {
    return runCommand<void>('delete_setting', { key })
  },
}
