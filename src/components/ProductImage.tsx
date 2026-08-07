import { Box } from '@mui/material'

interface ProductImageProps {
  image: string
  size?: number
  muted?: boolean
}

export function ProductImage({ image, size = 62, muted = false }: ProductImageProps) {
  return (
    <Box
      aria-hidden="true"
      sx={{
        width: size,
        height: size,
        flex: `0 0 ${size}px`,
        display: 'grid',
        placeItems: 'center',
        borderRadius: '18px',
        bgcolor: muted ? 'rgba(255,255,255,0.045)' : 'rgba(116,184,62,0.13)',
        border: '1px solid rgba(255,255,255,0.07)',
        fontSize: Math.round(size * 0.48),
      }}
    >
      {image}
    </Box>
  )
}
