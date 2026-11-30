import React from 'react'

import type { Page } from '@/payload-types'

import { HighImpactHero } from '@/heros/HighImpact'
import { LowImpactHero } from '@/heros/LowImpact'
import { MediumImpactHero } from '@/heros/MediumImpact'
import { readableTextColor, resolveColor } from '@/utilities/colors'

const heroes = {
  highImpact: HighImpactHero,
  lowImpact: LowImpactHero,
  mediumImpact: MediumImpactHero,
}

export const RenderHero: React.FC<Page['hero']> = (props) => {
  const { type } = props || {}

  if (!type || type === 'none') return null

  const HeroToRender = heroes[type]

  if (!HeroToRender) return null

  // High Impact handles its own background (it sits behind the header); wrap the others
  const bgColor = type !== 'highImpact' ? resolveColor(props.backgroundColor, props.backgroundColorCustom) : undefined

  if (bgColor) {
    return (
      <div className="py-12" style={{ backgroundColor: bgColor, color: readableTextColor(bgColor) }}>
        <HeroToRender {...props} />
      </div>
    )
  }

  return <HeroToRender {...props} />
}
