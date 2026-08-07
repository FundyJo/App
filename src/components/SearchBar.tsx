import MicRoundedIcon from '@mui/icons-material/MicRounded'
import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import { Box, IconButton, InputBase } from '@mui/material'
import { Link as RouterLink } from 'react-router'

interface SearchBarProps {
  value?: string
  placeholder?: string
  showMic?: boolean
  to?: string
}

export function SearchBar({ value, placeholder = 'Produkt suchen…', showMic = true, to }: SearchBarProps) {
  return (
    <Box
      component={to ? RouterLink : 'div'}
      to={to}
      sx={{
        minHeight: 54,
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        px: 1.25,
        borderRadius: '22px',
        bgcolor: '#1C2226',
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: '0 12px 28px rgba(0,0,0,0.2)',
        transition: 'border-color 180ms ease, background-color 180ms ease',
        cursor: to ? 'pointer' : 'default',
        '&:focus-within': {
          borderColor: 'rgba(116,184,62,0.48)',
          bgcolor: '#20272B',
        },
      }}
    >
      <SearchRoundedIcon sx={{ color: 'text.secondary' }} />
      <InputBase
        value={value}
        placeholder={placeholder}
        readOnly
        fullWidth
        sx={{ color: 'text.primary', '& input': { py: 1.25, cursor: to ? 'pointer' : 'default' } }}
      />
      {showMic ? (
        <IconButton aria-label="Sprachsuche" size="small" sx={{ color: 'primary.main' }}>
          <MicRoundedIcon />
        </IconButton>
      ) : null}
    </Box>
  )
}
