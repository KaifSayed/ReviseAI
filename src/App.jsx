import { useState } from 'react'
import Header from './components/Header'
import UploadSection from './components/UploadSection'
import TabNavigation from './components/TabNavigation'
import Summary from './components/Summary'
import Quiz from './components/Quiz'
import Notes from './components/Notes'
import Downloads from './components/Downloads'
import Sidebar from './components/Sidebar'
import { uploadPDF, generateSummary, generateNotes, generateQuiz } from './services/api'

function App() {
  const [activeTab, setActiveTab] = useState('summary')
  const [pdfUploaded, setPdfUploaded] = useState(false)
  const [pdfData, setPdfData] = useState(null)
  const [sidebarView, setSidebarView] = useState('history')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  
  // Track which content has been generated
  const [generatedContent, setGeneratedContent] = useState({
    summary: false,
    quiz: false,
    notes: false
  })

  const handlePdfUpload = async (file) => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await uploadPDF(file)
      
      if (response.success) {
        const data = response.data
        
        // Check if AI generation succeeded
        if (data.summary && data.quiz && data.notes) {
          // All content generated successfully
          setPdfData({
            name: data.filename,
            wordCount: data.wordCount,
            readingTime: data.readingTime,
            summary: data.summary,
            keywords: data.keywords,
            quiz: data.quiz,
            notes: data.notes,
            fullText: null
          })
          setPdfUploaded(true)
          setGeneratedContent({ summary: true, quiz: true, notes: true })
          setActiveTab('summary')
        } else if (data.fullText) {
          // AI generation failed, but we have text - use fallback
          console.log('AI generation failed during upload, will generate on-demand')
          setPdfData({
            name: data.filename,
            wordCount: data.wordCount,
            readingTime: data.readingTime,
            fullText: data.fullText,
            summary: null,
            quiz: null,
            notes: null,
            keywords: []
          })
          setPdfUploaded(true)
          setGeneratedContent({ summary: false, quiz: false, notes: false })
          // Show warning but don't block
          if (data.aiError) {
            setError(`Note: AI generation will happen when you click each tab. (${data.aiError})`)
          }
        } else {
          throw new Error('Invalid response from server')
        }
      }
    } catch (err) {
      setError('Failed to process PDF. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleTabChange = async (tab) => {
    setActiveTab(tab)
    
    // If content not generated yet, generate on-demand (fallback mode)
    if (tab === 'summary' && !generatedContent.summary && pdfData?.fullText) {
      await loadSummary()
    } else if (tab === 'quiz' && !generatedContent.quiz && pdfData?.fullText) {
      await loadQuiz('medium')
    } else if (tab === 'notes' && !generatedContent.notes && pdfData?.fullText) {
      await loadNotes()
    }
  }

  const loadSummary = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await generateSummary(pdfData.fullText)
      if (response.success) {
        setPdfData(prev => ({
          ...prev,
          summary: response.summary,
          keywords: response.keywords
        }))
        setGeneratedContent(prev => ({ ...prev, summary: true }))
      }
    } catch (err) {
      setError('Failed to generate summary. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const loadQuiz = async (difficulty) => {
    setLoading(true)
    setError(null)
    try {
      const response = await generateQuiz(pdfData.fullText, difficulty)
      if (response.success) {
        setPdfData(prev => ({
          ...prev,
          quiz: response.quiz
        }))
        setGeneratedContent(prev => ({ ...prev, quiz: true }))
      }
    } catch (err) {
      setError('Failed to generate quiz. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const loadNotes = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await generateNotes(pdfData.fullText)
      if (response.success) {
        setPdfData(prev => ({
          ...prev,
          notes: response.notes
        }))
        setGeneratedContent(prev => ({ ...prev, notes: true }))
      }
    } catch (err) {
      setError('Failed to generate notes. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleDifficultyChange = async (difficulty) => {
    if (!pdfData) return
    
    setLoading(true)
    setError(null)
    try {
      // Use fullText if available, otherwise use summary+notes
      const text = pdfData.fullText || (pdfData.summary + ' ' + pdfData.notes)
      const response = await generateQuiz(text, difficulty)
      if (response.success) {
        setPdfData(prev => ({
          ...prev,
          quiz: response.quiz
        }))
      }
    } catch (err) {
      setError('Failed to generate quiz with new difficulty. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const styles = {
    app: {
      display: 'flex',
      minHeight: '100vh',
      padding: '20px',
      gap: '20px'
    },
    mainContent: {
      flex: 1,
      background: 'white',
      borderRadius: '16px',
      padding: '30px',
      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)'
    },
    contentArea: {
      marginTop: '20px'
    }
  }

  return (
    <div style={styles.app}>
      <div style={styles.mainContent}>
        <Header />
        
        {loading && (
          <div style={{textAlign: 'center', padding: '40px'}}>
            <p>Processing PDF...</p>
          </div>
        )}
        
        {error && (
          <div style={{background: '#fee', padding: '15px', borderRadius: '8px', color: '#c00', marginBottom: '20px'}}>
            {error}
          </div>
        )}
        
        {!pdfUploaded && !loading ? (
          <UploadSection onUpload={handlePdfUpload} />
        ) : !loading && (
          <>
            <TabNavigation activeTab={activeTab} setActiveTab={handleTabChange} />
            <div style={styles.contentArea}>
              {activeTab === 'summary' && (
                generatedContent.summary ? (
                  <Summary data={pdfData} />
                ) : (
                  <div style={{textAlign: 'center', padding: '40px'}}>
                    <p>Loading summary...</p>
                  </div>
                )
              )}
              {activeTab === 'quiz' && (
                generatedContent.quiz ? (
                  <Quiz questions={pdfData?.quiz} onDifficultyChange={handleDifficultyChange} />
                ) : (
                  <div style={{textAlign: 'center', padding: '40px'}}>
                    <p>Loading quiz...</p>
                  </div>
                )
              )}
              {activeTab === 'notes' && (
                generatedContent.notes ? (
                  <Notes notes={pdfData?.notes} />
                ) : (
                  <div style={{textAlign: 'center', padding: '40px'}}>
                    <p>Loading notes...</p>
                  </div>
                )
              )}
              {activeTab === 'downloads' && <Downloads data={pdfData} />}
            </div>
          </>
        )}
      </div>
      
      <Sidebar 
        view={sidebarView} 
        setView={setSidebarView}
        keywords={pdfData?.keywords || []}
        readingTime={pdfData?.readingTime}
        wordCount={pdfData?.wordCount}
      />
    </div>
  )
}

export default App
