import type { CollectionConfig } from 'payload'

import { anyone } from '../../access/anyone'
import { authenticated } from '../../access/authenticated'
import { Archive } from '../../blocks/ArchiveBlock/config'
import { CallToAction } from '../../blocks/CallToAction/config'
import { Content } from '../../blocks/Content/config'
import { FormBlock } from '../../blocks/Form/config'
import { MediaBlock } from '../../blocks/MediaBlock/config'
import { MediaContent } from '../../blocks/MediaContent/config'
import { Section } from '../../blocks/Section/config'
import { revalidateSection, revalidateSectionDelete } from './hooks/revalidateSection'

/**
 * Reusable sections: build a layout once, then insert it into any page with the
 * "Reusable Section" block. Editing a section updates every page that uses it.
 */
export const Sections: CollectionConfig<'sections'> = {
  slug: 'sections',
  labels: {
    singular: 'Reusable Section',
    plural: 'Reusable Sections',
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'updatedAt'],
    description: 'Build a section once and reuse it on any page with the "Reusable Section" block.',
  },
  defaultPopulate: {
    title: true,
    layout: true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      admin: {
        description: 'Only shown in the admin, e.g. "About Sankey" or "Contact CTA".',
      },
    },
    {
      name: 'layout',
      type: 'blocks',
      required: true,
      // No "Reusable Section" block here, so a section can't include itself
      blocks: [Section, Content, MediaContent, MediaBlock, CallToAction, FormBlock, Archive],
      admin: {
        initCollapsed: true,
      },
    },
  ],
  hooks: {
    afterChange: [revalidateSection],
    afterDelete: [revalidateSectionDelete],
  },
}
