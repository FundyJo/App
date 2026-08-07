import BarChartRoundedIcon from '@mui/icons-material/BarChartRounded'
import CompareArrowsRoundedIcon from '@mui/icons-material/CompareArrowsRounded'
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded'
import { Alert, Button, IconButton, Stack, Typography } from '@mui/material'
import { Link as RouterLink, useParams } from 'react-router'
import { LoadingSkeleton } from '../../components/LoadingSkeleton.tsx'
import { ProductImage } from '../../components/ProductImage.tsx'
import { ScreenHeader } from '../../components/ScreenHeader.tsx'
import { SmartCard } from '../../components/SmartCard.tsx'
import { useOfferDetails } from '../../hooks/useFeaturedOffers.ts'
import { leafletOffers } from '../../services/mockData.ts'
import { formatEuro } from '../../utils/currency.ts'

export function ProductDetailScreen() {
  const { id = 'offer-apples' } = useParams()
  const { data: offer, isLoading, isError, refetch } = useOfferDetails(id)
  const product = offer ?? leafletOffers.find((item) => item.id === id) ?? leafletOffers[0]
  const name = product.productName
  const image = product.productImage
  const quantity = product.unit
  const price = product.currentPrice
  const comparisonId = product.id

  return (
    <Stack spacing={2.5}>
      <ScreenHeader title="Produkt" back />
      {isError ? <Alert severity="error" action={<Button onClick={() => void refetch()}>Erneut versuchen</Button>}>Produkt konnte nicht geladen werden.</Alert> : null}
      {isLoading ? <LoadingSkeleton /> : null}
      <SmartCard elevated>
        <Stack spacing={2} sx={{ alignItems: 'center', p: 2.5 }}>
          <ProductImage image={image} size={96} />
          <Stack spacing={0.5} sx={{ alignItems: 'center', textAlign: 'center' }}>
            <Typography variant="h4">{name}</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {quantity} · {product.storeName} · {product.distanceKm.toFixed(1)} km
            </Typography>
            <Typography variant="h2" sx={{ color: 'primary.main', mt: 1 }}>
              {formatEuro(price)}
            </Typography>
          </Stack>
          <IconButton aria-label="Favorit markieren">
            <FavoriteBorderRoundedIcon />
          </IconButton>
        </Stack>
      </SmartCard>
      <Stack direction="row" spacing={1.25}>
        <Button component={RouterLink} to={`/compare/${comparisonId}`} variant="contained" fullWidth startIcon={<CompareArrowsRoundedIcon />}>
          Vergleichen
        </Button>
        <Button component={RouterLink} to={`/history/${comparisonId}`} variant="outlined" fullWidth startIcon={<BarChartRoundedIcon />}>
          Verlauf
        </Button>
      </Stack>
    </Stack>
  )
}
