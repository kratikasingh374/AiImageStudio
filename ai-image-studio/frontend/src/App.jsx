import React, { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import PromptForm from './components/PromptForm.jsx'
import ImagePreview from './components/ImagePreview.jsx'
import Examples from './components/Examples.jsx'
import Gallery from './components/Gallery.jsx'
import ErrorBanner from './components/ErrorBanner.jsx'
import Footer from './components/Footer.jsx'
import { generateImage } from './api.js'

export default function App() {
  const [prompt, setPrompt] = useState('')
  const [style, setStyle] = useState('realistic')
  const [size, setSize] = useState('1024x1024')
  const [loading, setLoading] = useState(false)
  const [imageSrc, setImageSrc] = useState(null)
  const [lastPrompt, setLastPrompt] = useState('')
  const [error, setError] = useState('')
  const [gallery, setGallery] = useState([])

  const handleGenerate = async () => {
    if (!prompt.trim()) return
    setLoading(true)
    setError('')

    const result = await generateImage({ prompt, style, size })

    setLoading(false)

    if (!result.success) {
      setError(result.message || 'Failed to generate image. Please try again.')
      return
    }

    const src = result.imageUrl
      ? result.imageUrl
      : result.base64Image
        ? `data:image/png;base64,${result.base64Image}`
        : null

    if (!src) {
      setError('No image was returned. Please try again.')
      return
    }

    setImageSrc(src)
    setLastPrompt(prompt)
    setGallery((prev) => [{ id: Date.now(), src, prompt }, ...prev].slice(0, 12))
  }

  return (
    <div className="app-shell">
      <div className="bg-gradient-animated" />
      <Navbar />

      <main className="main-content">
        <Hero />

        <ErrorBanner message={error} onClose={() => setError('')} />

        <div className="generate-layout">
          <PromptForm
            prompt={prompt}
            setPrompt={setPrompt}
            style={style}
            setStyle={setStyle}
            size={size}
            setSize={setSize}
            onGenerate={handleGenerate}
            loading={loading}
          />
          <ImagePreview imageSrc={imageSrc} loading={loading} prompt={lastPrompt} />
        </div>

        <Examples onUsePrompt={setPrompt} />

        <Gallery images={gallery} />
      </main>

      <Footer />
    </div>
  )
}
