import { Hero } from '@/components/Hero'
import { Services } from '@/components/Services'
import { AboutMe } from '@/components/AboutMe'
import { Contact } from '@/components/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <AboutMe />
      <Services />
      <Contact />
    </>
  )
}
