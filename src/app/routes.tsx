import { Navigate, createHashRouter } from 'react-router-dom'
import { AppScaffold } from '../components/AppScaffold.tsx'
import { OffersScreen } from '../features/offers/OffersScreen.tsx'
import { OptimizerScreen } from '../features/optimizer/OptimizerScreen.tsx'
import { PriceComparisonScreen } from '../features/price-comparison/PriceComparisonScreen.tsx'
import { PriceHistoryScreen } from '../features/price-history/PriceHistoryScreen.tsx'
import { ProfileScreen } from '../features/profile/ProfileScreen.tsx'
import { ProductSearchScreen } from '../features/search/ProductSearchScreen.tsx'
import { ShoppingListScreen } from '../features/shopping-lists/ShoppingListScreen.tsx'
import { StoresScreen } from '../features/stores/StoresScreen.tsx'
import { HomeScreen } from '../features/home/HomeScreen.tsx'

const navigationPaths = ['/', '/shopping-lists', '/search', '/offers', '/profile']
const secondaryPaths = ['/stores', '/optimizer', '/price-history', '/price-comparison']
const allowedNavigationPaths = new Set([...navigationPaths, ...secondaryPaths])

export function isNavigationPath(path: string) {
  return allowedNavigationPaths.has(path)
}

export const router = createHashRouter([
  {
    path: '/',
    element: <AppScaffold />,
    children: [
      { index: true, element: <HomeScreen /> },
      { path: 'shopping-lists', element: <ShoppingListScreen /> },
      { path: 'search', element: <ProductSearchScreen /> },
      { path: 'offers', element: <OffersScreen /> },
      { path: 'profile', element: <ProfileScreen /> },
      { path: 'stores', element: <StoresScreen /> },
      { path: 'optimizer', element: <OptimizerScreen /> },
      { path: 'price-history', element: <PriceHistoryScreen /> },
      { path: 'price-comparison', element: <PriceComparisonScreen /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])
