function Notes({ notes }) {
  const styles = {
    notes: {
      padding: '20px'
    },
    notesContent: {
      background: '#f9f9f9',
      padding: '30px',
      borderRadius: '12px',
      minHeight: '400px',
      color: '#333',
      lineHeight: '1.8',
      fontSize: '15px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    notesHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px'
    },
    section: {
      marginBottom: '25px'
    },
    sectionTitle: {
      fontSize: '18px',
      fontWeight: '600',
      color: '#667eea',
      marginBottom: '10px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    bulletPoint: {
      marginLeft: '20px',
      marginBottom: '8px',
      lineHeight: '1.6'
    },
    paragraph: {
      marginBottom: '12px',
      textAlign: 'justify'
    }
  }

  const formatNotes = (text) => {
    if (!text) return <p style={{color: '#999', textAlign: 'center', padding: '40px'}}>Your AI-generated notes will appear here...</p>
    
    // Split by lines and format
    const lines = text.split('\n')
    const formatted = []
    let currentSection = []
    
    lines.forEach((line, index) => {
      const trimmed = line.trim()
      
      if (!trimmed) {
        if (currentSection.length > 0) {
          formatted.push(<div key={`section-${index}`} style={styles.section}>{currentSection}</div>)
          currentSection = []
        }
        return
      }
      
      // Check if it's a section header (contains emoji or is all caps)
      const isHeader = /^[📋🎯📝💡🔗📌]/.test(trimmed) || 
                      (trimmed === trimmed.toUpperCase() && trimmed.length > 3 && trimmed.length < 50)
      
      if (isHeader) {
        if (currentSection.length > 0) {
          formatted.push(<div key={`section-${index}`} style={styles.section}>{currentSection}</div>)
          currentSection = []
        }
        currentSection.push(
          <div key={`header-${index}`} style={styles.sectionTitle}>{trimmed}</div>
        )
      } else if (trimmed.startsWith('-') || trimmed.startsWith('•') || trimmed.startsWith('*')) {
        // Bullet point
        const content = trimmed.substring(1).trim()
        currentSection.push(
          <div key={`bullet-${index}`} style={styles.bulletPoint}>• {content}</div>
        )
      } else if (/^\d+\./.test(trimmed)) {
        // Numbered list
        currentSection.push(
          <div key={`numbered-${index}`} style={styles.bulletPoint}>{trimmed}</div>
        )
      } else {
        // Regular paragraph
        currentSection.push(
          <p key={`para-${index}`} style={styles.paragraph}>{trimmed}</p>
        )
      }
    })
    
    // Add remaining section
    if (currentSection.length > 0) {
      formatted.push(<div key="final-section" style={styles.section}>{currentSection}</div>)
    }
    
    return formatted.length > 0 ? formatted : <p style={{whiteSpace: 'pre-wrap'}}>{text}</p>
  }

  return (
    <div style={styles.notes}>
      <div style={styles.notesHeader}>
        <h2 style={{fontSize: '24px', color: '#333', margin: 0}}>Study Notes</h2>
      </div>
      <div style={styles.notesContent}>
        {formatNotes(notes)}
      </div>
    </div>
  )
}

export default Notes
