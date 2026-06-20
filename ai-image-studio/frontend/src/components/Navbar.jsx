import React from 'react'
import { Sparkles } from 'lucide-react'

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="brand">
          <span className="brand-icon"><Sparkles size={20} /></span>
          <span className="brand-name">AI Image Studio</span>
        </div>
        <nav className="nav-links">
          <a href="#generate">Generate</a>
          <a href="#examples">Examples</a>
          <a href="#gallery">Gallery</a>
        </nav>
      </div>
    </header>
  )
}
