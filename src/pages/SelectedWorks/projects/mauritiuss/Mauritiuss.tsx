import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import './Mauritiuss.css'

type MauritiussProps = {
  onBack: () => void
}

type PagePhase = 'gather' | 'veil' | 'wordmark' | 'settled'

const websiteImages = Object.entries(
  import.meta.glob<string>('./assets/website/*.png', {
    eager: true,
    query: '?url',
    import: 'default',
  }),
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, src]) => ({
    src,
    alt: `MAURITIUSS website ${path.split('/').pop()?.replace(/[_-]/g, ' ') ?? 'image'}`,
  }))

const campaignImages = Object.entries(
  import.meta.glob<string>('./assets/campaign/*.{jpg,jpeg,png,webp}', {
    eager: true,
    query: '?url',
    import: 'default',
  }),
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, src]) => ({
    src,
    alt: `MAURITIUSS campaign ${path.split('/').pop()?.replace(/[_-]/g, ' ') ?? 'image'}`,
  }))

const images = [...websiteImages, ...campaignImages]
const flightPaths = [
  ['-100vw', '-70vh'],
  ['95vw', '-80vh'],
  ['-90vw', '65vh'],
  ['100vw', '70vh'],
  ['-80vw', '5vh'],
  ['85vw', '-15vh'],
  ['-55vw', '-100vh'],
  ['65vw', '100vh'],
]

function Mauritiuss({ onBack }: MauritiussProps) {
  const [phase, setPhase] = useState<PagePhase>('gather')
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPhase('settled')
      return
    }

    const sequence: Partial<Record<PagePhase, [number, PagePhase]>> = {
      gather: [4200, 'veil'],
      veil: [1800, 'wordmark'],
      wordmark: [1400, 'settled'],
    }

    const next = sequence[phase]
    if (!next) return

    const timer = window.setTimeout(() => setPhase(next[1]), next[0])
    return () => window.clearTimeout(timer)
  }, [phase])

  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(
      '.mauritiuss-page .mauritiuss-image',
    )

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach((target) => target.classList.add('is-visible'))
      return
    }

    if (!('IntersectionObserver' in window)) {
      targets.forEach((target) => target.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          currentObserver.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
    )

    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!selectedImage) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedImage(null)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedImage])

  return (
    <main className="mauritiuss-page" data-phase={phase}>
      <nav className="mauritiuss-navigation" aria-label="Project navigation">
        <button
          type="button"
          className="mauritiuss-back"
          onClick={onBack}
        >
          <span aria-hidden="true">←</span>
          <span>Selected works</span>
        </button>
      </nav>

      <section className="mauritiuss-introduction" aria-label="MAURITIUSS">
        <div className="mauritiuss-intro-montage" aria-hidden="true">
          {images.map((image, index) => {
            const [fromX, fromY] = flightPaths[index % flightPaths.length]
            const style = {
              '--montage-x': `${12 + ((index * 31) % 72)}%`,
              '--montage-y': `${8 + ((index * 43) % 76)}%`,
              '--montage-width': `${19 + (index % 3) * 5}vw`,
              '--montage-rotate': `${((index % 5) - 2) * 2.4}deg`,
              '--from-x': fromX,
              '--from-y': fromY,
              '--gather-delay': `${index * 115}ms`,
            } as CSSProperties

            return (
              <img
                className="mauritiuss-intro-image"
                src={image.src}
                alt=""
                key={`intro-${image.src}`}
                style={style}
              />
            )
          })}
        </div>

        <div className="mauritiuss-intro-content">
          <h1>mauritiuss</h1>
          <p>conscious living, considered living</p>
        </div>
      </section>

      <section className="mauritiuss-gallery" aria-label="MAURITIUSS imagery">
        <div className="mauritiuss-gallery-wordmark" aria-hidden="true">
          <span>mauritiuss</span>
        </div>
        <div className="mauritiuss-image-grid">
          {images.map((image, index) => (
            <button
              type="button"
              className={`mauritiuss-image mauritiuss-image-${(index % 6) + 1}`}
              key={image.src}
              onClick={() => setSelectedImage(image.src)}
              aria-label={`View ${image.alt} full screen`}
              style={{ '--reveal-delay': `${(index % 6) * 90}ms` } as CSSProperties}
            >
              <img src={image.src} alt={image.alt} loading="lazy" />
            </button>
          ))}
        </div>
      </section>

      {selectedImage && (
        <div
          className="mauritiuss-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="MAURITIUSS image viewer"
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            className="mauritiuss-lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close full-screen image"
          >
            ×
          </button>

          <img
            src={selectedImage}
            alt="MAURITIUSS project image, full screen"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </main>
  )
}

export default Mauritiuss
