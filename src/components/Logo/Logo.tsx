import clsx from 'clsx'
import React from 'react'

import type { Media } from '@/payload-types'
import { getMediaUrl } from '@/utilities/getMediaUrl'

interface Props {
  className?: string
  /** Custom logo uploaded in Globals → Header. Falls back to the default logo when empty. */
  logo?: Media | number | null
  loading?: 'lazy' | 'eager'
  priority?: 'auto' | 'high' | 'low'
}

const DEFAULT_LOGO_SRC =
  'https://raw.githubusercontent.com/payloadcms/payload/3.x/packages/ui/src/assets/payload-logo-light.svg'

export const Logo = (props: Props) => {
  const { loading: loadingFromProps, priority: priorityFromProps, className, logo } = props

  const loading = loadingFromProps || 'lazy'
  const priority = priorityFromProps || 'low'

  // `logo` is only an object when the global was fetched with depth >= 1
  const customLogo = logo && typeof logo === 'object' && logo.url ? logo : null

  if (customLogo) {
    return (
      /* eslint-disable @next/next/no-img-element */
      <img
        alt={customLogo.alt || 'Logo'}
        width={customLogo.width ?? undefined}
        height={customLogo.height ?? undefined}
        loading={loading}
        fetchPriority={priority}
        decoding="async"
        className="max-w-[9.375rem] w-auto h-[34px] object-contain"
        src={getMediaUrl(customLogo.url, customLogo.updatedAt)}
      />
    )
  }

  return (
    /* eslint-disable @next/next/no-img-element */
    <img
      alt="Payload Logo"
      width={193}
      height={34}
      loading={loading}
      fetchPriority={priority}
      decoding="async"
      className={clsx('max-w-[9.375rem] w-full h-[34px]', className)}
      src={DEFAULT_LOGO_SRC}
    />
  )
}
