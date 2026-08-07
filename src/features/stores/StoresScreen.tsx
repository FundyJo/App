import NavigationRoundedIcon from '@mui/icons-material/NavigationRounded'
import { Box, Button, Stack, Typography } from '@mui/material'
import { Link as RouterLink, useLocation } from 'react-router-dom'
import { BrandLogo } from '../../components/BrandLogo.tsx'
import { ScreenHeader } from '../../components/ScreenHeader.tsx'
import { SmartCard } from '../../components/SmartCard.tsx'
import { nearbyStores } from '../../services/mockData.ts'

export function StoresScreen() {
  const location = useLocation()
  const isMap = location.pathname === '/map'

  return (
    <Stack spacing={2.5}>
      <ScreenHeader title={isMap ? 'Kartenansicht' : 'Märkte'} back />
      <SmartCard elevated sx={{ borderRadius: 6 }}>
        <Box sx={{ position: 'relative', height: 300, bgcolor: '#0F1416', overflow: 'hidden' }}>
          <Box sx={{ position: 'absolute', inset: 0, opacity: 0.65, backgroundImage: 'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)', backgroundSize: '48px 48px' }} />
          <svg viewBox="0 0 360 300" width="100%" height="100%" preserveAspectRatio="none">
            <path d="M72 214 C 122 150, 150 160, 188 118 S 252 96, 294 58" fill="none" stroke="#74B83E" strokeWidth="6" strokeLinecap="round" strokeDasharray="1 14" />
          </svg>
          {[
            { x: '18%', y: '66%', label: '1' },
            { x: '50%', y: '38%', label: '2' },
            { x: '77%', y: '18%', label: '3' },
          ].map((marker) => (
            <Box key={marker.label} sx={{ position: 'absolute', left: marker.x, top: marker.y, width: 38, height: 38, display: 'grid', placeItems: 'center', borderRadius: 999, bgcolor: 'primary.main', color: 'primary.contrastText', fontWeight: 800, boxShadow: '0 10px 22px rgba(116,184,62,0.24)' }}>
              {marker.label}
            </Box>
          ))}
        </Box>
      </SmartCard>
      <Stack spacing={1.25}>
        {nearbyStores.map((store, index) => (
          <SmartCard key={store.id}>
            <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', p: 1.5 }}>
              <Typography variant="h6" sx={{ color: 'primary.main', width: 18 }}>
                {index + 1}
              </Typography>
              <BrandLogo label={store.logo} color={store.color} />
              <Stack sx={{ flex: 1 }}>
                <Typography variant="subtitle2">{store.name}</Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  {store.distanceKm.toFixed(1)} km · {store.minutes} Min.
                </Typography>
              </Stack>
            </Stack>
          </SmartCard>
        ))}
      </Stack>
      <Button component={RouterLink} to="/map" variant="contained" startIcon={<NavigationRoundedIcon />}>
        Route starten
      </Button>
    </Stack>
  )
}
