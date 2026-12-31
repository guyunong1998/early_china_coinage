'use client'

import { useEffect, useRef } from 'react'
import { ImageGrid, ImageSource } from '@/components/site/ImageGrid'
import { useLanguage } from '@/lib/i18n/LanguageContext'
import type { DictionaryKey } from '@/lib/i18n/dictionary'
import type { ContextMedia } from '@/lib/site-media'

const MATERIALS = ['pottery', 'bronze', 'iron', 'shell', 'bone', 'glass', 'other'] as const
const GRID = 'grid-cols-2 sm:grid-cols-4 lg:grid-cols-6'

type SectionId = 'info' | 'coins' | 'goods'

export type TombName = { zh: string; en: string }

/** One tomb's data, coins and grave goods. Open while mounted. */
export function TombDialog({ media, name, onClose }: { media: ContextMedia; name: TombName; onClose: () => void }) {
  const { lang, t } = useLanguage()
  const dialog = useRef<HTMLDialogElement>(null)
  const sections = useRef<Partial<Record<SectionId, HTMLElement | null>>>({})

  useEffect(() => dialog.current?.showModal(), [])

  const of = (kind: string) => media.images.filter((i) => i.kind === kind)
  const plans = of('plan')
  const coins = of('coin')
  const goods = of('artifact')

  const jumps: { id: SectionId; label: string }[] = [
    { id: 'info', label: t('site.tomb.info') },
    ...(coins.length ? [{ id: 'coins' as const, label: `${t('site.tomb.coins')} (${coins.length})` }] : []),
    ...(goods.length ? [{ id: 'goods' as const, label: t('site.tomb.artifacts') }] : []),
  ]

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      // A click on the backdrop lands on the dialog element itself.
      onClick={(e) => e.target === dialog.current && dialog.current.close()}
      className="m-auto h-[88vh] w-[min(1100px,94vw)] overflow-hidden border border-brand bg-white p-0 text-left backdrop:bg-black/50"
    >
      <div className="flex h-full flex-col">
        <div className="panel-header flex items-center justify-between gap-3 px-4 py-2">
          <h3 className="text-sm font-bold">{lang === 'zh' ? name.zh : name.en || name.zh}</h3>
          <button type="button" onClick={() => dialog.current?.close()} className="text-sm underline">
            {t('site.tomb.close')}
          </button>
        </div>
        <div className="flex flex-wrap gap-2 border-b border-brand/30 px-4 py-2">
          {jumps.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => sections.current[item.id]?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              className="border border-brand px-3 py-1 text-sm font-semibold text-brand hover:bg-brand-light"
            >
              {item.label} ↓
            </button>
          ))}
        </div>

        <div className="flex-1 space-y-8 overflow-y-auto p-4">
          <section ref={(el) => void (sections.current.info = el)}>
            <div className={`grid gap-6 ${plans.length ? 'md:grid-cols-[2fr_3fr]' : ''}`}>
              {plans.length > 0 && <ImageGrid images={plans} lang={lang} className="grid-cols-1 content-start" tall />}
              <dl className="text-sm">
                {media.info.map(([labelZh, labelEn, valueZh, valueEn]) => (
                  <div key={labelZh} className="grid grid-cols-[100px_1fr] gap-3 border-b border-gray-100 py-1.5">
                    <dt className="font-semibold text-gray-700">{lang === 'zh' ? labelZh : labelEn}</dt>
                    <dd className="text-gray-800">
                      <p>{valueZh}</p>
                      {valueEn && valueEn !== valueZh && <p className="italic text-gray-500">{valueEn}</p>}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {coins.length > 0 && (
            <section ref={(el) => void (sections.current.coins = el)}>
              <h4 className="mb-3 border-b-2 border-brand pb-1 text-base font-semibold text-brand">
                {t('site.tomb.coins')} ({coins.length})
              </h4>
              <ImageGrid images={coins} lang={lang} className={GRID} />
            </section>
          )}

          {goods.length > 0 && (
            <section ref={(el) => void (sections.current.goods = el)} className="space-y-5">
              <h4 className="border-b-2 border-brand pb-1 text-base font-semibold text-brand">{t('site.tomb.artifacts')}</h4>
              {MATERIALS.map((material) => {
                const items = goods.filter((i) => (i.material ?? 'other') === material)
                const drawings = items.filter((i) => i.view !== 'photo')
                const photos = items.filter((i) => i.view === 'photo')
                return (
                  items.length > 0 && (
                    <div key={material}>
                      <h5 className="mb-2 text-sm font-semibold text-brand">
                        {t(`site.material.${material}` as DictionaryKey)}
                      </h5>
                      <div className="space-y-3">
                        {drawings.length > 0 && <ImageGrid images={drawings} lang={lang} className={GRID} />}
                        {photos.length > 0 && <ImageGrid images={photos} lang={lang} className={GRID} />}
                      </div>
                    </div>
                  )
                )
              })}
            </section>
          )}

          <ImageSource source={media.source} lang={lang} />
        </div>
      </div>
    </dialog>
  )
}
