import React from 'react'

import type { RowBlock as RowBlockProps } from '@/payload-types'

import { gapClasses, RenderRow } from '@/blocks/Section/RenderRow'

export const RowBlockComponent: React.FC<RowBlockProps> = (props) => {
  return <RenderRow row={props} gapClass={gapClasses[props.gap ?? 'small']} />
}
