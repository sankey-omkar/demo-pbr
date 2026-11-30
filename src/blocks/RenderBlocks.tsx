import React, { Fragment } from 'react'

import { ArchiveBlock } from '@/blocks/ArchiveBlock/Component'
import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { ColumnBlockComponent } from '@/blocks/Column/Component'
import { ContentBlock } from '@/blocks/Content/Component'
import { FormBlock } from '@/blocks/Form/Component'
import { MediaBlock } from '@/blocks/MediaBlock/Component'
import { MediaContentBlock } from '@/blocks/MediaContent/Component'
import { ReusableSectionBlock } from '@/blocks/ReusableSection/Component'
import { RowBlockComponent } from '@/blocks/Row/Component'
import { SectionBlock } from '@/blocks/Section/Component'

const blockComponents = {
  archive: ArchiveBlock,
  column: ColumnBlockComponent,
  content: ContentBlock,
  cta: CallToActionBlock,
  formBlock: FormBlock,
  mediaBlock: MediaBlock,
  mediaContent: MediaContentBlock,
  reusableSection: ReusableSectionBlock,
  row: RowBlockComponent,
  section: SectionBlock,
}

export const RenderBlocks: React.FC<{
  blocks: { blockType: string }[] | null | undefined
  /** True when rendering inside a Section column: tighter spacing between blocks */
  nested?: boolean
}> = (props) => {
  const { blocks, nested = false } = props

  const hasBlocks = blocks && Array.isArray(blocks) && blocks.length > 0

  if (hasBlocks) {
    return (
      <Fragment>
        {blocks.map((block, index) => {
          const { blockType } = block

          if (blockType && blockType in blockComponents) {
            const Block = blockComponents[blockType as keyof typeof blockComponents]

            if (Block) {
              return (
                <div className={nested ? 'mb-8 last:mb-0' : 'my-16'} key={index}>
                  {/* @ts-expect-error there may be some mismatch between the expected types here */}
                  <Block {...block} disableInnerContainer />
                </div>
              )
            }
          }
          return null
        })}
      </Fragment>
    )
  }

  return null
}
