import DragIndicatorRoundedIcon from '@mui/icons-material/DragIndicatorRounded'
import { Checkbox, Stack, Typography } from '@mui/material'
import type { ShoppingListItemModel } from '../types/models.ts'

interface ShoppingListItemProps {
  item: ShoppingListItemModel
  onToggle: (itemId: string) => void
}

export function ShoppingListItem({ item, onToggle }: ShoppingListItemProps) {
  return (
    <Stack direction="row" spacing={1.25} sx={{ minHeight: 60, alignItems: 'center', py: 0.75 }}>
      <Checkbox
        checked={item.checked}
        onChange={() => onToggle(item.id)}
        color="primary"
        sx={{ p: 0.75, color: 'rgba(255,255,255,0.22)' }}
      />
      <Stack sx={{ flex: 1, minWidth: 0 }}>
        <Typography variant="subtitle2" sx={{ color: item.checked ? 'text.secondary' : 'text.primary', textDecoration: item.checked ? 'line-through' : 'none' }}>
          {item.label}
        </Typography>
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
          {item.quantityLabel}
        </Typography>
      </Stack>
      <DragIndicatorRoundedIcon sx={{ color: 'rgba(255,255,255,0.22)' }} />
    </Stack>
  )
}
