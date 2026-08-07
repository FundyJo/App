import AccessTimeRoundedIcon from '@mui/icons-material/AccessTimeRounded'
import CloudDoneRoundedIcon from '@mui/icons-material/CloudDoneRounded'
import LocalOfferRoundedIcon from '@mui/icons-material/LocalOfferRounded'
import MapRoundedIcon from '@mui/icons-material/MapRounded'
import SavingsRoundedIcon from '@mui/icons-material/SavingsRounded'
import ShoppingCartRoundedIcon from '@mui/icons-material/ShoppingCartRounded'
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  LinearProgress,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
} from '@mui/material'
import type { ReactNode } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { useFeaturedOffers } from '../../hooks/useFeaturedOffers.ts'
import { nearbyStores, optimizationSummary } from '../../services/mockData.ts'
import { useShoppingListStore } from '../../stores/shoppingListStore.ts'
import { formatEuro } from '../../utils/currency.ts'

export function HomeScreen() {
  const { data: offers = [], isLoading } = useFeaturedOffers()
  const shoppingListItems = useShoppingListStore((state) => state.items)
  const toggleItem = useShoppingListStore((state) => state.toggleItem)
  const openItems = shoppingListItems.filter((item) => !item.checked)

  return (
    <Stack spacing={2.5}>
      <Card
        sx={{
          color: 'primary.contrastText',
          background: 'linear-gradient(135deg, #2f7d32 0%, #54a24f 58%, #ffb72b 100%)',
        }}
      >
        <CardContent>
          <Stack spacing={2.5}>
            <Stack spacing={1}>
              <Chip
                icon={<CloudDoneRoundedIcon />}
                label="Offline-Cache vorbereitet"
                color="secondary"
                sx={{ alignSelf: 'flex-start', fontWeight: 800 }}
              />
              <Typography variant="h3" sx={{ fontWeight: 900 }}>
                Spare heute beim Wocheneinkauf.
              </Typography>
              <Typography sx={{ color: 'rgba(255,255,255,0.88)' }}>
                SmartShop kombiniert Angebote, Listen, nahe Geschäfte und Preisverläufe in einer mobilen Tauri-App.
              </Typography>
            </Stack>

            <Stack direction="row" spacing={1.5}>
              <Button component={RouterLink} to="/offers" variant="contained" color="secondary" startIcon={<LocalOfferRoundedIcon />}>
                Angebote
              </Button>
              <Button component={RouterLink} to="/optimizer" variant="outlined" sx={{ color: 'white', borderColor: 'white' }}>
                Route planen
              </Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>

      <Stack direction="row" spacing={1.5}>
        <MetricCard icon={<SavingsRoundedIcon />} label="Sparpotenzial" value={formatEuro(optimizationSummary.estimatedSavings)} />
        <MetricCard icon={<MapRoundedIcon />} label="Stops" value={`${optimizationSummary.recommendedStops}`} />
        <MetricCard icon={<ShoppingCartRoundedIcon />} label="Abdeckung" value={`${optimizationSummary.itemCoveragePercent}%`} />
      </Stack>

      <Card>
        <CardContent>
          <Stack spacing={2}>
            <SectionHeader actionLabel="Alle" actionPath="/offers" title="Top-Angebote" />
            {isLoading ? <LinearProgress /> : null}
            <Stack spacing={1.25}>
              {offers.map((offer) => {
                const savings = offer.previousPrice ? offer.previousPrice - offer.currentPrice : 0

                return (
                  <Box
                    key={offer.id}
                    sx={{
                      p: 1.5,
                      borderRadius: 3,
                      bgcolor: 'rgba(47, 125, 50, 0.06)',
                      border: '1px solid rgba(47, 125, 50, 0.08)',
                    }}
                  >
                    <Stack direction="row" spacing={2} sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
                      <Stack spacing={0.5}>
                        <Typography sx={{ fontWeight: 800 }}>{offer.productName}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {offer.storeName} · {offer.distanceKm.toFixed(1)} km · {offer.unit}
                        </Typography>
                      </Stack>
                      <Stack spacing={0.25} sx={{ alignItems: 'flex-end' }}>
                        <Typography variant="h6" color="primary" sx={{ fontWeight: 900 }}>
                          {formatEuro(offer.currentPrice)}
                        </Typography>
                        {savings > 0 ? (
                          <Typography variant="caption" color="secondary.dark" sx={{ fontWeight: 800 }}>
                            -{formatEuro(savings)}
                          </Typography>
                        ) : null}
                      </Stack>
                    </Stack>
                  </Box>
                )
              })}
            </Stack>
          </Stack>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Stack spacing={1.5}>
            <SectionHeader actionLabel="Liste" actionPath="/shopping-lists" title="Aktive Einkaufsliste" />
            <Alert severity="success">{openItems.length} offene Artikel mit lokalen Zustand via Zustand.</Alert>
            <List disablePadding>
              {shoppingListItems.map((item) => (
                <ListItem key={item.id} disablePadding divider>
                  <ListItemButton onClick={() => toggleItem(item.id)}>
                    <ListItemIcon>
                      <ShoppingCartRoundedIcon color={item.checked ? 'success' : 'disabled'} />
                    </ListItemIcon>
                    <ListItemText
                      primary={item.label}
                      secondary={`${item.quantity} × benötigt`}
                      slotProps={{ primary: { sx: { textDecoration: item.checked ? 'line-through' : 'none' } } }}
                    />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Stack>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Stack spacing={1.5}>
            <SectionHeader actionLabel="Karte" actionPath="/stores" title="Geschäfte in der Nähe" />
            {nearbyStores.map((store, index) => (
              <Stack key={store.id} spacing={1}>
                {index > 0 ? <Divider /> : null}
                <Stack direction="row" spacing={2} sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
                  <Stack spacing={0.25}>
                    <Typography sx={{ fontWeight: 800 }}>{store.name}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {store.address} · {store.distanceKm.toFixed(1)} km
                    </Typography>
                  </Stack>
                  <Chip icon={<AccessTimeRoundedIcon />} label={`bis ${store.openUntil}`} variant="outlined" />
                </Stack>
              </Stack>
            ))}
          </Stack>
        </CardContent>
      </Card>
    </Stack>
  )
}

interface MetricCardProps {
  icon: ReactNode
  label: string
  value: string
}

function MetricCard({ icon, label, value }: MetricCardProps) {
  return (
    <Card sx={{ flex: 1 }}>
      <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
        <Stack spacing={0.75} sx={{ alignItems: 'center', textAlign: 'center' }}>
          <Box sx={{ color: 'primary.main', display: 'flex' }}>{icon}</Box>
          <Typography variant="caption" color="text.secondary">
            {label}
          </Typography>
          <Typography sx={{ fontWeight: 900 }}>{value}</Typography>
        </Stack>
      </CardContent>
    </Card>
  )
}

interface SectionHeaderProps {
  actionLabel: string
  actionPath: string
  title: string
}

function SectionHeader({ actionLabel, actionPath, title }: SectionHeaderProps) {
  return (
    <Stack direction="row" spacing={2} sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
      <Typography variant="h6" sx={{ fontWeight: 900 }}>
        {title}
      </Typography>
      <Button component={RouterLink} to={actionPath} size="small">
        {actionLabel}
      </Button>
    </Stack>
  )
}
