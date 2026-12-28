import { useState, useSyncExternalStore } from 'react'

const STORAGE_KEY = 'thunderball.team'

const subscribe = (onChange: () => void) => {
  window.addEventListener('storage', onChange)
  return () => window.removeEventListener('storage', onChange)
}

// Storage can be unavailable, for example when cookies are blocked.
const read = () => {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? ''
  } catch {
    return ''
  }
}

/** The id of the visitor's team, remembered on their device. */
export function useMyTeam(): [string, (id: string) => void] {
  const stored = useSyncExternalStore(subscribe, read, () => '')
  const [chosen, setChosen] = useState<string>()

  const choose = (id: string) => {
    setChosen(id)
    try {
      window.localStorage.setItem(STORAGE_KEY, id)
    } catch {
      // The choice then only lasts for this visit.
    }
  }

  return [chosen ?? stored, choose]
}
