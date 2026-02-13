import SchoolIcon from '@mui/icons-material/School'
import HistoryIcon from '@mui/icons-material/History'
import TimerIcon from '@mui/icons-material/Timer'
import SearchIcon from '@mui/icons-material/Search'

function Header() {
  const styles = {
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '30px'
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      fontSize: '24px',
      fontWeight: '700',
      color: '#667eea'
    },
    headerActions: {
      display: 'flex',
      gap: '10px'
    },
    iconBtn: {
      background: 'transparent',
      border: '1px solid #e0e0e0',
      padding: '8px 16px',
      borderRadius: '8px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      fontSize: '14px',
      transition: 'all 0.2s'
    }
  }

  return (
    <header style={styles.header}>
      <div style={styles.logo}>
        <SchoolIcon sx={{ fontSize: 32 }} />
        <span>ReviseAI</span>
      </div>
      <div style={styles.headerActions}>
        <button style={styles.iconBtn} title="History">
          <HistoryIcon sx={{ fontSize: 18 }} /> History
        </button>
        <button style={styles.iconBtn} title="Focus Timer">
          <TimerIcon sx={{ fontSize: 18 }} /> Focus Timer
        </button>
        <button style={styles.iconBtn} title="Search">
          <SearchIcon sx={{ fontSize: 18 }} />
        </button>
      </div>
    </header>
  )
}

export default Header
