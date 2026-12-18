export interface NavLink {
  label: string
  href: string
}

export interface NavContent {
  /** Logo link back to the top of the page. */
  logo: { label: string; ariaLabel: string; href: string }
  /** aria-label of the desktop link row. */
  mainLabel: string
  links: NavLink[]
  demo: NavLink
  /** Menu toggle (phone and tablet) and its panel. */
  menu: { buttonLabel: string; panelLabel: string }
}

export const nav: NavContent = {
  logo: { label: 'Ambacto', ariaLabel: 'Ambacto, naar boven', href: '#top' },
  mainLabel: 'Hoofdmenu',
  links: [
    { label: 'Hoe het werkt', href: '#hoe' },
    { label: 'Marge per werkbon', href: '#marge' },
    { label: 'Op de werf', href: '#werf' },
    { label: 'Voor wie', href: '#voorwie' },
    { label: 'Vragen', href: '#vragen' },
  ],
  demo: { label: 'Vraag een demo aan', href: '#demo' },
  menu: { buttonLabel: 'Menu', panelLabel: 'Menu' },
}
