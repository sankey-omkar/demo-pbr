import type { Block } from 'payload'

import { layoutContentBlocks } from '../Section/contentBlocks'

/**
 * Groups blocks into one cell of a row and (optionally) gives that cell a fixed width.
 * Blocks placed directly in a row without a Column are "Auto" width.
 */
export const ColumnBlock: Block = {
  slug: 'column',
  interfaceName: 'ColumnBlock',
  labels: {
    singular: 'Column',
    plural: 'Columns',
  },
  fields: [
    {
      name: 'width',
      type: 'select',
      defaultValue: 'auto',
      admin: {
        description:
          'Horizontal row: "Auto" shares the space left by fixed widths. Vertical row: how wide this column is.',
      },
      options: [
        { label: 'Auto (fill remaining space)', value: 'auto' },
        { label: 'One Quarter', value: 'oneQuarter' },
        { label: 'One Third', value: 'oneThird' },
        { label: 'Half', value: 'half' },
        { label: 'Two Thirds', value: 'twoThirds' },
        { label: 'Three Quarters', value: 'threeQuarters' },
      ],
    },
    {
      name: 'blocks',
      type: 'blocks',
      label: 'Column content',
      blocks: layoutContentBlocks,
      admin: {
        initCollapsed: true,
      },
    },
  ],
}
