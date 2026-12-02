import './StudioPrinciples.css'

type StudioPrinciplesProps = {
  onBackToArchive: () => void
}

function StudioPrinciples({ onBackToArchive }: StudioPrinciplesProps) {
  return (
    <main className="principles-page">
      <button
        className="principles-back"
        type="button"
        onClick={onBackToArchive}
        aria-label="Back to selected works"
      >
        <span aria-hidden="true">←</span>
        <span>Selected works</span>
      </button>

      <div className="principles-fixed-wordmark" aria-hidden="true">
        <span>studio</span>
        <span>principles</span>
      </div>

      <div className="principles-content">
        <header className="principles-intro">
          <p className="principles-intro-label">CAME STUDIO</p>
          <p className="principles-intro-statement">
            a practice of reduction. every decision stays until it earns its place.
          </p>
        </header>

        <section className="principles-section">
          <h2>What matters</h2>
          <p>
            we remove what does not serve the idea. each brand is approached as
            its own system, built on clarity, restraint and a distinct point of view.
          </p>
        </section>

        <section className="principles-section">
          <h2>Ideas take form</h2>
          <p>
            type, space, colour and material are treated as structure. every
            element is deliberate; nothing is added for effect alone.
          </p>
        </section>

        <section className="principles-section">
          <h2>Thought into form</h2>
          <p>
            research. direction. design. refinement. decisions are tested against
            the brief until the outcome is clear and complete.
          </p>
        </section>

        <section className="principles-section">
          <h2>Made with meaning</h2>
          <p>
            direct communication and considered feedback keep the work focused.
            the process is collaborative, structured and built around a shared aim.
          </p>
        </section>

        <footer className="principles-closing">
          <span className="principles-pronunciation">kam</span>
          <span className="principles-closing-wordmark">came.studio</span>
        </footer>
      </div>
    </main>
  )
}

export default StudioPrinciples
