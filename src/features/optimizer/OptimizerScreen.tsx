import AnalyticsRoundedIcon from '@mui/icons-material/AnalyticsRounded'
import { Button, LinearProgress, Stack, Typography } from '@mui/material'
import { BrandLogo } from '../../components/BrandLogo.tsx'
import { ScreenHeader } from '../../components/ScreenHeader.tsx'
import { SmartCard } from '../../components/SmartCard.tsx'
import { optimizationSummary } from '../../services/mockData.ts'
import { formatEuro } from '../../utils/currency.ts'

export function OptimizerScreen() {
  return (
    <Stack spacing={2.5}>
      <ScreenHeader title="Wo sollte ich einkaufen?" back />
      <SmartCard elevated>
        <Stack spacing={2} sx={{ p: 2 }}>
          <Stack direction="row" sx={{ alignItems: 'flex-start', justifyContent: 'space-between' }}>
            <Stack spacing={0.5}>
              <Typography variant="h5">Optimale Aufteilung</Typography>
              <Typography variant="body2" sx={{ color: 'primary.main' }}>
                Du sparst {formatEuro(optimizationSummary.estimatedSavings)}
              </Typography>
            </Stack>
            <Typography variant="h2">{formatEuro(optimizationSummary.estimatedTotal)}</Typography>
          </Stack>
          <Stack spacing={1.25}>
            {optimizationSummary.options.map((option) => (
              <Stack key={option.id} direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
                <BrandLogo label={option.storeLogo} color={option.storeColor} />
                <Stack sx={{ flex: 1 }}>
                  <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
                    <Typography variant="subtitle2">{option.storeName}</Typography>
                    <Typography variant="subtitle2">{formatEuro(option.price)}</Typography>
                  </Stack>
                  <LinearProgress variant="determinate" value={option.coveragePercent} sx={{ mt: 0.75, height: 6, borderRadius: 999, bgcolor: 'rgba(255,255,255,0.06)' }} />
                  <Typography variant="caption" sx={{ color: 'text.secondary', mt: 0.4 }}>
                    {option.coveragePercent} % deiner Produkte
                  </Typography>
                </Stack>
              </Stack>
            ))}
          </Stack>
        </Stack>
      </SmartCard>
      <SmartCard>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', p: 2 }}>
          <AnalyticsRoundedIcon sx={{ color: 'primary.main' }} />
          <Stack sx={{ flex: 1 }}>
            <Typography variant="subtitle1">Einkaufsliste analysiert</Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              {optimizationSummary.analyzedProducts} Produkte
            </Typography>
          </Stack>
          <Button variant="contained">Details anzeigen</Button>
        </Stack>
      </SmartCard>
    </Stack>
  )
}
