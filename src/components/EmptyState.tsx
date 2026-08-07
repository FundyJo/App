import Inventory2RoundedIcon from '@mui/icons-material/Inventory2Rounded'
import { Stack, Typography } from '@mui/material'
import { SmartCard } from './SmartCard.tsx'

interface EmptyStateProps {
  title: string
  description: string
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <SmartCard>
      <Stack spacing={1.25} sx={{ alignItems: 'center', p: 3, textAlign: 'center' }}>
        <Inventory2RoundedIcon color="primary" />
        <Typography variant="h6">{title}</Typography>
        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>
      </Stack>
    </SmartCard>
  )
}
