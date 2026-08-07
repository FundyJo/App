import { Alert, Button, Chip, Divider, Stack } from '@mui/material'
import { EmptyState } from '../../components/EmptyState.tsx'
import { LoadingSkeleton } from '../../components/LoadingSkeleton.tsx'
import { ProductRow } from '../../components/ProductRow.tsx'
import { ScreenHeader } from '../../components/ScreenHeader.tsx'
import { SearchBar } from '../../components/SearchBar.tsx'
import { SmartCard } from '../../components/SmartCard.tsx'
import { useOfferSearch } from '../../hooks/useFeaturedOffers.ts'

const filters = ['Alle', 'H-Milch', 'Frischmilch', 'Bio', 'Laktosefrei']

export function ProductSearchScreen() {
  const query = 'Milch'
  const { data: productResults = [], isLoading, isError, refetch } = useOfferSearch(query)

  return (
    <Stack spacing={2.5}>
      <ScreenHeader title="Produktsuche" />
      {isError ? <Alert severity="error" action={<Button onClick={() => void refetch()}>Erneut versuchen</Button>}>Suchergebnisse konnten nicht geladen werden.</Alert> : null}
      <SearchBar value={query} showMic={false} />
      <Stack direction="row" spacing={1} sx={{ overflowX: 'auto', mx: -2, px: 2, pb: 0.5 }}>
        {filters.map((filter, index) => (
          <Chip key={filter} label={filter} color={index === 0 ? 'primary' : 'default'} variant={index === 0 ? 'filled' : 'outlined'} />
        ))}
      </Stack>
      <SmartCard elevated>
        {isLoading ? <LoadingSkeleton /> : null}
        {!isLoading && productResults.length > 0 ? (
          <Stack divider={<Divider flexItem />} sx={{ px: 1.5 }}>
            {productResults.map((product) => (
              <ProductRow key={product.id} product={product} />
            ))}
          </Stack>
        ) : null}
        {!isLoading && productResults.length === 0 ? <EmptyState title="Keine Treffer" description="Für deine Suche wurden keine Angebote gefunden." /> : null}
      </SmartCard>
    </Stack>
  )
}
