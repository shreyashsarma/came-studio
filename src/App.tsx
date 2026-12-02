import { useCallback, useState } from 'react'

import EntryPage from './components/EntryPage/EntryPage'
import ArchivePage from './components/ArchivePage/ArchivePage'
import SelectedWorks from './pages/SelectedWorks/SelectedWorks'
import Pairis from './pages/SelectedWorks/projects/pairis/Pairis'
import Mauritiuss from './pages/SelectedWorks/projects/mauritiuss/Mauritiuss'
import Came from './pages/SelectedWorks/projects/came/Came'
import Valentine from './pages/SelectedWorks/projects/valentine/Valentine'
import CaseStudies from './pages/CaseStudies/CaseStudies'
import StudioPrinciples from './pages/StudioPrinciples/StudioPrinciples'
import Contact from './pages/Contact/Contact'

import './App.css'

type Page =
  | 'entry'
  | 'archive'
  | 'selectedWorks'
  | 'pairis'
  | 'mauritiuss'
  | 'came'
  | 'valentine'
  | 'caseStudies'
  | 'studioPrinciples'
  | 'contact'

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('entry')

  const handleEntryComplete = useCallback(() => {
    setCurrentPage('archive')
  }, [])

  const handleOpenSelectedWorks = useCallback(() => {
    setCurrentPage('selectedWorks')
    window.scrollTo(0, 0)
  }, [])

  const handleOpenPairis = useCallback(() => {
    setCurrentPage('pairis')
    window.scrollTo(0, 0)
  }, [])

  const handleOpenMauritiuss = useCallback(() => {
    setCurrentPage('mauritiuss')
    window.scrollTo(0, 0)
  }, [])

  const handleOpenCame = useCallback(() => {
    setCurrentPage('came')
    window.scrollTo(0, 0)
  }, [])

  const handleOpenValentine = useCallback(() => {
    setCurrentPage('valentine')
    window.scrollTo(0, 0)
  }, [])

  const handleBackToSelectedWorks = useCallback(() => {
    setCurrentPage('selectedWorks')
    window.scrollTo(0, 0)
  }, [])

  const handleOpenCaseStudies = useCallback(() => {
    setCurrentPage('caseStudies')
    window.scrollTo(0, 0)
  }, [])

  const handleOpenStudioPrinciples = useCallback(() => {
    setCurrentPage('studioPrinciples')
    window.scrollTo(0, 0)
  }, [])

  const handleOpenContact = useCallback(() => {
    setCurrentPage('contact')
    window.scrollTo(0, 0)
  }, [])

  const handleBackToArchive = useCallback(() => {
    setCurrentPage('archive')
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="app">
      {currentPage === 'entry' && (
        <EntryPage onComplete={handleEntryComplete} />
      )}

      {currentPage === 'archive' && (
        <ArchivePage
          onOpenSelectedWorks={handleOpenSelectedWorks}
          onOpenCaseStudies={handleOpenCaseStudies}
          onOpenStudioPrinciples={handleOpenStudioPrinciples}
          onOpenContact={handleOpenContact}
        />
      )}

      {currentPage === 'selectedWorks' && (
        <SelectedWorks
          onBackToArchive={handleBackToArchive}
          onOpenPairis={handleOpenPairis}
          onOpenMauritiuss={handleOpenMauritiuss}
          onOpenCame={handleOpenCame}
          onOpenValentine={handleOpenValentine}
        />
      )}

      {currentPage === 'pairis' && (
        <Pairis onBack={handleBackToSelectedWorks} />
      )}

      {currentPage === 'mauritiuss' && (
        <Mauritiuss onBack={handleBackToSelectedWorks} />
      )}

      {currentPage === 'came' && (
        <Came onBack={handleBackToSelectedWorks} />
      )}

      {currentPage === 'valentine' && (
        <Valentine onBack={handleBackToSelectedWorks} />
      )}

      {currentPage === 'caseStudies' && (
        <CaseStudies onBackToArchive={handleBackToArchive} />
      )}

      {currentPage === 'studioPrinciples' && (
        <StudioPrinciples onBackToArchive={handleBackToArchive} />
      )}

      {currentPage === 'contact' && (
        <Contact onBackToArchive={handleBackToArchive} />
      )}
    </div>
  )
}

export default App
