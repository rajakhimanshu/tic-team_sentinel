import React from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { pageVariants } from './animations/variants'
import Home from './pages/Home.jsx'
import Signup from './pages/authentication/signup.jsx'
import Verification from './pages/authentication/verification.jsx'
import Language from './pages/language.jsx'
import UserDashboard from './user/pages/UserDashboard.jsx'
import EmployeeDashboard from './employee/pages/EmployeeDashboard.jsx'

const App = () => {
  const location = useLocation()
  const MotionMain = motion.main

  return (
    <AnimatePresence mode="wait" initial={false}>
      <MotionMain
        key={location.pathname}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        style={{ minHeight: '100vh' }}
      >
        <Routes location={location}>
          <Route path="/" element={<Language />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/verification" element={<Verification />} />
          <Route path="/home" element={<Home />} />
          <Route path="/login" element={<Signup />} />
          <Route path="/user/dashboard" element={<UserDashboard />} />
          <Route path="/employee/dashboard" element={<EmployeeDashboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </MotionMain>
    </AnimatePresence>
  )
}

export default App