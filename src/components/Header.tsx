'use client'
import { usePathname } from 'next/navigation'
const links = [
  ['manniskor', 'För människor'],
  ['djur', 'För djur'],
  ['utbildning', 'Utbildningar'],
  ['kunskap', 'Kunskapsbank'],
  ['om', 'Om mig'],
  ['kontakt', 'Kontakt'],
]
export function Header() {
  const path = usePathname()
  const animals = path === '/djur.html'
  return (
    <header>
      <nav className="site-width" aria-label="Huvudmeny">
        {path !== '/' && (
          <a className="brand" href="/">
            SIMILE
          </a>
        )}
        {links.map(([slug, label]) => {
          const href = '/' + slug + '.html'
          return (
            <a
              key={slug}
              href={href}
              aria-current={path === href ? 'page' : undefined}
            >
              {label}
            </a>
          )
        })}
        <a
          className="action"
          href={
            animals
              ? 'mailto:catharina@simile.fi?subject=Djurkonsultation'
              : 'https://slotti.fi/booking/simillimum/'
          }
        >
          {animals ? 'Boka djurkonsultation' : 'Boka tid'}
        </a>
      </nav>
    </header>
  )
}
