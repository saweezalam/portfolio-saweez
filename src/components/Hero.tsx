import { useState } from 'react'
import { resumeFileName, resumeUrl } from '@/data/portfolio'
import { Socials, Tag } from './ui'

function Portrait() {
  const [error, setError] = useState(false)

  return (
    <figure className="min-w-0 border border-[var(--line)] bg-[var(--paper)]">
      <div className="flex items-center justify-between gap-2 border-b border-[var(--line)] px-4 py-3 font-mono text-xs tracking-wider text-[var(--muted)]">
        <span>PROFILE.TSX</span>
        <span className="text-[var(--accent)]" aria-hidden="true">[ ↗ ]</span>
      </div>
      {error ? (
        <div className="grid aspect-[1.12] place-items-center text-6xl" role="img" aria-label="Portrait unavailable">
          SA.
        </div>
      ) : (
        <img
          className="aspect-[1.12] w-full object-cover object-[center_32%] grayscale"
          src="/saweez-portrait.webp"
          alt="Saweez Alam"
          width={800}
          height={960}
          onError={() => setError(true)}
        />
      )}
      <figcaption className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 px-4 py-4 font-mono text-sm text-[var(--muted)]">
        <span aria-hidden="true" className="text-[var(--accent)]">01</span>
        <span>Karachi, Pakistan</span>
        <span aria-hidden="true" className="text-[var(--accent)]">02</span>
        <span>8 years of experience</span>
      </figcaption>
    </figure>
  )
}

export default function Hero() {
  return (
    <section id="home" className="hero border-b border-[var(--line)]">
      <div className="shell grid items-center gap-9 py-12 md:grid-cols-[minmax(0,1fr)_minmax(225px,.43fr)] lg:gap-12 lg:py-[68px]">
        <div data-reveal>
          <Tag>SAWEEZ ALAM / SENIOR FRONTEND ENGINEER</Tag>
          <h1 className="display text-[clamp(2.95rem,6.7vw,7.9rem)]">
            Building interfaces.
            <br />
            <span className="text-[var(--accent)]">Engineering experiences.</span>
          </h1>
          <p className="copy mt-6 max-w-xl">
            I’m Saweez, a frontend engineer based in Karachi. I work at the intersection of design systems, scalable
            architecture, and precise UI implementation, primarily with React, Next.js, TypeScript, and JavaScript.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#projects" className="action primary">Selected projects ↘</a>
            <a href={resumeUrl} className="action" download={resumeFileName}>Download résumé ↓</a>
          </div>
          <div className="mt-3">
            <Socials />
          </div>
        </div>
        <Portrait />
      </div>
    </section>
  )
}
