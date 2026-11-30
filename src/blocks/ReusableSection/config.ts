import type { Block } from 'payload'

export const ReusableSection: Block = {
  slug: 'reusableSection',
  interfaceName: 'ReusableSectionBlock',
  labels: {
    singular: 'Reusable Section',
    plural: 'Reusable Sections',
  },
  fields: [
    {
      name: 'section',
      type: 'relationship',
      relationTo: 'sections',
      required: true,
      admin: {
        description: 'Pick a section from "Reusable Sections". Changes to it show on every page that uses it.',
      },
    },
  ],
}
