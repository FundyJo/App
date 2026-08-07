import { useCallback, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

function canGoBack() {
  const state = window.history.state as { idx?: number } | null
  return (state?.idx ?? 0) > 0
}

export function useAppBackNavigation(fallbackPath = '/') {
  const location = useLocation()
  const navigate = useNavigate()

  const goBack = useCallback(() => {
    if (canGoBack()) {
      navigate(-1)
      return
    }

    if (location.pathname !== fallbackPath) {
      navigate(fallbackPath, { replace: true })
    }
  }, [fallbackPath, location.pathname, navigate])

  useEffect(() => {
    let active = true
    let dispose: (() => void) | undefined

    void import('@tauri-apps/api/event')
      .then(({ listen }) => listen('tauri://back-button', goBack))
      .then((unlisten) => {
        if (active) {
          dispose = unlisten
          return
        }

        unlisten()
      })
      .catch(() => undefined)

    return () => {
      active = false
      dispose?.()
    }
  }, [goBack])

  return goBack
}
