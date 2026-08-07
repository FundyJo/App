import { Box, Stack, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import type { Category } from '../types/models.ts'

interface CategoryGridProps {
  categories: Category[]
}

export function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 1.5 }}>
      {categories.map((category) => (
        <Stack key={category.id} component={RouterLink} to="/search" spacing={0.75} sx={{ alignItems: 'center', minWidth: 0 }}>
          <Box
            sx={{
              width: 54,
              height: 54,
              display: 'grid',
              placeItems: 'center',
              borderRadius: '50%',
              bgcolor: '#1D2225',
              border: '1px solid rgba(255,255,255,0.07)',
              fontSize: '1.45rem',
              transition: 'transform 180ms ease, border-color 180ms ease',
              '&:active': { transform: 'scale(0.96)', borderColor: 'rgba(116,184,62,0.36)' },
            }}
          >
            {category.icon}
          </Box>
          <Typography variant="caption" sx={{ color: 'text.secondary', textAlign: 'center', lineHeight: 1.2 }}>
            {category.label}
          </Typography>
        </Stack>
      ))}
    </Box>
  )
}
