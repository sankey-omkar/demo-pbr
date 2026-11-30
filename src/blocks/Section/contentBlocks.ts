import type { Block } from 'payload'

import { Archive } from '../ArchiveBlock/config'
import { CallToAction } from '../CallToAction/config'
import { Content } from '../Content/config'
import { FormBlock } from '../Form/config'
import { MediaBlock } from '../MediaBlock/config'
import { MediaContent } from '../MediaContent/config'

/**
 * Content blocks that can be placed inside rows and columns.
 * Section and Reusable Section are left out on purpose so a layout can't contain itself.
 */
export const layoutContentBlocks: Block[] = [
  Content,
  MediaContent,
  MediaBlock,
  CallToAction,
  FormBlock,
  Archive,
]
