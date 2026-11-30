import type { Block } from 'payload'

import { ColumnBlock } from '../Column/config'
import { RowBlock } from '../Row/config'
import { colorField } from '@/fields/colorField'
import { layoutContentBlocks } from './contentBlocks'
import { rowFields } from './rowFields'

/**
 * A layout block: rows stack top to bottom, and each row arranges any blocks
 * horizontally or vertically. Columns group blocks / set widths; nested Rows build sub-layouts.
 */
export const Section: Block = {
  slug: 'section',
  interfaceName: 'SectionBlock',
  labels: {
    singular: 'Section (layout)',
    plural: 'Sections (layout)',
  },
  fields: [
    {
      name: 'rowsDirection',
      type: 'radio',
      label: 'Rows direction',
      defaultValue: 'vertical',
      admin: {
        layout: 'horizontal',
        description:
          'Vertical: rows stack top to bottom. Horizontal: rows sit side by side as equal-width columns.',
      },
      options: [
        { label: 'Vertical', value: 'vertical' },
        { label: 'Horizontal', value: 'horizontal' },
      ],
    },
    {
      name: 'rows',
      type: 'array',
      minRows: 1,
      required: true,
      admin: {
        initCollapsed: false,
        description:
          'Open a row to add items and set its own direction. On mobile, rows and items always stack.',
      },
      labels: {
        singular: 'Row',
        plural: 'Rows',
      },
      fields: rowFields([...layoutContentBlocks, ColumnBlock, RowBlock]),
    },
    {
      type: 'collapsible',
      label: 'Section settings',
      admin: {
        initCollapsed: true,
      },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'width',
              type: 'select',
              defaultValue: 'contained',
              admin: { width: '33%' },
              options: [
                { label: 'Contained', value: 'contained' },
                { label: 'Full width', value: 'full' },
              ],
            },
            {
              name: 'padding',
              type: 'select',
              defaultValue: 'medium',
              admin: { width: '33%' },
              options: [
                { label: 'None', value: 'none' },
                { label: 'Small', value: 'small' },
                { label: 'Medium', value: 'medium' },
                { label: 'Large', value: 'large' },
              ],
            },
            {
              name: 'gap',
              type: 'select',
              label: 'Space between rows / items',
              defaultValue: 'medium',
              admin: { width: '33%' },
              options: [
                { label: 'None', value: 'none' },
                { label: 'Small', value: 'small' },
                { label: 'Medium', value: 'medium' },
                { label: 'Large', value: 'large' },
              ],
            },
          ],
        },
        {
          name: 'verticalAlign',
          type: 'radio',
          defaultValue: 'top',
          admin: { layout: 'horizontal' },
          options: [
            { label: 'Top', value: 'top' },
            { label: 'Center', value: 'center' },
            { label: 'Bottom', value: 'bottom' },
          ],
        },
        ...colorField({ name: 'backgroundColor', label: 'Background color' }),
        ...colorField({
          name: 'textColor',
          label: 'Text color',
          description: 'Optional. Leave empty to pick automatically based on the background.',
        }),
      ],
    },
  ],
}
