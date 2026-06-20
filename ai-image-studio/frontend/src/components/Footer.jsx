import React from 'react'
import { Sparkles, Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Sparkles size={18} />
          <span>AI Image Studio</span>
        </div>
        <p className="footer-text">
          Made with <Heart size={14} className="heart-icon" /> using React, Spring Boot &amp; OpenAI
        </p>
        <div className="footer-links">
          <a href="#generate">Generate</a>
          <a href="#examples">Examples</a>
          <a href="#gallery">Gallery</a>
        </div>
        <p className="footer-copy">© {new Date().getFullYear()} AI Image Studio. All rights reserved.</p>
      </div>
    </footer>
  )
}
