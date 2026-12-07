import { useState } from 'react'
import { projects } from '@/data/portfolio'
import ProjectPreview from './ProjectPreview'
import { Tag, Tags, pad } from './ui'

export default function Projects() {
  const [index, setIndex] = useState(0)
  const project = projects[index]

  return (
    <section id="projects" className="border-y border-[var(--line)] bg-[var(--black)]">
      <div className="shell section" data-reveal>
        <Tag>02 / PROJECT INDEX</Tag>
        <h2>Selected work.</h2>
        <p className="copy mb-8 mt-4">
          Project names, visuals, and links are withheld or generalized to protect client confidentiality.
        </p>

        <div className="grid border border-[var(--line)] lg:grid-cols-[1.5fr_1fr]">
          <div className="min-w-0 overflow-hidden bg-[var(--black)]">
            <div className="flex flex-wrap justify-between gap-2 border-b border-[var(--line)] px-4 py-3 font-mono text-xs tracking-wider text-[var(--muted)]">
              <span aria-hidden="true">● ● ●</span>
              <span>CONCEPT WIREFRAME · NOT A SCREENSHOT</span>
            </div>
            <div className="group flex aspect-[1.9] items-center overflow-hidden" aria-hidden="true">
              <div className="w-full transition-transform duration-500 group-hover:scale-[1.025]">
                <ProjectPreview layout={project.layout} />
              </div>
            </div>
          </div>
          <article
            id="project-detail"
            aria-live="polite"
            className="flex flex-col justify-center border-t border-[var(--line)] p-5 sm:p-8 lg:border-t-0 lg:border-l"
          >
            <Tag>{`PROJECT ${pad(index + 1)} / ${projects.length}`}</Tag>
            <h3 className="mb-3 text-3xl font-semibold tracking-tight">{project.title}</h3>
            <p className="copy mb-5">{project.body}</p>
            <Tags items={project.tech} />
          </article>
        </div>

        <ul className="mt-4 grid border-t border-[var(--line)] sm:grid-cols-2">
          {projects.map(({ title }, i) => (
            <li key={title}>
              <button
                type="button"
                aria-pressed={index === i}
                aria-controls="project-detail"
                onClick={() => setIndex(i)}
                className="project-choice"
              >
                <span className="font-mono text-sm text-[var(--accent)]">{pad(i + 1)}</span>
                <span>{title}</span>
                <span className="ml-auto" aria-hidden="true">↗</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
