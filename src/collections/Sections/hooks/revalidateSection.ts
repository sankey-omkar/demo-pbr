import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

import { revalidatePath } from 'next/cache'

import type { Section } from '../../../payload-types'

// A section can be used on any page, so refresh all pages when it changes
export const revalidateSection: CollectionAfterChangeHook<Section> = ({
  doc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    payload.logger.info(`Revalidating all pages after section "${doc.title}" changed`)
    revalidatePath('/', 'layout')
  }
  return doc
}

export const revalidateSectionDelete: CollectionAfterDeleteHook<Section> = ({
  doc,
  req: { context },
}) => {
  if (!context.disableRevalidate) {
    revalidatePath('/', 'layout')
  }
  return doc
}
