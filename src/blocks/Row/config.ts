import type { Block } from 'payload'

import { ColumnBlock } from '../Column/config'
import { layoutContentBlocks } from '../Section/contentBlocks'
import { rowFields } from '../Section/rowFields'

/**
 * A nested row that can be placed inside a Section row to build a sub-layout.
 * It does not include itself, so nesting stops at one level.
 */
export const RowBlock: Block = {
  slug: 'row',
  interfaceName: 'RowBlock',
  labels: {
    singular: 'Row (nested)',
    plural: 'Rows (nested)',
  },
  fields: [
    ...rowFields([...layoutContentBlocks, ColumnBlock]),
    {
      name: 'gap',
      type: 'select',
      label: 'Space between items',
      defaultValue: 'small',
      options: [
        { label: 'None', value: 'none' },
        { label: 'Small', value: 'small' },
        { label: 'Medium', value: 'medium' },
        { label: 'Large', value: 'large' },
      ],
    },
  ],
}
