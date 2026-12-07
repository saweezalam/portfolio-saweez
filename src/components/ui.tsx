import { github, linkedin } from '@/data/portfolio'

export function Tag({ children }: { children: string }) {
  return <p className="mb-5 font-mono text-sm tracking-[.13em] text-[var(--accent)]">{children}</p>
}

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="border border-[var(--line)] px-3 py-1.5 text-sm text-[var(--muted)]">
          {item}
        </li>
      ))}
    </ul>
  )
}

const socialLinks = [
  { label: 'GitHub', url: github },
  { label: 'LinkedIn', url: linkedin },
]

export function Socials() {
  return (
    <div className="flex flex-wrap gap-x-6">
      {socialLinks.map(({ label, url }) => (
        <a key={label} className="link" href={url} target="_blank" rel="noreferrer">
          {label} <span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  )
}

export const pad = (n: number) => String(n).padStart(2, '0')
