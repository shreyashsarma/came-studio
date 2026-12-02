
import { useEffect, useState } from 'react'
import './EntryPage.css'

type EntryPageProps = {
  onComplete: () => void
}

function EntryPage({ onComplete }: EntryPageProps) {
  const [isLeaving, setIsLeaving] = useState(false)

  useEffect(() => {
    const revealDuration = 650
    const holdDuration = 3000
    const transitionDuration = 600

    const revealTimer = window.setTimeout(() => {
      setIsLeaving(true)
    }, revealDuration + holdDuration)

    const completeTimer = window.setTimeout(() => {
      onComplete()
    }, revealDuration + holdDuration + transitionDuration)

    return () => {
      window.clearTimeout(revealTimer)
      window.clearTimeout(completeTimer)
    }
  }, [onComplete])

  return (
    <main className={`entry-screen ${isLeaving ? 'is-leaving' : ''}`}>
      <div className="entry-composition">
        <h1 className="entry-wordmark">
          came.studio
        </h1>

        <p className="entry-pronunciation">
          [ kam ]
        </p>
      </div>
    </main>
  )
}

export default EntryPage
