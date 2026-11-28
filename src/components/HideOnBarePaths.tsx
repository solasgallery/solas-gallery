'use client'

import type { ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import { BARE_PATHS } from '@/lib/site'

/** Renders its children everywhere except the warm-lead pages (BARE_PATHS), which have no footer. */
export default function HideOnBarePaths({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  return BARE_PATHS.includes(pathname ?? '') ? null : <>{children}</>
}
