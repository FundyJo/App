import HistoryIcon from '@mui/icons-material/History'
import HomeRoundedIcon from '@mui/icons-material/HomeRounded'
import LocalOfferRoundedIcon from '@mui/icons-material/LocalOfferRounded'
import MapRoundedIcon from '@mui/icons-material/MapRounded'
import PersonRoundedIcon from '@mui/icons-material/PersonRounded'
import PlaylistAddCheckRoundedIcon from '@mui/icons-material/PlaylistAddCheckRounded'
import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import TuneRoundedIcon from '@mui/icons-material/TuneRounded'
import type { SvgIconComponent } from '@mui/icons-material'
import { Navigate, createHashRouter } from 'react-router-dom'
import { AppShell } from '../components/AppShell.tsx'
import { HomeScreen } from '../features/home/HomeScreen.tsx'
import { PlaceholderScreen } from '../components/PlaceholderScreen.tsx'

export interface NavigationItem {
  label: string
  path: string
  icon: SvgIconComponent
}

export const navigationItems: NavigationItem[] = [
  { label: 'Home', path: '/', icon: HomeRoundedIcon },
  { label: 'Suche', path: '/search', icon: SearchRoundedIcon },
  { label: 'Angebote', path: '/offers', icon: LocalOfferRoundedIcon },
  { label: 'Listen', path: '/shopping-lists', icon: PlaylistAddCheckRoundedIcon },
  { label: 'Läden', path: '/stores', icon: MapRoundedIcon },
]

export const secondaryNavigationItems: NavigationItem[] = [
  { label: 'Optimierer', path: '/optimizer', icon: TuneRoundedIcon },
  { label: 'Preisverlauf', path: '/price-history', icon: HistoryIcon },
  { label: 'Profil', path: '/profile', icon: PersonRoundedIcon },
]

const allowedNavigationPaths = new Set([...navigationItems, ...secondaryNavigationItems].map((item) => item.path))

export function isNavigationPath(path: string) {
  return allowedNavigationPaths.has(path)
}

export const router = createHashRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <HomeScreen /> },
      { path: 'search', element: <PlaceholderScreen title="Produktsuche" /> },
      { path: 'offers', element: <PlaceholderScreen title="Angebote" /> },
      { path: 'shopping-lists', element: <PlaceholderScreen title="Einkaufslisten" /> },
      { path: 'stores', element: <PlaceholderScreen title="Geschäfte in der Nähe" /> },
      { path: 'optimizer', element: <PlaceholderScreen title="Einkaufsoptimierung" /> },
      { path: 'price-history', element: <PlaceholderScreen title="Preisverlauf" /> },
      { path: 'profile', element: <PlaceholderScreen title="Profil" /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])
