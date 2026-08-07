import { Navigate, createHashRouter } from 'react-router-dom'
import { AppScaffold } from '../components/AppScaffold.tsx'
import { PlaceholderScreen } from '../components/PlaceholderScreen.tsx'
import { OffersScreen } from '../features/offers/OffersScreen.tsx'
import { OptimizerScreen } from '../features/optimizer/OptimizerScreen.tsx'
import { PriceComparisonScreen } from '../features/price-comparison/PriceComparisonScreen.tsx'
import { PriceHistoryScreen } from '../features/price-history/PriceHistoryScreen.tsx'
import { ProfileScreen } from '../features/profile/ProfileScreen.tsx'
import { ProductDetailScreen } from '../features/product/ProductDetailScreen.tsx'
import { ProductSearchScreen } from '../features/search/ProductSearchScreen.tsx'
import { ShoppingListScreen } from '../features/shopping-lists/ShoppingListScreen.tsx'
import { StoresScreen } from '../features/stores/StoresScreen.tsx'
import { HomeScreen } from '../features/home/HomeScreen.tsx'

const allowedNavigationPaths = new Set(['/', '/lists', '/search', '/offers', '/profile'])

export function isNavigationPath(path: string) {
  return allowedNavigationPaths.has(path)
}

export const router = createHashRouter([
  {
    path: '/',
    element: <AppScaffold />,
    children: [
      { index: true, element: <HomeScreen /> },
      { path: 'lists', element: <ShoppingListScreen /> },
      { path: 'lists/:id', element: <ShoppingListScreen /> },
      { path: 'search', element: <ProductSearchScreen /> },
      { path: 'product/:id', element: <ProductDetailScreen /> },
      { path: 'offers', element: <OffersScreen /> },
      { path: 'offers/:store', element: <OffersScreen /> },
      { path: 'profile', element: <ProfileScreen /> },
      { path: 'stores', element: <StoresScreen /> },
      { path: 'map', element: <StoresScreen /> },
      { path: 'optimizer', element: <OptimizerScreen /> },
      { path: 'compare/:id', element: <PriceComparisonScreen /> },
      { path: 'history/:productId', element: <PriceHistoryScreen /> },
      { path: 'favorites', element: <PlaceholderScreen title="Favoriten" /> },
      { path: 'settings', element: <PlaceholderScreen title="Einstellungen" /> },
      { path: 'shopping-lists', element: <Navigate to="/lists" replace /> },
      { path: 'price-comparison', element: <Navigate to="/compare/offer-apples" replace /> },
      { path: 'price-history', element: <Navigate to="/history/offer-butter" replace /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])
