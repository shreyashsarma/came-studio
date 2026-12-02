
import './SelectedWorks.css'

import valentineImage from './assets/images/valentine_campaign.png'
import madascarImage from './assets/images/madascar_campaign.png'
import pairisImage from './assets/images/pairis.webp'
import aletheImage from './assets/images/alethe.png'
import mauritiussImage from './assets/images/mauritiuss.png'
import cameImage from './assets/images/came01.webp'

type SelectedWorksProps = {
  onBackToArchive: () => void
  onOpenPairis: () => void
  onOpenMauritiuss: () => void
  onOpenCame: () => void
  onOpenValentine: () => void
}

const projects = [
  {
    className: 'project-pairis',
    image: pairisImage,
    label: 'PAIRIS project',
  },
  {
    className: 'project-mauritiuss',
    image: mauritiussImage,
    label: 'MAURITIUSS project',
  },
  {
    className: 'project-came',
    image: cameImage,
    label: 'CAME project',
  },
  {
    className: 'project-valentine',
    image: valentineImage,
    label: 'VALENTINE project',
  },
  {
    className: 'project-madascar',
    image: madascarImage,
    label: 'MADASCAR project',
  },
  {
    className: 'project-alethe',
    image: aletheImage,
    label: 'ALÉTHÉ project',
  },
]

function SelectedWorks({
  onBackToArchive,
  onOpenPairis,
  onOpenMauritiuss,
  onOpenCame,
  onOpenValentine,
}: SelectedWorksProps) {
  return (
    <main className="selected-works-page">
      <section className="selected-works-hero">
        <div className="selected-works-background" />

        <div className="selected-works-intro">
          <h1>
            <button
              type="button"
              className="selected-works-home"
              onClick={onBackToArchive}
              aria-label="Return to CAME Studio portfolio"
            >
              came.studio
            </button>
          </h1>
          <p>presents</p>
        </div>

        <div className="selected-works-scroll" aria-hidden="true">
          <span />
        </div>
      </section>

      <section className="projects-archive">
        <div className="projects-grid">
          {projects.map((project) => {
            const isPairis = project.className === 'project-pairis'
            const isMauritiuss = project.className === 'project-mauritiuss'
            const isCame = project.className === 'project-came'
            const isValentine = project.className === 'project-valentine'

            return (
              <article
                className={`project-item ${project.className}`}
                key={project.className}
              >
                <button
                  type="button"
                  className="project-image"
                  style={{
                    backgroundImage: `url("${project.image}")`,
                  }}
                  onClick={
                    isPairis
                      ? onOpenPairis
                      : isMauritiuss
                        ? onOpenMauritiuss
                        : isCame
                          ? onOpenCame
                          : isValentine
                            ? onOpenValentine
                            : undefined
                  }
                  aria-label={`Open ${project.label}`}
                  tabIndex={
                    isPairis || isMauritiuss || isCame || isValentine
                      ? 0
                      : -1
                  }
                />
              </article>
            )
          })}
        </div>
      </section>
    </main>
  )
}

export default SelectedWorks
