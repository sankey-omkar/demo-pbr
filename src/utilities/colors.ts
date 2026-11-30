/**
 * Shared color palette used by the admin color pickers (text, buttons, backgrounds)
 * and by the frontend when rendering them. Edit this list to change the available colors.
 */
export const colorPalette = {
  brand: { label: 'Brand Blue', value: '#1A8CCF' },
  navy: { label: 'Navy', value: '#0B2545' },
  white: { label: 'White', value: '#FFFFFF' },
  black: { label: 'Black', value: '#000000' },
  gray: { label: 'Gray', value: '#6B7280' },
  green: { label: 'Green', value: '#16A34A' },
  orange: { label: 'Orange', value: '#F97316' },
  red: { label: 'Red', value: '#DC2626' },
} as const

export type PaletteColor = keyof typeof colorPalette

const HEX_REGEX = /^#(?:[0-9a-fA-F]{3}){1,2}$/

export const isHexColor = (value: unknown): value is string =>
  typeof value === 'string' && HEX_REGEX.test(value)

/**
 * Turns a saved color choice into a CSS color.
 * `choice` is a palette key, 'custom' (then `custom` hex is used) or empty (no color).
 */
export const resolveColor = (
  choice: string | null | undefined,
  custom?: string | null,
): string | undefined => {
  if (!choice) return undefined
  if (choice === 'custom') return isHexColor(custom) ? custom : undefined
  return colorPalette[choice as PaletteColor]?.value
}

/** Picks black or white text so it stays readable on the given background. */
export const readableTextColor = (hex: string): string => {
  let h = hex.replace('#', '')
  if (h.length === 3) h = h.split('').map((c) => c + c).join('')
  const r = parseInt(h.slice(0, 2), 16)
  const g = parseInt(h.slice(2, 4), 16)
  const b = parseInt(h.slice(4, 6), 16)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance > 0.6 ? '#000000' : '#FFFFFF'
}

/** Text color states for the Lexical TextStateFeature, built from the same palette. */
export const textColorState = {
  color: Object.fromEntries(
    Object.entries(colorPalette).map(([key, { label, value }]) => [
      `text-${key}`,
      { label, css: { color: value } },
    ]),
  ),
}
