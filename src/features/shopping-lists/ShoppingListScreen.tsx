import AddRoundedIcon from '@mui/icons-material/AddRounded'
import { Box, Button, Chip, Divider, Stack, Typography } from '@mui/material'
import { useParams } from 'react-router-dom'
import { ScreenHeader } from '../../components/ScreenHeader.tsx'
import { ShoppingListItem } from '../../components/ShoppingListItem.tsx'
import { SmartCard } from '../../components/SmartCard.tsx'
import { useShoppingListStore } from '../../stores/shoppingListStore.ts'

export function ShoppingListScreen() {
  const { id } = useParams()
  const items = useShoppingListStore((state) => state.items)
  const toggleItem = useShoppingListStore((state) => state.toggleItem)
  const openCount = items.filter((item) => !item.checked).length

  return (
    <Stack spacing={2.5}>
      <ScreenHeader title="Einkaufsliste" back={Boolean(id)} />
      <SmartCard elevated>
        <Stack spacing={2} sx={{ p: 2 }}>
          <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
            <Stack>
              <Typography variant="h5">Wocheneinkauf</Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                Heute · lokal gespeichert
              </Typography>
            </Stack>
            <Chip label={`${openCount} Produkte`} color="primary" />
          </Stack>
          <Button startIcon={<AddRoundedIcon />} variant="outlined" sx={{ justifyContent: 'flex-start', borderColor: 'rgba(255,255,255,0.1)' }}>
            Produkt hinzufügen
          </Button>
          <Box>
            <Stack divider={<Divider flexItem />}>
              {items.map((item) => (
                <ShoppingListItem key={item.id} item={item} onToggle={toggleItem} />
              ))}
            </Stack>
          </Box>
        </Stack>
      </SmartCard>
    </Stack>
  )
}
