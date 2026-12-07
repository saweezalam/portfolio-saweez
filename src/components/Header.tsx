import { useState } from 'react'
import { navItems, resumeFileName, resumeUrl } from '@/data/portfolio'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--line)] bg-[var(--black)]/95 backdrop-blur">
      <div className="shell flex min-h-16 flex-wrap items-center justify-between gap-x-4">
        <a href="#home" aria-label="Saweez Alam home" className="link font-mono text-xl font-bold">
          SA<span className="text-[var(--accent)]">.</span>
        </a>
        <button
          type="button"
          className="filter md:hidden"
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav
          id="nav"
          aria-label="Main navigation"
          className={`${open ? 'flex' : 'hidden'} w-full flex-col pb-2 md:flex md:w-auto md:flex-row md:gap-5 md:pb-0`}
        >
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="link text-sm text-[var(--muted)]"
            >
              {item}
            </a>
          ))}
        </nav>
        <a
          className="link hidden font-mono text-sm text-[var(--accent)] md:inline-flex"
          href={resumeUrl}
          download={resumeFileName}
        >
          RÉSUMÉ ↓
        </a>
      </div>
    </header>
  )
}
