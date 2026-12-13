import { nav } from '@/content/nav'
import { NavMenu } from './NavMenu'
import './Nav.css'

/** Sticky menu bar. The toggle, scroll shadow and demo-button hiding live in NavMenu. */
export function Nav() {
  return (
    <header className="amb-nav">
      <div className="amb-wrap amb-nav-bar">
        <a className="amb-nav-logo" href={nav.logo.href} aria-label={nav.logo.ariaLabel}>
          {nav.logo.label}
        </a>
        <nav className="amb-nav-links" aria-label={nav.mainLabel}>
          {nav.links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="amb-nav-end">
          <a className="amb-btn amb-btn-green amb-nav-dm" href={nav.demo.href}>
            {nav.demo.label}
          </a>
          <NavMenu links={nav.links} buttonLabel={nav.menu.buttonLabel} panelLabel={nav.menu.panelLabel} />
        </div>
      </div>
    </header>
  )
}
