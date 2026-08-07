import { Chip, Divider, Stack } from '@mui/material'
import { ProductRow } from '../../components/ProductRow.tsx'
import { ScreenHeader } from '../../components/ScreenHeader.tsx'
import { SearchBar } from '../../components/SearchBar.tsx'
import { SmartCard } from '../../components/SmartCard.tsx'
import { productResults } from '../../services/mockData.ts'

const filters = ['Alle', 'H-Milch', 'Frischmilch', 'Bio', 'Laktosefrei']

export function ProductSearchScreen() {
  return (
    <Stack spacing={2.5}>
      <ScreenHeader title="Produktsuche" />
      <SearchBar value="Milch" showMic={false} />
      <Stack direction="row" spacing={1} sx={{ overflowX: 'auto', mx: -2, px: 2, pb: 0.5 }}>
        {filters.map((filter, index) => (
          <Chip key={filter} label={filter} color={index === 0 ? 'primary' : 'default'} variant={index === 0 ? 'filled' : 'outlined'} />
        ))}
      </Stack>
      <SmartCard elevated>
        <Stack divider={<Divider flexItem />} sx={{ px: 1.5 }}>
          {productResults.map((product) => (
            <ProductRow key={product.id} product={product} />
          ))}
        </Stack>
      </SmartCard>
    </Stack>
  )
}
