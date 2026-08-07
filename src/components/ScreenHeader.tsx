import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded'
import NotificationsNoneRoundedIcon from '@mui/icons-material/NotificationsNoneRounded'
import { IconButton, Stack, Typography } from '@mui/material'
import { useAppBackNavigation } from '../hooks/useAppBackNavigation.ts'

interface ScreenHeaderProps {
  title: string
  subtitle?: string
  back?: boolean
  notification?: boolean
}

export function ScreenHeader({ title, subtitle, back = false, notification = false }: ScreenHeaderProps) {
  const goBack = useAppBackNavigation()

  return (
    <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center', minHeight: 48 }}>
      {back ? (
        <IconButton aria-label="Zurück" onClick={goBack}>
          <ArrowBackRoundedIcon />
        </IconButton>
      ) : null}
      <Stack sx={{ flex: 1, minWidth: 0 }}>
        <Typography variant="h4">{title}</Typography>
        {subtitle ? (
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {subtitle}
          </Typography>
        ) : null}
      </Stack>
      {notification ? (
        <IconButton aria-label="Benachrichtigungen">
          <NotificationsNoneRoundedIcon />
        </IconButton>
      ) : null}
    </Stack>
  )
}
