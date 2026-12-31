import fs from 'node:fs'
import path from 'node:path'

// Maps, tomb plans, coins and grave goods for one site, in Chinese and English.
// No database involved: public/images/sites/<site_code>/images.json lists the
// files next to it. An image without `context` belongs to the site as a whole;
// with `context` (the original tomb number, e.g. "M23400") it shows under that
// context, together with the rows in `contexts[context]`.
export type SiteImage = {
  file: string
  kind?: 'map' | 'plan' | 'coin' | 'artifact'
  context?: string
  /** Grave goods only: groups them, line drawings before photos. */
  material?: 'pottery' | 'bronze' | 'iron' | 'shell' | 'bone' | 'glass' | 'other'
  view?: 'drawing' | 'photo'
  /** Site plans only: pixel size of the scan and the tombs marked on it. */
  width?: number
  height?: number
  markers?: { context: string; cx: number; cy: number; r: number; points: string }[]
  label_zh?: string
  label_en?: string
  note_zh?: string
  note_en?: string
  src: string
}

/** [label zh, label en, value zh, value en] */
export type InfoRow = [string, string, string, string]
export type Source = { zh?: string; en?: string }
export type ContextMedia = { info: InfoRow[]; images: SiteImage[]; source?: Source }
export type SiteMedia = { images: SiteImage[]; contexts: Record<string, ContextMedia>; source?: Source }

const SITE_IMAGE_DIR = path.join(process.cwd(), 'public', 'images', 'sites')

export function getSiteMedia(siteCode: string): SiteMedia {
  const media: SiteMedia = { images: [], contexts: {} }
  const dir = path.basename(siteCode)
  const manifest = path.join(SITE_IMAGE_DIR, dir, 'images.json')
  if (!fs.existsSync(manifest)) return media

  const data = JSON.parse(fs.readFileSync(manifest, 'utf8')) as {
    source?: Source
    images?: Omit<SiteImage, 'src'>[]
    contexts?: Record<string, InfoRow[]>
  }
  media.source = data.source
  const context = (code: string) => (media.contexts[code] ??= { info: [], images: [], source: data.source })
  for (const [code, info] of Object.entries(data.contexts ?? {})) context(code).info = info
  for (const entry of data.images ?? []) {
    const image = { ...entry, src: `/images/sites/${encodeURIComponent(dir)}/${encodeURIComponent(entry.file)}` }
    if (image.context) context(image.context).images.push(image)
    else media.images.push(image)
  }
  return media
}
