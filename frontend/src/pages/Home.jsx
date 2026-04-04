import React from 'react'
import { motion } from 'framer-motion'
import { pageVariants } from '../animations/variants'
import { useLanguage } from '../hooks/useLanguage.js'

const Home = () => {
	const { t } = useLanguage()
	const MotionMain = motion.main

	return (
		<MotionMain
			className="home-page"
			style={{ padding: 0, margin: 0 }}
			variants={pageVariants}
			initial="initial"
			animate="animate"
			exit="exit"
		>
			<div style={{ padding: '40px', minHeight: '100vh', background: '#f2e8da' }}>
				<h1 style={{ fontSize: '40px', color: '#7a1520', marginBottom: '20px' }}>{t('welcome')} Home</h1>
				<p style={{ fontSize: '18px', color: '#666' }}>{t('dashboard')} is ready.</p>
			</div>
		</MotionMain>
	)
}

export default Home
