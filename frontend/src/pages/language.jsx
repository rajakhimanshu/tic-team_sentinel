import React, { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { pageVariants, cardContainerVariants, cardVariants } from '../animations/variants'
import { useLanguage } from '../hooks/useLanguage.js'
import '../styles/lang.scss'
import langBg from '../assets/lang.png'

const LANGUAGES = [
  { id: 'en', native: 'English', english: 'English', num: '🇬🇧' },
  { id: 'hi', native: 'हिन्दी', english: 'Hindi', num: '🇮🇳' },
  { id: 'mr', native: 'मराठी', english: 'Marathi', num: '🇮🇳' },
  { id: 'te', native: 'తెలుగు', english: 'Telugu', num: '🇮🇳' },
]

// 🔹 Reusable Card Component
const LanguageCard = ({ lang, isSelected, onSelect, index }) => {
  const handleClick = () => {
    onSelect(lang.id)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onSelect(lang.id)
    }
  }

  const containerVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        delay: index * 0.08,
        ease: 'easeOut'
      }
    }
  }

  return (
    <motion.div
      variants={containerVariants}
      className={`lang-card lang-${lang.id} ${isSelected ? 'selected' : ''}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      aria-pressed={isSelected}
      tabIndex={0}
      whileTap={{ scale: 0.97 }}
    >
      <span className="tile-shine" />

      <motion.div
        className={`tile-check ${isSelected ? 'tile-check--active' : ''}`}
        animate={isSelected ? { scale: 1 } : { scale: 0 }}
        transition={{ duration: 0.25 }}
      >
        ✓
      </motion.div>

      <div className="lang-text-container" style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'center' }}>
        <motion.span
          className="native-name"
          animate={isSelected ? { color: '#7a1520' } : { color: '#1a1a1a' }}
          transition={{ duration: 0.2 }}
        >
          {lang.native}
        </motion.span>
        <span className="english-name">{lang.english}</span>
      </div>

      <motion.span
        className="tile-num"
        animate={isSelected ? { opacity: 0.15 } : { opacity: 0.08 }}
        transition={{ duration: 0.3 }}
      >
        {lang.num}
      </motion.span>
    </motion.div>
  )
}

const Language = () => {
  const { language, changeLanguage, t } = useLanguage()
  const [selected, setSelected] = useState(language)
  const navigate = useNavigate()

  const handleSelect = useCallback((id) => {
    setSelected(id)
    changeLanguage(id)
  }, [])

  const selectedLang = LANGUAGES.find(l => l.id === selected)

  const handleContinue = () => {
    if (!selected) return
    navigate('/signup', { state: { selected } })
  }

  const MotionMain = motion.main

  return (
    <MotionMain className="language-page" variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <div className="bg-orb orb-1" />
      <div className="bg-orb orb-2" />
      <div className="bg-orb orb-3" />

      <motion.div className="language-card" initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.4 }}>

        {/* Hero */}
        <motion.div className="hero" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.1 }}>
          <motion.img src={langBg} alt="Language banner" className="hero-img" />
          <div className="hero-overlay" />

        </motion.div>

        {/* Body */}
        <div className="card-body">
          <motion.div className="card-grid" role="presentation">
            {LANGUAGES.map((lang, index) => (
              <LanguageCard
                key={lang.id}
                lang={lang}
                isSelected={selected === lang.id}
                onSelect={handleSelect}
                index={index}
              />
            ))}
          </motion.div>
        </div>

        {/* Footer */}
        <div className="controls">
          <div className="controls-meta">
            <motion.p className="hint-text" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, delay: 0.3 }}>
              {selectedLang
                ? `${selectedLang.english} ${t('selected')}`
                : t('selectLanguageToStart')}
            </motion.p>
          </div>

          <motion.button
            className="next"
            disabled={!selected}
            onClick={handleContinue}
            whileTap={selected ? { scale: 0.97 } : {}}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
          >
            {t('continue')}
          </motion.button>
        </div>

      </motion.div>
    </MotionMain>
  )
}

export default Language