import type { SiteImage } from '@/lib/site-media'

type Lang = 'zh' | 'en'

/** Captions show both languages, or only `lang` when it is given. */
export function ImageGrid({
  images,
  className,
  lang,
  tall,
}: {
  images: SiteImage[]
  className: string
  lang?: Lang
  tall?: boolean
}) {
  return (
    <ul className={`grid items-start gap-3 ${className}`}>
      {images.map((img) => (
        <li key={img.file} className="text-center">
          <a href={img.src} target="_blank" rel="noopener noreferrer" className="block border border-brand/20 bg-white p-2">
            {/* eslint-disable-next-line @next/next/no-img-element -- static crops of very different sizes */}
            <img
              src={img.src}
              alt={[img.label_zh, img.label_en].filter(Boolean).join(' / ') || img.file}
              loading="lazy"
              className={`mx-auto w-full object-contain ${tall ? 'h-96' : 'h-32'}`}
            />
          </a>
          {lang !== 'en' && (
            <>
              <p className="mt-1 text-xs text-gray-800">{img.label_zh ?? img.file}</p>
              {img.note_zh && <p className="text-xs text-gray-500">{img.note_zh}</p>}
            </>
          )}
          {lang !== 'zh' && (
            <>
              {img.label_en && (
                <p className={lang ? 'mt-1 text-xs text-gray-800' : 'text-xs italic text-gray-400'}>{img.label_en}</p>
              )}
              {img.note_en && (
                <p className={lang ? 'text-xs text-gray-500' : 'text-xs italic text-gray-400'}>{img.note_en}</p>
              )}
            </>
          )}
        </li>
      ))}
    </ul>
  )
}
