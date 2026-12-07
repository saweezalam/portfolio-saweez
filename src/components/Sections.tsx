import { approach, email, work } from '@/data/portfolio'
import { Socials, Tag, Tags, pad } from './ui'

export function Experience() {
  return (
    <section id="experience" className="shell section" data-reveal>
      <Tag>03 / CAREER</Tag>
      <h2 className="mb-8">Professional experience.</h2>
      {work.map((job) => (
        <article key={job.company} className="grid gap-3 border-t border-[var(--line)] py-7 md:grid-cols-[15rem_1fr]">
          <p className="font-mono text-sm text-[var(--accent)]">{job.period}</p>
          <div>
            <h3 className="text-2xl font-semibold">{job.company}</h3>
            <p className="mt-1 font-medium text-[var(--muted)]">{job.role}</p>
            <p className="copy my-4 max-w-2xl">{job.body}</p>
            <Tags items={job.tech} />
          </div>
        </article>
      ))}
    </section>
  )
}

export function About() {
  return (
    <section id="about" className="border-y border-[var(--line)] bg-[var(--black)]">
      <div className="shell section grid gap-8 md:grid-cols-[1.15fr_1fr]" data-reveal>
        <div>
          <Tag>04 / ABOUT ME</Tag>
          <h2>Engineering with design intent.</h2>
        </div>
        <div>
          <p className="copy">
            Over eight years, I’ve focused on translating complex Figma designs into responsive, accessible interfaces. I
            build reusable components, work with designers and backend engineers to resolve edge cases, and pay as much
            attention to loading and error states as I do to the finished screen.
          </p>
          <div className="mt-6 border-t border-[var(--line)] pt-5">
            <p className="font-mono text-sm text-[var(--accent)]">EDUCATION / 2017</p>
            <p className="mt-2 font-semibold">Bachelor’s in Computer Science</p>
            <p className="copy">Sir Syed University of Engineering and Technology, Karachi</p>
          </div>
          <div className="mt-5 border-t border-[var(--line)] pt-5">
            <p className="font-mono text-sm text-[var(--accent)]">RECOGNITION</p>
            <p className="copy mt-2">Code Quality Award and Team of the Quarter at 10Pearls.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Approach() {
  return (
    <section className="shell section" data-reveal>
      <Tag>05 / ENGINEERING APPROACH</Tag>
      <h2 className="mb-8">How I build.</h2>
      <div className="grid gap-x-8 md:grid-cols-2">
        {approach.map(({ title, body }, i) => (
          <article key={title} className="border-t border-[var(--line)] py-5">
            <h3 className="text-xl font-semibold">
              <span className="mr-3 font-mono text-sm text-[var(--accent)]">{pad(i + 1)}</span>
              {title}
            </h3>
            <p className="copy mt-2">{body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section id="contact" className="border-y border-[var(--line)] bg-[var(--black)]">
      <div className="shell section" data-reveal>
        <Tag>06 / CONTACT</Tag>
        <h2>Let’s build something great.</h2>
        <a className="link mt-5 break-all text-[var(--accent)]" href={`mailto:${email}`}>
          {email} ↗
        </a>
        <Socials />
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="shell flex flex-wrap items-center justify-between gap-x-4 py-4 font-mono text-sm text-[var(--muted)]">
      <span>© {new Date().getFullYear()} Saweez Alam</span>
      <a className="link" href="#home">Back to top ↑</a>
    </footer>
  )
}
