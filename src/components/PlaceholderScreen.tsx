import { Alert, Button, Card, CardContent, Stack, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'

interface PlaceholderScreenProps {
  title: string
}

export function PlaceholderScreen({ title }: PlaceholderScreenProps) {
  return (
    <Stack spacing={2}>
      <Typography variant="h4" sx={{ fontWeight: 800 }}>
        {title}
      </Typography>
      <Card>
        <CardContent>
          <Stack spacing={2}>
            <Alert severity="info">Dieses Feature ist im Grundgerüst als Route vorbereitet.</Alert>
            <Typography color="text.secondary">
              Als nächster Schritt können hier API-Anbindung, Offline-Cache und lokale SQLite-Daten ergänzt werden.
            </Typography>
            <Button component={RouterLink} to="/" variant="contained">
              Zurück zum Home-Screen
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Stack>
  )
}
