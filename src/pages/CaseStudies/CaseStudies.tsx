import type { SyntheticEvent } from 'react'
import './CaseStudies.css'

const caseStudyImages = import.meta.glob<string>([
  './assets/opening/identity_hero.png',
  './assets/positioning/expressive.png',
  './assets/positioning/precise.png',
  './assets/positioning/expressive_product.png',
  './assets/positioning/precise_product.png',
  './assets/feeling/quiet.png',
  './assets/feeling/vivid.png',
  './assets/recognition/world.png',
  './assets/recognition/detail_one.png',
  './assets/recognition/detail_two.png',
  './assets/audience/open.png',
  './assets/audience/considered.jpg',
], { eager: true, query: '?url', import: 'default' })

const image = (path: string) => caseStudyImages[`./assets/${path}`] ?? ''

type CaseStudiesProps = {
  onBackToArchive: () => void
}

type ImageSlotProps = {
  src: string
  alt: string
  label: string
  className?: string
}

function ImageSlot({ src, alt, label, className = '' }: ImageSlotProps) {
  const handleError = (event: SyntheticEvent<HTMLImageElement>) => {
    event.currentTarget.hidden = true
    event.currentTarget.parentElement?.classList.add('is-empty')
  }

  const handleLoad = (event: SyntheticEvent<HTMLImageElement>) => {
    event.currentTarget.parentElement?.classList.remove('is-empty')
  }

  return (
    <div className={`study-image${src ? '' : ' is-empty'} ${className}`} data-label={label}>
      {src && <img src={src} alt={alt} loading="lazy" onError={handleError} onLoad={handleLoad} />}
    </div>
  )
}

const CaseStudies = ({ onBackToArchive }: CaseStudiesProps) => (
  <main className="case-studies-page">
    <button className="study-back" type="button" onClick={onBackToArchive}>
      <span aria-hidden="true">←</span> Selected works
    </button>

    <header className="study-hero">
      <div className="study-hero-copy">
        <span className="study-eyebrow">CAME Studio</span>
        <h1>Design is a way<br />of <em>being seen.</em></h1>
        <p>Small visual decisions shape how a brand is understood. These studies explore the feeling, character, and audience behind them.</p>
      </div>
      <ImageSlot className="study-hero-art" src={image('opening/identity_hero.png')} alt="A quiet opening image that introduces the visual language of the page" label="Opening image" />
    </header>

    <section className="study-section study-positioning" aria-labelledby="positioning-title">
      <div className="section-copy">
        <span className="study-eyebrow">Visual identity & positioning</span>
        <h2 id="positioning-title">A brand finds<br />its <em>position.</em></h2>
        <p>Imperfection can feel expressive and individual. Precision can feel composed and assured. The right visual language gives a brand a meaningful place in its category.</p>
      </div>
      <div className="direction-pair direction-pair--position">
        <article className="direction-card direction-card--expressive">
          <ImageSlot src={image('positioning/expressive.png')} alt="An intentionally expressive brand direction, with tactile and irregular details" label="Expressive direction" />
          <p>Imperfection by intention.</p>
        </article>
        <article className="direction-card direction-card--precise">
          <ImageSlot src={image('positioning/precise.png')} alt="A carefully composed brand direction with precise balance and detail" label="Precise direction" />
          <p>Perfection by intention.</p>
        </article>
      </div>
      <div className="product-study">
        <div className="product-study-copy">
          <h3>The same product.<br /><em>A different impression.</em></h3>
          <p>Change the visual world around a product and its perceived character shifts with it.</p>
        </div>
        <div className="product-study-images">
          <ImageSlot src={image('positioning/expressive_product.png')} alt="Valentine Tenniswear product presented with an expressive visual direction" label="Expressive product styling" />
          <ImageSlot src={image('positioning/precise_product.png')} alt="The same Valentine Tenniswear product presented with a precise visual direction" label="Precise product styling" />
        </div>
      </div>
    </section>

    <section className="study-section study-feeling" aria-labelledby="feeling-title">
      <div className="section-copy">
        <span className="study-eyebrow">The feeling of a brand</span>
        <h2 id="feeling-title">Before the words,<br />there is a <em>feeling.</em></h2>
        <p>Color, light, and image-making set an emotional tone. A brand might feel quiet and restorative, or bright and full of energy.</p>
      </div>
      <div className="feeling-pair">
        <figure className="feeling-image feeling-image--quiet">
          <ImageSlot src={image('feeling/quiet.png')} alt="A quiet, soft visual direction with a restorative mood" label="Quiet and restorative" />
          <figcaption>Quiet, considered, restorative.</figcaption>
        </figure>
        <figure className="feeling-image feeling-image--bright">
          <ImageSlot src={image('feeling/vivid.png')} alt="A vivid, energetic visual direction with a lively mood" label="Bright and energetic" />
          <figcaption>Bright, open, full of life.</figcaption>
        </figure>
      </div>
    </section>

    <section className="study-section study-recognition" aria-labelledby="recognition-title">
      <div className="recognition-copy">
        <span className="study-eyebrow">Making a brand recognisable</span>
        <h2 id="recognition-title">A detail becomes<br />a <em>signature.</em></h2>
        <p>Recognition grows when a few distinctive choices return with intention. Color, shape, type, or image can become a visual thread people learn to remember.</p>
      </div>
      <div className="recognition-system">
        <ImageSlot className="recognition-image recognition-image--large" src={image('recognition/world.png')} alt="A complete visual identity built around a distinctive recurring element" label="Identity in use" />
        <div className="recognition-details">
          <ImageSlot src={image('recognition/detail_one.png')} alt="A close-up of a recurring visual brand detail" label="Signature detail" />
          <ImageSlot src={image('recognition/detail_two.png')} alt="The same visual brand detail used in another context" label="Detail in context" />
        </div>
      </div>
    </section>

    <section className="study-section study-audience" aria-labelledby="audience-title">
      <div className="section-copy">
        <span className="study-eyebrow">Designing for an audience</span>
        <h2 id="audience-title">Who should<br />feel <em>at home?</em></h2>
        <p>A brand’s visual language helps people recognise whether it is for them. Audience is not a demographic on a page; it is a person seeing a world they want to enter.</p>
      </div>
      <div className="audience-pair">
        <article className="audience-card audience-card--open">
          <ImageSlot src={image('audience/open.png')} alt="An inviting, accessible brand world designed for a broad community" label="Open and welcoming" />
          <p>Open, familiar, welcoming.</p>
        </article>
        <article className="audience-card audience-card--considered">
          <ImageSlot src={image('audience/considered.jpg')} alt="A focused, considered brand world for a more specialised audience" label="Focused and considered" />
          <p>Focused, considered, intimate.</p>
        </article>
      </div>
    </section>

    <footer className="positioning-close">
      <h2>The best direction<br />is the one that <em>fits.</em></h2>
      <p>Know what you want people to feel, remember, and believe. Then let every visual choice support that place.</p>
      <button className="study-return" type="button" onClick={onBackToArchive}>Back to selected works <span aria-hidden="true">↗</span></button>
    </footer>
  </main>
)

export default CaseStudies
