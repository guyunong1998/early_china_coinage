'use client'

import { useState } from 'react'
import { ImageGrid } from '@/components/site/ImageGrid'
import { SitePlan } from '@/components/site/SitePlan'
import { SourceSwitch, useSource } from '@/components/site/SourceContext'
import { TombDialog, type TombName } from '@/components/site/TombDialog'
import { useLanguage } from '@/lib/i18n/LanguageContext'

/** The site's images and notes from the chosen publication. */
export function SiteSources({
  names,
}: {
  /** Context titles keyed by the database's tomb number. */
  names: Record<string, TombName>
}) {
  const { sources, differences, source } = useSource()
  const { lang, t } = useLanguage()
  const [open, setOpen] = useState<string | null>(null)
  if (!source) return null

  const plans = source.images.filter((i) => i.markers)
  const coins = source.images.filter((i) => i.kind === 'coin')
  const tombs = Object.keys(source.contexts)

  return (
    <div className="mt-4 space-y-3 border-t border-gray-100 pt-3">
      <SourceSwitch />
      {source.citation && <p className="text-xs text-gray-500">{source.citation[lang]}</p>}
      {source.summary?.map((paragraph) => (
        <p key={paragraph.zh} className="text-sm text-gray-800">
          {paragraph[lang]}
        </p>
      ))}

      {plans.map((plan) => (
        <SitePlan key={plan.file} image={plan} names={names} />
      ))}
      {coins.length > 0 && <ImageGrid images={coins} lang={lang} className="grid-cols-4" />}

      {/* Without a plan to click, the tombs are listed instead. */}
      {plans.length === 0 && tombs.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {tombs.map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setOpen(code)}
              className="border border-brand px-3 py-1 text-xs font-semibold text-brand hover:bg-brand-light"
            >
              {source.labels[code] ?? code} →
            </button>
          ))}
        </div>
      )}
      {open && <TombDialog code={open} name={names[open] ?? { zh: open, en: open }} onClose={() => setOpen(null)} />}

      {differences.length > 0 && (
        <details className="border border-brand/30">
          <summary className="cursor-pointer px-3 py-2 text-sm font-semibold text-brand">
            {t('site.source.differences')} ({differences.length})
          </summary>
          <div className="overflow-x-auto px-3 pb-3">
            <table className="w-full border-collapse text-xs">
              <thead>
                <tr className="border-b border-brand/40 text-left">
                  <th className="py-1 pr-2" />
                  {sources.map((s) => (
                    <th key={s.id} className={`py-1 pr-2 ${s.id === source.id ? 'text-brand' : 'text-gray-500'}`}>
                      {s.name[lang]}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {differences.map((difference) => (
                  <tr key={difference.item.zh} className="border-b border-gray-100 align-top">
                    <th className="py-1 pr-2 text-left font-semibold text-gray-700">{difference.item[lang]}</th>
                    {sources.map((s) => (
                      <td key={s.id} className="py-1 pr-2 text-gray-800">
                        {difference.values[s.id]?.[lang] ?? '—'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      )}
    </div>
  )
}

/** Published location maps, for under the modern map. They stay whichever source is chosen. */
export function SiteLocationMaps() {
  const { sources } = useSource()
  const { lang } = useLanguage()
  return sources.map((source) => {
    const maps = source.images.filter((i) => i.kind === 'map' && !i.markers)
    return (
      maps.length > 0 && (
        <div key={source.id} className="mt-4">
          <ImageGrid images={maps} lang={lang} className="grid-cols-1" tall />
          <p className="mt-1 text-center text-xs text-gray-500">{source.name[lang]}</p>
        </div>
      )
    )
  })
}
