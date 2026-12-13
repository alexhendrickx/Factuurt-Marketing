import { Fragment, type CSSProperties } from 'react'
import { cn } from '@/lib/cn'
import { eur, voorbeeldWerf as w, type DocumentKind } from '@/content/voorbeeldWerf'
import './Document.css'

const L = w.labels

/** One crop step: the sheet stops at `height` px and fades out from `fade` percent down. */
export interface DocCropStep {
  height: number
  fade: number
}

/**
 * Phone / tablet crop, set by the calling section. Phone = under 600 px, tablet = 600 to 899 px.
 * Without a step the sheet shows whole at that width. The totals row stays inside the visible part
 * when the section hides the other rows (see Hoe.css).
 */
export interface DocCrop {
  phone?: DocCropStep
  tablet?: DocCropStep
}

export interface DocumentProps {
  kind: DocumentKind
  /** Offerte only: short sender block (name and address) and no remarks line. */
  compact?: boolean
  crop?: DocCrop
  className?: string
}

const KIND_CLASS: Record<DocumentKind, string> = {
  offerte: 'amb-doc-o',
  werkbon: 'amb-doc-w',
  factuur: 'amb-doc-f',
}

function cropStyle(crop: DocCrop | undefined): CSSProperties | undefined {
  if (!crop) return undefined
  const v: Record<string, string> = {}
  if (crop.phone) {
    v['--doc-crop-phone-h'] = `${crop.phone.height}px`
    v['--doc-crop-phone-fade'] = `${crop.phone.fade}%`
  }
  if (crop.tablet) {
    v['--doc-crop-tablet-h'] = `${crop.tablet.height}px`
    v['--doc-crop-tablet-fade'] = `${crop.tablet.fade}%`
  }
  return v as CSSProperties
}

/** The paper sheet of an offerte, werkbon or factuur of the example werf. Ink is black and grey (D-011). */
export function Document({ kind, compact = false, crop, className }: DocumentProps) {
  return (
    <div
      className={cn('amb-doc', KIND_CLASS[kind], className)}
      style={cropStyle(crop)}
      data-crop-phone={crop?.phone ? '' : undefined}
      data-crop-tablet={crop?.tablet ? '' : undefined}
    >
      {kind === 'offerte' && <Offerte compact={compact} />}
      {kind === 'werkbon' && <Werkbon />}
      {kind === 'factuur' && <Factuur />}
      {crop && kind !== 'werkbon' && (
        // Shown only while the sheet is cropped: the grand total stays readable under the fade.
        <div className="d-keep" aria-hidden="true">
          <span>{L.totaalInclBtw}</span>
          <span>{eur(w.totalen.totaal)}</span>
        </div>
      )}
    </div>
  )
}

function Afzender({ compact = false }: { compact?: boolean }) {
  const b = w.bedrijf
  return (
    <div className="d-fi">
      <b>{b.naam}</b>
      <span>{b.adres}</span>
      {!compact && (
        <>
          <span>{b.ondernemingsnr}</span>
          <span>{b.email}</span>
          <span>{b.iban}</span>
        </>
      )}
    </div>
  )
}

function Meta({ rows }: { rows: [string, string][] }) {
  return (
    <div className="d-mt">
      {rows.map(([k, v]) => (
        <Fragment key={k}>
          <i>{k}</i>
          <b>{v}</b>
        </Fragment>
      ))}
    </div>
  )
}

function Klant({ label, className }: { label: string; className?: string }) {
  return (
    <div className={cn('d-bk', className)}>
      <i className="d-lb d-n">{label}</i>
      <div className="d-kl">
        <b>{w.klant.naam}</b>
        <span>{w.klant.adres}</span>
      </div>
    </div>
  )
}

function Totalen({ btwLabel }: { btwLabel: string }) {
  const t = w.totalen
  return (
    <div className="d-tt">
      <div>
        <span>{L.subtotaal}</span>
        <span>{eur(t.subtotaal)}</span>
      </div>
      <div>
        <span>{btwLabel}</span>
        <span>{eur(t.btw)}</span>
      </div>
      <div className="d-g">
        <span>{L.totaalInclBtw}</span>
        <span>{eur(t.totaal)}</span>
      </div>
    </div>
  )
}

function Offerte({ compact }: { compact: boolean }) {
  const o = w.offerte
  return (
    <div className="d-pg" style={{ '--c': '1fr 2.2em 5.6em 5.8em' } as CSSProperties}>
      <div className="d-hd">
        <Afzender compact={compact} />
        <div className="d-ti">
          <h4>{o.titel}</h4>
          <Meta rows={[[L.offertenr, o.nr], [L.datum, o.datum], [L.geldigTot, o.geldigTot]]} />
        </div>
      </div>
      <Klant label={L.aan} />
      <div className="d-bk d-pj">
        <b>{w.project}</b>
      </div>
      <div className="d-bk d-tb">
        <div className="d-r d-h">
          <span>{L.omschrijving}</span>
          <span>{L.aantal}</span>
          <span>{L.eenheidsprijs}</span>
          <span>{L.totaal}</span>
        </div>
        {w.lijnen.map((l) => (
          <div key={l.omschrijving} className="d-r">
            <span>{l.omschrijving}</span>
            <span>{l.aantal}</span>
            <span>{eur(l.eenheidsprijs)}</span>
            <span>{eur(l.aantal * l.eenheidsprijs)}</span>
          </div>
        ))}
      </div>
      <Totalen btwLabel={L.btwRegel} />
      {!compact && (
        <div className="d-bk d-op">
          <i className="d-lb d-n">{L.opmerkingen}</i>
          <span>{o.opmerking}</span>
        </div>
      )}
    </div>
  )
}

function Check() {
  return (
    <svg className="d-ck" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  )
}

function Werkbon() {
  const b = w.werkbon
  return (
    <div className="d-pg d-wb">
      <div className="d-hd">
        <Afzender />
        <div className="d-ti">
          <h4>{b.titel}</h4>
          <Meta
            rows={[[L.werkbonnr, b.nr], [L.datum, b.datum], [L.status, b.status], [L.technicus, b.technicus]]}
          />
        </div>
      </div>
      <Klant label={L.klant} className="d-kb" />
      <div className="d-bk d-tb" style={{ '--c': '1fr 3.4em 3.4em 2.6em' } as CSSProperties}>
        <div className="d-r d-h">
          <span>{L.datumKop}</span>
          <span>{L.start}</span>
          <span>{L.einde}</span>
          <span>{L.duur}</span>
        </div>
        {b.tijdRijen.map((r) => (
          <div key={r.datum} className="d-r">
            <span>{r.datum}</span>
            <span>{r.start}</span>
            <span>{r.einde}</span>
            <span>{r.uren} u</span>
          </div>
        ))}
        <div className="d-r d-tot">
          <span>{b.totaalRegel}</span>
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className="d-bk d-mat">
        <i className="d-lb d-n">{L.materialen}</i>
        <div className="d-ls">
          {b.materialen.map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>
      </div>
      <div className="d-bk d-tb d-tl" style={{ '--c': '1.2em 1fr 6.5em' } as CSSProperties}>
        <div className="d-r d-h">
          <span>{L.taken}</span>
          <span />
          <span />
        </div>
        {b.taken.map((t) => (
          <div key={t.omschrijving} className="d-r">
            <span>
              <Check />
            </span>
            <span>{t.omschrijving}</span>
            <span>{t.datum}</span>
          </div>
        ))}
      </div>
      <div className="d-bk d-sgn">
        <i className="d-lb d-n">{L.ondertekend}</i>
        <svg className="d-sg" viewBox="0 0 240 34" preserveAspectRatio="none" aria-hidden="true">
          <path d="M8 26c8-18 16-22 18-14s-8 16-2 12 10-14 16-12-4 14 4 10 8-8 14-6 2 6 10 4 14-10 20-6 6 4 14 2" />
        </svg>
        <div className="d-ln" />
        <small>{w.klant.naam}</small>
      </div>
    </div>
  )
}

function Factuur() {
  const f = w.factuur
  return (
    <div className="d-pg" style={{ '--c': '1fr 1.6em 5.6em 2.6em 6.4em' } as CSSProperties}>
      <div className="d-hd">
        <div className="d-ti d-l">
          <h4>{f.titel}</h4>
          <b className="d-nr">{f.nr}</b>
        </div>
        <div className="d-ti">
          <Meta rows={[[L.factuurdatum, f.datum], [L.vervaldatum, f.vervaldatum], [L.betalingstermijn, f.termijn]]} />
        </div>
      </div>
      <div className="d-two">
        <div className="d-bk d-van">
          <i className="d-lb">{L.van}</i>
          <Afzender />
        </div>
        <div className="d-bk">
          <i className="d-lb">{L.aanHoofd}</i>
          <div className="d-kl">
            <b>{w.klant.naam}</b>
            <span>{w.klant.adres}</span>
          </div>
        </div>
      </div>
      <div className="d-bk d-pj">
        <i className="d-lb">{L.project}</i>
        <b>{w.project}</b>
      </div>
      <div className="d-bk d-tb">
        <div className="d-r d-h">
          <span>{L.omschrijving}</span>
          <span>{L.aantal}</span>
          <span>{L.eenheidsprijs}</span>
          <span>{L.btw}</span>
          <span>{L.totaalExclBtw}</span>
        </div>
        {w.lijnen.map((l) => (
          <div key={l.omschrijving} className="d-r">
            <span>{l.omschrijving}</span>
            <span>{l.aantal}</span>
            <span>{eur(l.eenheidsprijs)}</span>
            <span>{w.btwTarief}%</span>
            <span>{eur(l.aantal * l.eenheidsprijs)}</span>
          </div>
        ))}
      </div>
      <Totalen btwLabel={`${L.maatstaf} ${eur(w.totalen.subtotaal)}`} />
      <div className="d-bk d-pay">
        <i className="d-lb">{L.betalingsgegevens}</i>
        <div className="d-py">
          <i>{L.iban}</i>
          <b>{w.bedrijf.ibanNummer}</b>
          <i>{L.mededeling}</i>
          <b>{f.mededeling}</b>
          <i>{L.teBetalenVoor}</i>
          <b>{f.vervaldatum}</b>
        </div>
      </div>
    </div>
  )
}
