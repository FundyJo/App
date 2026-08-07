import { create } from 'zustand'
import { starterShoppingList } from '../services/mockData.ts'
import type { ShoppingListItemModel } from '../types/models.ts'

interface ShoppingListState {
  items: ShoppingListItemModel[]
  toggleItem: (itemId: string) => void
}

export const useShoppingListStore = create<ShoppingListState>((set) => ({
  items: starterShoppingList,
  toggleItem: (itemId) =>
    set((state) => ({
      items: state.items.map((item) => (item.id === itemId ? { ...item, checked: !item.checked } : item)),
    })),
}))
