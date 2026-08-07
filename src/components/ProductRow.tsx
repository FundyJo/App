import { Box, Stack, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import type { Offer, ProductSearchResult } from '../types/models.ts'
import { formatEuro } from '../utils/currency.ts'
import { BrandLogo } from './BrandLogo.tsx'
import { DiscountChip } from './DiscountChip.tsx'
import { ProductImage } from './ProductImage.tsx'

interface ProductRowProps {
  product: Offer | ProductSearchResult
}

function isOffer(product: Offer | ProductSearchResult): product is Offer {
  return 'currentPrice' in product
}

export function ProductRow({ product }: ProductRowProps) {
  const offer = isOffer(product)
  const price = offer ? product.currentPrice : product.price
  const quantity = offer ? product.unit : product.quantityLabel
  const image = offer ? product.productImage : product.image
  const name = offer ? product.productName : product.productName
  const previousPrice = offer ? product.previousPrice : undefined
  const discount = offer ? product.discountPercent : undefined

  return (
    <Box component={RouterLink} to={`/product/${product.id}`} sx={{ minHeight: 76, display: 'flex', alignItems: 'center', gap: 1.5, py: 1.25 }}>
      <ProductImage image={image} size={58} muted />
      <Stack sx={{ flex: 1, minWidth: 0 }}>
        <Typography variant="subtitle2" sx={{ color: 'text.primary' }}>
          {name}
        </Typography>
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
          {quantity}
        </Typography>
        <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center', mt: 0.75 }}>
          <BrandLogo label={product.storeLogo} color={product.storeColor} size={22} />
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {product.storeName} · {product.distanceKm.toFixed(1)} km
          </Typography>
        </Stack>
      </Stack>
      <Stack spacing={0.4} sx={{ alignItems: 'flex-end' }}>
        <Typography variant="h6" sx={{ color: previousPrice ? 'error.light' : 'text.primary' }}>
          {formatEuro(price)}
        </Typography>
        {previousPrice ? (
          <Typography variant="caption" sx={{ color: 'text.secondary', textDecoration: 'line-through' }}>
            {formatEuro(previousPrice)}
          </Typography>
        ) : null}
        {discount ? <DiscountChip value={`-${discount}%`} /> : null}
      </Stack>
    </Box>
  )
}
