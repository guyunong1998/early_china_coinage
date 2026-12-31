'use client'

import { useState } from 'react'
import { useSource } from '@/components/site/SourceContext'
import { TombDialog, type TombName } from '@/components/site/TombDialog'
import { useLanguage } from '@/lib/i18n/LanguageContext'

/** The link under a context card that opens the tomb. */
export function TombDetail({ code, name }: { code: string; name: TombName }) {
  const { sources } = useSource()
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  if (!sources.some((s) => s.contexts[code])) return null
  return (
    <div className="mt-3 border-t border-gray-100 pt-3">
      <button type="button" onClick={() => setOpen(true)} className="text-sm font-semibold text-brand hover:underline">
        {t('site.tomb.details')} →
      </button>
      {open && <TombDialog code={code} name={name} onClose={() => setOpen(false)} />}
    </div>
  )
}
