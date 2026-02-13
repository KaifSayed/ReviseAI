import AddIcon from '@mui/icons-material/Add'
import EditIcon from '@mui/icons-material/Edit'

function Summary({ data }) {
  const styles = {
    summary: {
      padding: '20px'
    },
    summaryHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px'
    },
    summaryActions: {
      display: 'flex',
      gap: '10px'
    },
    actionBtn: {
      background: 'white',
      border: '1px solid #e0e0e0',
      padding: '8px 16px',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '14px',
      transition: 'all 0.2s',
      display: 'flex',
      alignItems: 'center',
      gap: '6px'
    },
    summaryContent: {
      background: '#f9f9f9',
      padding: '20px',
      borderRadius: '12px',
      lineHeight: '1.8',
      color: '#555'
    }
  }

  return (
    <div style={styles.summary}>
      <div style={styles.summaryHeader}>
        <h2>Summary</h2>
        <div style={styles.summaryActions}>
          <button style={styles.actionBtn}>
            <AddIcon sx={{ fontSize: 18 }} /> Add History
          </button>
          <button style={styles.actionBtn}>
            <EditIcon sx={{ fontSize: 18 }} /> Rewrite
          </button>
        </div>
      </div>
      
      <div style={styles.summaryContent}>
        <p>{data?.summary || 'AI-generated summary will appear here after processing your PDF...'}</p>
      </div>
    </div>
  )
}

export default Summary
