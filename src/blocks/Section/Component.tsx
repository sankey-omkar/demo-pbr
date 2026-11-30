import React from 'react'

import type { SectionBlock as SectionBlockProps } from '@/payload-types'

import { readableTextColor, resolveColor } from '@/utilities/colors'
import { cn } from '@/utilities/ui'
import { gapClasses, RenderRow } from './RenderRow'

const paddingClasses = {
  none: 'py-0',
  small: 'py-6',
  medium: 'py-12',
  large: 'py-24',
} as const

const verticalAlignClasses = {
  top: 'items-start',
  center: 'items-center',
  bottom: 'items-end',
} as const

export const SectionBlock: React.FC<SectionBlockProps> = (props) => {
  const {
    rows,
    rowsDirection,
    width,
    padding,
    gap,
    verticalAlign,
    backgroundColor,
    backgroundColorCustom,
    textColor,
    textColorCustom,
  } = props

  if (!rows || rows.length === 0) return null

  const bg = resolveColor(backgroundColor, backgroundColorCustom)
  const text = resolveColor(textColor, textColorCustom) ?? (bg ? readableTextColor(bg) : undefined)
  const gapClass = gapClasses[gap ?? 'medium']
  const rowsHorizontal = rowsDirection === 'horizontal'

  return (
    <section
      style={{ backgroundColor: bg, color: text }}
      className={paddingClasses[padding ?? 'medium']}
    >
      <div
        className={cn(
          'flex flex-col',
          // Horizontal: rows sit side by side from md up, each taking an equal share
          rowsHorizontal && ['md:flex-row', verticalAlignClasses[verticalAlign ?? 'top']],
          gapClass,
          width === 'full' ? 'px-4 md:px-8' : 'container',
        )}
      >
        {rows.map((row, i) => (
          <div key={row.id ?? i} className={cn('min-w-0', rowsHorizontal && 'md:flex-1')}>
            <RenderRow
              row={row}
              gapClass={gapClass}
              verticalAlignClass={verticalAlignClasses[verticalAlign ?? 'top']}
            />
          </div>
        ))}
      </div>
    </section>
  )
}
