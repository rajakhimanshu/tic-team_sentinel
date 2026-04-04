import React, { useState, useCallback } from 'react'
import '../styles/lang.scss'
import langBg from '../assets/lang.png'

const LANGUAGES = [
  { id: 'hi', native: 'हिन्दी', english: 'Hindi', num: '01' },
  { id: 'en', native: 'English', english: 'English', num: '02' },
  { id: 'mr', native: 'मराठी', english: 'Marathi', num: '03' },
  { id: 'te', native: 'తెలుగు', english: 'Telugu', num: '04' },
]

// 🔹 Reusable Card Component
const LanguageCard = ({ lang, isSelected, onSelect, delay }) => {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onSelect(lang.id)
    }
  }

  return (
    <div
      className={`lang-card lang-${lang.id} ${isSelected ? 'selected' : ''}`}
      style={{ '--delay': delay }}
      onClick={() => onSelect(lang.id)}
      onKeyDown={handleKeyDown}
      role="radio"
      aria-checked={isSelected}
      tabIndex={0}
    >
      <span className="tile-shine" />

      <div className={`tile-check ${isSelected ? 'tile-check--active' : ''}`}>
        ✓
      </div>

      <div className="lang-text-container">
        <span className="native-name">{lang.native}</span>
        <span className="english-name">{lang.english}</span>
      </div>

      <span className="tile-num">{lang.num}</span>
    </div>
  )
}

const Language = () => {
  const [selected, setSelected] = useState(null)

  const handleSelect = useCallback((id) => {
    setSelected(prev => (prev === id ? null : id))
  }, [])

  const selectedLang = LANGUAGES.find(l => l.id === selected)

  return (
    <div className="language-page">
      <div className="bg-orb orb-1" />
      <div className="bg-orb orb-2" />
      <div className="bg-orb orb-3" />

      <div className="language-card">

        {/* Hero */}
        <div className="hero">
          <img src={langBg} alt="Language banner" className="hero-img" />
          <div className="hero-overlay" />

          <div className="hero-badge">
            <span className="badge-pulse" />
            <span>{LANGUAGES.length} Languages</span>
          </div>
        </div>

        {/* Body */}
        <div className="card-body">
          <div className="heading-row">
            <h1 className="heading-hi">अपनी भाषा चुनें</h1>
            <span className="heading-en">Choose your language</span>
          </div>

          <div className="heading-rule" />

          <div className="card-grid" role="radiogroup">
            {LANGUAGES.map((lang, i) => (
              <LanguageCard
                key={lang.id}
                lang={lang}
                isSelected={selected === lang.id}
                onSelect={handleSelect}
                delay={`${i * 0.07 + 0.1}s`}
              />
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="controls">
          <div className="controls-meta">
            <p className="hint-text">
              {selectedLang
                ? `${selectedLang.english} selected`
                : 'Select a language to continue'}
            </p>
          </div>

          <button className="next" disabled={!selected}>
            Continue →
          </button>
        </div>

      </div>
    </div>
  )
}

export default Language