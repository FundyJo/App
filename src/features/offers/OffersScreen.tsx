import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded'
import { Alert, Button, Chip, Divider, Stack, Typography } from '@mui/material'
import { Link as RouterLink, useParams } from 'react-router'
import { EmptyState } from '../../components/EmptyState.tsx'
import { LoadingSkeleton } from '../../components/LoadingSkeleton.tsx'
import { ProductRow } from '../../components/ProductRow.tsx'
import { ScreenHeader } from '../../components/ScreenHeader.tsx'
import { SmartCard } from '../../components/SmartCard.tsx'
import { useStoreOffers } from '../../hooks/useFeaturedOffers.ts'

const filters = ['Alle', 'REWE', 'LIDL', 'ALDI', 'PENNY', 'NETTO', 'KAUFLAND']

export function OffersScreen() {
  const { store } = useParams()
  const activeStore = store?.toUpperCase() ?? 'Alle'
  const { data: visibleOffers = [], isLoading, isError, refetch } = useStoreOffers(store)

  return (
    <Stack spacing={2.5}>
      <ScreenHeader title="Angebote" />
      {isError ? <Alert severity="error" action={<Button onClick={() => void refetch()}>Erneut versuchen</Button>}>Angebote konnten nicht geladen werden.</Alert> : null}
      <Stack direction="row" spacing={1} sx={{ overflowX: 'auto', mx: -2, px: 2, pb: 0.5 }}>
        {filters.map((filter) => (
          <Chip
            key={filter}
            component={RouterLink}
            to={filter === 'Alle' ? '/offers' : `/offers/${filter.toLowerCase()}`}
            label={filter}
            color={activeStore === filter ? 'primary' : 'default'}
            variant={activeStore === filter ? 'filled' : 'outlined'}
            clickable
          />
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
          {isLoading ? <LoadingSkeleton /> : null}
          {!isLoading && visibleOffers.length > 0 ? (
            <Stack divider={<Divider flexItem />}>
              {visibleOffers.map((offer) => (
                <ProductRow key={offer.id} product={offer} />
              ))}
            </Stack>
          ) : null}
          {!isLoading && visibleOffers.length === 0 ? <EmptyState title="Keine Angebote" description="Für diese Auswahl liegen aktuell keine Angebote vor." /> : null}
          <Button component={RouterLink} to="/stores" variant="contained">Prospekt ansehen</Button>
        </Stack>
      </SmartCard>
    </Stack>
  )
}
