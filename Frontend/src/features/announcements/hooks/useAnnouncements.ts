import {
  useEffect,
  useState,
} from 'react'
import { getAnnouncements } from '../api/announcements.api'
import type { Announcement } from '../announcement.types'

export function useAnnouncements() {
  const [announcements, setAnnouncements] =
    useState<Announcement[]>([])

  const [isLoading, setIsLoading] =
    useState(true)

  const [errorMessage, setErrorMessage] =
    useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadAnnouncements() {
      try {
        setIsLoading(true)
        setErrorMessage(null)

        const data = await getAnnouncements(
          controller.signal,
        )

        setAnnouncements(data)
      } catch (error) {
        if (controller.signal.aborted) {
          return
        }

        setErrorMessage(
          error instanceof Error
            ? error.message
            : 'Announcements could not be loaded',
        )
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    void loadAnnouncements()

    return () => {
      controller.abort()
    }
  }, [])

  return {
    announcements,
    isLoading,
    errorMessage,
  }
}