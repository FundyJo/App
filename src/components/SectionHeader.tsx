import { Button, Stack, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router'

interface SectionHeaderProps {
  title: string
  actionLabel?: string
  actionPath?: string
}

export function SectionHeader({ title, actionLabel, actionPath }: SectionHeaderProps) {
  return (
    <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
      <Typography variant="h5" sx={{ color: 'text.primary' }}>
        {title}
      </Typography>
      {actionLabel && actionPath ? (
        <Button component={RouterLink} to={actionPath} size="small" sx={{ minHeight: 32, px: 1, color: 'primary.main' }}>
          {actionLabel}
        </Button>
      ) : null}
    </Stack>
  )
}
