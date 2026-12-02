import './Contact.css'
import behanceLogo from './assets/logos/behance.svg'
import linkedinLogo from './assets/logos/linkedin.svg'
import fiverrLogo from './assets/logos/fiverr.svg'
import instagramLogo from './assets/logos/instagram.svg'
import gmailLogo from './assets/logos/gmail.svg'

type ContactProps = {
  onBackToArchive: () => void
}

const profiles = [
  { name: 'Behance', href: 'https://www.behance.net/shreyashsharma22', image: behanceLogo },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/shreyashsarma/', image: linkedinLogo },
  { name: 'Fiverr', href: 'https://www.fiverr.com/', image: fiverrLogo },
  { name: 'Instagram', href: 'https://www.instagram.com/shreyashsarma', image: instagramLogo },
]

function Contact({ onBackToArchive }: ContactProps) {
  return (
    <main className="contact-page">
      <section className="contact-welcome" aria-label="CAME Studio">
        <button
          className="contact-exit"
          type="button"
          onClick={onBackToArchive}
          aria-label="Back to portfolio"
        >
          ×
        </button>
        <h1 className="contact-wordmark">came.studio</h1>
        <a className="contact-scroll" href="#contact-links" aria-label="Scroll to social links">
          ↓
        </a>
      </section>

      <section className="contact-links-section" id="contact-links" aria-label="Social profiles">
        <nav className="contact-links" aria-label="CAME Studio social profiles">
          {profiles.map((profile) => (
            <a
              key={profile.name}
              className="contact-profile"
              href={profile.href}
              target="_blank"
              rel="noreferrer"
              aria-label={profile.name}
            >
              <img src={profile.image} alt="" />
            </a>
          ))}

          <a
            className="contact-profile"
            href="https://github.com/shreyashsarma"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.75-1.32-3.75-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.61 1.21 3.25.92.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.23-5.1 5.5.4.34.76 1.02.76 2.06v3.11c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
            </svg>
          </a>

          <a className="contact-profile" href="mailto:deadpoison75@gmail.com" aria-label="Email CAME Studio">
            <img src={gmailLogo} alt="" />
          </a>
        </nav>
      </section>

      <section className="contact-pronunciation" aria-label="How to pronounce CAME">
        <p>I know you pronounced it wrong from the beginning.</p>
        <h2>It’s <span>kam.</span> That’s it.</h2>
      </section>
    </main>
  )
}

export default Contact
