import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded'
import BarChartRoundedIcon from '@mui/icons-material/BarChartRounded'
import { Alert, Box, Button, IconButton, Stack, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material'
import { Link as RouterLink, useParams } from 'react-router'
import { LoadingSkeleton } from '../../components/LoadingSkeleton.tsx'
import { ProductImage } from '../../components/ProductImage.tsx'
import { ScreenHeader } from '../../components/ScreenHeader.tsx'
import { SmartCard } from '../../components/SmartCard.tsx'
import { StoreRow } from '../../components/StoreRow.tsx'
import { useOfferDetails } from '../../hooks/useFeaturedOffers.ts'
import { leafletOffers, priceComparisonStores } from '../../services/mockData.ts'

export function PriceComparisonScreen() {
  const { id = 'offer-apples' } = useParams()
  const { data: offer, isLoading, isError, refetch } = useOfferDetails(id)
  const product = offer ?? leafletOffers.find((item) => item.id === id) ?? leafletOffers[0]
  const name = product.productName
  const image = product.productImage
  const quantity = product.unit

  return (
    <Stack spacing={2.5}>
      <ScreenHeader title="Preisvergleich" back />
      {isError ? <Alert severity="error" action={<Button onClick={() => void refetch()}>Erneut versuchen</Button>}>Preisvergleich konnte nicht geladen werden.</Alert> : null}
      {isLoading ? <LoadingSkeleton /> : null}
      <SmartCard elevated>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', p: 2 }}>
          <ProductImage image={image} size={70} />
          <Stack sx={{ flex: 1 }}>
            <Typography variant="h5">{name}</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {quantity}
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
      <Button component={RouterLink} to={`/history/${id}`} variant="outlined" startIcon={<BarChartRoundedIcon />}>
        Preisverlauf ansehen
      </Button>
    </Stack>
  )
}
