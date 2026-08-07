import NotificationsNoneRoundedIcon from '@mui/icons-material/NotificationsNoneRounded'
import { Alert, Box, Button, IconButton, Stack, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router'
import { CategoryGrid } from '../../components/CategoryGrid.tsx'
import { LoadingSkeleton } from '../../components/LoadingSkeleton.tsx'
import { OfferCard } from '../../components/OfferCard.tsx'
import { SearchBar } from '../../components/SearchBar.tsx'
import { SectionHeader } from '../../components/SectionHeader.tsx'
import { SmartCard } from '../../components/SmartCard.tsx'
import { useFeaturedOffers } from '../../hooks/useFeaturedOffers.ts'
import { categories, shoppingTips } from '../../services/mockData.ts'

export function HomeScreen() {
  const { data: offers = [], isLoading, isError, refetch } = useFeaturedOffers()

  return (
    <Stack spacing={3}>
      <Stack spacing={2}>
        <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="h4">SmartShop</Typography>
          <IconButton aria-label="Benachrichtigungen">
            <NotificationsNoneRoundedIcon />
          </IconButton>
        </Stack>
        <Stack spacing={0.5}>
          <Typography variant="h1">Guten Morgen! 👋</Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            Was möchtest du heute finden?
          </Typography>
        </Stack>
        <SearchBar to="/search" />
      </Stack>

      <CategoryGrid categories={categories} />

      <Stack spacing={1.5}>
        <SectionHeader title="Top Angebote in deiner Nähe" actionLabel="Alle anzeigen" actionPath="/offers" />
        {isError ? <Alert severity="error" action={<Button onClick={() => void refetch()}>Erneut versuchen</Button>}>Angebote konnten nicht geladen werden.</Alert> : null}
        {isLoading ? (
          <LoadingSkeleton />
        ) : (
          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 1.5 }}>
            {offers.slice(0, 2).map((offer) => (
              <OfferCard key={offer.id} offer={offer} compact />
            ))}
          </Box>
        )}
      </Stack>

      <Stack spacing={1.5}>
        <SectionHeader title="Deine Einkaufstipps" />
        <Box sx={{ display: 'flex', gap: 1.5, overflowX: 'auto', mx: -2, px: 2, pb: 0.5, scrollSnapType: 'x mandatory' }}>
          {shoppingTips.map((tip) => (
            <SmartCard key={tip.id} elevated sx={{ minWidth: 244, scrollSnapAlign: 'start' }}>
              <Stack spacing={0.75} sx={{ p: 2 }}>
                <Typography variant="subtitle1">{tip.title}</Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {tip.description}
                </Typography>
              </Stack>
            </SmartCard>
          ))}
        </Box>
      </Stack>

      <SmartCard elevated>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', p: 2 }}>
          <Box sx={{ width: 44, height: 44, display: 'grid', placeItems: 'center', borderRadius: 999, bgcolor: 'rgba(116,184,62,0.12)' }}>🧭</Box>
          <Stack sx={{ flex: 1 }}>
            <Typography variant="subtitle1">Einkauf optimieren</Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              Finde die beste Aufteilung für deine Liste.
            </Typography>
          </Stack>
          <Button component={RouterLink} to="/optimizer" variant="contained" size="small">
            Start
          </Button>
        </Stack>
      </SmartCard>
    </Stack>
  )
}
