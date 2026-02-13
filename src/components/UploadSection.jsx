import { useState } from 'react'
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf'

function UploadSection({ onUpload }) {
  const [dragActive, setDragActive] = useState(false)

  const styles = {
    uploadSection: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '400px'
    },
    uploadArea: {
      textAlign: 'center',
      padding: '60px 40px',
      border: dragActive ? '2px dashed #667eea' : '2px dashed #d0d0d0',
      borderRadius: '16px',
      background: dragActive ? '#f0f4ff' : '#fafafa',
      transition: 'all 0.3s',
      width: '100%',
      maxWidth: '500px'
    },
    uploadHint: {
      color: '#666',
      marginBottom: '30px',
      fontSize: '14px'
    },
    uploadBtn: {
      display: 'inline-block',
      background: '#667eea',
      color: 'white',
      padding: '12px 32px',
      borderRadius: '8px',
      cursor: 'pointer',
      fontWeight: '600',
      transition: 'all 0.2s'
    }
  }

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onUpload(e.dataTransfer.files[0])
    }
  }

  const handleChange = (e) => {
    e.preventDefault()
    if (e.target.files && e.target.files[0]) {
      onUpload(e.target.files[0])
    }
  }

  return (
    <div style={styles.uploadSection}>
      <div 
        style={styles.uploadArea}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <PictureAsPdfIcon sx={{ fontSize: 80, color: '#667eea', marginBottom: '20px' }} />
        <h2>Upload PDF to get started</h2>
        <p style={styles.uploadHint}>For unmatched examination's PDF too</p>
        
        <input
          type="file"
          id="file-upload"
          accept=".pdf"
          onChange={handleChange}
          style={{ display: 'none' }}
        />
        <label htmlFor="file-upload" style={styles.uploadBtn}>
          Upload PDF
        </label>
      </div>
    </div>
  )
}

export default UploadSection
