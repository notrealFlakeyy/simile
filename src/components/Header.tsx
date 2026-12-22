'use client'
import { useState } from 'react'
import { Logo } from './Logo'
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
  const [open, setOpen] = useState(false)
  const path = usePathname()
  const animals = path === '/djur.html'
  return (
    <header>
      <nav
        onKeyDown={(e) => {
          if (open && e.key === 'Escape') {
            setOpen(false)
            e.currentTarget.querySelector('button')?.focus()
          }
        }}
        className="site-width"
        aria-label="Huvudmeny"
      >
        <a className="brand" href="/" aria-label="Simile">
          <Logo />
        </a>
        <button
          type="button"
          className="toggle"
          aria-controls="pages"
          aria-expanded={open}
          aria-label={open ? 'Stäng meny' : 'Öppna meny'}
          onClick={() => setOpen(!open)}
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 26 26"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path
              d={open ? 'M4 4L22 22M4 22L22 4' : 'M2 7H24M2 13H24M2 19H24'}
            />
          </svg>
        </button>
        <div id="pages" data-open={open}>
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
        </div>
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
