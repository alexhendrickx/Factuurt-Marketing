export type ProofIcon = 'pin' | 'offline' | 'import' | 'document'

export interface ProofItem {
  icon: ProofIcon
  text: string
}

export interface ProofContent {
  /** aria-label of the row. */
  ariaLabel: string
  items: ProofItem[]
}

export const proof: ProofContent = {
  ariaLabel: 'Kort en feitelijk',
  items: [
    { icon: 'pin', text: 'Gemaakt in België' },
    { icon: 'offline', text: 'Werkt ook zonder bereik op de werf' },
    { icon: 'import', text: 'Neemt je klanten en facturen over uit Billit of een UBL-bestand' },
    { icon: 'document', text: 'Opstart met je ondernemingsnummer' },
  ],
}
