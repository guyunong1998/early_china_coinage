'use client'

import { createContext, useContext, useState } from 'react'
import { useLanguage } from '@/lib/i18n/LanguageContext'
import type { SiteMedia } from '@/lib/site-media'

const Context = createContext<{ media: SiteMedia; index: number; select: (index: number) => void }>({
  media: { sources: [], differences: [] },
  index: 0,
  select: () => {},
})

/** Holds which publication the page's images and tomb data are read from. */
export function SourceProvider({ media, children }: { media: SiteMedia; children: React.ReactNode }) {
  const [index, select] = useState(0)
  return <Context.Provider value={{ media, index, select }}>{children}</Context.Provider>
}

export function useSource() {
  const { media, index, select } = useContext(Context)
  return { ...media, source: media.sources[index], index, select }
}

/** Buttons for the sources; nothing when there is only one. */
export function SourceSwitch() {
  const { sources, index, select } = useSource()
  const { lang, t } = useLanguage()
  if (sources.length < 2) return null
  return (
    <div role="group" aria-label={t('site.source.label')} className="flex flex-wrap items-center gap-2">
      <span className="text-xs font-semibold text-gray-600">{t('site.source.label')}</span>
      <div className="flex flex-wrap border border-brand">
        {sources.map((source, i) => (
          <button
            key={source.id}
            type="button"
            aria-pressed={i === index}
            onClick={() => select(i)}
            className={`px-3 py-1 text-xs font-semibold ${
              i === index ? 'bg-brand text-white' : 'bg-white text-brand hover:bg-brand-light'
            }`}
          >
            {source.name[lang]}
          </button>
        ))}
      </div>
    </div>
  )
}
