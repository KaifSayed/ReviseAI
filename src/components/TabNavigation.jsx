function TabNavigation({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'summary', label: 'Summary' },
    { id: 'quiz', label: 'Quiz' },
    { id: 'notes', label: 'Notes' },
    { id: 'downloads', label: 'Downloads' }
  ]

  const styles = {
    tabNavigation: {
      display: 'flex',
      gap: '10px',
      borderBottom: '2px solid #f0f0f0',
      marginBottom: '20px'
    },
    tab: {
      background: 'transparent',
      border: 'none',
      padding: '12px 24px',
      cursor: 'pointer',
      fontSize: '16px',
      fontWeight: '500',
      color: '#666',
      borderBottom: '3px solid transparent',
      transition: 'all 0.2s',
      position: 'relative',
      bottom: '-2px'
    },
    tabActive: {
      color: '#667eea',
      borderBottomColor: '#667eea'
    }
  }

  return (
    <div style={styles.tabNavigation}>
      {tabs.map(tab => (
        <button
          key={tab.id}
          style={{...styles.tab, ...(activeTab === tab.id ? styles.tabActive : {})}}
          onClick={() => setActiveTab(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}

export default TabNavigation
