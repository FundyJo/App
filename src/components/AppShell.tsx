import { Box, BottomNavigation, BottomNavigationAction, Paper, Stack, Typography } from '@mui/material'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { isNavigationPath, navigationItems } from '../app/routes.tsx'

function getActivePath(pathname: string) {
  const activeItem = navigationItems.find((item) => item.path !== '/' && pathname.startsWith(item.path))
  return activeItem?.path ?? '/'
}

export function AppShell() {
  const location = useLocation()
  const navigate = useNavigate()
  const activePath = getActivePath(location.pathname)

  return (
    <Box sx={{ minHeight: '100vh', pb: 10 }}>
      <Paper
        component="header"
        elevation={0}
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 10,
          borderRadius: 0,
          borderBottom: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.default',
          px: 2,
          py: 1.5,
        }}
      >
        <Stack spacing={0.25}>
          <Typography variant="overline" color="primary" sx={{ fontWeight: 800, letterSpacing: 1.4 }}>
            SmartShop
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Preisbewusst einkaufen, auch offline vorbereitet.
          </Typography>
        </Stack>
      </Paper>

      <Box component="main" sx={{ width: '100%', maxWidth: 720, mx: 'auto', px: 2, py: 2.5 }}>
        <Outlet />
      </Box>

      <Paper
        elevation={8}
        sx={{ position: 'fixed', right: 0, bottom: 0, left: 0, borderRadius: '24px 24px 0 0', overflow: 'hidden' }}
      >
        <BottomNavigation
          value={activePath}
          onChange={(_, path: string) => {
            if (isNavigationPath(path)) {
              navigate(path)
            }
          }}
          showLabels
        >
          {navigationItems.map((item) => (
            <BottomNavigationAction key={item.path} label={item.label} value={item.path} icon={<item.icon />} />
          ))}
        </BottomNavigation>
      </Paper>
    </Box>
  )
}
