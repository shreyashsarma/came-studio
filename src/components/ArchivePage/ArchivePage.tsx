
import { useEffect } from 'react'
import './ArchivePage.css'

type ArchivePageProps = {
  onOpenSelectedWorks: () => void
  onOpenCaseStudies: () => void
  onOpenStudioPrinciples: () => void
  onOpenContact: () => void
}

function ArchivePage({
  onOpenSelectedWorks,
  onOpenCaseStudies,
  onOpenStudioPrinciples,
  onOpenContact,
}: ArchivePageProps) {
  useEffect(() => {
    const sections = document.querySelectorAll('.archive-section')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          }
        })
      },
      { threshold: 0.18 }
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  return (
    <main className="archive-page">

      {/* SELECTED WORKS */}
      <section className="archive-section selected-section" id="selected-works">
        <div className="archive-images" aria-hidden="true">
          <div className="archive-image selected-image-one" />
          <div className="archive-image selected-image-two" />
        </div>

        <a
          href="/selected-works"
          className="archive-title selected-title"
          onClick={(event) => {
            event.preventDefault()
            onOpenSelectedWorks()
          }}
        >
          selected works
        </a>
      </section>

      {/* CASE STUDIES */}
      <section className="archive-section case-section" id="case-studies">
        <div className="archive-images" aria-hidden="true">
          <div className="archive-image case-image-one" />
          <div className="archive-image case-image-two" />
        </div>

        <a
          href="/case-studies"
          className="archive-title case-title"
          onClick={(event) => {
            event.preventDefault()
            onOpenCaseStudies()
          }}
        >
          case studies
        </a>
      </section>

      {/* STUDIO PRINCIPLES */}
      <section className="archive-section principles-section" id="studio-principles">
        <div className="archive-images" aria-hidden="true">
          <div className="archive-image principles-image-one" />
          <div className="archive-image principles-image-two" />
        </div>

        <a
          href="/studio-principles"
          className="archive-title principles-title"
          onClick={(event) => {
            event.preventDefault()
            onOpenStudioPrinciples()
          }}
        >
          studio principles
        </a>
      </section>

      {/* CONTACT */}
      <section className="archive-section contact-section" id="contact">
        <div className="archive-images" aria-hidden="true">
          <div className="archive-image contact-image" />
        </div>

        <a
          href="/contact"
          className="archive-title contact-title"
          onClick={(event) => {
            event.preventDefault()
            onOpenContact()
          }}
        >
          contact
        </a>
      </section>

    </main>
  )
}

export default ArchivePage
