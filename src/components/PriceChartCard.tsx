import { Box, Stack, Typography } from '@mui/material'
import type { PricePoint } from '../types/models.ts'
import { formatEuro } from '../utils/currency.ts'
import { SmartCard } from './SmartCard.tsx'

interface PriceChartCardProps {
  points: PricePoint[]
}

function toPath(points: PricePoint[]) {
  const prices = points.map((point) => point.price)
  const min = Math.min(...prices)
  const max = Math.max(...prices)
  const range = Math.max(max - min, 0.01)

  return points
    .map((point, index) => {
      const x = 12 + (index / Math.max(points.length - 1, 1)) * 276
      const y = 112 - ((point.price - min) / range) * 82
      return `${index === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`
    })
    .join(' ')
}

export function PriceChartCard({ points }: PriceChartCardProps) {
  const lastPoint = points[points.length - 1]

  return (
    <SmartCard elevated>
      <Stack spacing={2} sx={{ p: 2 }}>
        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <Stack>
            <Typography variant="h6">Preisentwicklung</Typography>
            <Typography variant="caption" color="text.secondary">
              Tooltip: {formatEuro(lastPoint.price)} · {lastPoint.date}
            </Typography>
          </Stack>
          <Typography variant="h5" sx={{ color: 'primary.main' }}>
            {formatEuro(lastPoint.price)}
          </Typography>
        </Stack>
        <Box sx={{ height: 150, borderRadius: 5, bgcolor: '#111416', border: '1px solid rgba(255,255,255,0.06)', overflow: 'hidden' }}>
          <svg viewBox="0 0 300 140" width="100%" height="100%" role="img" aria-label="Preisverlauf">
            <defs>
              <linearGradient id="priceFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#74B83E" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#74B83E" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={`${toPath(points)} L 288 126 L 12 126 Z`} fill="url(#priceFill)" />
            <path d={toPath(points)} fill="none" stroke="#74B83E" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Box>
      </Stack>
    </SmartCard>
  )
}
