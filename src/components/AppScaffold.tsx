import { Box } from '@mui/material'
import { useEffect, useRef } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router-dom'
import { AppBottomNavigation } from './BottomNavigation.tsx'

export function AppScaffold() {
  const location = useLocation()
  const navigationType = useNavigationType()
  const scrollPositions = useRef(new Map<string, number>())

  useEffect(() => {
    const scrollY = navigationType === 'POP' ? (scrollPositions.current.get(location.key) ?? 0) : 0
    const frame = window.requestAnimationFrame(() => window.scrollTo(0, scrollY))

    return () => {
      window.cancelAnimationFrame(frame)
      scrollPositions.current.set(location.key, window.scrollY)
    }
  }, [location.key, navigationType])

  return (
    <Box sx={{ minHeight: '100dvh', bgcolor: 'background.default', color: 'text.primary' }}>
      <Box
        key={location.key}
        component="main"
        sx={{
          width: '100%',
          maxWidth: 430,
          mx: 'auto',
          px: 2,
          pt: 'calc(16px + env(safe-area-inset-top))',
          pb: 'calc(96px + env(safe-area-inset-bottom))',
          animation: 'smartshop-page-in 160ms ease-out',
        }}
      >
        <Outlet />
      </Box>
      <AppBottomNavigation />
    </Box>
  )
}
