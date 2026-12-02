import { useEffect, useRef } from 'react'
import './CaseStudies.css'


import pairisOne from './assets/pairis/pairis-01.webp'
import pairisTwo from './assets/pairis/pairis-02.webp'
import pairisThree from './assets/pairis/pairis-03.webp'
import pairisFour from './assets/pairis/pairis-04.webp'

import experimentOne from './assets/experiments/experiment-01.webp'
import experimentTwo from './assets/experiments/experiment-02.webp'

import madascarOne from './assets/madascar/madascar-01.webp'
import madascarTwo from './assets/madascar/madascar-02.webp'
import madascarThree from './assets/madascar/madascar-03.webp'
import madascarFour from './assets/madascar/madascar-04.webp'
import madascarFive from './assets/madascar/madascar-05.webp'
import madascarSix from './assets/madascar/madascar-06.webp'
import madascarSeven from './assets/madascar/madascar-07.webp'

import campaignOne from './assets/madascar/campaign-01.mp4'
import campaignTwo from './assets/madascar/campaign-02.mp4'

import cameOne from './assets/came/image-01.webp'
import cameTwo from './assets/came/image-02.webp'
import cameThree from './assets/came/image-03.webp'
import cameFour from './assets/came/image-04.webp'
import cameFive from './assets/came/image-06.webp'

import cameVideoOne from './assets/came/video-02.mp4'
import cameVideoTwo from './assets/came/video-03.mp4'

import studyOne from './assets/visual-laboratory/study-01.webp'
import studyTwo from './assets/visual-laboratory/study-02.webp'
import studyThree from './assets/visual-laboratory/study-03.webp'
import studyFour from './assets/visual-laboratory/study-04.webp'
import studyFive from './assets/visual-laboratory/study-05.webp'
import studySix from './assets/visual-laboratory/study-06.webp'
import studySeven from './assets/visual-laboratory/study-07.webp'
import studyEight from './assets/visual-laboratory/study-08.webp'
import studyNine from './assets/visual-laboratory/study-09.webp'
import studyTen from './assets/visual-laboratory/study-10.webp'

type CaseStudiesProps = {
  onBackToArchive: () => void
}

const CaseStudies = ({ onBackToArchive }: CaseStudiesProps) => {
  const openingRef = useRef<HTMLElement>(null)
  const archiveRef = useRef<HTMLElement>(null)



// =========================================
// MAIN SCROLL EXPERIENCE
// =========================================

useEffect(() => {
  const opening = openingRef.current
  const archive = archiveRef.current

  if (!opening || !archive) return

  const clamp = (value: number) =>
    Math.min(1, Math.max(0, value))

  let archiveTop =
    archive.getBoundingClientRect().top + window.scrollY

  const handleScroll = () => {
    const viewportHeight = window.innerHeight || 1
    const scrollY = window.scrollY

    // OPENING TRANSITION
    const openingProgress = clamp(
      scrollY / viewportHeight
    )

    opening.style.setProperty(
      '--opening-progress',
      String(openingProgress)
    )

    // ARCHIVE PROGRESS
    const archiveProgress =
      ((scrollY - archiveTop) / viewportHeight) * 100

    // RESPONSIVE TIMINGS
    const isMobile = window.matchMedia(
      '(max-width: 768px)'
    ).matches

    const fadeOutStart = isMobile ? 735 : 710
    const fadeOutEnd = isMobile ? 800 : 755

    const fadeInStart = isMobile ? 800 : 755
    const fadeInEnd = isMobile ? 845 : 800

    // STUDY 01
    const studyOneProgress = clamp(
      (archiveProgress - fadeOutStart) /
      (fadeOutEnd - fadeOutStart)
    )

    archive.style.setProperty(
      '--study-one-opacity',
      String(1 - studyOneProgress)
    )

    // STUDY 02
    const studyTwoProgress = clamp(
      (archiveProgress - fadeInStart) /
      (fadeInEnd - fadeInStart)
    )

    archive.style.setProperty(
      '--study-two-opacity',
      String(studyTwoProgress)
    )

    // STUDY 03
    const studyThreeStart = isMobile ? 1075 : 950
    const studyThreeEnd = isMobile ? 1110 : 985

    const studyThreeProgress = clamp(
      (archiveProgress - studyThreeStart) /
      (studyThreeEnd - studyThreeStart)
    )

    archive.style.setProperty(
      '--study-three-opacity',
      String(studyThreeProgress)
    )

    // STUDY 04 — THE EMERGENCE
    const studyFourStart = isMobile ? 1200 : 1050
    const studyFourEnd = isMobile ? 1650 : 1550

    const studyFourProgress = clamp(
      (archiveProgress - studyFourStart) /
      (studyFourEnd - studyFourStart)
    )

    archive.style.setProperty(
      '--study-four-progress',
      String(studyFourProgress)
    )

    const reveal = (start: number, end: number) =>
      clamp(
        (studyFourProgress - start) / (end - start)
      )

    archive.style.setProperty(
      '--thought-one-opacity',
      String(reveal(0.12, 0.22))
    )

    archive.style.setProperty(
      '--thought-two-opacity',
      String(reveal(0.30, 0.42))
    )

    archive.style.setProperty(
      '--thought-three-opacity',
      String(reveal(0.50, 0.62))
    )

    archive.style.setProperty(
      '--thought-four-opacity',
      String(reveal(0.70, 0.84))
    )

    archive.style.setProperty(
      '--emergence-index-opacity',
      String(reveal(0.04, 0.12))
    )
  }

  const handleResize = () => {
    archiveTop =
      archive.getBoundingClientRect().top + window.scrollY

    handleScroll()
  }

  window.addEventListener('scroll', handleScroll, {
    passive: true,
  })

  window.addEventListener('resize', handleResize)

  handleScroll()

  return () => {
    window.removeEventListener('scroll', handleScroll)
    window.removeEventListener('resize', handleResize)
  }
}, [])



// =========================================
// CINEMATIC RETURN TO ARCHIVE
// =========================================

useEffect(() => {
  let redirectTimer: ReturnType<typeof setTimeout> | null = null
  let navigationTimer: ReturnType<typeof setTimeout> | null = null

  let isTransitioning = false

  const handlePortfolioReturn = () => {
    const scrollPosition = window.scrollY + window.innerHeight
    const pageHeight = document.documentElement.scrollHeight
    const reachedEnd = scrollPosition >= pageHeight - 3

    if (reachedEnd && !redirectTimer && !isTransitioning) {
      redirectTimer = setTimeout(() => {
        isTransitioning = true

        const transition = document.querySelector(
          '.portfolio-exit-transition',
        )

        transition?.classList.add('is-active')

        navigationTimer = setTimeout(() => {
          onBackToArchive()
        }, 1800)
      }, 2000)
    }

    if (!reachedEnd && !isTransitioning) {
      if (redirectTimer) {
        clearTimeout(redirectTimer)
        redirectTimer = null
      }
    }
  }

  window.addEventListener('scroll', handlePortfolioReturn, {
    passive: true,
  })

  return () => {
    window.removeEventListener('scroll', handlePortfolioReturn)

    if (redirectTimer) {
      clearTimeout(redirectTimer)
    }

    if (navigationTimer) {
      clearTimeout(navigationTimer)
    }
  }
}, [onBackToArchive])




 return (
  <>
    {/* CINEMATIC RETURN TRANSITION */}
    <div className="portfolio-exit-transition" />

    <main className="case-studies-page">

      <section className="case-opening" ref={openingRef}>

        {/* BACKGROUND PHOTOGRAPHS */}

        <div className="case-opening-image-primary" />

        <div className="case-opening-image-secondary" />

        <div className="case-opening-overlay" />

        {/* WORDMARK */}

        <div className="case-opening-wordmark">
          <span className="case-opening-index">
            01 / VISUAL ARCHIVE
          </span>

          <h1 className="case-opening-title">
            case studies
          </h1>
        </div>

        {/* MOTTO */}

        <div className="case-opening-motto">
          <span className="case-opening-motto-index">
            A NOTE ON VISUAL IDENTITY
          </span>

          <p>
            sometimes, perfection and minimalism
            <br />
            are the enemy of visual identity.
          </p>
        </div>

        {/* SCROLL INDICATOR */}

        <div className="case-opening-scroll">
          <span>SCROLL TO DISTORT</span>

          <span className="case-opening-scroll-line" />
        </div>

        <span className="case-opening-coordinate">
          00 — 01
        </span>

      </section>

      <section className="case-archive-intro">
        <span>AN UNFINISHED VISUAL ARCHIVE</span>
      </section>


<section className="pairis-archive" ref={archiveRef}>

  <span className="pairis-index">
    FRAGMENT / PAIRIS
  </span>

  <div className="pairis-image pairis-image-one">
    <img src={pairisOne} alt="PAIRIS visual experiment 01" />
  </div>

  <div className="pairis-image pairis-image-two">
    <img src={pairisTwo} alt="PAIRIS visual experiment 02" />
  </div>

  <div className="experiment-image experiment-image-one">
  <img src={experimentOne} alt="Experimental visual study 01" />
</div>

  <div className="pairis-image pairis-image-three">
    <img src={pairisThree} alt="PAIRIS visual experiment 03" />
  </div>

  <div className="experiment-image experiment-image-two">
  <img src={experimentTwo} alt="Experimental visual study 02" />
</div>

  <div className="pairis-image pairis-image-four">
    <img src={pairisFour} alt="PAIRIS visual experiment 04" />
  </div>

  {/* PAIRIS EDITORIAL STATEMENTS */}

<div className="pairis-statement pairis-statement-philosophy">
  <span className="pairis-statement-index">A CREATIVE POSITION</span>
  <p>
    somewhere between misalignment and imperfection,
    something more artistic begins to exist.
  </p>
</div>


<div className="pairis-statement pairis-statement-identity">
  <span className="pairis-statement-index">THE PAIRIS IDENTITY</span>
  <p>
    PAIRIS explores a quieter expression of contemporary luxury,
    built around clarity, restraint and refinement. Its visual identity
    embraces clean compositions, considered proportions, subtle details
    and understated elegance. Minimalism is not treated as an absence
    of expression, but as a deliberate way of creating meaning — where
    every element has a purpose and nothing needs to compete for attention.
  </p>
</div>

<div className="pairis-statement pairis-statement-motto">
  <span className="pairis-statement-index">A SHARED PERCEPTION</span>
  <p>
    two distinct identities, one shared perception —
    brought together through the language of art.
  </p>
</div>

{/* MADASCAR — RESORT VISUAL FRAGMENTS */}

<div className="madascar-image madascar-image-one">
  <img src={madascarOne} alt="MADASCAR resort visual 01" loading="lazy" />
</div>

<div className="madascar-image madascar-image-two">
  <img src={madascarTwo} alt="MADASCAR resort visual 02" loading="lazy" />
</div>

<div className="madascar-video madascar-video-one">
  <video
    src={campaignOne}
    autoPlay
    muted
    loop
    playsInline
    preload="metadata"
  />
</div>

<div className="madascar-image madascar-image-three">
  <img src={madascarThree} alt="MADASCAR resort visual 03" loading="lazy" />
</div>

<div className="madascar-image madascar-image-four">
  <img src={madascarFour} alt="MADASCAR resort visual 04" loading="lazy" />
</div>

<div className="madascar-image madascar-image-five">
  <img src={madascarFive} alt="MADASCAR resort visual 05" loading="lazy" />
</div>

<div className="madascar-video madascar-video-two">
  <video
    src={campaignTwo}
    autoPlay
    muted
    loop
    playsInline
    preload="metadata"
  />
</div>

<div className="madascar-image madascar-image-six">
  <img src={madascarSix} alt="MADASCAR resort visual 06" loading="lazy" />
</div>

{/* MADASCAR — VISUAL IDENTITY */}

<div className="madascar-identity">
  <span className="madascar-identity-index">
    MADASCAR / VISUAL IDENTITY
  </span>

  <p>
    MADASCAr'S is a conceptual exploration between high-end hospitality and the natural environment, wuth a sudden twist when the hotel group operates as independent entities, each with its own unique identity and character. The visual identity is designed to reflect the individuality of each property while maintaining a cohesive brand image across the group.
  </p>
</div>

<div className="madascar-image madascar-image-seven">
  <img src={madascarSeven} alt="MADASCAR resort visual 07" loading="lazy" />
</div>

{/* CAME — SENSORY VISUAL ARCHIVE */}

<div className="came-image came-image-one">
  <img src={cameOne} alt="CAME visual study 01" loading="lazy" />
</div>

<div className="came-image came-image-two">
  <img src={cameTwo} alt="CAME visual study 02" loading="lazy" />
</div>

<div className="came-video came-video-one">
  <video
    src={cameVideoOne}
    autoPlay
    muted
    loop
    playsInline
    preload="metadata"
  />
</div>

<div className="came-image came-image-three">
  <img src={cameThree} alt="CAME visual study 03" loading="lazy" />
</div>

<div className="came-image came-image-four">
  <img src={cameFour} alt="CAME visual study 04" loading="lazy" />
</div>

<div className="came-video came-video-two">
  <video
    src={cameVideoTwo}
    autoPlay
    muted
    loop
    playsInline
    preload="metadata"
  />
</div>

<div className="came-image came-image-five">
  <img src={cameFive} alt="CAME visual study 05" loading="lazy" />
</div>

<div className="came-identity">
  <span className="came-identity-index">
    CAME / SENSORY IDENTITY
  </span>
  <p>
    beauty is not always something to be seen.
    sometimes, it is something to be felt.
  </p>
</div>

{/* =========================================
    VISUAL LABORATORY — STUDY 01
========================================= */}

<div className="laboratory-intro">
  <span className="laboratory-index">
    CAME STUDIO / VISUAL LABORATORY
  </span>

  <h2>
    the eye doesn't
    <br />
    follow rules.
  </h2>

  <p>
    an exploration of visual hierarchy,
    scale, contrast and composition.
  </p>
</div>

{/* DOMINANT IMAGE */}

<div className="laboratory-image laboratory-image-one">
  <img src={studyOne} alt="Visual hierarchy study — dominant composition" loading="lazy" />
  <span>01 / SCALE</span>
</div>

{/* COMPETING IMAGES */}

<div className="laboratory-image laboratory-image-two">
  <img src={studyTwo} alt="Monochromatic composition study 02" loading="lazy" />
</div>

<div className="laboratory-image laboratory-image-three">
  <img src={studyThree} alt="Monochromatic composition study 03" loading="lazy" />
</div>

{/* FRAGMENTS */}

<div className="laboratory-image laboratory-image-four">
  <img src={studyFour} alt="Visual fragmentation study 04" loading="lazy" />
</div>

<div className="laboratory-image laboratory-image-five">
  <img src={studyFive} alt="Visual fragmentation study 05" loading="lazy" />
</div>

<div className="laboratory-image laboratory-image-six">
  <img src={studySix} alt="Visual fragmentation study 06" loading="lazy" />
</div>

{/* NARROW CROPS */}

<div className="laboratory-image laboratory-image-seven">
  <img src={studySeven} alt="Experimental image crop 07" loading="lazy" />
</div>

<div className="laboratory-image laboratory-image-eight">
  <img src={studyEight} alt="Experimental image crop 08" loading="lazy" />
</div>

{/* SMALL VISUAL INTERRUPTIONS */}

<div className="laboratory-image laboratory-image-nine">
  <img src={studyNine} alt="Visual interruption study 09" loading="lazy" />
</div>

<div className="laboratory-image laboratory-image-ten">
  <img src={studyTen} alt="Visual interruption study 10" loading="lazy" />
</div>

{/* DESIGN OBSERVATIONS */}

<div className="laboratory-note laboratory-note-one">
  <span>OBSERVATION / 001</span>
  <p>
    visual weight is not determined by size alone.
  </p>
</div>

<div className="laboratory-note laboratory-note-two">
  <span>OBSERVATION / 002</span>
  <p>
    the eye notices difference before similarity.
  </p>
</div>

<div className="laboratory-note laboratory-note-three">
  <span>OBSERVATION / 003</span>
  <p>
    negative space is an active compositional element.
  </p>
</div>

<div className="laboratory-note laboratory-note-four">
  <span>OBSERVATION / 004</span>
  <p>
    what remains unseen can be as expressive as what is shown.
  </p>
</div>

<div className="laboratory-end">
  <span>END OF EXPERIMENT / 001</span>
  <p>composition is a relationship, not a formula.</p>
</div>
{/* =========================================
    VISUAL LABORATORY — STUDY 02
    TYPOGRAPHY & LETTERFORM EXPLORATION
========================================= */}

<div className="type-study">

  <div className="type-study-intro">
    <span>VISUAL LABORATORY / EXPERIMENT 002</span>
    <p>THE PERSONALITY OF TYPE</p>
  </div>

  <div className="type-study-heading">
    <span>type is</span>
    <h2>not silent.</h2>
  </div>

  {/* SERIF SPECIMEN */}

  <div className="type-specimen type-serif">
    <span>01 / SERIF</span>
    <p>Elegance</p>
    <small>HERITAGE / EXPRESSION / REFINEMENT</small>
  </div>

  {/* SANS SERIF SPECIMEN */}

  <div className="type-specimen type-sans">
    <span>02 / SANS SERIF</span>
    <p>MODERNITY</p>
    <small>CLARITY / PRECISION / FUNCTION</small>
  </div>

  {/* LETTER SPACING */}

  <div className="type-spacing">
    <span>03 / LETTER SPACING</span>
    <p>SPACING</p>
    <small>RHYTHM CHANGES PERCEPTION.</small>
  </div>

  {/* TYPOGRAPHIC CONTRAST */}

  <div className="type-contrast">
    <span>04 / CONTRAST</span>
    <p className="type-contrast-light">Different</p>
    <p className="type-contrast-heavy">voices.</p>
  </div>

  {/* OVERSIZED LETTERFORM */}

  <div className="type-letterform">
    <span>05 / LETTERFORM STUDY</span>
    <p>Aa</p>
  </div>

  {/* EDITORIAL OBSERVATIONS */}

  <div className="type-note type-note-one">
    <span>OBSERVATION / 001</span>
    <p>a typeface communicates before the words are read.</p>
  </div>

  <div className="type-note type-note-two">
    <span>OBSERVATION / 002</span>
    <p>contrast creates hierarchy. pairing creates personality.</p>
  </div>

  <div className="type-note type-note-three">
    <span>OBSERVATION / 003</span>
    <p>letter spacing changes the perceived rhythm of a word.</p>
  </div>

  <div className="type-study-end">
    <span>END OF EXPERIMENT / 002</span>
    <p>different voices. one identity.</p>
  </div>

  
</div> {/* CLOSE STUDY 02 */}


{/* =========================================
    VISUAL LABORATORY — STUDY 03
    COLOUR EXPLORATION
========================================= */}

<div className="colour-study">

  <div className="colour-study-heading">
    <span>VISUAL LABORATORY / 003</span>
    <h2>learning colour.</h2>
  </div>

  <div className="colour-study-fragments">
    <span className="colour-fragment fragment-wine"></span>
    <span className="colour-fragment fragment-olive"></span>
    <span className="colour-fragment fragment-stone"></span>
    <span className="colour-fragment fragment-espresso"></span>
  </div>

  <div className="colour-study-reflection">
    <span>AN ONGOING EXPLORATION</span>
    <p>
      i will be honest, i still don't fully understand how colour
      composition and relationships work. i'm still learning which
      colours complement one another, which combinations create
      contrast, and how to bring them together to create a unified
      and sophisticated experience for the user.
    </p>
  </div>

  <div className="colour-study-end">
    <span>END OF EXPERIMENT / 003</span>
    <p>understanding through exploration.</p>
  </div>

</div>


<section className="identity-emergence">
  <div className="identity-emergence-stage">

    <span className="emergence-index">
      AN EXPRESSION IN PROGRESS / 004
    </span>

    <p className="emergence-thought emergence-thought-one">
      you don't have to be a creative director
      <br />
      to understand everything.
    </p>

    <p className="emergence-thought emergence-thought-two">
      sometimes, the visual identity
      is already present in your head.
    </p>

    <p className="emergence-thought emergence-thought-three">
      you just need to work.
      experiment. question. create.
    </p>

    <p className="emergence-thought emergence-thought-four">
      until your visual identity
      begins to speak in your own language.
    </p>

    <span className="emergence-coordinate">
      A PERSONAL EXPLORATION — 004
    </span>

  </div>

</section>



  <span className="pairis-coordinate pairis-coordinate-one">
    P—01
  </span>

  <span className="pairis-coordinate pairis-coordinate-two">
    IMAGE / STUDY
  </span>

</section>


    </main>
  </>
  )
}

export default CaseStudies

