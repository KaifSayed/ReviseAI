import { useState, useEffect } from 'react'
import DownloadIcon from '@mui/icons-material/Download'
import HelpOutlineIcon from '@mui/icons-material/HelpOutline'
import SentimentSatisfiedIcon from '@mui/icons-material/SentimentSatisfied'
import TrackChangesIcon from '@mui/icons-material/TrackChanges'
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import TimerIcon from '@mui/icons-material/Timer'
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents'

function Quiz({ questions, onDifficultyChange }) {
  const [difficulty, setDifficulty] = useState('medium')
  const [selectedAnswers, setSelectedAnswers] = useState({})
  const [showResults, setShowResults] = useState(false)
  const [timeLeft, setTimeLeft] = useState(300) // 5 minutes
  const [timerActive, setTimerActive] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [bestScore, setBestScore] = useState(0)

  // Load best score from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('bestScore')
    if (saved) setBestScore(parseInt(saved))
  }, [])

  // Timer countdown
  useEffect(() => {
    if (timerActive && timeLeft > 0 && !showResults) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    }
    if (timeLeft === 0 && !showResults) {
      handleSubmit()
    }
  }, [timerActive, timeLeft, showResults])

  // Start timer when questions load
  useEffect(() => {
    if (questions && questions.length > 0) {
      setTimeLeft(300)
      setTimerActive(true)
      setShowResults(false)
      setSelectedAnswers({})
    }
  }, [questions])

  const handleDifficultyChange = (newDifficulty) => {
    setDifficulty(newDifficulty)
    setSelectedAnswers({})
    setShowResults(false)
    setTimeLeft(300)
    setTimerActive(true)
    if (onDifficultyChange) {
      onDifficultyChange(newDifficulty)
    }
  }

  const handleAnswerSelect = (questionIndex, optionIndex) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [questionIndex]: optionIndex
    })
  }

  const handleSubmit = () => {
    setShowResults(true)
    setTimerActive(false)
    
    const score = calculateScore()
    const total = questions?.length || 0
    
    // Save best score
    if (score > bestScore) {
      setBestScore(score)
      localStorage.setItem('bestScore', score.toString())
    }
    
    // Show confetti on perfect score
    if (score === total && total > 0) {
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 3000)
    }
  }

  const calculateScore = () => {
    if (!questions) return 0
    let correct = 0
    questions.forEach((q, index) => {
      if (selectedAnswers[index] === q.correctAnswer) {
        correct++
      }
    })
    return correct
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const styles = {
    quiz: {
      padding: '20px',
      position: 'relative'
    },
    quizHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px',
      flexWrap: 'wrap',
      gap: '10px'
    },
    timerBox: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '10px 20px',
      background: timeLeft < 60 ? '#fee' : '#f0f4ff',
      borderRadius: '8px',
      fontSize: '18px',
      fontWeight: '600',
      color: timeLeft < 60 ? '#c00' : '#667eea'
    },
    bestScoreBox: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '10px 20px',
      background: '#fff3cd',
      borderRadius: '8px',
      fontSize: '16px',
      fontWeight: '600',
      color: '#856404'
    },
    quizActions: {
      display: 'flex',
      gap: '10px'
    },
    downloadBtn: {
      background: 'white',
      border: '1px solid #e0e0e0',
      padding: '8px 16px',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '14px',
      transition: 'all 0.2s'
    },
    difficultySelector: {
      display: 'flex',
      gap: '10px',
      marginBottom: '30px'
    },
    difficultyBtn: {
      flex: 1,
      padding: '10px',
      border: '2px solid #e0e0e0',
      background: 'white',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '14px',
      transition: 'all 0.2s'
    },
    difficultyBtnActive: {
      background: '#667eea',
      color: 'white',
      borderColor: '#667eea'
    },
    questions: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px'
    },
    questionCard: {
      background: '#f9f9f9',
      padding: '20px',
      borderRadius: '12px'
    },
    questionHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      marginBottom: '15px'
    },
    options: {
      display: 'flex',
      flexDirection: 'column',
      gap: '10px'
    },
    option: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      padding: '12px',
      background: 'white',
      borderRadius: '8px',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    confetti: {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      zIndex: 9999
    }
  }

  return (
    <div style={styles.quiz}>
      {showConfetti && (
        <div style={styles.confetti}>
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: `${Math.random() * 100}%`,
                top: '-10px',
                width: '10px',
                height: '10px',
                background: ['#667eea', '#f093fb', '#4facfe', '#43e97b', '#fa709a'][Math.floor(Math.random() * 5)],
                animation: `fall ${2 + Math.random() * 2}s linear`,
                opacity: 0
              }}
            />
          ))}
          <style>{`
            @keyframes fall {
              to {
                top: 100%;
                opacity: 1;
              }
            }
          `}</style>
        </div>
      )}

      <div style={styles.quizHeader}>
        <h2>Quiz</h2>
        <div style={{display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap'}}>
          {timerActive && (
            <div style={styles.timerBox}>
              <TimerIcon /> {formatTime(timeLeft)}
            </div>
          )}
          {bestScore > 0 && (
            <div style={styles.bestScoreBox}>
              <EmojiEventsIcon /> Best: {bestScore}
            </div>
          )}
        </div>
      </div>

      <div style={styles.difficultySelector}>
        <button 
          style={{...styles.difficultyBtn, ...(difficulty === 'easy' ? styles.difficultyBtnActive : {}), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'}}
          onClick={() => handleDifficultyChange('easy')}
        >
          <SentimentSatisfiedIcon sx={{ fontSize: 18 }} /> Easy
        </button>
        <button 
          style={{...styles.difficultyBtn, ...(difficulty === 'medium' ? styles.difficultyBtnActive : {}), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'}}
          onClick={() => handleDifficultyChange('medium')}
        >
          <TrackChangesIcon sx={{ fontSize: 18 }} /> Medium
        </button>
        <button 
          style={{...styles.difficultyBtn, ...(difficulty === 'hard' ? styles.difficultyBtnActive : {}), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'}}
          onClick={() => handleDifficultyChange('hard')}
        >
          <LocalFireDepartmentIcon sx={{ fontSize: 18 }} /> Hard
        </button>
      </div>

      <div style={styles.questions}>
        {questions?.map((q, index) => (
          <div key={index} style={styles.questionCard}>
            <div style={styles.questionHeader}>
              <HelpOutlineIcon sx={{ fontSize: 24, color: '#667eea' }} />
              <h3 style={{flex: 1, fontSize: '16px', color: '#333', fontWeight: '600'}}>
                Question {index + 1}: {q.question}
              </h3>
            </div>
            <div style={styles.options}>
              {q.options.map((option, i) => {
                const isSelected = selectedAnswers[index] === i
                const isCorrect = q.correctAnswer === i
                const showCorrect = showResults && isCorrect
                const showWrong = showResults && isSelected && !isCorrect
                
                return (
                  <label 
                    key={i} 
                    style={{
                      ...styles.option,
                      background: showCorrect ? '#d4edda' : showWrong ? '#f8d7da' : isSelected ? '#e3f2fd' : 'white',
                      borderLeft: showCorrect ? '4px solid #28a745' : showWrong ? '4px solid #dc3545' : isSelected ? '4px solid #667eea' : 'none',
                      cursor: showResults ? 'default' : 'pointer'
                    }}
                    onClick={() => !showResults && handleAnswerSelect(index, i)}
                  >
                    <input 
                      type="radio" 
                      name={`question-${index}`}
                      checked={isSelected}
                      onChange={() => !showResults && handleAnswerSelect(index, i)}
                      style={{cursor: showResults ? 'default' : 'pointer'}}
                      disabled={showResults}
                    />
                    <span style={{flex: 1}}>{option}</span>
                    {showCorrect && <CheckCircleIcon sx={{ fontSize: 20, color: '#28a745' }} />}
                  </label>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      {questions && questions.length > 0 && (
        <div style={{marginTop: '30px', textAlign: 'center'}}>
          {!showResults ? (
            <button 
              style={{
                padding: '12px 40px',
                background: '#667eea',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onClick={handleSubmit}
            >
              Submit Quiz
            </button>
          ) : (
            <div style={{
              background: '#f0f4ff',
              padding: '20px',
              borderRadius: '12px',
              display: 'inline-block'
            }}>
              <h3 style={{margin: '0 0 10px 0', color: '#667eea'}}>
                Your Score: {calculateScore()} / {questions.length}
              </h3>
              <p style={{margin: 0, color: '#666'}}>
                {calculateScore() === questions.length ? '🎉 Perfect Score!' : 
                 calculateScore() >= questions.length * 0.7 ? '👍 Great Job!' : 
                 '💪 Keep Practicing!'}
              </p>
              <p style={{margin: '10px 0 0 0', fontSize: '14px', color: '#888'}}>
                Time taken: {formatTime(300 - timeLeft)}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default Quiz
