import React from 'react'

import type { MediaContentBlock as MediaContentBlockProps } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'
import { cn } from '@/utilities/ui'

export const MediaContentBlock: React.FC<MediaContentBlockProps> = (props) => {
  const { media, imagePosition, richText, enableLink, link } = props

  const imageOnRight = imagePosition === 'right'

  return (
    <div className="container">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
        {/* On mobile the image always sits on top; from md it follows imagePosition */}
        <div className={cn({ 'md:order-2': imageOnRight })}>
          <Media resource={media} imgClassName="w-full h-auto rounded-lg" />
        </div>

        <div className={cn({ 'md:order-1': imageOnRight })}>
          {richText && <RichText data={richText} enableGutter={false} />}
          {enableLink && link && (
            <div className="mt-6">
              <CMSLink {...link} />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
