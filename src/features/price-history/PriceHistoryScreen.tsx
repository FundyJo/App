import { Chip, Stack, Typography } from '@mui/material'
import { useParams } from 'react-router-dom'
import { PriceChartCard } from '../../components/PriceChartCard.tsx'
import { ProductImage } from '../../components/ProductImage.tsx'
import { ScreenHeader } from '../../components/ScreenHeader.tsx'
import { SmartCard } from '../../components/SmartCard.tsx'
import { butterPriceHistory, leafletOffers, productResults } from '../../services/mockData.ts'

const tabs = ['1 Monat', '3 Monate', '6 Monate', '1 Jahr']

export function PriceHistoryScreen() {
  const { productId = 'offer-butter' } = useParams()
  const offer = leafletOffers.find((item) => item.id === productId)
  const result = productResults.find((item) => item.id === productId)
  const name = offer?.productName ?? result?.productName ?? 'Butter 250g'
  const image = offer?.productImage ?? result?.image ?? '🧈'
  const points = offer?.priceHistory ?? butterPriceHistory

  return (
    <Stack spacing={2.5}>
      <ScreenHeader title="Preisverlauf" back />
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
