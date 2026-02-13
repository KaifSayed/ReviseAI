import DescriptionIcon from '@mui/icons-material/Description'
import QuizIcon from '@mui/icons-material/Quiz'
import NoteIcon from '@mui/icons-material/Note'
import DownloadIcon from '@mui/icons-material/Download'
import { downloadSummary, downloadQuiz, downloadNotes, downloadAll } from '../utils/downloadUtils'

function Downloads({ data }) {
  const styles = {
    downloads: {
      padding: '20px'
    },
    downloadOptions: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '20px',
      marginBottom: '30px'
    },
    downloadCard: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '10px',
      padding: '30px',
      background: '#f9f9f9',
      border: '2px solid #e0e0e0',
      borderRadius: '12px',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    downloadAllBtn: {
      width: '100%',
      padding: '16px',
      background: '#667eea',
      color: 'white',
      border: 'none',
      borderRadius: '12px',
      cursor: 'pointer',
      fontSize: '16px',
      fontWeight: '600',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '10px',
      transition: 'all 0.2s'
    }
  }

  return (
    <div style={styles.downloads}>
      <h2 style={{fontSize: '24px', color: '#333', marginBottom: '20px'}}>Downloads</h2>
      <div style={styles.downloadOptions}>
        <button style={styles.downloadCard} onClick={() => downloadSummary(data)}>
          <DescriptionIcon sx={{ fontSize: 48, color: '#667eea' }} />
          <span>Download Summary</span>
        </button>
        <button style={styles.downloadCard} onClick={() => downloadQuiz(data)}>
          <QuizIcon sx={{ fontSize: 48, color: '#667eea' }} />
          <span>Download Quiz</span>
        </button>
        <button style={styles.downloadCard} onClick={() => downloadNotes(data)}>
          <NoteIcon sx={{ fontSize: 48, color: '#667eea' }} />
          <span>Download Notes</span>
        </button>
      </div>
      
      <button style={styles.downloadAllBtn} onClick={() => downloadAll(data)}>
        <DownloadIcon sx={{ fontSize: 24 }} />
        Download Complete Package
      </button>
    </div>
  )
}

export default Downloads
