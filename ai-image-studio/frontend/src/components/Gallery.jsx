import React from 'react'
import { Images } from 'lucide-react'

export default function Gallery({ images }) {
  if (!images || images.length === 0) {
    return null
  }

  return (
    <section className="gallery-section" id="gallery">
      <h2 className="section-title">
        <Images size={20} style={{ marginRight: 8, verticalAlign: 'middle' }} />
        Recent Creations
      </h2>
      <p className="section-subtitle">Images you generated in this session</p>
      <div className="gallery-grid">
        {images.map((img) => (
          <div key={img.id} className="glass-card gallery-item">
            <img src={img.src} alt={img.prompt} />
            <div className="gallery-overlay">
              <p>{img.prompt}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
