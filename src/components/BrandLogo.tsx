import { Box } from '@mui/material'

interface BrandLogoProps {
  label: string
  color: string
  size?: number
}

export function BrandLogo({ label, color, size = 34 }: BrandLogoProps) {
  return (
    <Box
      sx={{
        width: size,
        height: size,
        flex: `0 0 ${size}px`,
        display: 'grid',
        placeItems: 'center',
        borderRadius: '12px',
        bgcolor: color,
        color: '#fff',
        fontSize: size < 34 ? '0.75rem' : '0.88rem',
        fontWeight: 800,
        boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.16)',
      }}
    >
      {label}
    </Box>
  )
}
