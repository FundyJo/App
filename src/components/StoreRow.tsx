import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded'
import { Box, Stack, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import type { StorePrice } from '../types/models.ts'
import { formatEuro } from '../utils/currency.ts'
import { BrandLogo } from './BrandLogo.tsx'

interface StoreRowProps {
  store: StorePrice
}

export function StoreRow({ store }: StoreRowProps) {
  return (
    <Box
      component={RouterLink}
      to={`/offers/${store.id}`}
      sx={{
        minHeight: 68,
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        p: 1.25,
        borderRadius: 4,
        bgcolor: store.best ? 'rgba(116,184,62,0.11)' : 'transparent',
        border: `1px solid ${store.best ? 'rgba(116,184,62,0.28)' : 'rgba(255,255,255,0.06)'}`,
      }}
    >
      <BrandLogo label={store.storeLogo} color={store.storeColor} />
      <Stack sx={{ flex: 1, minWidth: 0 }}>
        <Typography variant="subtitle2" sx={{ color: 'text.primary' }}>
          {store.storeName}
        </Typography>
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
          {store.distanceKm.toFixed(1)} km
        </Typography>
      </Stack>
      <Typography variant="h6" sx={{ color: store.best ? 'primary.main' : 'text.primary' }}>
        {formatEuro(store.price)}/{store.unit}
      </Typography>
      <ChevronRightRoundedIcon sx={{ color: 'text.secondary' }} />
    </Box>
  )
}
