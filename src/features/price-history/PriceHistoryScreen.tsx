import { Alert, Button, Chip, Stack, Typography } from '@mui/material'
import { useParams } from 'react-router'
import { LoadingSkeleton } from '../../components/LoadingSkeleton.tsx'
import { PriceChartCard } from '../../components/PriceChartCard.tsx'
import { ProductImage } from '../../components/ProductImage.tsx'
import { ScreenHeader } from '../../components/ScreenHeader.tsx'
import { SmartCard } from '../../components/SmartCard.tsx'
import { useOfferDetails } from '../../hooks/useFeaturedOffers.ts'
import { butterPriceHistory, leafletOffers } from '../../services/mockData.ts'

const tabs = ['1 Monat', '3 Monate', '6 Monate', '1 Jahr']

export function PriceHistoryScreen() {
  const { productId = 'offer-butter' } = useParams()
  const { data: offer, isLoading, isError, refetch } = useOfferDetails(productId)
  const fallbackOffer = leafletOffers.find((item) => item.id === productId)
  const name = offer?.productName ?? fallbackOffer?.productName ?? 'Butter 250g'
  const image = offer?.productImage ?? fallbackOffer?.productImage ?? '🧈'
  const points = offer?.priceHistory ?? fallbackOffer?.priceHistory ?? butterPriceHistory

  return (
    <Stack spacing={2.5}>
      <ScreenHeader title="Preisverlauf" back />
      {isError ? <Alert severity="error" action={<Button onClick={() => void refetch()}>Erneut versuchen</Button>}>Preisverlauf konnte nicht geladen werden.</Alert> : null}
      {isLoading ? <LoadingSkeleton /> : null}
      <SmartCard elevated>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', p: 2 }}>
          <ProductImage image={image} size={66} />
          <Stack>
            <Typography variant="h5">{name}</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Marktpreis in deiner Nähe
            </Typography>
          </Stack>
        </Stack>
      </SmartCard>
      <Stack direction="row" spacing={1} sx={{ overflowX: 'auto', mx: -2, px: 2 }}>
        {tabs.map((tab, index) => (
          <Chip key={tab} label={tab} color={index === 1 ? 'primary' : 'default'} variant={index === 1 ? 'filled' : 'outlined'} />
        ))}
      </Stack>
      <PriceChartCard points={points} />
    </Stack>
  )
}
