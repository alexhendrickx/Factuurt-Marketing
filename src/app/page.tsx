import { Nav } from '@/components/sections/Nav'
import { Hero } from '@/components/sections/Hero'
import { Proof } from '@/components/sections/Proof'
import { Probleem } from '@/components/sections/Probleem'
import { Hoe } from '@/components/sections/Hoe'
import { Marge } from '@/components/sections/Marge'
import { Werf } from '@/components/sections/Werf'
import { Start } from '@/components/sections/Start'
import { Faq } from '@/components/sections/Faq'
import { Demo } from '@/components/sections/Demo'
import { Footer } from '@/components/sections/Footer'
import { MotionRoot } from '@/components/ui/MotionRoot'
import { BasRoute } from '@/components/bas/BasRoute'

/** The one-pager, in the order of the approved mockup (docs/specs/site-redesign.md). */
export default function Home() {
  return (
    <div className="amb-page">
      <Nav />
      <main>
        <Hero />
        <Proof />
        <Probleem />
        <Hoe />
        <Marge />
        <Werf />
        <Start />
        <Faq />
        <Demo />
      </main>
      <Footer />
      <MotionRoot />
      <BasRoute />
    </div>
  )
}
