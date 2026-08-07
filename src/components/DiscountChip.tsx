import { Box } from '@mui/material'

interface DiscountChipProps {
  value: string
}

export function DiscountChip({ value }: DiscountChipProps) {
  return (
    <Box
      component="span"
      sx={{
        minHeight: 28,
        px: 1.25,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 999,
        color: 'primary.contrastText',
        bgcolor: 'primary.main',
        fontSize: '0.78rem',
        fontWeight: 700,
        lineHeight: 1,
      }}
    >
      {value}
    </Box>
  )
}
