import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded'
import { Button, Chip, Divider, Stack, Typography } from '@mui/material'
import { ProductRow } from '../../components/ProductRow.tsx'
import { ScreenHeader } from '../../components/ScreenHeader.tsx'
import { SmartCard } from '../../components/SmartCard.tsx'
import { leafletOffers } from '../../services/mockData.ts'

const filters = ['Alle', 'REWE', 'LIDL', 'ALDI', 'PENNY', 'NETTO', 'KAUFLAND']

export function OffersScreen() {
  return (
    <Stack spacing={2.5}>
      <ScreenHeader title="Angebote" />
      <Stack direction="row" spacing={1} sx={{ overflowX: 'auto', mx: -2, px: 2, pb: 0.5 }}>
        {filters.map((filter, index) => (
          <Chip key={filter} label={filter} color={index === 0 ? 'primary' : 'default'} variant={index === 0 ? 'filled' : 'outlined'} />
        ))}
      </Stack>
      <SmartCard elevated>
        <Stack spacing={2} sx={{ p: 2 }}>
          <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
            <Stack spacing={0.35}>
              <Typography variant="h5">REWE</Typography>
              <Typography variant="h2">Deine Angebote</Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                Gültig bis 13.08.2026
              </Typography>
            </Stack>
            <CalendarMonthRoundedIcon sx={{ color: 'primary.main' }} />
          </Stack>
          <Stack divider={<Divider flexItem />}>
            {leafletOffers.map((offer) => (
              <ProductRow key={offer.id} product={offer} />
            ))}
          </Stack>
          <Button variant="contained">Prospekt ansehen</Button>
        </Stack>
      </SmartCard>
    </Stack>
  )
}
