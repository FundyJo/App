import { Card, type CardProps } from '@mui/material'
import type { PropsWithChildren } from 'react'

interface SmartCardProps extends CardProps {
  elevated?: boolean
  interactive?: boolean
}

export function SmartCard({ children, elevated = false, interactive = false, sx, ...cardProps }: PropsWithChildren<SmartCardProps>) {
  return (
    <Card
      {...cardProps}
      sx={{
        borderRadius: '24px',
        bgcolor: elevated ? '#1C2226' : 'background.paper',
        overflow: 'hidden',
        transition: 'transform 180ms ease, border-color 180ms ease, background-color 180ms ease, box-shadow 180ms ease',
        ...(interactive
          ? {
              cursor: 'pointer',
              '&:active': { transform: 'scale(0.985)' },
              '&:hover': { borderColor: 'rgba(116,184,62,0.24)', bgcolor: '#20272B', boxShadow: '0 18px 38px rgba(0,0,0,0.3)' },
            }
          : {}),
        ...sx,
      }}
    >
      {children}
    </Card>
  )
}
