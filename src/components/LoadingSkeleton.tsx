import { Skeleton, Stack } from '@mui/material'
import { SmartCard } from './SmartCard.tsx'

export function LoadingSkeleton() {
  return (
    <Stack spacing={1.5}>
      {[0, 1, 2].map((item) => (
        <SmartCard key={item}>
          <Stack direction="row" spacing={1.5} sx={{ p: 2 }}>
            <Skeleton variant="rounded" width={58} height={58} sx={{ borderRadius: 3 }} />
            <Stack spacing={1} sx={{ flex: 1 }}>
              <Skeleton variant="text" width="70%" />
              <Skeleton variant="text" width="46%" />
            </Stack>
          </Stack>
        </SmartCard>
      ))}
    </Stack>
  )
}
