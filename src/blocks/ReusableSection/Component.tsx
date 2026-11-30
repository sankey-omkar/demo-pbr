import React from 'react'

import type { ReusableSectionBlock as ReusableSectionBlockProps } from '@/payload-types'

import { RenderBlocks } from '@/blocks/RenderBlocks'

export const ReusableSectionBlock: React.FC<ReusableSectionBlockProps> = ({ section }) => {
  // `section` is only an object when populated (page fetched with depth >= 1)
  if (!section || typeof section !== 'object' || !section.layout?.length) return null

  return <RenderBlocks blocks={section.layout} />
}
