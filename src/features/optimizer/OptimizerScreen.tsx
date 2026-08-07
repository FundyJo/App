import AnalyticsRoundedIcon from '@mui/icons-material/AnalyticsRounded'
import { Alert, Box, Chip, Divider, LinearProgress, Stack, Typography } from '@mui/material'
import { useEffect, useMemo } from 'react'
import { BrandLogo } from '../../components/BrandLogo.tsx'
import { ScreenHeader } from '../../components/ScreenHeader.tsx'
import { SmartCard } from '../../components/SmartCard.tsx'
import { leafletOffers, starterShoppingList } from '../../services/mockData.ts'
import { optimizeShoppingList } from '../../services/optimizer/shoppingOptimizer.ts'
import { useShoppingListStore } from '../../stores/shoppingListStore.ts'
import { formatEuro } from '../../utils/currency.ts'

const percentFormatter = new Intl.NumberFormat('de-DE', {
  maximumFractionDigits: 0,
  style: 'percent',
})

export function OptimizerScreen() {
  const items = useShoppingListStore((state) => state.items)
  const loading = useShoppingListStore((state) => state.loading)
  const error = useShoppingListStore((state) => state.error)
  const initialize = useShoppingListStore((state) => state.initialize)
  const sourceItems = items.length > 0 ? items : starterShoppingList
  const optimization = useMemo(() => optimizeShoppingList(sourceItems, leafletOffers), [sourceItems])
  const [singleStore, absoluteCheapest, practical] = optimization.results

  useEffect(() => {
    if (items.length === 0 && !loading) {
      void initialize()
    }
  }, [initialize, items.length, loading])

  return (
    <Stack spacing={2.25}>
      <ScreenHeader title="Wo sollte ich einkaufen?" back />
      {error ? <Alert severity="warning">Lokale Liste nicht geladen. Es werden Beispieldaten optimiert.</Alert> : null}
      <SmartCard elevated>
        <Stack spacing={1.6} sx={{ p: 1.75 }}>
          <Stack direction="row" sx={{ alignItems: 'flex-start', justifyContent: 'space-between', gap: 1.5 }}>
            <Stack spacing={0.4}>
              <Typography variant="h5">{practical.title}</Typography>
              <Typography variant="body2" sx={{ color: 'primary.main' }}>
                Du sparst {formatEuro(practical.savings)} gegenüber dem besten Ein-Händler-Einkauf
              </Typography>
            </Stack>
            <Typography variant="h2">{formatEuro(practical.totalCost)}</Typography>
          </Stack>
          <Stack direction="row" spacing={0.75} sx={{ flexWrap: 'wrap', rowGap: 0.75 }}>
            <Chip label={`${practical.storeCount} Geschäfte`} color="primary" />
            <Chip label={`Waren ${formatEuro(practical.productCost)}`} />
            <Chip label={`Fahrten ${formatEuro(practical.travelCost)}`} />
            <Chip label={`${practical.missingProducts.length} fehlend`} color={practical.missingProducts.length > 0 ? 'warning' : 'success'} />
          </Stack>
          <Stack spacing={1.1}>
            {optimization.results.map((result) => {
              const coverage = optimization.analyzedProducts > 0 ? result.assignments.length / optimization.analyzedProducts : 0

              return (
                <Stack key={result.id} spacing={0.65}>
                  <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
                    <Stack>
                      <Typography variant="subtitle2">{result.title}</Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        {result.storeCount} Geschäfte · Ersparnis {formatEuro(result.savings)} · {result.missingProducts.length} fehlend
                      </Typography>
                    </Stack>
                    <Typography variant="subtitle2">{formatEuro(result.totalCost)}</Typography>
                  </Stack>
                  <LinearProgress variant="determinate" value={coverage * 100} sx={{ height: 5, borderRadius: 999, bgcolor: 'rgba(255,255,255,0.06)' }} />
                </Stack>
              )
            })}
          </Stack>
        </Stack>
      </SmartCard>
      <SmartCard>
        <Stack spacing={1.6} sx={{ p: 1.75 }}>
          <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
            <AnalyticsRoundedIcon sx={{ color: 'primary.main' }} />
            <Stack sx={{ flex: 1 }}>
              <Typography variant="subtitle1">Einkaufsliste analysiert</Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                {optimization.analyzedProducts} offene Produkte · Match-Confidence ab {percentFormatter.format(optimization.confidenceThreshold)}
              </Typography>
            </Stack>
          </Stack>
          <Stack divider={<Divider flexItem />} spacing={1.25}>
            {[singleStore, absoluteCheapest, practical].map((result) => (
              <Stack key={result.id} spacing={1.1}>
                <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
                  <Box>
                    <Typography variant="subtitle2">{result.title}</Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>{result.description}</Typography>
                  </Box>
                  <Typography variant="subtitle1">{formatEuro(result.totalCost)}</Typography>
                </Stack>
                {result.assignments.map((assignment) => (
                  <Stack key={`${result.id}-${assignment.itemId}`} direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                    <BrandLogo label={assignment.storeLogo} color={assignment.storeColor} />
                    <Stack sx={{ flex: 1, minWidth: 0 }}>
                      <Typography variant="body2">{assignment.itemLabel} → {assignment.storeName}</Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        {assignment.packageCount}× {assignment.offerName} · {formatEuro(assignment.lineCost)} · {formatEuro(assignment.unitPrice ?? 0)} {assignment.unitPriceLabel} · Confidence {percentFormatter.format(assignment.confidence.score)}
                      </Typography>
                    </Stack>
                  </Stack>
                ))}
                {result.missingProducts.length > 0 ? (
                  <Alert severity="warning">Fehlende Produkte: {result.missingProducts.join(', ')}</Alert>
                ) : null}
              </Stack>
            ))}
          </Stack>
        </Stack>
      </SmartCard>
    </Stack>
  )
}
