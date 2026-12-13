import { site } from '@/content/site'
import { footer } from '@/content/footer'
import { renderCopyright } from '@/lib/copyrightYear'
import './Footer.css'

export function Footer() {
  const { business, businessHeading } = footer

  return (
    <footer className="amb-footer">
      <div className="amb-wrap">
        <div className="amb-footer-top">
          <div>
            <p className="amb-footer-brand">{site.brand.name}</p>
            <p className="amb-footer-tag">{footer.tagline}</p>
            <p className="amb-footer-endo">{footer.endorsement}</p>
          </div>
          <ul aria-label={footer.linksLabel}>
            {footer.links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="amb-footer-bottom">
          <span>{renderCopyright(footer.copyrightTemplate)}</span>
          <span>{footer.exampleNote}</span>
          {/* Owner, e-mail and activity must stay public: the payment provider verifies them. */}
          <address className="amb-footer-biz">
            <strong>{businessHeading}</strong> {business.name}
            {' · '}
            <a href={`mailto:${business.email}`}>{business.email}</a>
            {business.ondernemingsnummer.trim().length > 0 && ` · ${business.ondernemingsnummer}`}
            {business.address.trim().length > 0 && ` · ${business.address}`}
            {business.activity.trim().length > 0 && <span className="amb-footer-act">{business.activity}</span>}
          </address>
        </div>
      </div>
    </footer>
  )
}
