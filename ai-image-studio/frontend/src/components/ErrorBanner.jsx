import React from 'react'
import { AlertTriangle, X } from 'lucide-react'

export default function ErrorBanner({ message, onClose }) {
  if (!message) return null
  return (
    <div className="error-banner">
      <AlertTriangle size={18} />
      <span>{message}</span>
      <button onClick={onClose} className="error-close" aria-label="Dismiss error">
        <X size={16} />
      </button>
    </div>
  )
}
