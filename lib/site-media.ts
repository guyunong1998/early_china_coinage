import fs from 'node:fs'
import path from 'node:path'

// Maps, tomb plans, coins and grave goods for one site, in Chinese and English,
// kept apart by the publication they come from so readers can switch between
// accounts. No database involved: public/images/sites/<site_code>/images.json
// lists the sources and the files next to it. An image without `context` belongs
// to the site as a whole; with `context` (the tomb number as the database has
// it, e.g. "M23400") it shows under that context, together with that source's
// rows in `contexts[context]`.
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

export type Bilingual = { zh: string; en: string }
/** [label zh, label en, value zh, value en] */
export type InfoRow = [string, string, string, string]
export type TombRecord = { info: InfoRow[]; images: SiteImage[] }

export type SiteSource = {
  id: string
  name: Bilingual
  citation?: Bilingual
  /** What this source says about the site as a whole. */
  summary?: Bilingual[]
  /** Tomb numbers this source prints differently, keyed by the database's. */
  labels: Record<string, string>
  images: SiteImage[]
  contexts: Record<string, TombRecord>
}

/** A point on which the sources disagree; `values` is keyed by source id. */
export type Difference = { item: Bilingual; values: Record<string, Bilingual> }

export type SiteMedia = { sources: SiteSource[]; differences: Difference[] }

type SourceEntry = {
  id: string
  name: Bilingual
  citation?: Bilingual
  summary?: Bilingual[]
  labels?: Record<string, string>
  images?: Omit<SiteImage, 'src'>[]
  contexts?: Record<string, InfoRow[]>
}

const SITE_IMAGE_DIR = path.join(process.cwd(), 'public', 'images', 'sites')

export function getSiteMedia(siteCode: string): SiteMedia {
  const dir = path.basename(siteCode)
  const manifest = path.join(SITE_IMAGE_DIR, dir, 'images.json')
  if (!fs.existsSync(manifest)) return { sources: [], differences: [] }

  const data = JSON.parse(fs.readFileSync(manifest, 'utf8')) as {
    sources?: SourceEntry[]
    differences?: Difference[]
  }
  const sources = (data.sources ?? []).map((entry) => {
    const source: SiteSource = { ...entry, labels: entry.labels ?? {}, images: [], contexts: {} }
    const context = (code: string) => (source.contexts[code] ??= { info: [], images: [] })
    for (const [code, info] of Object.entries(entry.contexts ?? {})) context(code).info = info
    for (const file of entry.images ?? []) {
      const image = { ...file, src: `/images/sites/${encodeURIComponent(dir)}/${encodeURIComponent(file.file)}` }
      if (image.context) context(image.context).images.push(image)
      else source.images.push(image)
    }
    return source
  })
  return { sources, differences: data.differences ?? [] }
}
