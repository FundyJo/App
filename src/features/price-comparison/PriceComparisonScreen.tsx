import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded'
import { Box, IconButton, Stack, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material'
import { ProductImage } from '../../components/ProductImage.tsx'
import { ScreenHeader } from '../../components/ScreenHeader.tsx'
import { SmartCard } from '../../components/SmartCard.tsx'
import { StoreRow } from '../../components/StoreRow.tsx'
import { priceComparisonStores } from '../../services/mockData.ts'

export function PriceComparisonScreen() {
  return (
    <Stack spacing={2.5}>
      <ScreenHeader title="Preisvergleich" back />
      <SmartCard elevated>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', p: 2 }}>
          <ProductImage image="🍎" size={70} />
          <Stack sx={{ flex: 1 }}>
            <Typography variant="h5">Äpfel Elstar</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              1 kg
            </Typography>
          </Stack>
          <IconButton aria-label="Favorit markieren">
            <FavoriteBorderRoundedIcon />
          </IconButton>
        </Stack>
      </SmartCard>
      <ToggleButtonGroup exclusive value="price" fullWidth sx={{ p: 0.5, borderRadius: 999, bgcolor: '#171B1E', border: '1px solid rgba(255,255,255,0.07)', '& .MuiToggleButton-root': { minHeight: 42, border: 0, borderRadius: 999, color: 'text.secondary', '&.Mui-selected': { bgcolor: 'rgba(116,184,62,0.16)', color: 'primary.main' } } }}>
        <ToggleButton value="price">Nach Preis</ToggleButton>
        <ToggleButton value="distance">Nach Entfernung</ToggleButton>
      </ToggleButtonGroup>
      <Box sx={{ display: 'grid', gap: 1 }}>
        {priceComparisonStores.map((store) => (
          <StoreRow key={store.id} store={store} />
        ))}
      </Box>
    </Stack>
  )
}
