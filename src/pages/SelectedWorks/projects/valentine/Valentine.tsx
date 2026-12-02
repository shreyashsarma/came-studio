import { useEffect, useMemo, useRef, useState } from 'react'
import './Valentine.css'

type ValentineProps = {
  onBack: () => void
}

type ImageAsset = {
  src: string
  alt: string
}

type Product = {
  id: string
  name: string
  price: number | null
  image: string
  material: string
  detail: string
}

type CartLine = {
  product: Product
  size: string
}

type Overlay = 'shop' | 'search' | 'account' | 'bag' | null

const imageFiles = import.meta.glob<string>(
  './assets/**/*.{png,webp,jpg,jpeg}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  },
)

const asset = (path: string) => imageFiles[`./assets/${path}`] ?? ''

function imagesIn(folder: string, label: string): ImageAsset[] {
  return Object.entries(imageFiles)
    .filter(([path]) => path.startsWith(`./assets/${folder}/`))
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([path, src]) => {
      const filename = path.split('/').pop()?.replace(/\.[^.]+$/, '') ?? label
      return {
        src,
        alt: `${label}: ${filename.replace(/[_-]/g, ' ')}`,
      }
    })
}

const heroVideo = new URL('./assets/video/valentine_video.mp4', import.meta.url)
  .href

const sizes = ['0 / XS', '1 / S', '2 / M', '3 / L']

const products: Product[] = [
  {
    id: 'V-00',
    name: 'Match Dress',
    price: 295,
    image: asset('tenniswear/match dress.png'),
    material: 'Italian Econyl® double-knit · 280–310 GSM',
    detail: 'A precise silhouette, designed for unrestricted movement.',
  },
  {
    id: 'V-01',
    name: 'Bra',
    price: 145,
    image: asset('tenniswear/bra.png'),
    material: 'Italian Econyl® double-knit · 280–310 GSM',
    detail: 'Sculpted support with a clean, uninterrupted profile.',
  },
  {
    id: 'V-02',
    name: 'Tights',
    price: 210,
    image: asset('tenniswear/tights.png'),
    material: 'Italian Econyl® double-knit · 280–310 GSM',
    detail: 'Engineered compression, reduced to its essential form.',
  },
  {
    id: 'V-03',
    name: 'Skirt',
    price: null,
    image: asset('tenniswear/skirt.png'),
    material: 'Kyoto anti-static knife pleats · 140 GSM',
    detail: 'A kinetic pleat that holds its line in motion.',
  },
  {
    id: 'V-04',
    name: 'Compact Speed Shorts',
    price: 135,
    image: asset('tenniswear/shorts.png'),
    material: 'Italian Econyl® double-knit · 280–310 GSM',
    detail: 'Compact coverage with a close, exacting fit.',
  },
  {
    id: 'V-07',
    name: 'Windbreaker',
    price: 340,
    image: asset('tenniswear/jacket.png'),
    material: 'Japanese ripstop membrane · 75 GSM',
    detail: 'An outer layer reduced to essential protection.',
  },
].filter((product) => product.image)

const campaignGroups = [
  {
    title: 'Campaign 01',
    images: imagesIn('campaign01', 'Campaign 01'),
  },
  {
    title: 'Campaign 02',
    images: imagesIn('campaign02', 'Campaign 02'),
  },
  {
    title: 'Campaign 03',
    images: imagesIn('campaign03', 'Campaign 03'),
  },
]

const courtImages = imagesIn('tennis', 'Court study')
const courtFeature = courtImages.find((image) =>
  image.src.endsWith('/tennis_final.png'),
)
const courtRailImages = courtImages.filter(
  (image) => image.src !== courtFeature?.src,
)

const tenniswearEditorialImages = [
  'tenniswear/tenniswear.png',
  'tenniswear/tenniswear01.png',
  'tenniswear/tenniswear02.png',
]
  .map((path) => ({
    src: asset(path),
    alt: `VALENTINE tenniswear study: ${path
      .split('/')
      .pop()
      ?.replace(/\.[^.]+$/, '')
      .replace(/[_-]/g, ' ')}`,
  }))
  .filter((image) => image.src)

const websiteImages = imagesIn('website', 'Digital experience')

const priceLabel = (price: number | null) =>
  price === null ? '—' : `$${price}`

type ImageRailProps = {
  images: ImageAsset[]
  onSelect: (image: ImageAsset) => void
  className?: string
}

function ImageRail({ images, onSelect, className = '' }: ImageRailProps) {
  return (
    <div className={`valentine-image-rail ${className}`}>
      {images.map((image, index) => (
        <button
          className="valentine-rail-image"
          type="button"
          key={image.src}
          onClick={() => onSelect(image)}
          aria-label={`View image ${index + 1}: ${image.alt}`}
        >
          <img src={image.src} alt={image.alt} loading="lazy" />
          <span className="valentine-rail-open" aria-hidden="true">
            ↗
          </span>
        </button>
      ))}
    </div>
  )
}

export default function Valentine({ onBack }: ValentineProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [muted, setMuted] = useState(true)
  const [overlay, setOverlay] = useState<Overlay>(null)
  const [activeProduct, setActiveProduct] = useState<Product | null>(null)
  const [selectedSize, setSelectedSize] = useState('')
  const [cart, setCart] = useState<CartLine[]>([])
  const [search, setSearch] = useState('')
  const [zoomed, setZoomed] = useState(false)
  const [notice, setNotice] = useState('')
  const [selectedImage, setSelectedImage] = useState<ImageAsset | null>(null)

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })

    const video = videoRef.current
    if (!video) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.pause()
      return
    }

    void video.play().catch(() => {
      // The poster remains visible if browser settings block autoplay.
    })
  }, [])

  const layerIsOpen =
    overlay !== null || activeProduct !== null || selectedImage !== null

  useEffect(() => {
    if (!layerIsOpen) return

    const previousOverflow = document.body.style.overflow

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOverlay(null)
      setActiveProduct(null)
      setSelectedImage(null)
      setZoomed(false)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [layerIsOpen])

  const searchResults = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (!term) return products

    return products.filter((product) =>
      `${product.id} ${product.name}`.toLowerCase().includes(term),
    )
  }, [search])

  const openProduct = (product: Product) => {
    setOverlay(null)
    setSelectedImage(null)
    setActiveProduct(product)
    setSelectedSize('')
    setZoomed(false)
    setNotice('')
  }

  const closeLayers = () => {
    setOverlay(null)
    setActiveProduct(null)
    setSelectedImage(null)
    setZoomed(false)
    setNotice('')
  }

  const handleSoundToggle = () => {
    const nextMuted = !muted
    setMuted(nextMuted)

    if (videoRef.current) {
      videoRef.current.muted = nextMuted
    }
  }

  const addToBag = () => {
    if (!activeProduct || !selectedSize) return

    setCart((current) => [
      ...current,
      { product: activeProduct, size: selectedSize },
    ])
    setActiveProduct(null)
    setSelectedSize('')
    setOverlay('bag')
  }

  const productCard = (product: Product, index: number) => (
    <button
      className={`valentine-product-card valentine-product-card-${index + 1}`}
      key={product.id}
      type="button"
      onClick={() => openProduct(product)}
    >
      <span className="valentine-card-image">
        <img src={product.image} alt="" loading="lazy" />
        <span className="valentine-card-open" aria-hidden="true">
          +
        </span>
      </span>
      <span className="valentine-card-data">
        <span>
          <span>{product.id}</span>
          {product.name}
        </span>
        <span>{priceLabel(product.price)}</span>
      </span>
    </button>
  )

  return (
    <main className="valentine-page">
      <header className="valentine-header">
        <button
          className="valentine-brand"
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="VALENTINE, return to top"
        >
          VALENTINE
        </button>

        <span className="valentine-pronunciation">
          \ alen-tee-n-een \
        </span>

        <nav className="valentine-store-nav" aria-label="Store">
          <button type="button" onClick={() => setOverlay('shop')}>
            Shop
          </button>
          <button type="button" onClick={() => setOverlay('search')}>
            Search
          </button>
          <button type="button" onClick={() => setOverlay('account')}>
            Account
          </button>
          <button type="button" onClick={() => setOverlay('bag')}>
            Bag <span>{String(cart.length).padStart(2, '0')}</span>
          </button>
        </nav>
      </header>

      <section className="valentine-hero" aria-label="VALENTINE campaign film">
        <video
          ref={videoRef}
          className="valentine-hero-video"
          src={heroVideo}
          poster={asset('website/valentine_hero.png')}
          autoPlay
          muted={muted}
          loop
          playsInline
          aria-hidden="true"
        />

        <div className="valentine-hero-shade" aria-hidden="true" />

        <div className="valentine-hero-controls">
          <button
            type="button"
            onClick={handleSoundToggle}
            aria-pressed={!muted}
          >
            Sound {muted ? 'off' : 'on'}
          </button>
          <a href="#valentine-collection">Shop the collection</a>
          <a href="#valentine-campaigns">Explore the film</a>
        </div>
      </section>

      <section
        className="valentine-collection"
        id="valentine-collection"
        aria-labelledby="valentine-collection-title"
      >
        <div className="valentine-section-heading">
          <span className="valentine-eyebrow">01 / Tenniswear</span>
          <h1 id="valentine-collection-title">
            Designed for
            <br />
            <i>the moment.</i>
          </h1>
          <p>
            Technical pieces shaped with restraint, made to move between court
            and everyday.
          </p>
        </div>

        <div className="valentine-product-grid">
          {products.map((product, index) => productCard(product, index))}
        </div>
      </section>

      <section
        className="valentine-campaigns"
        id="valentine-campaigns"
        aria-labelledby="valentine-campaigns-title"
      >
        <div className="valentine-section-heading valentine-campaign-heading">
          <span className="valentine-eyebrow">02 / Image studies</span>
          <h2 id="valentine-campaigns-title">
            Movement,
            <br />
            <i>in stillness.</i>
          </h2>
          <p>
            Three campaign worlds, each with its own light, pace, and visual
            language.
          </p>
        </div>

        <div className="valentine-campaign-worlds">
          {campaignGroups.map((group, index) => (
            <article
              className={`valentine-campaign-world valentine-campaign-world-${index + 1}`}
              key={group.title}
            >
              <h3>{group.title}</h3>
              <ImageRail
                images={group.images}
                onSelect={setSelectedImage}
                className="valentine-campaign-rail"
              />
            </article>
          ))}
        </div>
      </section>

      <section className="valentine-court" aria-labelledby="valentine-court-title">
        <div className="valentine-court-heading">
          <span className="valentine-eyebrow">03 / Court study</span>
          <h2 id="valentine-court-title">
            Precision
            <br />
            <i>in play.</i>
          </h2>
          <p>
            Italian double-knits. A studied silhouette. Made for the moment
            before impact.
          </p>
        </div>

        {courtFeature && (
          <button
            className="valentine-court-feature"
            type="button"
            onClick={() => setSelectedImage(courtFeature)}
            aria-label="View the wide court film still"
          >
            <img src={courtFeature.src} alt={courtFeature.alt} loading="lazy" />
            <span>FILM 02 / COURT STUDY</span>
          </button>
        )}

        <ImageRail
          images={courtRailImages}
          onSelect={setSelectedImage}
          className="valentine-court-rail"
        />
      </section>

      <section
        className="valentine-garment-studies"
        aria-labelledby="valentine-garment-title"
      >
        <div className="valentine-section-heading">
          <span className="valentine-eyebrow">04 / Garment studies</span>
          <h2 id="valentine-garment-title">
            Form,
            <br />
            <i>in motion.</i>
          </h2>
          <p>
            On-body studies show the collection in movement, alongside the
            individual product views.
          </p>
        </div>

        <ImageRail
          images={tenniswearEditorialImages}
          onSelect={setSelectedImage}
          className="valentine-garment-rail"
        />
      </section>

      <section className="valentine-materials" aria-labelledby="materials-title">
        <div className="valentine-section-heading valentine-material-heading">
          <span className="valentine-eyebrow">05 / Materials</span>
          <h2 id="materials-title">
            Made with
            <br />
            <i>intention.</i>
          </h2>
        </div>

        <div className="valentine-material-list">
          <div>
            <span>01</span>
            <b>ECONYL® DOUBLE-KNIT</b>
            <span>280–310 GSM · ITALY</span>
          </div>
          <div>
            <span>02</span>
            <b>ANTI-STATIC KNIFE PLEAT</b>
            <span>140 GSM · KYOTO</span>
          </div>
          <div>
            <span>03</span>
            <b>RIPSTOP MEMBRANE</b>
            <span>75 GSM · JAPAN</span>
          </div>
          <div>
            <span>04</span>
            <b>ULTRASONIC SEAM BONDING</b>
            <span>THREADLESS CONSTRUCTION</span>
          </div>
        </div>
      </section>

      <section className="valentine-digital" aria-labelledby="valentine-digital-title">
        <div className="valentine-section-heading">
          <span className="valentine-eyebrow">06 / Digital experience</span>
          <h2 id="valentine-digital-title">
            A quieter
            <br />
            <i>kind of commerce.</i>
          </h2>
          <p>
            Product, account, and checkout moments share one considered
            interface.
          </p>
        </div>

        <ImageRail
          images={websiteImages}
          onSelect={setSelectedImage}
          className="valentine-website-rail"
        />
      </section>

      <footer className="valentine-footer">
        <span className="valentine-footer-location">VALENTINE / PARIS</span>
        <p>VALENTINE</p>
        <i>\ alen-tee-n-een \</i>
        <button type="button" onClick={onBack}>
          Studio index <span aria-hidden="true">↗</span>
        </button>
      </footer>

      {overlay && (
        <div
          className="valentine-layer-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeLayers()
          }}
        >
          {overlay === 'shop' && (
            <section
              className="valentine-panel valentine-shop-panel"
              role="dialog"
              aria-modal="true"
              aria-label="VALENTINE collection"
            >
              <div className="valentine-layer-header">
                <span>Collection / Tenniswear</span>
                <button type="button" onClick={closeLayers}>
                  Close <span aria-hidden="true">×</span>
                </button>
              </div>
              <div className="valentine-panel-title">
                <h2>
                  Objects
                  <br />
                  <i>in motion.</i>
                </h2>
                <span>06 pieces</span>
              </div>
              <div className="valentine-shop-grid">
                {products.map((product, index) => productCard(product, index))}
              </div>
            </section>
          )}

          {overlay === 'search' && (
            <section
              className="valentine-panel valentine-search-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Search VALENTINE"
            >
              <div className="valentine-layer-header">
                <span>Search / Index</span>
                <button type="button" onClick={closeLayers}>
                  Close <span aria-hidden="true">×</span>
                </button>
              </div>
              <label htmlFor="valentine-search">Search the collection</label>
              <input
                id="valentine-search"
                autoFocus
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Product or code"
              />
              <div className="valentine-search-results">
                {searchResults.map((product) => (
                  <button
                    type="button"
                    key={product.id}
                    onClick={() => {
                      setSearch('')
                      openProduct(product)
                    }}
                  >
                    <span>
                      {product.id} — {product.name}
                    </span>
                    <span>{priceLabel(product.price ?? 0)}</span>
                  </button>
                ))}
                {searchResults.length === 0 && <p>No pieces found.</p>}
              </div>
            </section>
          )}

          {overlay === 'account' && (
            <section
              className="valentine-panel valentine-account-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Account access"
            >
              <div className="valentine-layer-header">
                <span>Client access</span>
                <button type="button" onClick={closeLayers}>
                  Close <span aria-hidden="true">×</span>
                </button>
              </div>
              <h2>Account</h2>
              <label>
                Email address
                <input type="email" placeholder="EMAIL ADDRESS" />
              </label>
              <label>
                Password
                <input type="password" placeholder="PASSWORD" />
              </label>
              <p>Private access to orders and saved pieces.</p>
              <button
                className="valentine-primary"
                type="button"
                onClick={() => setNotice('Account access is a visual preview.')}
              >
                Sign in <span aria-hidden="true">↗</span>
              </button>
              {notice && <p role="status">{notice}</p>}
            </section>
          )}

          {overlay === 'bag' && (
            <section
              className="valentine-panel valentine-bag-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Shopping bag"
            >
              <div className="valentine-layer-header">
                <span>
                  Your bag / {String(cart.length).padStart(2, '0')}
                </span>
                <button type="button" onClick={closeLayers}>
                  Close <span aria-hidden="true">×</span>
                </button>
              </div>
              <h2>Selected pieces.</h2>
              {cart.length === 0 ? (
                <p className="valentine-empty-bag">
                  Your bag is currently empty.
                </p>
              ) : (
                <div className="valentine-bag-lines">
                  {cart.map((line, index) => (
                    <div key={`${line.product.id}-${index}`}>
                      <img src={line.product.image} alt="" />
                      <span>
                        {line.product.id} / {line.product.name}
                        <small>Size {line.size}</small>
                      </span>
                      <b>{priceLabel(line.product.price ?? 0)}</b>
                    </div>
                  ))}
                </div>
              )}
              <button
                className="valentine-primary"
                type="button"
                disabled={!cart.length}
                onClick={() => setNotice('Checkout is a visual preview.')}
              >
                Continue to checkout
              </button>
              {notice && <p role="status">{notice}</p>}
            </section>
          )}
        </div>
      )}

      {activeProduct && (
        <div
          className="valentine-layer-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeLayers()
          }}
        >
          <section
            className="valentine-panel valentine-product-panel"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeProduct.id} ${activeProduct.name}`}
          >
            <div className="valentine-layer-header">
              <span>{activeProduct.id} / Product study</span>
              <button type="button" onClick={closeLayers}>
                Close <span aria-hidden="true">×</span>
              </button>
            </div>

            <div className="valentine-product-detail">
              <button
                type="button"
                className={`valentine-product-image${zoomed ? ' is-zoomed' : ''}`}
                onClick={() => setZoomed((value) => !value)}
                aria-label={zoomed ? 'Reduce image' : 'Zoom into garment texture'}
              >
                <img
                  src={activeProduct.image}
                  alt={`${activeProduct.name} detail`}
                />
                <span>{zoomed ? '− Reduce' : '＋ 2× texture'}</span>
              </button>

              <div className="valentine-product-copy">
                <span>{activeProduct.id} / VALENTINE</span>
                <h2>{activeProduct.name}</h2>
                <b>{priceLabel(activeProduct.price ?? 0)}</b>
                <p>{activeProduct.detail}</p>
                <small>{activeProduct.material}</small>

                <div
                  className="valentine-size-options"
                  role="group"
                  aria-label="Choose a size"
                >
                  {sizes.map((size) => (
                    <button
                      type="button"
                      key={size}
                      className={selectedSize === size ? 'is-selected' : ''}
                      aria-pressed={selectedSize === size}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>

                <button
                  className="valentine-primary"
                  type="button"
                  disabled={!selectedSize}
                  onClick={addToBag}
                >
                  Add to bag <span aria-hidden="true">↗</span>
                </button>
                <p className="valentine-construction-note">
                  Ultrasonic threadless seam bonding.
                </p>
              </div>
            </div>
          </section>
        </div>
      )}

      {selectedImage && (
        <div
          className="valentine-image-viewer"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedImage(null)
          }}
        >
          <section
            className="valentine-image-viewer-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Campaign image"
          >
            <button
              className="valentine-image-viewer-close"
              type="button"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image"
            >
              ×
            </button>
            <img src={selectedImage.src} alt={selectedImage.alt} />
          </section>
        </div>
      )}
    </main>
  )
}