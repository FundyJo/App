import HomeRoundedIcon from '@mui/icons-material/HomeRounded'
import LocalOfferRoundedIcon from '@mui/icons-material/LocalOfferRounded'
import PersonRoundedIcon from '@mui/icons-material/PersonRounded'
import PlaylistAddCheckRoundedIcon from '@mui/icons-material/PlaylistAddCheckRounded'
import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import { Box, BottomNavigation as MuiBottomNavigation, BottomNavigationAction, Paper } from '@mui/material'
import { useLocation, useNavigate } from 'react-router'
import { isNavigationPath } from '../app/routes.tsx'

const bottomItems = [
  { label: 'Start', path: '/', icon: HomeRoundedIcon },
  { label: 'Listen', path: '/lists', icon: PlaylistAddCheckRoundedIcon },
  { label: 'Suche', path: '/search', icon: SearchRoundedIcon },
  { label: 'Angebote', path: '/offers', icon: LocalOfferRoundedIcon },
  { label: 'Profil', path: '/profile', icon: PersonRoundedIcon },
]

function getActivePath(pathname: string) {
  const activeItem = bottomItems.find((item) => item.path !== '/' && pathname.startsWith(item.path))
  if (activeItem) {
    return activeItem.path
  }

  return pathname === '/' ? '/' : false
}

export function AppBottomNavigation() {
  const location = useLocation()
  const navigate = useNavigate()
  const activePath = getActivePath(location.pathname)

  return (
    <Paper
      elevation={0}
      sx={{
        position: 'fixed',
        right: 12,
        bottom: 10,
        left: 12,
        zIndex: 20,
        maxWidth: 368,
        mx: 'auto',
        px: 1,
        pt: 0.75,
        pb: 'calc(6px + env(safe-area-inset-bottom))',
        borderRadius: '28px',
        bgcolor: 'rgba(24,28,32,0.94)',
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: '0 18px 42px rgba(0,0,0,0.36)',
        backdropFilter: 'blur(18px)',
      }}
    >
      <MuiBottomNavigation
        value={activePath}
        onChange={(_, path: string) => {
          if (isNavigationPath(path)) {
            navigate(path)
          }
        }}
        showLabels
        sx={{ height: 58, bgcolor: 'transparent' }}
      >
        {bottomItems.map((item) => (
          <BottomNavigationAction
            key={item.path}
            label={item.label}
            value={item.path}
            icon={
              <Box
                sx={{
                  width: 42,
                  height: 28,
                  display: 'grid',
                  placeItems: 'center',
                  borderRadius: 999,
                  bgcolor: activePath === item.path ? 'rgba(116,184,62,0.2)' : 'transparent',
                  transition: 'background-color 180ms ease',
                }}
              >
                <item.icon fontSize="small" />
              </Box>
            }
          />
        ))}
      </MuiBottomNavigation>
    </Paper>
  )
}
