import AddRoundedIcon from '@mui/icons-material/AddRounded'
import { Alert, Box, Button, Chip, Divider, Stack, Typography } from '@mui/material'
import { useEffect } from 'react'
import { useParams } from 'react-router'
import { LoadingSkeleton } from '../../components/LoadingSkeleton.tsx'
import { ScreenHeader } from '../../components/ScreenHeader.tsx'
import { ShoppingListItem } from '../../components/ShoppingListItem.tsx'
import { SmartCard } from '../../components/SmartCard.tsx'
import { useShoppingListStore } from '../../stores/shoppingListStore.ts'

export function ShoppingListScreen() {
  const { id } = useParams()
  const activeList = useShoppingListStore((state) => state.activeList)
  const items = useShoppingListStore((state) => state.items)
  const loading = useShoppingListStore((state) => state.loading)
  const error = useShoppingListStore((state) => state.error)
  const initialize = useShoppingListStore((state) => state.initialize)
  const createList = useShoppingListStore((state) => state.createList)
  const addItem = useShoppingListStore((state) => state.addItem)
  const toggleItem = useShoppingListStore((state) => state.toggleItem)
  const deleteItem = useShoppingListStore((state) => state.deleteItem)
  const openCount = items.filter((item) => !item.checked).length

  useEffect(() => {
    void initialize()
  }, [initialize])

  return (
    <Stack spacing={2.5}>
      <ScreenHeader title="Einkaufsliste" back={Boolean(id)} />
      {error ? <Alert severity="error" action={<Button onClick={() => void initialize()}>Erneut laden</Button>}>{error}</Alert> : null}
      <SmartCard elevated>
        <Stack spacing={2} sx={{ p: 2 }}>
          <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
            <Stack>
              <Typography variant="h5">{activeList?.name ?? 'Wocheneinkauf'}</Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                Heute · lokal gespeichert
              </Typography>
            </Stack>
            <Chip label={`${openCount} Produkte`} color="primary" />
          </Stack>
          <Stack direction="row" spacing={1}>
            <Button onClick={() => void addItem()} startIcon={<AddRoundedIcon />} variant="outlined" sx={{ flex: 1, justifyContent: 'flex-start', borderColor: 'rgba(255,255,255,0.1)' }}>
              Produkt hinzufügen
            </Button>
            <Button onClick={() => void createList()} variant="contained">
              Neue Liste
            </Button>
          </Stack>
          <Box>
            {loading ? <LoadingSkeleton /> : null}
            {!loading ? (
              <Stack divider={<Divider flexItem />}>
                {items.map((item) => (
                  <ShoppingListItem key={item.id} item={item} onToggle={toggleItem} onDelete={deleteItem} />
                ))}
              </Stack>
            ) : null}
          </Box>
        </Stack>
      </SmartCard>
    </Stack>
  )
}
