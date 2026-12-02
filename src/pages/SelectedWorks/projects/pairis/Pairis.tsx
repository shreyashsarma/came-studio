import { useEffect, useRef, useState } from 'react'
import './Pairis.css'

type PairisProps = {
  onBack: () => void
}

type ImageAsset = {
  src: string
  alt: string
}

type Gallery = {
  key: string
  images: ImageAsset[]
}

function loadImages(
  modules: Record<string, string>,
  label: string,
  preferredFile?: string,
): ImageAsset[] {
  const entries = Object.entries(modules).sort(([a], [b]) =>
    a.localeCompare(b, undefined, { numeric: true }),
  )

  if (preferredFile) {
    entries.sort(([a], [b]) => {
      if (a.endsWith(preferredFile)) return -1
      if (b.endsWith(preferredFile)) return 1
      return a.localeCompare(b, undefined, { numeric: true })
    })
  }

  return entries.map(([path, src]) => {
    const filename = path.split('/').pop()?.replace(/\.[^.]+$/, '') ?? label

    return {
      src,
      alt: `${label}: ${filename.replace(/[_-]/g, ' ')}`,
    }
  })
}

const galleries: Gallery[] = [
  {
    key: 'campaign01',
    images: loadImages(
      import.meta.glob<string>('./assets/campaign01/*.{webp,png,jpg,jpeg}', {
        eager: true,
        query: '?url',
        import: 'default',
      }),
      'PAIRIS campaign',
      'campaign-05.webp',
    ),
  },
  {
    key: 'campaign02',
    images: loadImages(
      import.meta.glob<string>('./assets/campaign02/*.{webp,png,jpg,jpeg}', {
        eager: true,
        query: '?url',
        import: 'default',
      }),
      'PAIRIS campaign',
      'campaign-08.webp',
    ),
  },
  {
    key: 'campaign03',
    images: loadImages(
      import.meta.glob<string>('./assets/campaign03/*.{webp,png,jpg,jpeg}', {
        eager: true,
        query: '?url',
        import: 'default',
      }),
      'PAIRIS campaign',
      'campaign-01.webp',
    ),
  },
  {
    key: 'website',
    images: loadImages(
      import.meta.glob<string>('./assets/website/*.{webp,png,jpg,jpeg}', {
        eager: true,
        query: '?url',
        import: 'default',
      }),
      'PAIRIS website',
      'pairis_hero.png',
    ),
  },
  {
    key: 'physical',
    images: loadImages(
      import.meta.glob<string>('./assets/pairis/*.{webp,png,jpg,jpeg}', {
        eager: true,
        query: '?url',
        import: 'default',
      }),
      'PAIRIS physical identity',
      'overall.png',
    ),
  },
]

function Pairis({ onBack }: PairisProps) {
  const [activeGalleryKey, setActiveGalleryKey] = useState<string | null>(null)
  const [zoomedImageIndex, setZoomedImageIndex] = useState<number | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const galleryTrackRef = useRef<HTMLDivElement>(null)

  const activeGallery = galleries.find(
    (gallery) => gallery.key === activeGalleryKey,
  )

  useEffect(() => {
    if (!activeGallery) return

    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
  }, [activeGallery])

  useEffect(() => {
    if (!activeGallery) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (zoomedImageIndex !== null) {
          setZoomedImageIndex(null)
        } else {
          setActiveGalleryKey(null)
        }
      }

      if (zoomedImageIndex === null || activeGallery.images.length < 2) return

      if (event.key === 'ArrowRight') {
        setZoomedImageIndex(
          (zoomedImageIndex + 1) % activeGallery.images.length,
        )
      }

      if (event.key === 'ArrowLeft') {
        setZoomedImageIndex(
          (zoomedImageIndex - 1 + activeGallery.images.length) %
            activeGallery.images.length,
        )
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeGallery, zoomedImageIndex])

  const closeGallery = () => {
    setZoomedImageIndex(null)
    setActiveGalleryKey(null)
  }

  const moveGallery = (direction: -1 | 1) => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    galleryTrackRef.current?.scrollBy({
      left: direction * window.innerWidth * 0.65,
      behavior: reducedMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <main className="pairis-page">
      <button
        type="button"
        className="pairis-back"
        onClick={onBack}
        aria-label="Back to selected works"
      >
        <span aria-hidden="true">←</span>
        <span>Back</span>
      </button>

      <div className="pairis-content">
        <section className="pairis-intro" aria-labelledby="pairis-title">
          <h1 id="pairis-title" className="pairis-wordmark">
            PAIRIS
          </h1>

          <div className="pairis-intro-copy">
            <span className="pairis-intro-rule" aria-hidden="true" />
            <p>
              A contemporary womenswear label shaped by quiet luxury and
              material sensibility. Cormorant Garamond and Plus Jakarta Sans
              bring contrast to a palette of warm alabaster, limestone, and
              travertine. The digital experience carries that identity into a
              considered, editorial storefront.
            </p>
          </div>
        </section>

        <section className="pairis-portals" aria-label="Explore the PAIRIS work">
          {galleries.map((gallery, index) => {
            const coverImage = gallery.images[0]
            const alternateImage = gallery.images[1] ?? coverImage

            if (!coverImage) return null

            return (
              <button
                className={`pairis-portal pairis-portal-${index + 1}`}
                type="button"
                key={gallery.key}
                onClick={() => {
                  setZoomedImageIndex(null)
                  setActiveGalleryKey(gallery.key)
                }}
                aria-label={`Open image collection ${index + 1}`}
                aria-haspopup="dialog"
              >
                <span className="pairis-portal-image">
                  <img
                    className="pairis-portal-cover"
                    src={coverImage.src}
                    alt=""
                    loading="lazy"
                  />
                  <img
                    className="pairis-portal-alternate"
                    src={alternateImage.src}
                    alt=""
                    loading="lazy"
                  />
                  <span className="pairis-portal-arrow" aria-hidden="true">
                    ↗
                  </span>
                </span>
              </button>
            )
          })}
        </section>
      </div>

      {activeGallery && (
        <div
          className="pairis-gallery-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeGallery()
          }}
        >
          <section
            className="pairis-gallery-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pairis-gallery-title"
          >
            <h2 id="pairis-gallery-title" className="pairis-visually-hidden">
              PAIRIS image collection
            </h2>

            <header className="pairis-gallery-header">
              <span className="pairis-gallery-wordmark" aria-hidden="true">
                PAIRIS
              </span>

              <div className="pairis-gallery-controls">
                <button
                  type="button"
                  className="pairis-gallery-arrow"
                  onClick={() => moveGallery(-1)}
                  aria-label="Previous images"
                >
                  ←
                </button>
                <button
                  type="button"
                  className="pairis-gallery-arrow"
                  onClick={() => moveGallery(1)}
                  aria-label="Next images"
                >
                  →
                </button>
                <button
                  ref={closeButtonRef}
                  type="button"
                  className="pairis-close"
                  onClick={closeGallery}
                  aria-label="Close image collection"
                >
                  <span aria-hidden="true">×</span>
                </button>
              </div>
            </header>

            <div className="pairis-gallery-track" ref={galleryTrackRef}>
              {activeGallery.images.map((image, index) => (
                <button
                  className="pairis-gallery-image"
                  type="button"
                  key={image.src}
                  onClick={() => setZoomedImageIndex(index)}
                  aria-label={`View image ${index + 1}`}
                >
                  <img src={image.src} alt={image.alt} />
                </button>
              ))}
            </div>
          </section>
        </div>
      )}

      {activeGallery && zoomedImageIndex !== null && (
        <div
          className="pairis-zoom-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setZoomedImageIndex(null)
            }
          }}
        >
          <button
            type="button"
            className="pairis-zoom-close"
            onClick={() => setZoomedImageIndex(null)}
            aria-label="Close image"
          >
            <span aria-hidden="true">×</span>
          </button>

          <img
            className="pairis-zoom-image"
            src={activeGallery.images[zoomedImageIndex]?.src}
            alt={activeGallery.images[zoomedImageIndex]?.alt ?? ''}
          />
        </div>
      )}
    </main>
  )
}

export default Pairis