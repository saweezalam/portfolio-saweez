import { useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Projects from './components/Projects'
import { About, Approach, Contact, Experience, Footer } from './components/Sections'

/** Subtle fade-up when sections scroll into view; skipped for reduced-motion users. */
function useRevealOnScroll() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return
          target.animate(
            [
              { transform: 'translateY(10px)', opacity: 0.78 },
              { transform: 'none', opacity: 1 },
            ],
            { duration: 420, easing: 'ease-out' },
          )
          observer.unobserve(target)
        }),
      { threshold: 0.08 },
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

export default function App() {
  useRevealOnScroll()

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-[var(--black)] focus:p-4">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Skills />
        <Projects />
        <Experience />
        <About />
        <Approach />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
