import { Box, CardContent, Stack, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router'
import type { Offer } from '../types/models.ts'
import { formatEuro } from '../utils/currency.ts'
import { BrandLogo } from './BrandLogo.tsx'
import { DiscountChip } from './DiscountChip.tsx'
import { ProductImage } from './ProductImage.tsx'
import { SmartCard } from './SmartCard.tsx'

interface OfferCardProps {
  offer: Offer
  compact?: boolean
}

export function OfferCard({ offer, compact = false }: OfferCardProps) {
  return (
    <Box component={RouterLink} to={`/compare/${offer.id}`} sx={{ display: 'block' }}>
      <SmartCard interactive elevated sx={{ minHeight: compact ? 178 : 208 }}>
        <CardContent sx={{ p: compact ? 1.25 : 1.75, '&:last-child': { pb: compact ? 1.25 : 1.75 } }}>
        <Stack spacing={1} sx={{ height: '100%' }}>
          <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
            <BrandLogo label={offer.storeLogo} color={offer.storeColor} size={30} />
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              {offer.distanceKm.toFixed(1)} km
            </Typography>
          </Stack>
          <Box sx={{ alignSelf: 'center' }}>
            <ProductImage image={offer.productImage} size={compact ? 60 : 72} />
          </Box>
          <Stack spacing={0.4} sx={{ mt: 'auto' }}>
            <Typography variant="subtitle2" sx={{ color: 'text.secondary' }}>
              {offer.storeName}
            </Typography>
            <Typography variant="subtitle1" sx={{ color: 'text.primary' }}>
              {offer.productName}
            </Typography>
            <Stack direction="row" sx={{ alignItems: 'flex-end', justifyContent: 'space-between', gap: 1 }}>
              <Stack spacing={0.1}>
                <Typography variant="h5" sx={{ color: 'text.primary' }}>
                  {formatEuro(offer.currentPrice)}
                  <Box component="span" sx={{ ml: 0.25, color: 'text.secondary', fontSize: '0.76rem', fontWeight: 500 }}>
                    /{offer.unit}
                  </Box>
                </Typography>
                {offer.previousPrice ? (
                  <Typography variant="caption" sx={{ color: 'text.secondary', textDecoration: 'line-through' }}>
                    statt {formatEuro(offer.previousPrice)}
                  </Typography>
                ) : null}
              </Stack>
              <DiscountChip value={`-${offer.discountPercent}%`} />
            </Stack>
          </Stack>
        </Stack>
        </CardContent>
      </SmartCard>
    </Box>
  )
}
