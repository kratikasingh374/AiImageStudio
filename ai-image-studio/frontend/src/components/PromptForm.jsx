import React from 'react'
import { Sparkles, Copy, Shuffle, Image as ImageIcon } from 'lucide-react'

const STYLES = [
  { value: 'realistic', label: 'Realistic' },
  { value: 'anime', label: 'Anime' },
  { value: '3d render', label: '3D Render' },
  { value: 'digital art', label: 'Digital Art' },
  { value: 'cartoon', label: 'Cartoon' },
]

const SIZES = [
  { value: '512x512', label: '512 x 512' },
  { value: '1024x1024', label: '1024 x 1024' },
]

const SURPRISE_PROMPTS = [
  'A cozy cabin in a snowy forest at twilight, warm window light glowing',
  'A futuristic city floating among the clouds, golden hour lighting',
  'A majestic dragon perched on a mountain peak under a starry sky',
  'A whimsical treehouse village connected by rope bridges',
  'An astronaut relaxing on a beach on a distant alien planet',
  'A steampunk airship sailing through a sunset sky',
  'A magical library with floating books and glowing lanterns',
  'A serene Japanese garden with cherry blossoms and a koi pond',
]

export default function PromptForm({
  prompt,
  setPrompt,
  style,
  setStyle,
  size,
  setSize,
  onGenerate,
  loading,
}) {
  const handleSurpriseMe = () => {
    const random = SURPRISE_PROMPTS[Math.floor(Math.random() * SURPRISE_PROMPTS.length)]
    setPrompt(random)
  }

  const handleCopy = async () => {
    if (!prompt) return
    try {
      await navigator.clipboard.writeText(prompt)
    } catch (e) {
      // clipboard not available, ignore silently
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onGenerate()
  }

  return (
    <form className="glass-card prompt-card" id="generate" onSubmit={handleSubmit}>
      <div className="prompt-card-header">
        <ImageIcon size={18} />
        <h2>Describe your image</h2>
      </div>

      <div className="prompt-input-wrap">
        <textarea
          className="prompt-textarea"
          placeholder="e.g. A cute corgi wearing sunglasses, riding a skateboard on the beach"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          rows={4}
          maxLength={1000}
        />
        <div className="prompt-input-actions">
          <button type="button" className="icon-btn" onClick={handleCopy} title="Copy prompt">
            <Copy size={16} />
            <span>Copy</span>
          </button>
          <button type="button" className="icon-btn" onClick={handleSurpriseMe} title="Surprise me">
            <Shuffle size={16} />
            <span>Surprise Me</span>
          </button>
        </div>
      </div>

      <div className="selectors-row">
        <div className="selector-group">
          <label>Style</label>
          <div className="chip-group">
            {STYLES.map((s) => (
              <button
                type="button"
                key={s.value}
                className={`chip ${style === s.value ? 'chip-active' : ''}`}
                onClick={() => setStyle(s.value)}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="selector-group">
          <label>Size</label>
          <div className="chip-group">
            {SIZES.map((s) => (
              <button
                type="button"
                key={s.value}
                className={`chip ${size === s.value ? 'chip-active' : ''}`}
                onClick={() => setSize(s.value)}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button type="submit" className="generate-btn" disabled={loading || !prompt.trim()}>
        <Sparkles size={18} />
        {loading ? 'Generating...' : 'Generate Image'}
      </button>
    </form>
  )
}
