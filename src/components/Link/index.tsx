import { Button, type ButtonProps } from '@/components/ui/button'
import { readableTextColor, resolveColor } from '@/utilities/colors'
import { cn } from '@/utilities/ui'
import Link from 'next/link'
import React from 'react'

import type { Page, Post } from '@/payload-types'

type CMSLinkType = {
  appearance?: 'inline' | ButtonProps['variant']
  children?: React.ReactNode
  className?: string
  color?: string | null
  colorCustom?: string | null
  label?: string | null
  newTab?: boolean | null
  reference?: {
    relationTo: 'pages' | 'posts'
    value: Page | Post | string | number
  } | null
  size?: ButtonProps['size'] | null
  type?: 'custom' | 'reference' | null
  url?: string | null
}

export const CMSLink: React.FC<CMSLinkType> = (props) => {
  const {
    type,
    appearance = 'inline',
    children,
    className,
    color,
    colorCustom,
    label,
    newTab,
    reference,
    size: sizeFromProps,
    url,
  } = props

  const href =
    type === 'reference' && typeof reference?.value === 'object' && reference.value.slug
      ? `${reference?.relationTo !== 'pages' ? `/${reference?.relationTo}` : ''}/${
          reference.value.slug
        }`
      : url

  if (!href) return null

  const size = appearance === 'link' ? 'clear' : sizeFromProps
  const newTabProps = newTab ? { rel: 'noopener noreferrer', target: '_blank' } : {}

  /* Ensure we don't break any styles set by richText */
  if (appearance === 'inline') {
    return (
      <Link className={cn(className)} href={href || url || ''} {...newTabProps}>
        {label && label}
        {children && children}
      </Link>
    )
  }

  // Optional custom button color picked in the admin
  const buttonColor = resolveColor(color, colorCustom)
  let colorStyle: React.CSSProperties | undefined
  if (buttonColor) {
    if (appearance === 'link') {
      // Plain text link (e.g. header nav): only the text is colored
      colorStyle = { color: buttonColor }
    } else if (appearance === 'outline') {
      colorStyle = { borderColor: buttonColor, color: buttonColor, backgroundColor: 'transparent' }
    } else {
      colorStyle = { backgroundColor: buttonColor, color: readableTextColor(buttonColor) }
    }
  }

  return (
    <Button
      asChild
      className={cn(className, { 'hover:opacity-90': buttonColor })}
      size={size}
      variant={appearance}
    >
      <Link className={cn(className)} href={href || url || ''} style={colorStyle} {...newTabProps}>
        {label && label}
        {children && children}
      </Link>
    </Button>
  )
}
