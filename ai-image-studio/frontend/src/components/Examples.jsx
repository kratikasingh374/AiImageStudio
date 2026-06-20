import React from 'react'

const EXAMPLES = [
  {
    title: 'Fantasy Landscape',
    prompt: 'An enchanted forest with glowing mushrooms and a crystal river, fantasy art',
  },
  {
    title: 'Portrait',
    prompt: 'Close-up portrait of a cyberpunk warrior with neon tattoos, dramatic lighting',
  },
  {
    title: 'Cute Animal',
    prompt: 'A fluffy baby fox sitting in autumn leaves, soft sunlight, adorable',
  },
  {
    title: 'Architecture',
    prompt: 'A minimalist glass house on a cliff overlooking the ocean at sunrise',
  },
]

export default function Examples({ onUsePrompt }) {
  return (
    <section className="examples-section" id="examples">
      <h2 className="section-title">Need inspiration?</h2>
      <p className="section-subtitle">Try one of these prompts to get started</p>
      <div className="examples-grid">
        {EXAMPLES.map((ex) => (
          <button
            key={ex.title}
            className="glass-card example-card"
            onClick={() => onUsePrompt(ex.prompt)}
          >
            <h3>{ex.title}</h3>
            <p>{ex.prompt}</p>
          </button>
        ))}
      </div>
    </section>
  )
}
