import React from 'react'
import { Wand2 } from 'lucide-react'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-badge">
        <Wand2 size={14} />
        <span>Powered by OpenAI Image Generation</span>
      </div>
      <h1 className="hero-title">
        Turn your imagination into <span className="gradient-text">stunning art</span>
      </h1>
      <p className="hero-subtitle">
        Describe anything you can dream up and watch AI Image Studio bring it to life
        in seconds — realistic photos, anime, 3D renders, and more.
      </p>
    </section>
  )
}
