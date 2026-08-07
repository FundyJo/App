import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded'
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded'
import HelpOutlineRoundedIcon from '@mui/icons-material/HelpOutlineRounded'
import HistoryRoundedIcon from '@mui/icons-material/HistoryRounded'
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined'
import NotificationsNoneRoundedIcon from '@mui/icons-material/NotificationsNoneRounded'
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded'
import { Avatar, Divider, Stack, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import { ScreenHeader } from '../../components/ScreenHeader.tsx'
import { SmartCard } from '../../components/SmartCard.tsx'

const rows = [
  { label: 'Einstellungen', icon: SettingsRoundedIcon, path: '/settings' },
  { label: 'Meine Favoriten', icon: FavoriteBorderRoundedIcon, path: '/favorites' },
  { label: 'Käufe & Verlauf', icon: HistoryRoundedIcon, path: '/history/offer-butter' },
  { label: 'Benachrichtigungen', icon: NotificationsNoneRoundedIcon },
  { label: 'Hilfe & Support', icon: HelpOutlineRoundedIcon },
  { label: 'Über SmartShop', icon: InfoOutlinedIcon },
]

export function ProfileScreen() {
  return (
    <Stack spacing={2.5}>
      <ScreenHeader title="Profil" />
      <SmartCard elevated>
        <Stack spacing={1.5} sx={{ alignItems: 'center', p: 3 }}>
          <Avatar sx={{ width: 76, height: 76, bgcolor: 'primary.main', color: 'primary.contrastText', fontSize: '1.6rem', fontWeight: 700 }}>FJ</Avatar>
          <Stack sx={{ alignItems: 'center' }}>
            <Typography variant="h5">FundyJo</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              smartshop@example.local
            </Typography>
          </Stack>
        </Stack>
      </SmartCard>
      <SmartCard>
        <Stack divider={<Divider flexItem />} sx={{ px: 1.5 }}>
          {rows.map((row) => {
            const linkProps = row.path ? { component: RouterLink, to: row.path } : {}

            return (
            <Stack key={row.label} direction="row" spacing={1.5} sx={{ minHeight: 58, alignItems: 'center' }} {...linkProps}>
              <row.icon sx={{ color: 'primary.main' }} />
              <Typography variant="subtitle2" sx={{ flex: 1 }}>
                {row.label}
              </Typography>
              <ChevronRightRoundedIcon sx={{ color: 'text.secondary' }} />
            </Stack>
            )
          })}
        </Stack>
      </SmartCard>
    </Stack>
  )
}
