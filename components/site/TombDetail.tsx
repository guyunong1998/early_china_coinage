'use client'

import { useState } from 'react'
import { TombDialog, type TombName } from '@/components/site/TombDialog'
import { useLanguage } from '@/lib/i18n/LanguageContext'
import type { ContextMedia } from '@/lib/site-media'

/** The link under a context card that opens the tomb. */
export function TombDetail({ media, name }: { media: ContextMedia; name: TombName }) {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  return (
    <div className="mt-3 border-t border-gray-100 pt-3">
      <button type="button" onClick={() => setOpen(true)} className="text-sm font-semibold text-brand hover:underline">
        {t('site.tomb.details')} →
      </button>
      {open && <TombDialog media={media} name={name} onClose={() => setOpen(false)} />}
    </div>
  )
}
