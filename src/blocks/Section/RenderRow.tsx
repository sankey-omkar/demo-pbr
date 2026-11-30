import React from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { cn } from '@/utilities/ui'

type ItemWidth = 'auto' | 'oneQuarter' | 'oneThird' | 'half' | 'twoThirds' | 'threeQuarters'

type RowItem = {
  blockType: string
  id?: string | null
  /** Only set on Column blocks; every other block is "auto" */
  width?: ItemWidth | null
}

export type RowData = {
  direction?: 'horizontal' | 'vertical' | null
  align?: 'left' | 'center' | 'right' | null
  items?: RowItem[] | null
}

const itemWidth = (item: RowItem): ItemWidth =>
  item.blockType === 'column' && item.width ? item.width : 'auto'

// Fixed widths as parts of a 12-part row
const widthUnits: Record<Exclude<ItemWidth, 'auto'>, number> = {
  oneQuarter: 3,
  oneThird: 4,
  half: 6,
  twoThirds: 8,
  threeQuarters: 9,
}

/**
 * grid-template-columns for a horizontal row. Fixed-width columns get their share of 12,
 * "auto" items split what's left equally. `fr` units let the browser handle the gap.
 *   [Column ⅓, Content, Media] → 4fr 4fr 4fr     [Column ½, Form] → 6fr 6fr
 */
const gridTemplate = (items: RowItem[]): string => {
  const widths = items.map(itemWidth)
  const fixed = widths.reduce((sum, w) => sum + (w !== 'auto' ? widthUnits[w] : 0), 0)
  const autoCount = widths.filter((w) => w === 'auto').length
  // If fixed columns already fill the row, still give auto items a small share
  const autoUnits = autoCount > 0 ? Math.max((12 - fixed) / autoCount, 2) : 0

  return widths
    .map((w) => `minmax(0, ${w !== 'auto' ? widthUnits[w] : autoUnits}fr)`)
    .join(' ')
}

// Widths for stacked (vertical) items; full width on mobile
const verticalWidthClasses: Record<ItemWidth, string> = {
  auto: 'w-full',
  oneQuarter: 'w-full md:w-1/4',
  oneThird: 'w-full md:w-1/3',
  half: 'w-full md:w-1/2',
  twoThirds: 'w-full md:w-2/3',
  threeQuarters: 'w-full md:w-3/4',
}

const horizontalAlignClasses = {
  left: 'items-start',
  center: 'items-center',
  right: 'items-end',
} as const

// Blocks normally sit in their own page-wide container; inside a row they should fill their cell
const cellResetClasses = '[&_.container]:max-w-none [&_.container]:px-0 [&_.container]:mx-0'

export const RenderRow: React.FC<{
  row: RowData
  gapClass: string
  /** Vertical alignment of items in a horizontal row (items-start / center / end) */
  verticalAlignClass?: string
}> = ({ row, gapClass, verticalAlignClass = 'items-start' }) => {
  const items = row.items ?? []
  if (items.length === 0) return null

  const isVertical = row.direction === 'vertical'

  return (
    <div
      className={cn(
        isVertical
          ? ['flex flex-col', horizontalAlignClasses[row.align ?? 'left']]
          : // Mobile: one item per line. From md: the computed template via a CSS variable.
            ['grid grid-cols-1 md:[grid-template-columns:var(--row-cols)]', verticalAlignClass],
        gapClass,
      )}
      style={isVertical ? undefined : ({ '--row-cols': gridTemplate(items) } as React.CSSProperties)}
    >
      {items.map((item, i) => (
        <div
          key={item.id ?? i}
          className={cn('min-w-0', isVertical && verticalWidthClasses[itemWidth(item)], cellResetClasses)}
        >
          <RenderBlocks blocks={[item]} nested />
        </div>
      ))}
    </div>
  )
}

export const gapClasses = {
  none: 'gap-0',
  small: 'gap-4',
  medium: 'gap-8',
  large: 'gap-16',
} as const
