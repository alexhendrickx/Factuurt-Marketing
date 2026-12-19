import Image from 'next/image'
import { CLIPS, screenshotPath } from '../../../scripts/screenshot-manifest'
import './AppGsm.css'

export interface AppGsmProps {
  /** A slug from CLIPS: the real app screen the pipeline put in public/screenshots/. */
  shot: string
  alt: string
  /** Pill on the screen, e.g. "Voorbeeld uit de app". */
  label?: string
  /** `heel`: the whole phone. `top`: only the top of the screen, the phone runs out of the bottom edge. */
  crop?: 'heel' | 'top'
  /** next/image sizes: the rendered width per breakpoint. */
  sizes: string
  /** Above the fold: load first (hero). */
  priority?: boolean
  className?: string
}

/**
 * A real app screen in a phone bezel (was WerkbonGsm, the drawn werkbon of variant o7; D-021
 * replaced the drawing with the recorded screen). Used by Hero and Hoe.
 */
export function AppGsm({ shot, alt, label, crop = 'heel', sizes, priority, className }: AppGsmProps) {
  const clip = CLIPS.find((c) => c.slug === shot)
  if (!clip) throw new Error(`AppGsm: unknown clip "${shot}"`)
  return (
    <figure className={['amb-gsm', crop === 'top' && 'amb-gsm-top', className].filter(Boolean).join(' ')}>
      <div className="amb-gsm-scr">
        <Image
          src={screenshotPath(clip.slug)}
          alt={alt}
          width={clip.width}
          height={clip.height}
          sizes={sizes}
          priority={priority}
        />
        {label && <figcaption className="amb-gsm-lb">{label}</figcaption>}
      </div>
    </figure>
  )
}
