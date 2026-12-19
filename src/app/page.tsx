import { Nav } from '@/components/sections/Nav'
import { Hero } from '@/components/sections/Hero'
import { Hoe } from '@/components/sections/Hoe'
import { Marge } from '@/components/sections/Marge'
import { Ploeg } from '@/components/sections/Ploeg'
import { Faq } from '@/components/sections/Faq'
import { Demo } from '@/components/sections/Demo'
import { Footer } from '@/components/sections/Footer'
import { MotionRoot } from '@/components/ui/MotionRoot'
import { BasRoute } from '@/components/bas/BasRoute'

/** The one-pager, in the order of mockup A (D-021, docs/mockups/mobiel-a.html). */
export default function Home() {
  return (
    <div className="amb-page">
      <Nav />
      <main>
        <Hero />
        <Hoe />
        <Marge />
        <Ploeg />
        <Faq />
        <Demo />
      </main>
      <Footer />
      <MotionRoot />
      <BasRoute />
    </div>
  )
}
