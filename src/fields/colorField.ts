import type { Field } from 'payload'

import { colorPalette, isHexColor } from '@/utilities/colors'

type ColorFieldOptions = {
  name: string
  label: string
  description?: string
}

/**
 * A color picker: a select with the shared palette plus a "Custom" option.
 * Choosing "Custom" shows a `<name>Custom` text field for a hex value like #1A8CCF.
 */
export const colorField = ({ name, label, description }: ColorFieldOptions): Field[] => [
  {
    name,
    type: 'select',
    label,
    admin: {
      description,
    },
    options: [
      ...Object.entries(colorPalette).map(([value, { label }]) => ({ label, value })),
      { label: 'Custom (hex)', value: 'custom' },
    ],
  },
  {
    name: `${name}Custom`,
    type: 'text',
    label: `${label} (hex)`,
    admin: {
      condition: (_, siblingData) => siblingData?.[name] === 'custom',
      placeholder: '#1A8CCF',
    },
    validate: (value: unknown, { siblingData }: { siblingData: Record<string, unknown> }) => {
      if (siblingData?.[name] !== 'custom') return true
      return isHexColor(value) || 'Enter a hex color, e.g. #1A8CCF'
    },
  },
]
