import { useEffect, useRef, useState } from 'react'
import './Came.css'

import campaign01 from './assets/campaign/image01.webp'
import campaign02 from './assets/campaign/imahe02.webp'
import campaign03 from './assets/campaign/image03.webp'
import campaign04 from './assets/campaign/image04.webp'
import campaign05 from './assets/campaign/image05.webp'
import campaign06 from './assets/campaign/image06.webp'
import campaign07 from './assets/campaign/image07.webp'

import video01 from './assets/campaign/video-01.mp4'
import video02 from './assets/campaign/video-02.mp4'

import website01 from './assets/website/came_home.png'
import website02 from './assets/website/came_hero.png'
import website03 from './assets/website/came_product.png'
import website04 from './assets/website/came_product_view.png'
import website05 from './assets/website/came_bespoke.png'

type CameProps = {
  onBack: () => void
}

type MediaItem = {
  src: string
  type: 'image' | 'video'
  alt: string
}

const campaignMedia: MediaItem[] = [
  { src: campaign01, type: 'image', alt: 'CAME campaign image 01' },
  { src: campaign02, type: 'image', alt: 'CAME campaign image 02' },
  { src: video01, type: 'video', alt: 'CAME campaign film 01' },
  { src: campaign03, type: 'image', alt: 'CAME campaign image 03' },
  { src: campaign04, type: 'image', alt: 'CAME campaign image 04' },
  { src: campaign05, type: 'image', alt: 'CAME campaign image 05' },
  { src: video02, type: 'video', alt: 'CAME campaign film 02' },
  { src: campaign06, type: 'image', alt: 'CAME campaign image 06' },
  { src: campaign07, type: 'image', alt: 'CAME campaign image 07' },
]

const websiteMedia: MediaItem[] = [
  { src: website01, type: 'image', alt: 'CAME website — homepage' },
  { src: website02, type: 'image', alt: 'CAME website — hero section' },
  { src: website03, type: 'image', alt: 'CAME website — product page' },
  { src: website04, type: 'image', alt: 'CAME website — product detail' },
  { src: website05, type: 'image', alt: 'CAME website — bespoke section' },
]

type MediaCardProps = {
  item: MediaItem
  index: number
  stream: 'campaign' | 'website'
  duplicate?: boolean
  onOpen: (item: MediaItem) => void
}

function MediaCard({
  item,
  index,
  stream,
  duplicate = false,
  onOpen,
}: MediaCardProps) {
  return (
    <button
      type="button"
      className={`came-media-card came-${stream}-card came-${stream}-card-${index + 1}`}
      onClick={() => onOpen(item)}
      tabIndex={duplicate ? -1 : 0}
      aria-label={`Open ${item.alt} full screen`}
    >
      {item.type === 'image' ? (
        <img src={item.src} alt={item.alt} draggable="false" />
      ) : (
        <video
          src={item.src}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={item.alt}
        />
      )}
    </button>
  )
}

type MediaStreamProps = {
  items: MediaItem[]
  stream: 'campaign' | 'website'
  onOpen: (item: MediaItem) => void
}

function MediaStream({ items, stream, onOpen }: MediaStreamProps) {
  return (
    <div className={`came-stream came-${stream}-stream`}>
      <div className="came-stream-track">
        {[0, 1].map((group) => (
          <div
            className="came-stream-group"
            key={`${stream}-group-${group}`}
            aria-hidden={group === 1}
          >
            {items.map((item, index) => (
              <MediaCard
                key={`${stream}-${group}-${index}`}
                item={item}
                index={index}
                stream={stream}
                duplicate={group === 1}
                onOpen={onOpen}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Came({ onBack }: CameProps) {
  const pageRef = useRef<HTMLElement>(null)
  const wordmarkRef = useRef<HTMLHeadingElement>(null)
  const [activeMedia, setActiveMedia] = useState<MediaItem | null>(null)

  // Move the wordmark with the page scroll.
  useEffect(() => {
    const updateWordmark = () => {
      const page = pageRef.current
      const wordmark = wordmarkRef.current

      if (!page || !wordmark) return

      const pageTop = page.getBoundingClientRect().top + window.scrollY
      const pageHeight = page.offsetHeight
      const scrollableDistance = Math.max(
        pageHeight - window.innerHeight,
        1,
      )

      const progress = Math.min(
        Math.max((window.scrollY - pageTop) / scrollableDistance, 0),
        1,
      )

      wordmark.style.transform = `translate3d(0, ${-progress * 115}vh, 0)`
      wordmark.style.opacity = String(Math.max(1 - progress * 1.8, 0))
    }

    updateWordmark()

    window.addEventListener('scroll', updateWordmark, { passive: true })
    window.addEventListener('resize', updateWordmark)

    return () => {
      window.removeEventListener('scroll', updateWordmark)
      window.removeEventListener('resize', updateWordmark)
    }
  }, [])

  // Lock background scrolling while the full-screen viewer is open.
  useEffect(() => {
    if (!activeMedia) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveMedia(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeMedia])

  return (
    <main className="came-case-study" ref={pageRef}>
      <button
        type="button"
        className="came-back"
        onClick={onBack}
      >
        Back to Selected Works
      </button>

      <h1 className="came-wordmark font-wordmark" ref={wordmarkRef}>
        came
      </h1>

      <div className="came-streams-layout">
        <MediaStream
          items={campaignMedia}
          stream="campaign"
          onOpen={setActiveMedia}
        />

        <MediaStream
          items={websiteMedia}
          stream="website"
          onOpen={setActiveMedia}
        />
      </div>

      {activeMedia && (
        <div
          className="came-lightbox"
          role="presentation"
          onClick={() => setActiveMedia(null)}
        >
          {activeMedia.type === 'image' ? (
            <img
              className="came-lightbox-media"
              src={activeMedia.src}
              alt={activeMedia.alt}
              draggable="false"
            />
          ) : (
            <video
              className="came-lightbox-media"
              src={activeMedia.src}
              autoPlay
              muted
              loop
              playsInline
            />
          )}
        </div>
      )}
    </main>
  )
}