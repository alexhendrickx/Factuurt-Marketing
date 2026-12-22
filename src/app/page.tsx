import { Nav } from '@/components/sections/Nav'
import { Hero } from '@/components/sections/Hero'
import { Feiten } from '@/components/sections/Feiten'
import { Hoe } from '@/components/sections/Hoe'
import { Marge } from '@/components/sections/Marge'
import { Ploeg } from '@/components/sections/Ploeg'
import { Faq } from '@/components/sections/Faq'
import { Start } from '@/components/sections/Start'
import { Demo } from '@/components/sections/Demo'
import { Footer } from '@/components/sections/Footer'
import { MotionRoot } from '@/components/ui/MotionRoot'
import { BasRoute } from '@/components/bas/BasRoute'

/**
 * The one-pager. Below 1024 px the order of mockup A (D-021); from 1024 px D2 "Product voorop"
 * (D-023) adds the fact strip and "Zo start je" (both `.amb-dt`, so the phone page is unchanged).
 */
export default function Home() {
  return (
    <div className="amb-page">
      <Nav />
      <main>
        <Hero />
        <Feiten />
        <Hoe />
        <Marge />
        <Ploeg />
        <Faq />
        <Start />
        <Demo />
      </main>
      <Footer />
      <MotionRoot />
      <BasRoute />
    </div>
  )
}
