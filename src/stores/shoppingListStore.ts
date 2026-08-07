import { create } from 'zustand'
import { databaseService, type ShoppingListRecord } from '../services/database.ts'
import { starterShoppingList } from '../services/mockData.ts'
import type { ShoppingListItemModel } from '../types/models.ts'

interface ShoppingListState {
  activeList?: ShoppingListRecord
  items: ShoppingListItemModel[]
  loading: boolean
  error?: string
  initialize: () => Promise<void>
  createList: (name?: string) => Promise<void>
  addItem: () => Promise<void>
  toggleItem: (itemId: string) => Promise<void>
  deleteItem: (itemId: string) => Promise<void>
}

function toShoppingListItem(item: { id: string; label: string; quantityLabel: string; checked: boolean }): ShoppingListItemModel {
  return {
    id: item.id,
    label: item.label,
    quantityLabel: item.quantityLabel,
    checked: item.checked,
  }
}

function toErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : 'Die Einkaufsliste konnte nicht gespeichert werden.'
}

async function seedDefaultList() {
  const list = await databaseService.createShoppingList({ id: 'list-weekly', name: 'Wocheneinkauf' })

  await Promise.all(
    starterShoppingList.map((item, index) =>
      databaseService.addShoppingListItem({
        id: item.id,
        listId: list.id,
        productId: null,
        label: item.label,
        quantityLabel: item.quantityLabel,
        checked: item.checked,
        sortOrder: index,
      }),
    ),
  )

  return list
}

export const useShoppingListStore = create<ShoppingListState>((set, get) => ({
  items: [],
  loading: false,

  initialize: async () => {
    set({ loading: true, error: undefined })

    try {
      const lists = await databaseService.listShoppingLists()
      const activeList = lists[0] ?? (await seedDefaultList())
      const items = await databaseService.listShoppingListItems(activeList.id)

      set({ activeList, items: items.map(toShoppingListItem), loading: false })
    } catch (error) {
      set({ items: starterShoppingList, loading: false, error: toErrorMessage(error) })
    }
  },

  createList: async (name = 'Neue Einkaufsliste') => {
    set({ loading: true, error: undefined })

    try {
      const activeList = await databaseService.createShoppingList({ id: databaseService.createStableId('list'), name })
      set({ activeList, items: [], loading: false })
    } catch (error) {
      set({ loading: false, error: toErrorMessage(error) })
    }
  },

  addItem: async () => {
    const { activeList, items } = get()

    if (!activeList) {
      return
    }

    const item = {
      id: databaseService.createStableId('item'),
      listId: activeList.id,
      productId: null,
      label: 'Neuer Artikel',
      quantityLabel: '1 Stück',
      checked: false,
      sortOrder: items.length,
    }

    set({ error: undefined })

    try {
      const savedItem = await databaseService.addShoppingListItem(item)
      set((state) => ({ items: [...state.items, toShoppingListItem(savedItem)] }))
    } catch (error) {
      set({ error: toErrorMessage(error) })
    }
  },

  toggleItem: async (itemId) => {
    const item = get().items.find((entry) => entry.id === itemId)

    if (!item) {
      return
    }

    const checked = !item.checked
    set((state) => ({
      error: undefined,
      items: state.items.map((entry) => (entry.id === itemId ? { ...entry, checked } : entry)),
    }))

    try {
      await databaseService.setShoppingListItemChecked(itemId, checked)
    } catch (error) {
      set((state) => ({
        error: toErrorMessage(error),
        items: state.items.map((entry) => (entry.id === itemId ? { ...entry, checked: item.checked } : entry)),
      }))
    }
  },

  deleteItem: async (itemId) => {
    const previousItems = get().items
    set({ error: undefined, items: previousItems.filter((item) => item.id !== itemId) })

    try {
      await databaseService.deleteShoppingListItem(itemId)
    } catch (error) {
      set({ error: toErrorMessage(error), items: previousItems })
    }
  },
}))
