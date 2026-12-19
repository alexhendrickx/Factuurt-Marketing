import type { ReactNode } from 'react'
import { AppGsm, type AppGsmProps } from './AppGsm'
import './AppGsmWaaier.css'

export interface AppGsmWaaierProps {
  /** The main screen: the only phone below 1024 px, and the centre of the fan above it. */
  midden: AppGsmProps
  /** Slugs of the two decorative phones beside it, shown from 1024 px only. */
  links: string
  rechts: string
  /** Rendered next to the fan from 1024 px (e.g. MargeKaart vorm="kort"). */
  children?: ReactNode
  className?: string
}

/**
 * Fan of three AppGsm phones (D2, D-023). Below 1024 px only `midden` shows, exactly as a single
 * AppGsm. The main phone comes first in the DOM so it stays the first image of its section.
 * Side phones are `aria-hidden` (the main phone's alt carries the meaning) and lazy: under
 * `display: none` the browser never fetches them.
 */
export function AppGsmWaaier({ midden, links, rechts, children, className }: AppGsmWaaierProps) {
  return (
    <div className={['amb-waaier', className].filter(Boolean).join(' ')}>
      <AppGsm {...midden} className={['amb-waaier-m', midden.className].filter(Boolean).join(' ')} />
      <div className="amb-waaier-z amb-dt" aria-hidden="true">
        <AppGsm shot={links} alt="" crop="top" sizes="260px" className="amb-waaier-l" />
        <AppGsm shot={rechts} alt="" crop="top" sizes="260px" className="amb-waaier-r" />
        {children}
      </div>
    </div>
  )
}
