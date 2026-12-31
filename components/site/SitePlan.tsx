'use client'

import { useRef, useState } from 'react'
import { useSource } from '@/components/site/SourceContext'
import { TombDialog, type TombName } from '@/components/site/TombDialog'
import { useLanguage } from '@/lib/i18n/LanguageContext'
import type { SiteImage } from '@/lib/site-media'

/** A cemetery plan whose marked tombs open their details. */
export function SitePlan({
  image,
  names,
}: {
  image: SiteImage
  /** Titles keyed by the original tomb number. */
  names: Record<string, TombName>
}) {
  const { lang, t } = useLanguage()
  const tombs = useSource().source?.contexts ?? {}
  const large = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState<string | null>(null)
  const label = (lang === 'zh' ? image.label_zh : image.label_en) ?? image.label_zh ?? image.file

  const map = (
    <div className="relative">
      {/* eslint-disable-next-line @next/next/no-img-element -- static scan with an overlay in its pixel space */}
      <img src={image.src} alt={label} className="block w-full" />
      <svg viewBox={`0 0 ${image.width} ${image.height}`} className="absolute inset-0 h-full w-full">
        {image.markers?.map((m) => (
          <g
            key={m.context}
            role="button"
            tabIndex={0}
            aria-label={m.context}
            onClick={() => tombs[m.context] && setOpen(m.context)}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && tombs[m.context] && setOpen(m.context)}
            className="group cursor-pointer outline-none"
          >
            <title>{m.context}</title>
            <polygon points={m.points} className="fill-red-600/70" />
            <circle
              cx={m.cx}
              cy={m.cy}
              r={m.r}
              strokeWidth={3}
              vectorEffect="non-scaling-stroke"
              className="fill-transparent stroke-red-600 group-hover:fill-red-600/20 group-focus-visible:fill-red-600/20"
            />
            <text
              x={m.cx}
              y={m.cy - m.r - 20}
              textAnchor="middle"
              fontSize={image.width! / 48}
              strokeWidth={image.width! / 250}
              paintOrder="stroke"
              className="fill-red-700 stroke-white font-semibold group-hover:underline"
            >
              {m.context}
            </text>
          </g>
        ))}
      </svg>
    </div>
  )

  return (
    <figure>
      <div className="border border-brand/20 bg-white p-2">{map}</div>
      <figcaption className="mt-1 text-center text-xs text-gray-800">
        {label}
        <span className="block text-gray-500">{t('site.plan.hint')}</span>
        <button type="button" onClick={() => large.current?.showModal()} className="font-semibold text-brand underline">
          {t('site.plan.enlarge')}
        </button>
      </figcaption>

      <dialog
        ref={large}
        onClick={(e) => e.target === large.current && large.current.close()}
        className="m-auto max-h-[92vh] w-[96vw] overflow-hidden border border-brand bg-white p-0 backdrop:bg-black/50"
      >
        <div className="panel-header flex items-center justify-between gap-3 px-4 py-2">
          <h3 className="text-sm font-bold">{label}</h3>
          <button type="button" onClick={() => large.current?.close()} className="text-sm underline">
            {t('site.tomb.close')}
          </button>
        </div>
        <div className="max-h-[80vh] overflow-auto p-3">
          <div className="min-w-[1100px]">{map}</div>
        </div>
      </dialog>

      {open && (
        <TombDialog code={open} name={names[open] ?? { zh: open, en: open }} onClose={() => setOpen(null)} />
      )}
    </figure>
  )
}
