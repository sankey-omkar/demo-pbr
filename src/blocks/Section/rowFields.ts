import type { Block, Field } from 'payload'

/**
 * Fields shared by a Section row and the nested Row block:
 * a direction and a list of items. Items can be any content block,
 * or a Column block to group blocks / set a fixed width.
 */
export const rowFields = (itemBlocks: Block[]): Field[] => [
  {
    type: 'row',
    fields: [
      {
        name: 'direction',
        type: 'radio',
        defaultValue: 'horizontal',
        admin: {
          layout: 'horizontal',
          width: '50%',
          description: 'Horizontal: items side by side. Vertical: items stacked.',
        },
        options: [
          { label: 'Horizontal', value: 'horizontal' },
          { label: 'Vertical', value: 'vertical' },
        ],
      },
      {
        name: 'align',
        type: 'radio',
        label: 'Item alignment',
        defaultValue: 'left',
        admin: {
          layout: 'horizontal',
          width: '50%',
          condition: (_, siblingData) => siblingData?.direction === 'vertical',
        },
        options: [
          { label: 'Left', value: 'left' },
          { label: 'Center', value: 'center' },
          { label: 'Right', value: 'right' },
        ],
      },
    ],
  },
  {
    name: 'items',
    type: 'blocks',
    label: 'Items',
    minRows: 1,
    required: true,
    blocks: itemBlocks,
    admin: {
      initCollapsed: true,
      description:
        'Add any blocks. Each one is a cell in this row. Use a "Column" to group several blocks or to set a fixed width.',
    },
  },
]
