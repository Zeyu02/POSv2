import { useEffect, useState } from 'react'

import { DEFAULT_SETTINGS, loadSettings, type Settings } from './settingsStore'

const STORAGE_KEY = 'pos_settings_v1'

export function usePosSettings() {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS)

  useEffect(() => {
    setSettings(loadSettings())

    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY) return
      setSettings(loadSettings())
    }

    const onUpdated = () => {
      setSettings(loadSettings())
    }

    window.addEventListener('storage', onStorage)
    window.addEventListener('pos:settings-updated', onUpdated)
    return () => {
      window.removeEventListener('storage', onStorage)
      window.removeEventListener('pos:settings-updated', onUpdated)
    }
  }, [])


  return { settings, setSettings }
}

