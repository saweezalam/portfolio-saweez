import { useState } from 'react'
import { skills } from '@/data/portfolio'
import { Tag, pad } from './ui'

export default function Skills() {
  const [active, setActive] = useState<number | null>(null)
  const filters = [{ label: 'All', value: null }, ...skills.map((s, i) => ({ label: s.title, value: i }))]

  return (
    <section id="skills" className="shell section" data-reveal>
      <Tag>01 / TECHNICAL TOOLKIT</Tag>
      <h2 className="mb-7">Skills in practice.</h2>
      <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Filter skill categories">
        {filters.map(({ label, value }) => (
          <button
            key={label}
            type="button"
            className="filter"
            aria-pressed={active === value}
            onClick={() => setActive(value)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="border-t border-[var(--line)]">
        {skills.map(({ title, items }, i) =>
          active === null || active === i ? (
            <article
              key={title}
              className="grid gap-4 border-b border-[var(--line)] py-6 md:grid-cols-[15rem_1fr] md:items-start"
            >
              <h3 className="flex items-baseline gap-3 text-lg font-semibold">
                <span className="font-mono text-sm text-[var(--accent)]">{pad(i + 1)}</span>
                {title}
              </h3>
              <ul className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
                {items.map((item) => (
                  <li key={item} className="text-base text-[var(--muted)] transition-colors hover:text-[var(--accent)]">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ) : null,
        )}
      </div>
    </section>
  )
}
