import { Box } from '@mui/material'
import { Outlet } from 'react-router-dom'
import { AppBottomNavigation } from './BottomNavigation.tsx'

export function AppScaffold() {
  return (
    <Box sx={{ minHeight: '100dvh', bgcolor: 'background.default', color: 'text.primary' }}>
      <Box
        component="main"
        sx={{
          width: '100%',
          maxWidth: 430,
          mx: 'auto',
          px: 2,
          pt: 'calc(16px + env(safe-area-inset-top))',
          pb: 'calc(96px + env(safe-area-inset-bottom))',
        }}
      >
        <Outlet />
      </Box>
      <AppBottomNavigation />
    </Box>
  )
}
