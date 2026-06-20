import React from 'react'
import { Download, ImageOff, Loader2 } from 'lucide-react'

export default function ImagePreview({ imageSrc, loading, prompt }) {
  const handleDownload = () => {
    if (!imageSrc) return
    const link = document.createElement('a')
    link.href = imageSrc
    link.download = `ai-image-studio-${Date.now()}.png`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="glass-card preview-card">
      <div className="preview-frame">
        {loading && (
          <div className="preview-state">
            <Loader2 className="spin" size={36} />
            <p>Painting your imagination...</p>
            <div className="loading-bar">
              <div className="loading-bar-fill" />
            </div>
          </div>
        )}

        {!loading && !imageSrc && (
          <div className="preview-state empty-state">
            <ImageOff size={36} />
            <p>Your generated image will appear here</p>
            <span className="empty-hint">Enter a prompt and click Generate Image to begin</span>
          </div>
        )}

        {!loading && imageSrc && (
          <img src={imageSrc} alt={prompt || 'Generated AI artwork'} className="generated-image" />
        )}
      </div>

      {!loading && imageSrc && (
        <div className="preview-footer">
          <p className="preview-prompt">{prompt}</p>
          <button className="download-btn" onClick={handleDownload}>
            <Download size={16} />
            Download
          </button>
        </div>
      )}
    </div>
  )
}
