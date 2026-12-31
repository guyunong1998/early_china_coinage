// Copy images into a site's gallery.
//   node scripts/add-site-images.mjs <site_code> <image folder> [--context M23400] [--kind map|plan|coin|artifact] [--material pottery|bronze|iron|shell|bone|glass] [--source-id report] [--source-name "..."] [--source "..."] [--source-en "..."]
// Images are grouped by publication; --source-id picks one (default: the first),
// --source-name labels its switch button and --source is its full citation.
// Without --context the images belong to the site (default kind: map); with it
// they show under that tomb (default kind: coin). Labels come from the file
// name; edit public/images/sites/<site_code>/images.json to add English labels
// (label_en), notes, and tomb data as rows of [label zh, label en, value zh,
// value en] under that source's "contexts": { "M23400": [["墓向", "Orientation", "...", "..."]] }.
import fs from 'node:fs'
import path from 'node:path'

const args = process.argv.slice(2)
const opt = (name) => {
  const i = args.indexOf(name)
  return i < 0 ? undefined : args.splice(i, 2)[1]
}
const context = opt('--context')
const kind = opt('--kind') ?? (context ? 'coin' : 'map')
const material = opt('--material')
const source = opt('--source')
const sourceId = opt('--source-id')
const sourceName = opt('--source-name')
const sourceEn = opt('--source-en')
const [siteCode, from] = args
if (!siteCode || !from || path.basename(siteCode) !== siteCode || !['map', 'plan', 'coin', 'artifact'].includes(kind)) {
  console.error('usage: node scripts/add-site-images.mjs <site_code> <image folder> [--context M23400] [--kind map|plan|coin|artifact] [--material pottery|bronze|iron|shell|bone|glass] [--source-id id] [--source-name "..."] [--source "..."]')
  process.exit(1)
}

// Names like 地点-1995年2月-币种-铭文-图号 become "铭文 · 币种"; other names are kept whole.
const labelFrom = (name) => {
  const parts = name.split('-')
  const i = parts.findIndex((p) => /年|时间不详/.test(p))
  return i >= 0 && parts.length > i + 2 ? `${parts[i + 2]} · ${parts[i + 1]}` : name
}

const dir = path.join('public', 'images', 'sites', siteCode)
const manifest = path.join(dir, 'images.json')
const files = fs.readdirSync(from).filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
fs.mkdirSync(dir, { recursive: true })
const data = fs.existsSync(manifest) ? JSON.parse(fs.readFileSync(manifest, 'utf8')) : {}
data.sources ??= []
let entryOf = sourceId ? data.sources.find((s) => s.id === sourceId) : data.sources[0]
if (!entryOf) {
  const name = sourceName ?? sourceId ?? '来源一'
  entryOf = { id: sourceId ?? 'source-1', name: { zh: name, en: name } }
  data.sources.push(entryOf)
} else if (sourceName) entryOf.name = { ...entryOf.name, zh: sourceName }
entryOf.images ??= []
for (const file of files.sort((a, b) => a.localeCompare(b, 'zh', { numeric: true }))) {
  fs.copyFileSync(path.join(from, file), path.join(dir, file))
  const view = kind === 'artifact' ? (/照片/.test(file) ? 'photo' : 'drawing') : undefined
  const entry = { file, kind, context, material, view, label_zh: labelFrom(path.parse(file).name) }
  const i = entryOf.images.findIndex((e) => e.file === file)
  if (i < 0) entryOf.images.push(entry)
  else entryOf.images[i] = { ...entryOf.images[i], ...JSON.parse(JSON.stringify({ kind, context, material, view })) }
}
if (source || sourceEn)
  entryOf.citation = { ...entryOf.citation, ...JSON.parse(JSON.stringify({ zh: source, en: sourceEn })) }
fs.writeFileSync(manifest, JSON.stringify(data, null, 2) + '\n')
console.log(`${files.length} images -> ${dir} (${entryOf.images.length} listed in ${entryOf.id})`)
