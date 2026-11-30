import React from 'react'

import type { ColumnBlock as ColumnBlockProps } from '@/payload-types'

import { RenderBlocks } from '@/blocks/RenderBlocks'

// Width is applied by the parent row (RenderRow); the column just stacks its blocks
export const ColumnBlockComponent: React.FC<ColumnBlockProps> = ({ blocks }) => {
  if (!blocks || blocks.length === 0) return null
  return <RenderBlocks blocks={blocks} nested />
}
