import { useState } from 'react'
import HistoryIcon from '@mui/icons-material/History'
import TimerIcon from '@mui/icons-material/Timer'
import LabelIcon from '@mui/icons-material/Label'
import DescriptionIcon from '@mui/icons-material/Description'
import UploadFileIcon from '@mui/icons-material/UploadFile'

function Sidebar({ view, setView, keywords, readingTime, wordCount }) {
  const [timerMinutes] = useState(25)
  const [timerRunning, setTimerRunning] = useState(false)

  const styles = {
    sidebar: {
      width: '350px',
      background: 'white',
      borderRadius: '16px',
      padding: '20px',
      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
      display: 'flex',
      flexDirection: 'column'
    },
    sidebarTabs: {
      display: 'flex',
      gap: '5px',
      marginBottom: '20px',
      background: '#f5f5f5',
      padding: '5px',
      borderRadius: '10px'
    },
    sidebarTab: {
      flex: 1,
      padding: '8px 12px',
      background: 'transparent',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '13px',
      transition: 'all 0.2s'
    },
    sidebarTabActive: {
      background: 'white',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
    },
    sidebarContent: {
      flex: 1
    },
    historyList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      marginBottom: '20px'
    },
    historyItem: {
      display: 'flex',
      gap: '12px',
      padding: '12px',
      background: '#f9f9f9',
      borderRadius: '10px',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    historyIcon: {
      fontSize: '24px'
    },
    historyInfo: {
      flex: 1
    },
    historyTitle: {
      fontWeight: '600',
      color: '#333',
      marginBottom: '4px'
    },
    historyDate: {
      fontSize: '12px',
      color: '#999'
    },
    uploadNewBtn: {
      width: '100%',
      padding: '12px',
      background: '#667eea',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      fontWeight: '600',
      transition: 'all 0.2s'
    },
    timerView: {
      textAlign: 'center'
    },
    timerDisplay: {
      margin: '30px 0'
    },
    timerCircle: {
      width: '200px',
      height: '200px',
      margin: '0 auto',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white'
    },
    timerTime: {
      fontSize: '48px',
      fontWeight: '700'
    },
    timerLabel: {
      fontSize: '14px',
      opacity: 0.9
    },
    timerControls: {
      display: 'flex',
      gap: '10px',
      justifyContent: 'center'
    },
    timerBtn: {
      padding: '10px 24px',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      fontWeight: '600',
      transition: 'all 0.2s'
    },
    timerBtnStart: {
      background: '#667eea',
      color: 'white'
    },
    timerBtnReset: {
      background: '#f0f0f0',
      color: '#666'
    },
    keywordsList: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '10px',
      marginBottom: '30px'
    },
    keywordTag: {
      padding: '8px 16px',
      background: '#f0f4ff',
      color: '#667eea',
      borderRadius: '20px',
      fontSize: '14px',
      fontWeight: '500'
    },
    readingTime: {
      padding: '15px',
      background: '#f9f9f9',
      borderRadius: '10px',
      textAlign: 'center'
    },
    timeValue: {
      fontWeight: '600',
      color: '#333'
    }
  }

  return (
    <aside style={styles.sidebar}>
      <div style={styles.sidebarTabs}>
        <button 
          style={{...styles.sidebarTab, ...(view === 'history' ? styles.sidebarTabActive : {}), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px'}}
          onClick={() => setView('history')}
        >
          <HistoryIcon sx={{ fontSize: 16 }} /> History
        </button>
        <button 
          style={{...styles.sidebarTab, ...(view === 'timer' ? styles.sidebarTabActive : {}), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px'}}
          onClick={() => setView('timer')}
        >
          <TimerIcon sx={{ fontSize: 16 }} /> Timer
        </button>
        <button 
          style={{...styles.sidebarTab, ...(view === 'keywords' ? styles.sidebarTabActive : {}), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px'}}
          onClick={() => setView('keywords')}
        >
          <LabelIcon sx={{ fontSize: 16 }} /> Keywords
        </button>
      </div>

      <div style={styles.sidebarContent}>
        {view === 'history' && (
          <div>
            <h3 style={{fontSize: '18px', marginBottom: '15px', color: '#333'}}>History</h3>
            <div style={styles.historyList}>
              <div style={styles.historyItem}>
                <DescriptionIcon sx={{ fontSize: 28, color: '#667eea' }} />
                <div style={styles.historyInfo}>
                  <p style={styles.historyTitle}>Key concepts essentials</p>
                  <p style={styles.historyDate}>Summary generated Apr 22, 2025</p>
                </div>
              </div>
            </div>
            <button style={{...styles.uploadNewBtn, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'}}>
              <UploadFileIcon sx={{ fontSize: 20 }} /> Upload New PDF
            </button>
          </div>
        )}

        {view === 'timer' && (
          <div style={styles.timerView}>
            <h3 style={{fontSize: '18px', marginBottom: '15px', color: '#333'}}>Focus Timer</h3>
            <div style={styles.timerDisplay}>
              <div style={styles.timerCircle}>
                <span style={styles.timerTime}>{timerMinutes}:00</span>
                <span style={styles.timerLabel}>{timerMinutes} mins</span>
              </div>
            </div>
            <div style={styles.timerControls}>
              <button 
                style={{...styles.timerBtn, ...styles.timerBtnStart}}
                onClick={() => setTimerRunning(!timerRunning)}
              >
                {timerRunning ? 'Pause' : 'Start'}
              </button>
              <button style={{...styles.timerBtn, ...styles.timerBtnReset}}>Reset</button>
            </div>
          </div>
        )}

        {view === 'keywords' && (
          <div>
            <h3 style={{fontSize: '18px', marginBottom: '15px', color: '#333'}}>Keywords</h3>
            <div style={styles.keywordsList}>
              {keywords.map((keyword, index) => (
                <span key={index} style={styles.keywordTag}>{keyword}</span>
              ))}
            </div>
            <div style={styles.readingTime}>
              <p style={{color: '#666', marginBottom: '5px'}}>Estimated Reading Time</p>
              <p style={styles.timeValue}>{wordCount || 1500} words • {readingTime || 7} minutes</p>
            </div>
          </div>
        )}
      </div>
    </aside>
  )
}

export default Sidebar
