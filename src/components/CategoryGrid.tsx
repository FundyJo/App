import { Box, Stack, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router'
import type { Category } from '../types/models.ts'

interface CategoryGridProps {
  categories: Category[]
}

export function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', columnGap: 1.25, rowGap: 1.5 }}>
      {categories.map((category) => (
        <Stack key={category.id} component={RouterLink} to="/search" spacing={0.75} sx={{ alignItems: 'center', minWidth: 0 }}>
          <Box
            sx={{
              width: 52,
              height: 52,
              display: 'grid',
              placeItems: 'center',
              borderRadius: '18px',
              bgcolor: '#1C2226',
              border: '1px solid rgba(255,255,255,0.07)',
              fontSize: '1.4rem',
              boxShadow: '0 10px 22px rgba(0,0,0,0.18)',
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
